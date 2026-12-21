import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Navigation,
  Phone,
  Mail,
  MessageSquare,
  Plus,
  Trash2,
  Star,
  Copy,
  Check,
  Printer,
  Bot,
  Megaphone,
  Workflow,
  Sparkles,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import {
  type CrmCustomer,
  type CrmLead,
  type CrmJob,
  type CrmTeamMember,
  type CrmEstimate,
  type CrmInvoice,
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
  AUTOMATION_RULES,
  formatMoney,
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

const primaryBtnClass =
  'inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap shrink-0';

function useCopyFlag() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copy = (key: string, text: string) => {
    void navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };
  return { copiedKey, copy };
}

// ── MODULE: DISPATCH & ROUTES ───────────────────────────────────────────────
export function CrmDispatchView({
  jobs,
  team,
  onUpdateJob,
}: {
  jobs: CrmJob[];
  team: CrmTeamMember[];
  onUpdateJob: (input: Omit<CrmJob, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>, existingId?: string) => Promise<CrmJob>;
}) {
  const [dateFilter, setDateFilter] = useState<string>('');

  const visibleJobs = jobs.filter((j) => (!dateFilter || j.scheduledDate === dateFilter) && j.status !== 'Cancelled');
  const techNames = Array.from(
    new Set([
      ...team.filter((m) => m.status === 'active').map((m) => m.name),
      ...visibleJobs.map((j) => j.technicianName || 'Unassigned'),
    ]),
  );

  const buildRouteUrl = (techJobs: CrmJob[]): string | null => {
    const addrs = techJobs.map((j) => j.address.trim()).filter(Boolean);
    if (addrs.length === 0) return null;
    if (addrs.length === 1) {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addrs[0])}`;
    }
    const dest = encodeURIComponent(addrs[addrs.length - 1]);
    const origin = encodeURIComponent(addrs[0]);
    const waypoints = addrs.length > 2 ? `&waypoints=${addrs.slice(1, -1).map(encodeURIComponent).join('|')}` : '';
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${dest}${waypoints}`;
  };

  const quickStatus = async (job: CrmJob, status: CrmJob['status']) => {
    await onUpdateJob(
      {
        customerId: job.customerId,
        customerName: job.customerName,
        title: job.title,
        description: job.description,
        address: job.address,
        technicianName: job.technicianName,
        scheduledDate: job.scheduledDate,
        scheduledTime: job.scheduledTime,
        durationMins: job.durationMins,
        status,
        laborCost: job.laborCost,
        materialsCost: job.materialsCost,
        notes: job.notes,
        signedBy: job.signedBy,
      },
      job.id,
    );
  };

  const reassign = async (job: CrmJob, technicianName: string) => {
    await onUpdateJob(
      {
        customerId: job.customerId,
        customerName: job.customerName,
        title: job.title,
        description: job.description,
        address: job.address,
        technicianName,
        scheduledDate: job.scheduledDate,
        scheduledTime: job.scheduledTime,
        durationMins: job.durationMins,
        status: technicianName ? (job.status === 'New' ? 'Dispatched' : job.status) : job.status,
        laborCost: job.laborCost,
        materialsCost: job.materialsCost,
        notes: job.notes,
        signedBy: job.signedBy,
      },
      job.id,
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">Dispatch & Routes</h2>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Assign field technicians, update live job status, and launch multi-stop Google Maps routes
          </p>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#111827] px-3 py-1.5 text-xs text-[#14213D] dark:text-slate-100"
          />
          {dateFilter && (
            <button
              type="button"
              onClick={() => setDateFilter('')}
              className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline"
            >
              Show All Dates
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {techNames.map((techName) => {
          const tJobs = visibleJobs
            .filter((j) => (j.technicianName || 'Unassigned') === techName)
            .sort((a, b) => `${a.scheduledDate} ${a.scheduledTime}`.localeCompare(`${b.scheduledDate} ${b.scheduledTime}`));
          const routeUrl = buildRouteUrl(tJobs);
          const role = team.find((m) => m.name === techName)?.role || 'Crew';
          return (
            <div
              key={techName}
              className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-4 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2 border-b border-[#E5EAF1] dark:border-slate-800 pb-3">
                <div>
                  <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white">{techName}</h3>
                  <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                    {role} · {tJobs.length} stop{tJobs.length === 1 ? '' : 's'}
                  </p>
                </div>
                {routeUrl && (
                  <a
                    href={routeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:bg-[#F7F9FC] dark:hover:bg-slate-800"
                  >
                    <Navigation className="h-3 w-3" />
                    <span>Open Route</span>
                  </a>
                )}
              </div>

              {tJobs.length === 0 ? (
                <p className="text-xs text-[#64748B] dark:text-slate-400 py-4 text-center">No jobs assigned.</p>
              ) : (
                <div className="space-y-2.5">
                  {tJobs.map((job) => (
                    <div
                      key={job.id}
                      className="rounded-lg border border-[#E5EAF1] dark:border-slate-800 bg-[#F7F9FC] dark:bg-slate-900/60 p-3 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#14213D] dark:text-white truncate">{job.title}</p>
                          <p className="text-[11px] text-[#64748B] dark:text-slate-400 truncate">
                            {job.customerName} · {formatUsDate(job.scheduledDate)} {job.scheduledTime}
                          </p>
                        </div>
                        <span className={`text-[11px] font-semibold shrink-0 ${statusTextColor(job.status)}`}>
                          {job.status}
                        </span>
                      </div>
                      {job.address && (
                        <p className="text-[11px] text-[#475569] dark:text-slate-300 flex items-center gap-1 truncate">
                          <MapPin className="h-3 w-3 text-[#16B8A6] shrink-0" />
                          <span className="truncate">{job.address}</span>
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <select
                          value={job.technicianName}
                          onChange={(e) => void reassign(job, e.target.value)}
                          className="rounded border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-2 py-1 text-[11px] text-[#14213D] dark:text-slate-200"
                          aria-label="Reassign technician"
                        >
                          <option value="">Unassigned</option>
                          {team.map((m) => (
                            <option key={m.id} value={m.name}>{m.name}</option>
                          ))}
                        </select>
                        {job.status !== 'Dispatched' && job.status !== 'Completed' && (
                          <button
                            type="button"
                            onClick={() => void quickStatus(job, 'Dispatched')}
                            className="rounded border border-[#D8E1EC] dark:border-slate-700 px-2 py-1 text-[11px] font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                          >
                            Dispatch
                          </button>
                        )}
                        {job.status !== 'Completed' && (
                          <button
                            type="button"
                            onClick={() => void quickStatus(job, 'Completed')}
                            className="rounded bg-[#16B8A6] px-2 py-1 text-[11px] font-semibold text-[#0B1426]"
                          >
                            Complete
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── MODULE: CUSTOMER PORTAL ─────────────────────────────────────────────────
export function CrmPortalView({
  customers,
  jobs,
  estimates,
  invoices,
  settings,
}: {
  customers: CrmCustomer[];
  jobs: CrmJob[];
  estimates: CrmEstimate[];
  invoices: CrmInvoice[];
  settings: CrmSettings;
}) {
  const [selectedId, setSelectedId] = useState<string>(customers[0]?.id || '');
  const { copiedKey, copy } = useCopyFlag();
  const customer = customers.find((c) => c.id === selectedId) || customers[0];

  if (!customer) {
    return (
      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-10 text-center text-sm text-[#64748B]">
        Add a customer first to preview their Customer Portal.
      </div>
    );
  }

  const cJobs = jobs.filter((j) => j.customerId === customer.id);
  const cEst = estimates.filter((e) => e.customerId === customer.id);
  const cInv = invoices.filter((i) => i.customerId === customer.id);
  const balanceDue = cInv.reduce((s, i) => s + Math.max(0, i.total - i.amountPaid), 0);

  const summaryText = `${settings.companyName} — Customer Portal Summary for ${customer.name}\nUpcoming/Active Jobs: ${cJobs.length}\nEstimates: ${cEst.length}\nBalance Due: ${formatMoney(balanceDue, settings.currency)}\nContact Dispatch: ${settings.phone}`;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">Customer Portal Preview</h2>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Client-facing summary of appointments, estimates, and invoices (live public link hosting arrives with Phase 2 auth portal)
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={customer.id}
            onChange={(e) => setSelectedId(e.target.value)}
            className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#111827] px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-100"
          >
            {customers.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => copy('portal', summaryText)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200"
          >
            {copiedKey === 'portal' ? <Check className="h-3.5 w-3.5 text-[#16B8A6]" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedKey === 'portal' ? 'Copied' : 'Copy Summary'}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className={primaryBtnClass}
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5EAF1] dark:border-slate-800 pb-4">
          <div>
            <p className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] uppercase tracking-wider">{settings.companyName}</p>
            <h3 className="font-display text-xl font-bold text-[#14213D] dark:text-white mt-0.5">{customer.name}</h3>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              {[customer.street, customer.city, customer.state, customer.postalCode].filter(Boolean).join(', ') || 'No address saved'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[#64748B] dark:text-slate-400">Balance Due</p>
            <p className="font-display text-2xl font-extrabold text-[#14213D] dark:text-white tabular-nums">
              {formatMoney(balanceDue, settings.currency)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">Appointments & Jobs</h4>
            {cJobs.length === 0 ? (
              <p className="text-xs text-[#64748B]">No appointments scheduled.</p>
            ) : (
              cJobs.map((j) => (
                <div key={j.id} className="rounded-lg border border-[#E5EAF1] dark:border-slate-800 p-3">
                  <p className="text-xs font-bold text-[#14213D] dark:text-white">{j.title}</p>
                  <p className="text-[11px] text-[#64748B] dark:text-slate-400">{formatUsDate(j.scheduledDate)} · {j.scheduledTime}</p>
                  <p className={`text-[11px] font-semibold mt-1 ${statusTextColor(j.status)}`}>{j.status}</p>
                </div>
              ))
            )}
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">Estimates</h4>
            {cEst.length === 0 ? (
              <p className="text-xs text-[#64748B]">No estimates yet.</p>
            ) : (
              cEst.map((e) => (
                <div key={e.id} className="rounded-lg border border-[#E5EAF1] dark:border-slate-800 p-3">
                  <div className="flex justify-between gap-2 text-xs font-bold text-[#14213D] dark:text-white">
                    <span>{e.number}</span>
                    <span className="tabular-nums">{formatMoney(e.total, settings.currency)}</span>
                  </div>
                  <p className="text-[11px] text-[#64748B] dark:text-slate-400 truncate">{e.title}</p>
                  <p className={`text-[11px] font-semibold mt-1 ${statusTextColor(e.status)}`}>{e.status}</p>
                </div>
              ))
            )}
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">Invoices</h4>
            {cInv.length === 0 ? (
              <p className="text-xs text-[#64748B]">No invoices yet.</p>
            ) : (
              cInv.map((i) => (
                <div key={i.id} className="rounded-lg border border-[#E5EAF1] dark:border-slate-800 p-3">
                  <div className="flex justify-between gap-2 text-xs font-bold text-[#14213D] dark:text-white">
                    <span>{i.number}</span>
                    <span className="tabular-nums">{formatMoney(i.total, settings.currency)}</span>
                  </div>
                  <p className="text-[11px] text-[#64748B] dark:text-slate-400">Due {formatUsDate(i.dueDate)}</p>
                  <p className={`text-[11px] font-semibold mt-1 ${statusTextColor(i.status)}`}>{i.status}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── MODULE: COMMUNICATIONS CENTER ───────────────────────────────────────────
export function CrmCommsView({
  comms,
  customers,
  onSave,
  onDelete,
}: {
  comms: CrmCommLog[];
  customers: CrmCustomer[];
  onSave: (input: Omit<CrmCommLog, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>) => Promise<CrmCommLog>;
  onDelete: (id: string) => Promise<void>;
}) {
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
    { key: 'missed', label: 'Missed-Call Text-Back', text: 'Hi! Sorry we missed your call at Northside Home Services. How can we help today? Reply here and we will get right back to you.' },
    { key: 'onway', label: 'Tech On The Way', text: 'Heads up! Your technician is on the way and should arrive within the next 20–30 minutes.' },
    { key: 'quote', label: 'Estimate Follow-Up', text: 'Hi! Just checking in to see if you had any questions about the estimate we sent over. Happy to get you on the schedule!' },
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

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">Communications Center</h2>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Log calls, SMS & emails per customer and launch native device call/SMS links (automated SMS/voice requires Twilio API setup)
          </p>
        </div>
        <button type="button" onClick={() => setModalOpen(true)} className={primaryBtnClass}>
          <Plus className="h-3.5 w-3.5" />
          <span>Log Call / Message</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {SMS_TEMPLATES.map((tpl) => (
          <div key={tpl.key} className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-4 space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-[#14213D] dark:text-white">{tpl.label}</p>
              <button
                type="button"
                onClick={() => copy(tpl.key, tpl.text)}
                className="text-[11px] font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline"
              >
                {copiedKey === tpl.key ? 'Copied' : 'Copy'}
              </button>
            </div>
            <p className="text-[11px] text-[#64748B] dark:text-slate-400 leading-relaxed">{tpl.text}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[680px]">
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
                    <td className="py-3 px-4 text-xs text-[#475569] dark:text-slate-300">
                      {cm.direction} {cm.channel}
                    </td>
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
                      <button type="button" onClick={() => void onDelete(cm.id)} className="text-[#64748B] hover:text-rose-600" aria-label="Delete log">
                        <Trash2 className="h-3.5 w-3.5 inline" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <CrmModal open={modalOpen} title="Log Communication" onClose={() => setModalOpen(false)}>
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
            <textarea rows={3} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} placeholder="Call notes, SMS reply, or follow-up reminder..." className={crmInputClass} required />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300">Cancel</button>
            <button type="submit" className={primaryBtnClass}>Save Log</button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}

// ── MODULE: AI RECEPTIONIST SETUP ───────────────────────────────────────────
export function CrmAiReceptionView({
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
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white flex items-center gap-2">
          <Bot className="h-6 w-6 text-[#16B8A6]" />
          <span>AI Voice Receptionist</span>
        </h2>
        <p className="text-xs text-[#64748B] dark:text-slate-400">
          Configure your 24/7 greeting, hours, service FAQ, and fallback US phone line (live call answering requires Twilio Voice API)
        </p>
      </div>

      <div className="rounded-lg border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/30 px-4 py-2.5 text-xs text-amber-800 dark:text-amber-200 flex items-center gap-2">
        <AlertCircle className="h-4 w-4 shrink-0" />
        <span>Scripts save to Firestore now. Connecting live phone answering requires server-side Twilio Voice / AI telephony credentials.</span>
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
            <label className={crmLabelClass}>Emergency / Fallback US Phone</label>
            <input value={form.receptionistForwardPhone} onChange={(e) => setForm({ ...form, receptionistForwardPhone: e.target.value })} placeholder="+1 (512) 555-0148" className={crmInputClass} />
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
          <button type="submit" className={primaryBtnClass}>Save Receptionist Config</button>
          {saved && <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Saved to workspace</span>}
        </div>
      </form>
    </div>
  );
}

// ── MODULE: GOOGLE REVIEWS & REPUTATION ─────────────────────────────────────
export function CrmReviewsView({
  reviews,
  customers,
  config,
  onSaveReview,
  onDeleteReview,
  onSaveConfig,
}: {
  reviews: CrmReviewRequest[];
  customers: CrmCustomer[];
  config: CrmConfig;
  onSaveReview: (input: Omit<CrmReviewRequest, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>, existingId?: string) => Promise<CrmReviewRequest>;
  onDeleteReview: (id: string) => Promise<void>;
  onSaveConfig: (next: Omit<CrmConfig, 'ownerId' | 'updatedAtIso'>) => Promise<void>;
}) {
  const [reviewUrl, setReviewUrl] = useState(config.googleReviewUrl);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    customerId: customers[0]?.id || '',
    channel: 'SMS' as ReviewChannel,
    status: 'Requested' as ReviewStatus,
    rating: '0',
    notes: '',
  });
  const { copiedKey, copy } = useCopyFlag();

  const received = reviews.filter((r) => r.rating > 0);
  const avgRating = received.length > 0 ? (received.reduce((s, r) => s + r.rating, 0) / received.length).toFixed(1) : '—';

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

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">Google Reviews & Reputation</h2>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Track review requests and ratings per customer (automatic Google review sync requires Google Business Profile API)
          </p>
        </div>
        <button type="button" onClick={() => setModalOpen(true)} className={primaryBtnClass}>
          <Plus className="h-3.5 w-3.5" />
          <span>New Review Request</span>
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
        <KpiStat label="Average Rating" value={avgRating === '—' ? '—' : `${avgRating} ★`} sub={`${received.length} rated responses`} />
        <KpiStat label="Total Requests Sent" value={reviews.length} />
        <KpiStat label="Received Reviews" value={reviews.filter((r) => r.status === 'Received').length} />
      </div>

      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[240px]">
          <label className={crmLabelClass}>Direct Google Review Link</label>
          <input value={reviewUrl} onChange={(e) => setReviewUrl(e.target.value)} placeholder="https://g.page/r/..." className={crmInputClass} />
        </div>
        <button
          type="button"
          onClick={() => void onSaveConfig({ ...config, googleReviewUrl: reviewUrl })}
          className={primaryBtnClass}
        >
          Save Link
        </button>
        {reviewUrl && (
          <button
            type="button"
            onClick={() => copy('revlink', `Thanks for choosing us! Would you take 20 seconds to leave a Google review? ${reviewUrl}`)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200"
          >
            {copiedKey === 'revlink' ? <Check className="h-3.5 w-3.5 text-[#16B8A6]" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedKey === 'revlink' ? 'Copied Template' : 'Copy SMS Invite'}</span>
          </button>
        )}
      </div>

      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[600px]">
          <thead className="bg-[#F7F9FC] dark:bg-slate-900 text-xs font-semibold text-[#475569] dark:text-slate-300 border-b border-[#E5EAF1] dark:border-slate-800">
            <tr>
              <th className="py-2.5 px-5">Customer</th>
              <th className="py-2.5 px-4">Channel</th>
              <th className="py-2.5 px-4">Status</th>
              <th className="py-2.5 px-4">Rating</th>
              <th className="py-2.5 px-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
            {reviews.length === 0 ? (
              <tr><td colSpan={5} className="py-8 text-center text-xs text-[#64748B]">No review requests logged yet.</td></tr>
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
                  <td className="py-3 px-5 text-right space-x-2">
                    {r.status !== 'Received' && (
                      <button
                        type="button"
                        onClick={() => void onSaveReview({ customerId: r.customerId, customerName: r.customerName, channel: r.channel, status: 'Received', rating: 5, notes: r.notes }, r.id)}
                        className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline"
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
            <label className={crmLabelClass}>Notes / Feedback</label>
            <textarea rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={crmInputClass} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300">Cancel</button>
            <button type="submit" className={primaryBtnClass}>Save Request</button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}

// ── MODULE: MARKETING & SOCIAL PLANNER ──────────────────────────────────────
export function CrmMarketingView({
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    await onSave(form);
    setForm({ title: '', channel: 'Google Post', scheduledDate: todayIsoDate(3), status: 'Draft', caption: '' });
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white flex items-center gap-2">
            <Megaphone className="h-6 w-6 text-[#16B8A6]" />
            <span>Marketing & Social</span>
          </h2>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Plan Google Posts, seasonal promos, and social media captions for US home service audiences
          </p>
        </div>
        <button type="button" onClick={() => setModalOpen(true)} className={primaryBtnClass}>
          <Plus className="h-3.5 w-3.5" />
          <span>New Campaign</span>
        </button>
      </div>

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
              <button
                type="button"
                onClick={() => copy(camp.id, camp.caption || camp.title)}
                className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline inline-flex items-center gap-1"
              >
                {copiedKey === camp.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedKey === camp.id ? 'Copied' : 'Copy Caption'}</span>
              </button>
              <button type="button" onClick={() => void onDelete(camp.id)} className="text-[#64748B] hover:text-rose-600"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>

      <CrmModal open={modalOpen} title="Create Campaign Draft" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className={crmLabelClass}>Campaign Title *</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Summer AC Checkup Offer" className={crmInputClass} required />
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
            <label className={crmLabelClass}>Caption / Message</label>
            <textarea rows={3} value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} className={crmInputClass} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300">Cancel</button>
            <button type="submit" className={primaryBtnClass}>Save Campaign</button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}

// ── MODULE: BUSINESS AUTOMATIONS ────────────────────────────────────────────
export function CrmAutomationsView({
  config,
  onSaveConfig,
}: {
  config: CrmConfig;
  onSaveConfig: (next: Omit<CrmConfig, 'ownerId' | 'updatedAtIso'>) => Promise<void>;
}) {
  const toggleRule = async (id: string) => {
    const next = config.automations.includes(id)
      ? config.automations.filter((r) => r !== id)
      : [...config.automations, id];
    await onSaveConfig({ ...config, automations: next });
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white flex items-center gap-2">
          <Workflow className="h-6 w-6 text-[#16B8A6]" />
          <span>Workflow Automations</span>
        </h2>
        <p className="text-xs text-[#64748B] dark:text-slate-400">
          Enable or pause automated reminders and follow-up rules synced to your workspace
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {AUTOMATION_RULES.map((rule) => {
          const active = config.automations.includes(rule.id);
          return (
            <div key={rule.id} className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white">{rule.title}</h3>
                <p className="text-xs text-[#475569] dark:text-slate-300"><strong>Trigger:</strong> {rule.trigger}</p>
                <p className="text-xs text-[#64748B] dark:text-slate-400"><strong>Action:</strong> {rule.action}</p>
                <p className="text-[11px] font-medium text-[#0E7A6E] dark:text-[#16B8A6] pt-1">{rule.requires}</p>
              </div>
              <button
                type="button"
                onClick={() => void toggleRule(rule.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold shrink-0 transition-colors ${
                  active
                    ? 'bg-[#16B8A6] text-[#0B1426]'
                    : 'border border-[#D8E1EC] dark:border-slate-700 text-[#64748B] dark:text-slate-300'
                }`}
              >
                {active ? 'Enabled' : 'Off'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── MODULE: SMART BUSINESS ASSISTANT (LIVE DATA INSIGHTS) ───────────────────
export function CrmInsightsView({
  leads,
  jobs,
  estimates,
  invoices,
  settings,
  onNavigateTab,
}: {
  leads: CrmLead[];
  jobs: CrmJob[];
  estimates: CrmEstimate[];
  invoices: CrmInvoice[];
  settings: CrmSettings;
  onNavigateTab: (tab: 'leads' | 'jobs' | 'dispatch' | 'estimates' | 'invoices' | 'reviews') => void;
}) {
  const overdueInvoices = invoices.filter((i) => i.status === 'Overdue');
  const openEstimates = estimates.filter((e) => e.status === 'Sent' || e.status === 'Draft');
  const unassignedJobs = jobs.filter((j) => !j.technicianName && j.status !== 'Completed' && j.status !== 'Cancelled');
  const hotLeads = leads.filter((l) => l.status === 'New' || l.status === 'Qualified');
  const completedNoReview = jobs.filter((j) => j.status === 'Completed').length;

  const sourceCounts = new Map<string, number>();
  leads.forEach((l) => sourceCounts.set(l.source || 'Direct', (sourceCounts.get(l.source || 'Direct') || 0) + 1));
  const topSource = Array.from(sourceCounts.entries()).sort((a, b) => b[1] - a[1])[0];

  const pipelinePotential = leads.filter((l) => l.status !== 'Lost' && l.status !== 'Won').reduce((s, l) => s + l.estimatedValue, 0);

  const items: Array<{ title: string; detail: string; actionLabel: string; tab: 'leads' | 'jobs' | 'dispatch' | 'estimates' | 'invoices' | 'reviews'; ok: boolean }> = [
    {
      title: overdueInvoices.length > 0 ? `${overdueInvoices.length} Overdue Invoice${overdueInvoices.length > 1 ? 's' : ''}` : 'No Overdue Invoices',
      detail: overdueInvoices.length > 0
        ? `Total overdue: ${formatMoney(overdueInvoices.reduce((s, i) => s + (i.total - i.amountPaid), 0), settings.currency)}. Follow up to accelerate cash flow.`
        : 'All sent invoices are within terms.',
      actionLabel: 'Open Invoices',
      tab: 'invoices',
      ok: overdueInvoices.length === 0,
    },
    {
      title: hotLeads.length > 0 ? `${hotLeads.length} Hot Lead${hotLeads.length > 1 ? 's' : ''} Waiting` : 'Lead Queue Clear',
      detail: hotLeads.length > 0
        ? `Active pipeline value: ${formatMoney(pipelinePotential, settings.currency)}. Call back New/Qualified leads first.`
        : 'Every incoming lead has progressed.',
      actionLabel: 'Open Leads',
      tab: 'leads',
      ok: hotLeads.length === 0,
    },
    {
      title: unassignedJobs.length > 0 ? `${unassignedJobs.length} Unassigned Job${unassignedJobs.length > 1 ? 's' : ''}` : 'All Jobs Assigned',
      detail: unassignedJobs.length > 0 ? 'Assign a field technician before dispatch.' : 'Every active job has an assigned crew member.',
      actionLabel: 'Open Dispatch',
      tab: 'dispatch',
      ok: unassignedJobs.length === 0,
    },
    {
      title: openEstimates.length > 0 ? `${openEstimates.length} Open Estimate${openEstimates.length > 1 ? 's' : ''}` : 'No Pending Estimates',
      detail: openEstimates.length > 0
        ? `Worth ${formatMoney(openEstimates.reduce((s, e) => s + e.total, 0), settings.currency)}. Send a quick follow-up or convert approved quotes.`
        : 'All estimates are finalized.',
      actionLabel: 'Open Estimates',
      tab: 'estimates',
      ok: openEstimates.length === 0,
    },
    {
      title: 'Top Lead Channel',
      detail: topSource ? `"${topSource[0]}" generated ${topSource[1]} lead(s). Plus ${completedNoReview} completed job(s) ready for review requests.` : 'Add leads to calculate source performance.',
      actionLabel: 'Open Reviews',
      tab: 'reviews',
      ok: true,
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-[#16B8A6]" />
          <span>Smart Business Assistant</span>
        </h2>
        <p className="text-xs text-[#64748B] dark:text-slate-400">
          Real-time action checklist computed directly from your live CRM records (zero mock data)
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item.title} className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
                {item.ok ? <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" /> : <AlertCircle className="h-4 w-4 text-amber-500 shrink-0" />}
                <span>{item.title}</span>
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">{item.detail}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab(item.tab)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] shrink-0"
            >
              <span>{item.actionLabel}</span>
              <ExternalLink className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
