import { useState, useRef, type ChangeEvent, type FormEvent } from 'react';
import {
  Phone,
  Mail,
  MessageSquare,
  Plus,
  Trash2,
  Star,
  Copy,
  Check,
  Bot,
  Megaphone,
  Mic,
  FileAudio,
  Share2,
  Bell,
  Image as ImageIcon,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  type CrmCustomer,
  type CrmSettings,
  type CrmCommLog,
  type CrmReviewRequest,
  type CrmCampaign,
  type CrmConfig,
  type CommChannel,
  type CommDirection,
  type CommStatus,
  type ReviewChannel,
  type ReviewStatus,
  type CampaignChannel,
  type CampaignStatus,
  COMM_CHANNELS,
  REVIEW_CHANNELS,
  REVIEW_STATUSES,
  CAMPAIGN_CHANNELS,
  CAMPAIGN_STATUSES,
  formatUsDate,
  todayIsoDate,
} from '../../types/crm';
import {
  CrmModal,
  KpiStat,
  statusTextColor,
  crmInputClass,
  crmLabelClass,
} from './CrmShared';

const primaryBtn =
  'inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-5 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap shrink-0';

function useCopyFlag() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copy = (key: string, text: string) => {
    void navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };
  return { copiedKey, copy };
}

// ── CORE SECTION 1: COMMS, TELEPHONY, CALL TRACKING, SMS, DMs & EMAIL ──────
// Covers #6 Comms Hub, #7 Business Phone, #10 Call Tracking,
// #11 Missed-Call SMS, #12 Recording & Transcription, #13 Social DMs, #14 Email Automation
export function CoreCommsHubView({
  comms,
  customers,
  settings,
  onSave,
  onDelete,
}: {
  comms: CrmCommLog[];
  customers: CrmCustomer[];
  settings: CrmSettings;
  onSave: (input: Omit<CrmCommLog, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>) => Promise<CrmCommLog>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [subTab, setSubTab] = useState<'hub' | 'phone' | 'email' | 'social'>('hub');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    customerId: customers[0]?.id || '',
    channel: 'Call' as CommChannel,
    direction: 'Outbound' as CommDirection,
    status: 'Logged' as CommStatus,
    summary: '',
  });
  const { copiedKey, copy } = useCopyFlag();

  const SMS_TEMPLATES = [
    { key: 'missed', label: 'Missed-Call Auto SMS', text: `Hi! Sorry we missed your call at ${settings.companyName}. Reply here or let us know the best time to call you back!` },
    { key: 'onway', label: 'Arrival Confirmation', text: 'Your technician is on the way and will arrive within 20–30 minutes. Call our office if anything changes.' },
    { key: 'followup', label: 'Follow-Up Message', text: 'Thanks for reaching out today! Let us know if you have any questions or would like to confirm your visit.' },
  ];

  const EMAIL_TEMPLATES = [
    { key: 'confirm', label: 'Appointment Confirmation', subject: `Your appointment with ${settings.companyName}`, body: 'Thank you for booking with us. We have reserved your service window and will send a reminder 24 hours prior.' },
    { key: 'quote', label: 'Estimate Sent', subject: `Your estimate from ${settings.companyName}`, body: 'Your estimate is ready for review. Reply to this email or call us to approve and lock in your preferred date.' },
    { key: 'invoice', label: 'Invoice Reminder', subject: `Friendly payment reminder — ${settings.companyName}`, body: 'Just a quick reminder that your recent invoice has an open balance. Please contact us if you need a copy or receipt.' },
    { key: 'thanks', label: 'Post-Service Follow-Up', subject: `Thank you for choosing ${settings.companyName}`, body: 'We appreciate your business! If everything looks great, a quick Google Maps review helps other local homeowners find us.' },
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cust = customers.find((c) => c.id === form.customerId);
    if (!cust || !form.summary.trim()) return;
    await onSave({
      customerId: cust.id,
      customerName: cust.name,
      channel: form.channel,
      direction: form.direction,
      status: form.status,
      summary: form.summary,
    });
    setForm({ ...form, summary: '' });
    setModalOpen(false);
  };

  const missedCount = comms.filter((c) => c.channel === 'Missed Call').length;
  const callCount = comms.filter((c) => c.channel === 'Call' || c.channel === 'Missed Call').length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">Calls &amp; Messages</h2>
          <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
            Keep track of every customer call, copy SMS/email replies, and check missed calls.
          </p>
        </div>
        <button type="button" onClick={() => setModalOpen(true)} className={primaryBtn}>
          <Plus className="h-4 w-4" />
          <span>Add Call / Message</span>
        </button>
      </div>

      {/* Simple 4-choice view switch */}
      <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#EEF2F6] dark:bg-slate-800 p-1">
        {([
          ['hub', 'All Messages'],
          ['phone', 'Phone & Calls'],
          ['email', 'Email Replies'],
          ['social', 'Social DMs'],
        ] as const).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setSubTab(id)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              subTab === id
                ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm'
                : 'text-[#475569] dark:text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {subTab === 'hub' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {SMS_TEMPLATES.map((tpl) => (
              <div key={tpl.key} className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-[#14213D] dark:text-white">{tpl.label}</p>
                  <button type="button" onClick={() => copy(tpl.key, tpl.text)} className="text-[11px] font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline">
                    {copiedKey === tpl.key ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <p className="text-[11px] text-[#64748B] dark:text-slate-400 leading-relaxed">{tpl.text}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[660px]">
              <thead className="bg-[#F7F9FC] dark:bg-slate-900 text-xs font-semibold text-[#475569] dark:text-slate-300 border-b border-[#E5EAF1] dark:border-slate-800">
                <tr>
                  <th className="py-2.5 px-5">Customer</th>
                  <th className="py-2.5 px-4">Channel</th>
                  <th className="py-2.5 px-4">Summary</th>
                  <th className="py-2.5 px-4">Quick Reach</th>
                  <th className="py-2.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
                {comms.length === 0 ? (
                  <tr><td colSpan={5} className="py-8 text-center text-xs text-[#64748B]">No communications logged yet.</td></tr>
                ) : (
                  comms.map((cm) => {
                    const cust = customers.find((c) => c.id === cm.customerId);
                    return (
                      <tr key={cm.id}>
                        <td className="py-3 px-5">
                          <p className="font-semibold text-[#14213D] dark:text-white text-xs">{cm.customerName}</p>
                          <p className="text-[11px] text-[#64748B]">{formatUsDate(cm.createdAtIso)}</p>
                        </td>
                        <td className="py-3 px-4 text-xs text-[#475569] dark:text-slate-300">{cm.direction} {cm.channel}</td>
                        <td className="py-3 px-4 text-xs text-[#334155] dark:text-slate-200 max-w-xs">{cm.summary}</td>
                        <td className="py-3 px-4 whitespace-nowrap space-x-2">
                          {cust?.phone && (
                            <>
                              <a href={`tel:${cust.phone}`} className="text-[#0E7A6E] dark:text-[#16B8A6]" title="Call"><Phone className="h-3.5 w-3.5 inline" /></a>
                              <a href={`sms:${cust.phone}`} className="text-[#0E7A6E] dark:text-[#16B8A6]" title="SMS"><MessageSquare className="h-3.5 w-3.5 inline" /></a>
                            </>
                          )}
                          {cust?.email && (
                            <a href={`mailto:${cust.email}`} className="text-[#0E7A6E] dark:text-[#16B8A6]" title="Email"><Mail className="h-3.5 w-3.5 inline" /></a>
                          )}
                        </td>
                        <td className="py-3 px-5 text-right">
                          <button type="button" onClick={() => void onDelete(cm.id)} className="text-[#64748B] hover:text-rose-600" aria-label="Delete"><Trash2 className="h-3.5 w-3.5 inline" /></button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'phone' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <KpiStat label="Business Phone Line" value={settings.phone || 'Not set'} sub="Linked to CRM call intake" />
            <KpiStat label="Tracked Calls Logged" value={callCount} sub="Inbound + outbound records" />
            <KpiStat label="Missed Calls Flagged" value={missedCount} sub="Ready for instant SMS follow-up" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-2">
              <p className="text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#16B8A6]" />
                <span>Business Telephony & Call Tracking</span>
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Direct dial links (`tel:`) work today. Automatic virtual US numbers, caller-ID matching, duration logs, and missed-call text-back triggers require server-side Twilio credentials.
              </p>
              <span className="inline-block text-[11px] font-semibold text-amber-700 dark:text-amber-400 pt-1">Status: Requires Twilio API setup</span>
            </div>
            <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-2">
              <p className="text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
                <FileAudio className="h-4 w-4 text-[#16B8A6]" />
                <span>Call Recording & AI Transcription</span>
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Store authorized call summaries inside customer logs today. Automated audio recording, US two-party consent announcements, and speech-to-text summaries require telephony + transcription APIs.
              </p>
              <span className="inline-block text-[11px] font-semibold text-amber-700 dark:text-amber-400 pt-1">Status: Requires Telephony + Speech API</span>
            </div>
          </div>
        </div>
      )}

      {subTab === 'email' && (
        <div className="space-y-4">
          <p className="text-sm text-[#64748B] dark:text-slate-400">
            Copy any ready-made email below to send from your mail app. Automatic bulk sending can be connected later.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EMAIL_TEMPLATES.map((tpl) => (
              <div key={tpl.key} className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#14213D] dark:text-white">{tpl.label}</h3>
                  <button type="button" onClick={() => copy(tpl.key, `${tpl.subject}\n\n${tpl.body}`)} className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline">
                    {copiedKey === tpl.key ? 'Copied' : 'Copy Email'}
                  </button>
                </div>
                <p className="text-[11px] font-semibold text-[#475569] dark:text-slate-300">Subject: {tpl.subject}</p>
                <p className="text-xs text-[#64748B] dark:text-slate-400">{tpl.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === 'social' && (
        <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-3">
          <p className="text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
            <Share2 className="h-4 w-4 text-[#16B8A6]" />
            <span>Social Media Direct Messaging (DM Inbox)</span>
          </p>
          <p className="text-xs text-[#64748B] dark:text-slate-400 max-w-2xl">
            Centralize Facebook Messenger, Instagram DMs, and Google Messages alongside customer profiles. Live webhook sync requires authorized Meta Graph API & Google Business Messages credentials.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {['Facebook Messenger', 'Instagram Direct', 'Google Business Chat'].map((ch) => (
              <div key={ch} className="rounded-lg border border-[#E5EAF1] dark:border-slate-800 p-4 space-y-1">
                <p className="text-xs font-bold text-[#14213D] dark:text-white">{ch}</p>
                <p className="text-[11px] text-amber-700 dark:text-amber-400 font-semibold">Requires API authorization</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <CrmModal open={modalOpen} title="Log Call / Message" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className={crmLabelClass}>Customer *</label>
            <select value={form.customerId} onChange={(e) => setForm({ ...form, customerId: e.target.value })} className={crmInputClass} required>
              <option value="">Select customer...</option>
              {customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className={crmLabelClass}>Channel</label>
              <select value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value as CommChannel })} className={crmInputClass}>
                {COMM_CHANNELS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>Direction</label>
              <select value={form.direction} onChange={(e) => setForm({ ...form, direction: e.target.value as CommDirection })} className={crmInputClass}>
                <option value="Inbound">Inbound</option>
                <option value="Outbound">Outbound</option>
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as CommStatus })} className={crmInputClass}>
                <option value="Logged">Logged</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          </div>
          <div>
            <label className={crmLabelClass}>Summary *</label>
            <textarea rows={3} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className={crmInputClass} required />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300">Cancel</button>
            <button type="submit" className={primaryBtn}>Save Log</button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}

// ── CORE SECTION 1: AI VOICE RECEPTIONIST & VOICE CLONING (#8 & #9) ────────
export function CoreAiVoiceView({
  config,
  onSaveConfig,
}: {
  config: CrmConfig;
  onSaveConfig: (next: Omit<CrmConfig, 'ownerId' | 'updatedAtIso'>) => Promise<void>;
}) {
  const [form, setForm] = useState({
    receptionistEnabled: config.receptionistEnabled,
    receptionistGreeting: config.receptionistGreeting,
    receptionistHours: config.receptionistHours,
    receptionistForwardPhone: config.receptionistForwardPhone,
    receptionistFaq: config.receptionistFaq,
  });
  const [voiceConsent, setVoiceConsent] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onSaveConfig({
      automations: config.automations,
      googleReviewUrl: config.googleReviewUrl,
      ...form,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white flex items-center gap-2">
          <Bot className="h-6 w-6 text-[#16B8A6]" />
          <span>AI Voice Receptionist & Voice Cloning</span>
        </h2>
        <p className="text-xs text-[#64748B] dark:text-slate-400">
          24/7 greeting script, operating hours, FAQ knowledge & owner voice-clone consent profile
        </p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-4">
        <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#14213D] dark:text-white cursor-pointer">
          <input
            type="checkbox"
            checked={form.receptionistEnabled}
            onChange={(e) => setForm({ ...form, receptionistEnabled: e.target.checked })}
            className="h-4 w-4 accent-[#16B8A6]"
          />
          <span>Enable AI Receptionist Script Profile</span>
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={crmLabelClass}>Operating Hours</label>
            <input value={form.receptionistHours} onChange={(e) => setForm({ ...form, receptionistHours: e.target.value })} className={crmInputClass} />
          </div>
          <div>
            <label className={crmLabelClass}>Human Fallback US Phone</label>
            <input value={form.receptionistForwardPhone} onChange={(e) => setForm({ ...form, receptionistForwardPhone: e.target.value })} className={crmInputClass} />
          </div>
          <div className="sm:col-span-2">
            <label className={crmLabelClass}>Greeting Script</label>
            <textarea rows={2} value={form.receptionistGreeting} onChange={(e) => setForm({ ...form, receptionistGreeting: e.target.value })} className={crmInputClass} />
          </div>
          <div className="sm:col-span-2">
            <label className={crmLabelClass}>Service Area, Pricing & FAQ Knowledge</label>
            <textarea rows={3} value={form.receptionistFaq} onChange={(e) => setForm({ ...form, receptionistFaq: e.target.value })} className={crmInputClass} />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <button type="submit" className={primaryBtn}>Save Receptionist Config</button>
          {saved && <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Saved to Firestore</span>}
        </div>
      </form>

      {/* #9 AI Voice Cloning with explicit consent */}
      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white flex items-center gap-2">
            <Mic className="h-4 w-4 text-[#16B8A6]" />
            <span>AI Voice Cloning (Consent-Gated)</span>
          </h3>
          <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">Requires Voice Provider API</span>
        </div>
        <p className="text-xs text-[#64748B] dark:text-slate-400">
          Optionally use an authorized digital replica of the business owner’s voice for automated greeting and callback messages. Audio model training requires explicit verified consent and a dedicated voice API (e.g., ElevenLabs) connected server-side.
        </p>
        <label className="inline-flex items-start gap-2.5 text-xs text-[#334155] dark:text-slate-300 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={voiceConsent}
            onChange={(e) => setVoiceConsent(e.target.checked)}
            className="h-4 w-4 accent-[#16B8A6] mt-0.5"
          />
          <span>I confirm that only authorized voices with explicit written consent may be enrolled once the voice API is connected.</span>
        </label>
        <p className="text-[11px] text-[#0E7A6E] dark:text-[#16B8A6] flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>{voiceConsent ? 'Consent acknowledged locally — awaiting server-side voice API connection.' : 'Enrollment locked until owner consent is confirmed.'}</span>
        </p>
      </div>
    </div>
  );
}

// ── CORE SECTION 1: REVIEWS & REPUTATION SUITE (#15 – #23) ─────────────────
// Covers #15 Reputation Mgmt, #16 Google Review Requests, #17 Custom Branded Card w/ Logo,
// #18 Reminders, #19 Past-Customer Campaigns, #20 GBP Integration,
// #21 AI Review Reply Drafts, #22 Convert 5★ Review -> Social Post, #23 Alerts
export function CoreReviewsSuiteView({
  reviews,
  customers,
  settings,
  config,
  onSaveReview,
  onDeleteReview,
  onSaveConfig,
  onCreateSocialDraft,
}: {
  reviews: CrmReviewRequest[];
  customers: CrmCustomer[];
  settings: CrmSettings;
  config: CrmConfig;
  onSaveReview: (input: Omit<CrmReviewRequest, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>, existingId?: string) => Promise<CrmReviewRequest>;
  onDeleteReview: (id: string) => Promise<void>;
  onSaveConfig: (next: Omit<CrmConfig, 'ownerId' | 'updatedAtIso'>) => Promise<void>;
  onCreateSocialDraft: (review: CrmReviewRequest) => Promise<void>;
}) {
  const [subTab, setSubTab] = useState<'tracker' | 'branded' | 'campaigns' | 'replies'>('tracker');
  const [reviewUrl, setReviewUrl] = useState(config.googleReviewUrl);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    customerId: customers[0]?.id || '',
    channel: 'SMS' as ReviewChannel,
    status: 'Requested' as ReviewStatus,
    rating: '0',
    notes: '',
  });
  // #17 Custom branded preview state (client-side preview only, zero base64 in Firestore)
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [brandMessage, setBrandMessage] = useState(
    `Thank you for choosing ${settings.companyName}! Your feedback helps Austin homeowners find trusted local pros.`,
  );
  const logoRef = useRef<HTMLInputElement>(null);
  // #18 / #23 preferences
  const [reminderDays, setReminderDays] = useState('3');
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const { copiedKey, copy } = useCopyFlag();

  const received = reviews.filter((r) => r.rating > 0);
  const avgRating = received.length > 0 ? (received.reduce((s, r) => s + r.rating, 0) / received.length).toFixed(1) : '—';
  const unreviewedCustomers = customers.filter((c) => !reviews.some((r) => r.customerId === c.id));

  const handleLogoFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setLogoPreview(URL.createObjectURL(f));
  };

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    const cust = customers.find((c) => c.id === form.customerId);
    if (!cust) return;
    await onSaveReview({
      customerId: cust.id,
      customerName: cust.name,
      channel: form.channel,
      status: form.status,
      rating: Number(form.rating) || 0,
      notes: form.notes,
    });
    setForm({ ...form, notes: '', rating: '0' });
    setModalOpen(false);
  };

  const buildReplyDraft = (r: CrmReviewRequest): string => {
    if (r.rating >= 4) {
      return `Thank you so much, ${r.customerName}! We truly appreciate your ${r.rating}-star review and are glad our team delivered great service for your home. Call ${settings.companyName} anytime!`;
    }
    return `Hi ${r.customerName}, thank you for sharing your feedback. We want every job to be 5-star — please reach us directly at ${settings.phone} so we can make this right right away.`;
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">Google Reviews</h2>
          <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
            Ask happy customers for a review, customize your card, and turn 5-star reviews into social posts.
          </p>
        </div>
        <button type="button" onClick={() => setModalOpen(true)} className={primaryBtn}>
          <Plus className="h-4 w-4" />
          <span>Ask for a Review</span>
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiStat label="Average Rating" value={avgRating === '—' ? '—' : `${avgRating} ★`} sub={`${received.length} rated`} />
        <KpiStat label="Requests Sent" value={reviews.length} />
        <KpiStat label="Received Reviews" value={reviews.filter((r) => r.status === 'Received').length} />
        <KpiStat label="Ready to Invite" value={unreviewedCustomers.length} sub="Past customers" />
      </div>

      <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#EEF2F6] dark:bg-slate-800 p-1">
        {([
          ['tracker', 'All Requests'],
          ['branded', 'Review Card'],
          ['campaigns', 'Past Customers'],
          ['replies', 'Replies & Posts'],
        ] as const).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setSubTab(id)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold ${
              subTab === id
                ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm'
                : 'text-[#475569] dark:text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {subTab === 'tracker' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[240px]">
              <label className={crmLabelClass}>Direct Google Maps Review URL</label>
              <input value={reviewUrl} onChange={(e) => setReviewUrl(e.target.value)} placeholder="https://g.page/r/..." className={crmInputClass} />
            </div>
            <button type="button" onClick={() => void onSaveConfig({ ...config, googleReviewUrl: reviewUrl })} className={primaryBtn}>
              Save Link
            </button>
            {reviewUrl && (
              <button
                type="button"
                onClick={() => copy('revlink', `Thanks for choosing ${settings.companyName}! Would you share a quick Google Maps review? ${reviewUrl}`)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200"
              >
                {copiedKey === 'revlink' ? <Check className="h-3.5 w-3.5 text-[#16B8A6]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedKey === 'revlink' ? 'Copied' : 'Copy SMS Invite'}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#64748B] dark:text-slate-400">
            <span className="inline-flex items-center gap-2">
              <Bell className="h-4 w-4 shrink-0 text-[#16B8A6]" />
              <span>Automatic review sync and instant alerts connect once Google Business Profile is linked.</span>
            </span>
            <label className="inline-flex items-center gap-2 shrink-0 font-semibold text-[#14213D] dark:text-slate-200 cursor-pointer">
              <input type="checkbox" checked={alertsEnabled} onChange={(e) => setAlertsEnabled(e.target.checked)} className="h-4 w-4 accent-[#16B8A6]" />
              <span>New-review alerts</span>
            </label>
          </div>

          <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[680px]">
              <thead className="bg-[#F7F9FC] dark:bg-slate-900 text-xs font-semibold text-[#475569] dark:text-slate-300 border-b border-[#E5EAF1] dark:border-slate-800">
                <tr>
                  <th className="py-2.5 px-5">Customer</th>
                  <th className="py-2.5 px-4">Channel</th>
                  <th className="py-2.5 px-4">Status</th>
                  <th className="py-2.5 px-4">Rating</th>
                  <th className="py-2.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
                {reviews.length === 0 ? (
                  <tr><td colSpan={5} className="py-8 text-center text-xs text-[#64748B]">No review requests yet.</td></tr>
                ) : (
                  reviews.map((r) => (
                    <tr key={r.id}>
                      <td className="py-3 px-5">
                        <p className="text-xs font-bold text-[#14213D] dark:text-white">{r.customerName}</p>
                        {r.notes && <p className="text-[11px] text-[#64748B] truncate max-w-xs">{r.notes}</p>}
                      </td>
                      <td className="py-3 px-4 text-xs text-[#475569] dark:text-slate-300">{r.channel}</td>
                      <td className={`py-3 px-4 text-xs font-semibold ${statusTextColor(r.status === 'Received' ? 'Completed' : 'Sent')}`}>{r.status}</td>
                      <td className="py-3 px-4 text-xs text-amber-500 whitespace-nowrap">
                        {r.rating > 0 ? Array.from({ length: r.rating }).map((_, idx) => <Star key={idx} className="h-3.5 w-3.5 inline fill-amber-400" />) : '—'}
                      </td>
                      <td className="py-3 px-5 text-right whitespace-nowrap space-x-2">
                        {r.rating >= 4 && (
                          <button
                            type="button"
                            onClick={() => void onCreateSocialDraft(r)}
                            className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline"
                          >
                            → Social Post
                          </button>
                        )}
                        {r.status !== 'Received' && (
                          <button
                            type="button"
                            onClick={() => void onSaveReview({ customerId: r.customerId, customerName: r.customerName, channel: r.channel, status: 'Received', rating: 5, notes: r.notes }, r.id)}
                            className="text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:underline"
                          >
                            Mark 5★
                          </button>
                        )}
                        <button type="button" onClick={() => void onDeleteReview(r.id)} className="text-[#64748B] hover:text-rose-600"><Trash2 className="h-3.5 w-3.5 inline" /></button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'branded' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-4">
            <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white flex items-center gap-2">
              <ImageIcon className="h-4 w-4 text-[#16B8A6]" />
              <span>Custom Branded Review Request</span>
            </h3>
            <input ref={logoRef} type="file" accept="image/*" onChange={handleLogoFile} className="hidden" />
            <button
              type="button"
              onClick={() => logoRef.current?.click()}
              className="rounded-lg border border-dashed border-[#CBD5E1] dark:border-slate-600 px-4 py-3 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] w-full"
            >
              {logoPreview ? 'Replace Logo / Image Preview' : 'Upload Company Logo or Service Photo (local preview)'}
            </button>
            <div>
              <label className={crmLabelClass}>Custom Message</label>
              <textarea rows={3} value={brandMessage} onChange={(e) => setBrandMessage(e.target.value)} className={crmInputClass} />
            </div>
            <button type="button" onClick={() => copy('brandmsg', `${brandMessage}\n${reviewUrl}`)} className={primaryBtn}>
              {copiedKey === 'brandmsg' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedKey === 'brandmsg' ? 'Copied' : 'Copy Branded Message'}</span>
            </button>
          </div>
          <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 flex flex-col items-center justify-center text-center space-y-3">
            {logoPreview ? (
              <img src={logoPreview} alt="Brand logo preview" className="h-14 w-auto rounded-lg object-contain" />
            ) : (
              <div className="h-12 w-12 rounded-xl bg-[#16B8A6]/15 text-[#0E7A6E] dark:text-[#16B8A6] flex items-center justify-center font-display font-bold">
                {settings.companyName.slice(0, 2).toUpperCase()}
              </div>
            )}
            <p className="font-display text-base font-bold text-[#14213D] dark:text-white">{settings.companyName}</p>
            <div className="text-amber-400 flex gap-0.5">
              {[1, 2, 3, 4, 5].map((n) => <Star key={n} className="h-4 w-4 fill-amber-400" />)}
            </div>
            <p className="text-xs text-[#64748B] dark:text-slate-400 max-w-xs">{brandMessage}</p>
            <span className="inline-block rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-[#0B1426]">
              Leave a Google Review
            </span>
          </div>
        </div>
      )}

      {subTab === 'campaigns' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-[#14213D] dark:text-white">Automatic Review Reminder Delay</h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400">Days to wait before nudging customers who haven’t posted yet (auto-sending requires Twilio / Email API)</p>
            </div>
            <select value={reminderDays} onChange={(e) => setReminderDays(e.target.value)} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#111827] px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-100">
              <option value="2">Every 2 days (max 2 reminders)</option>
              <option value="3">Every 3 days (max 2 reminders)</option>
              <option value="7">After 7 days</option>
            </select>
          </div>

          <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-3">
            <h3 className="text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
              <Users className="h-4 w-4 text-[#16B8A6]" />
              <span>Past-Customer Review Campaign ({unreviewedCustomers.length} eligible)</span>
            </h3>
            {unreviewedCustomers.length === 0 ? (
              <p className="text-xs text-[#64748B]">Every customer in your directory already has a logged review request.</p>
            ) : (
              <div className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
                {unreviewedCustomers.map((c) => (
                  <div key={c.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-[#14213D] dark:text-white">{c.name}</p>
                      <p className="text-[11px] text-[#64748B]">{c.phone || c.email || c.city}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void onSaveReview({ customerId: c.id, customerName: c.name, channel: 'SMS', status: 'Requested', rating: 0, notes: 'Queued via Past-Customer Review Campaign' })}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:border-[#16B8A6]"
                    >
                      <Send className="h-3 w-3" />
                      <span>Queue Request</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {subTab === 'replies' && (
        <div className="space-y-4">
          {received.length === 0 ? (
            <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-8 text-center text-xs text-[#64748B]">
              Log or mark a received review to generate editable reply drafts and 1-click social post conversions.
            </div>
          ) : (
            received.map((r) => {
              const draft = buildReplyDraft(r);
              return (
                <div key={r.id} className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-[#14213D] dark:text-white">{r.customerName} · {r.rating}★</p>
                      <p className="text-xs text-[#64748B] dark:text-slate-400">{r.notes || 'Customer left a Google review.'}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void onCreateSocialDraft(r)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-3 py-1.5 text-xs font-semibold text-[#0B1426]"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                      <span>Convert → Social Post</span>
                    </button>
                  </div>
                  <div className="rounded-lg bg-[#F7F9FC] dark:bg-slate-900 p-3 space-y-2">
                    <p className="text-[11px] font-semibold text-[#0E7A6E] dark:text-[#16B8A6] flex items-center gap-1">
                      <Sparkles className="h-3 w-3" />
                      <span>Suggested Owner Reply Draft (review before posting)</span>
                    </p>
                    <p className="text-xs text-[#334155] dark:text-slate-200">{draft}</p>
                    <button type="button" onClick={() => copy(`rep-${r.id}`, draft)} className="text-[11px] font-semibold text-[#14213D] dark:text-slate-200 hover:underline">
                      {copiedKey === `rep-${r.id}` ? 'Copied reply' : 'Copy Reply'}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      <CrmModal open={modalOpen} title="Log Review Request" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleAdd} className="space-y-3.5">
          <div>
            <label className={crmLabelClass}>Customer *</label>
            <select value={form.customerId} onChange={(e) => setForm({ ...form, customerId: e.target.value })} className={crmInputClass} required>
              <option value="">Select customer...</option>
              {customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className={crmLabelClass}>Channel</label>
              <select value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value as ReviewChannel })} className={crmInputClass}>
                {REVIEW_CHANNELS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as ReviewStatus })} className={crmInputClass}>
                {REVIEW_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>Rating (0–5)</label>
              <input type="number" min="0" max="5" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} className={crmInputClass} />
            </div>
          </div>
          <div>
            <label className={crmLabelClass}>Notes / Review Text</label>
            <textarea rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={crmInputClass} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300">Cancel</button>
            <button type="submit" className={primaryBtn}>Save Request</button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}

// ── CORE SECTION 1: SOCIAL PLANNER & ACCOUNTS (#24 & #25) ──────────────────
export function CoreSocialSuiteView({
  campaigns,
  onSave,
  onDelete,
}: {
  campaigns: CrmCampaign[];
  onSave: (input: Omit<CrmCampaign, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>, existingId?: string) => Promise<CrmCampaign>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: '',
    channel: 'Google Post' as CampaignChannel,
    scheduledDate: todayIsoDate(3),
    status: 'Draft' as CampaignStatus,
    caption: '',
  });
  const { copiedKey, copy } = useCopyFlag();

  const SOCIAL_ACCOUNTS = [
    { name: 'Google Business Profile', scope: 'Google Posts & Reviews', status: 'Requires OAuth API' },
    { name: 'Facebook Page', scope: 'Posts & comments', status: 'Requires Meta API' },
    { name: 'Instagram Business', scope: 'Reels, posts & DMs', status: 'Requires Meta API' },
    { name: 'TikTok Business', scope: 'Local video campaigns', status: 'Requires API setup' },
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    await onSave(form);
    setForm({ title: '', channel: 'Google Post', scheduledDate: todayIsoDate(3), status: 'Draft', caption: '' });
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white flex items-center gap-2">
            <Megaphone className="h-6 w-6 text-[#16B8A6]" />
            <span>Social Posts &amp; Accounts</span>
          </h2>
          <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
            Schedule Google Posts and social updates, and copy ready-to-share captions.
          </p>
        </div>
        <button type="button" onClick={() => setModalOpen(true)} className={primaryBtn}>
          <Plus className="h-4 w-4" />
          <span>New Post</span>
        </button>
      </div>

      {/* #25 Social Accounts Manager */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {SOCIAL_ACCOUNTS.map((acc) => (
          <div key={acc.name} className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-4 space-y-1">
            <p className="text-xs font-bold text-[#14213D] dark:text-white">{acc.name}</p>
            <p className="text-[11px] text-[#64748B] dark:text-slate-400">{acc.scope}</p>
            <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-400 pt-1">{acc.status}</p>
          </div>
        ))}
      </div>

      {/* #24 Social Planner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {campaigns.map((camp) => (
          <div key={camp.id} className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white">{camp.title}</h3>
                <p className="text-[11px] text-[#64748B] dark:text-slate-400">{camp.channel} · {formatUsDate(camp.scheduledDate)}</p>
              </div>
              <span className={`text-[11px] font-semibold ${statusTextColor(camp.status === 'Published' ? 'Completed' : 'Sent')}`}>{camp.status}</span>
            </div>
            <p className="text-xs text-[#334155] dark:text-slate-300 leading-relaxed">{camp.caption || 'No caption written yet.'}</p>
            <div className="flex items-center justify-between pt-2 border-t border-[#E5EAF1] dark:border-slate-800">
              <button type="button" onClick={() => copy(camp.id, camp.caption || camp.title)} className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline inline-flex items-center gap-1">
                {copiedKey === camp.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedKey === camp.id ? 'Copied' : 'Copy Caption'}</span>
              </button>
              <button type="button" onClick={() => void onDelete(camp.id)} className="text-[#64748B] hover:text-rose-600"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>

      <CrmModal open={modalOpen} title="Create Social Post Draft" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className={crmLabelClass}>Post Title *</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. 5-Star Customer Review Spotlight" className={crmInputClass} required />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className={crmLabelClass}>Channel</label>
              <select value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value as CampaignChannel })} className={crmInputClass}>
                {CAMPAIGN_CHANNELS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>Date</label>
              <input type="date" value={form.scheduledDate} onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })} className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as CampaignStatus })} className={crmInputClass}>
                {CAMPAIGN_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className={crmLabelClass}>Caption</label>
            <textarea rows={3} value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} className={crmInputClass} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300">Cancel</button>
            <button type="submit" className={primaryBtn}>Save Post</button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}
