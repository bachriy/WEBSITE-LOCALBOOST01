import { useState, useEffect, useCallback } from 'react';
import {
  collection,
  query,
  where,
  limit,
  getDocs,
  getDoc,
  onSnapshot,
  setDoc,
  updateDoc,
  deleteDoc,
  doc,
  deleteField,
  serverTimestamp,
  type Timestamp,
} from 'firebase/firestore';
import { useAuth } from '../../context/AuthContext';
import { db, clampText, handleFirestoreError, OperationType } from '../../lib/firebase';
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
  type CrmEntitlements,
  type CrmVoiceAgent,
  type CrmTrackingNumber,
  type CrmTrackedCall,
  type CrmMissedSmsRule,
  type CrmMissedSmsLog,
  type CrmCallRecording,
  type CallRecordingSentiment,
  type CrmSocialThread,
  type CrmSocialMessage,
  type CrmEmailSequence,
  type CrmEmailLog,
  type CrmReputationEntry,
  type CrmReviewCard,
  type CrmReviewReminder,
  type CrmPastReviewCampaign,
  type CrmGbpProfile,
  type CrmReplyTemplate,
  type CrmReviewAlertRule,
  type CrmSocialAccount,
  type SocialAccountPlatform,
  type SocialAccountStatus,
  type ReplyDraftTone,
  type ReplyRatingBand,
  type ReplyTemplateLang,
  type GbpConnectionStatus,
  type PastCampaignAudience,
  type PastCampaignStatus,
  type ReviewReminderChannel,
  type ReviewCardTheme,
  type ReputationPlatform,
  type ReputationStatus,
  type ReputationSentiment,
  type EmailAutoTrigger,
  type EmailAutoLogStatus,
  type SocialDmChannel,
  type SocialDmStatus,
  type SocialDmSender,
  type TrackingSourceChannel,
  type TrackedCallDirection,
  type TrackedCallOutcome,
  type MissedSmsTrigger,
  type MissedSmsLogStatus,
  type VoiceAgentLang,
  type VoiceCollectField,
  CRM_LIMITS,
  CALL_TRACKING_LIMITS,
  MISSED_SMS_LIMITS,
  CALL_RECORDING_LIMITS,
  SOCIAL_DM_LIMITS,
  EMAIL_AUTO_LIMITS,
  REPUTATION_LIMITS,
  REVIEW_CARD_LIMITS,
  REVIEW_CARD_THEMES,
  REVIEW_REMINDER_LIMITS,
  REVIEW_REMINDER_CHANNELS,
  PAST_CAMPAIGN_LIMITS,
  PAST_CAMPAIGN_AUDIENCES,
  PAST_CAMPAIGN_STATUSES,
  GBP_LIMITS,
  GBP_CONNECTION_STATUSES,
  REPLY_TEMPLATE_LIMITS,
  REPLY_DRAFT_TONES,
  REPLY_RATING_BANDS,
  REPLY_TEMPLATE_LANGS,
  REVIEW_ALERT_LIMITS,
  SOCIAL_ACCOUNT_LIMITS,
  SOCIAL_ACCOUNT_PLATFORMS,
  SOCIAL_ACCOUNT_STATUSES,
  TRACKING_SOURCE_CHANNELS,
  TRACKED_CALL_OUTCOMES,
  MISSED_SMS_TRIGGERS,
  MISSED_SMS_LOG_STATUSES,
  CALL_RECORDING_SENTIMENTS,
  SOCIAL_DM_CHANNELS,
  SOCIAL_DM_STATUSES,
  EMAIL_AUTO_TRIGGERS,
  EMAIL_AUTO_LOG_STATUSES,
  REPUTATION_PLATFORMS,
  REPUTATION_STATUSES,
  REPUTATION_SENTIMENTS,
  DEFAULT_ENABLED_MODULES,
  SECTION_2_SUITE_MODULES,
  VOICE_COLLECT_FIELDS,
  buildDemoSeedData,
  createDefaultSettings,
  createDefaultConfig,
  createDemoVoiceAgents,
  createDemoTrackingNumbers,
  createDemoTrackedCalls,
  createDemoMissedSmsRules,
  createDemoMissedSmsLogs,
  createDemoCallRecordings,
  createDemoSocialThreads,
  createDemoSocialMessages,
  createDemoEmailSequences,
  createDemoEmailLogs,
  createDemoReputationEntries,
  createDemoReviewCards,
  createDemoReviewReminders,
  createDemoPastReviewCampaigns,
  createDefaultGbpProfile,
  createDemoReplyTemplates,
  createDefaultReviewAlertRule,
  createDemoSocialAccounts,
  inferReputationSentiment,
  calcDocumentTotal,
  sanitizeSafeHttpUrl,
} from '../../types/crm';

function toIso(ts?: Timestamp | string | null): string {
  if (typeof ts === 'string') return ts;
  if (ts && typeof ts.toDate === 'function') return ts.toDate().toISOString();
  return new Date().toISOString();
}

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
}

export function useCrmStore(onLog?: (title: string, category: 'Plateforme') => void) {
  const { user, isAdmin } = useAuth();
  const isLive = Boolean(user);

  const [loading, setLoading] = useState(false);
  const [realtimeActive, setRealtimeActive] = useState(false);
  const [error, setError] = useState('');
  const [customers, setCustomers] = useState<CrmCustomer[]>(() => buildDemoSeedData().customers);
  const [leads, setLeads] = useState<CrmLead[]>(() => buildDemoSeedData().leads);
  const [jobs, setJobs] = useState<CrmJob[]>(() => buildDemoSeedData().jobs);
  const [team, setTeam] = useState<CrmTeamMember[]>(() => buildDemoSeedData().team);
  const [estimates, setEstimates] = useState<CrmEstimate[]>(() => buildDemoSeedData().estimates);
  const [invoices, setInvoices] = useState<CrmInvoice[]>(() => buildDemoSeedData().invoices);
  const [comms, setComms] = useState<CrmCommLog[]>(() => buildDemoSeedData().comms);
  const [reviews, setReviews] = useState<CrmReviewRequest[]>(() => buildDemoSeedData().reviews);
  const [campaigns, setCampaigns] = useState<CrmCampaign[]>(() => buildDemoSeedData().campaigns);
  const [settings, setSettings] = useState<CrmSettings>(() => createDefaultSettings());
  const [config, setConfig] = useState<CrmConfig>(() => createDefaultConfig());
  const [voiceAgents, setVoiceAgents] = useState<CrmVoiceAgent[]>(() => createDemoVoiceAgents());
  const [trackingNumbers, setTrackingNumbers] = useState<CrmTrackingNumber[]>(() => createDemoTrackingNumbers());
  const [trackedCalls, setTrackedCalls] = useState<CrmTrackedCall[]>(() => createDemoTrackedCalls());
  const [missedSmsRules, setMissedSmsRules] = useState<CrmMissedSmsRule[]>(() => createDemoMissedSmsRules());
  const [missedSmsLogs, setMissedSmsLogs] = useState<CrmMissedSmsLog[]>(() => createDemoMissedSmsLogs());
  const [callRecordings, setCallRecordings] = useState<CrmCallRecording[]>(() => createDemoCallRecordings());
  const [socialThreads, setSocialThreads] = useState<CrmSocialThread[]>(() => createDemoSocialThreads());
  const [socialMessages, setSocialMessages] = useState<Record<string, CrmSocialMessage[]>>(() => createDemoSocialMessages());
  const [emailSequences, setEmailSequences] = useState<CrmEmailSequence[]>(() => createDemoEmailSequences());
  const [emailLogs, setEmailLogs] = useState<CrmEmailLog[]>(() => createDemoEmailLogs());
  const [reputationEntries, setReputationEntries] = useState<CrmReputationEntry[]>(() => createDemoReputationEntries());
  const [reviewCards, setReviewCards] = useState<CrmReviewCard[]>(() => createDemoReviewCards());
  const [reviewReminders, setReviewReminders] = useState<CrmReviewReminder[]>(() => createDemoReviewReminders());
  const [pastReviewCampaigns, setPastReviewCampaigns] = useState<CrmPastReviewCampaign[]>(() => createDemoPastReviewCampaigns());
  const [gbpProfile, setGbpProfile] = useState<CrmGbpProfile>(() => createDefaultGbpProfile());
  const [replyTemplates, setReplyTemplates] = useState<CrmReplyTemplate[]>(() => createDemoReplyTemplates());
  const [reviewAlertRule, setReviewAlertRule] = useState<CrmReviewAlertRule>(() => createDefaultReviewAlertRule());
  const [socialAccounts, setSocialAccounts] = useState<CrmSocialAccount[]>(() => createDemoSocialAccounts());
  const [entitlements, setEntitlements] = useState<CrmEntitlements>(() => ({
    ownerId: 'demo-tenant',
    suiteEnabled: true,
    enabledSuiteModules: SECTION_2_SUITE_MODULES.map((m) => m.id),
    updatedAtIso: new Date().toISOString(),
  }));

  const loadFromFirestore = useCallback(async () => {
    if (!user) {
      const seed = buildDemoSeedData('demo-tenant');
      setCustomers(seed.customers);
      setLeads(seed.leads);
      setJobs(seed.jobs);
      setTeam(seed.team);
      setEstimates(seed.estimates);
      setInvoices(seed.invoices);
      setComms(seed.comms);
      setReviews(seed.reviews);
      setCampaigns(seed.campaigns);
      setSettings(createDefaultSettings('demo-tenant'));
      setConfig(createDefaultConfig('demo-tenant'));
      setVoiceAgents(createDemoVoiceAgents('demo-tenant'));
      setTrackingNumbers(createDemoTrackingNumbers('demo-tenant'));
      setTrackedCalls(createDemoTrackedCalls('demo-tenant'));
      setMissedSmsRules(createDemoMissedSmsRules('demo-tenant'));
      setMissedSmsLogs(createDemoMissedSmsLogs('demo-tenant'));
      setCallRecordings(createDemoCallRecordings('demo-tenant'));
      setSocialThreads(createDemoSocialThreads('demo-tenant'));
      setSocialMessages(createDemoSocialMessages('demo-tenant'));
      setEmailSequences(createDemoEmailSequences('demo-tenant'));
      setEmailLogs(createDemoEmailLogs('demo-tenant'));
      setReputationEntries(createDemoReputationEntries('demo-tenant'));
      setReviewCards(createDemoReviewCards('demo-tenant'));
      setReviewReminders(createDemoReviewReminders('demo-tenant'));
      setPastReviewCampaigns(createDemoPastReviewCampaigns('demo-tenant'));
      setGbpProfile(createDefaultGbpProfile('demo-tenant'));
      setReplyTemplates(createDemoReplyTemplates('demo-tenant'));
      setReviewAlertRule(createDefaultReviewAlertRule('demo-tenant'));
      setSocialAccounts(createDemoSocialAccounts('demo-tenant'));
      setEntitlements({
        ownerId: 'demo-tenant',
        suiteEnabled: true,
        enabledSuiteModules: SECTION_2_SUITE_MODULES.map((m) => m.id),
        updatedAtIso: new Date().toISOString(),
      });
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const mkQ = (colName: string) =>
        isAdmin
          ? query(collection(db, colName), limit(100))
          : query(collection(db, colName), where('ownerId', '==', user.uid), limit(100));

      const [cSnap, lSnap, jSnap, tSnap, eSnap, iSnap, cmSnap, rSnap, cpSnap, vaSnap, tnSnap, tcSnap, srSnap, slSnap, crSnap, dmSnap, esSnap, elSnap, repSnap, rcardSnap, rremSnap, pcampSnap, rtplSnap, saccSnap, sSnap, cfgSnap, entSnap, gbpSnap, alertSnap] = await Promise.all([
        getDocs(mkQ('crmCustomers')),
        getDocs(mkQ('crmLeads')),
        getDocs(mkQ('crmJobs')),
        getDocs(mkQ('crmTeam')),
        getDocs(mkQ('crmEstimates')),
        getDocs(mkQ('crmInvoices')),
        getDocs(mkQ('crmComms')),
        getDocs(mkQ('crmReviews')),
        getDocs(mkQ('crmCampaigns')),
        getDocs(mkQ('crmVoiceAgents')),
        getDocs(mkQ('crmTrackingNumbers')),
        getDocs(mkQ('crmTrackedCalls')),
        getDocs(mkQ('crmMissedSmsRules')),
        getDocs(mkQ('crmMissedSmsLogs')),
        getDocs(mkQ('crmCallRecordings')),
        getDocs(mkQ('crmSocialThreads')),
        getDocs(mkQ('crmEmailSequences')),
        getDocs(mkQ('crmEmailLogs')),
        getDocs(mkQ('crmReputationEntries')),
        getDocs(mkQ('crmReviewCards')),
        getDocs(mkQ('crmReviewReminders')),
        getDocs(mkQ('crmPastReviewCampaigns')),
        getDocs(mkQ('crmReplyTemplates')),
        getDocs(mkQ('crmSocialAccounts')),
        getDoc(doc(db, 'crmSettings', user.uid)),
        getDoc(doc(db, 'crmConfig', user.uid)),
        getDoc(doc(db, 'crmEntitlements', user.uid)),
        getDoc(doc(db, 'crmGbpProfiles', user.uid)),
        getDoc(doc(db, 'crmReviewAlertRules', user.uid)),
      ]);

      setCustomers(
        cSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            name: String(x.name || ''),
            phone: String(x.phone || ''),
            email: String(x.email || ''),
            street: String(x.street || ''),
            city: String(x.city || ''),
            state: String(x.state || ''),
            postalCode: String(x.postalCode || ''),
            lat: typeof x.lat === 'number' ? x.lat : undefined,
            lng: typeof x.lng === 'number' ? x.lng : undefined,
            mapsUrl: typeof x.mapsUrl === 'string' ? x.mapsUrl : '',
            website: typeof x.website === 'string' ? x.website : '',
            facebook: typeof x.facebook === 'string' ? x.facebook : '',
            instagram: typeof x.instagram === 'string' ? x.instagram : '',
            whatsapp: typeof x.whatsapp === 'string' ? x.whatsapp : '',
            status: (x.status as CrmCustomer['status']) || 'active',
            source: String(x.source || ''),
            tags: Array.isArray(x.tags) ? x.tags.map(String).slice(0, CRM_LIMITS.maxTags) : [],
            notes: String(x.notes || ''),
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setLeads(
        lSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            name: String(x.name || ''),
            phone: String(x.phone || ''),
            email: String(x.email || ''),
            source: String(x.source || ''),
            serviceNeeded: String(x.serviceNeeded || ''),
            estimatedValue: Number(x.estimatedValue) || 0,
            status: (x.status as CrmLead['status']) || 'New',
            assigneeName: String(x.assigneeName || ''),
            followUpDate: String(x.followUpDate || ''),
            notes: String(x.notes || ''),
            convertedCustomerId: x.convertedCustomerId ? String(x.convertedCustomerId) : undefined,
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setJobs(
        jSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            customerId: String(x.customerId || ''),
            customerName: String(x.customerName || ''),
            title: String(x.title || ''),
            description: String(x.description || ''),
            address: String(x.address || ''),
            technicianName: String(x.technicianName || ''),
            scheduledDate: String(x.scheduledDate || ''),
            scheduledTime: String(x.scheduledTime || '09:00'),
            durationMins: Number(x.durationMins) || 60,
            status: (x.status as CrmJob['status']) || 'Scheduled',
            laborCost: Number(x.laborCost) || 0,
            materialsCost: Number(x.materialsCost) || 0,
            notes: String(x.notes || ''),
            signedBy: String(x.signedBy || ''),
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setTeam(
        tSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            name: String(x.name || ''),
            role: (x.role as CrmTeamMember['role']) || 'Technician',
            phone: String(x.phone || ''),
            email: String(x.email || ''),
            specialty: String(x.specialty || ''),
            status: x.status === 'off' ? 'off' : 'active',
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setEstimates(
        eSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            customerId: String(x.customerId || ''),
            customerName: String(x.customerName || ''),
            number: String(x.number || 'EST-1000'),
            title: String(x.title || ''),
            lineSummary: String(x.lineSummary || ''),
            subtotal: Number(x.subtotal) || 0,
            discount: Number(x.discount) || 0,
            taxRate: Number(x.taxRate) || 0,
            total: Number(x.total) || 0,
            status: (x.status as CrmEstimate['status']) || 'Draft',
            notes: String(x.notes || ''),
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setInvoices(
        iSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            customerId: String(x.customerId || ''),
            customerName: String(x.customerName || ''),
            number: String(x.number || 'INV-2000'),
            title: String(x.title || ''),
            lineSummary: String(x.lineSummary || ''),
            subtotal: Number(x.subtotal) || 0,
            discount: Number(x.discount) || 0,
            taxRate: Number(x.taxRate) || 0,
            total: Number(x.total) || 0,
            amountPaid: Number(x.amountPaid) || 0,
            status: (x.status as CrmInvoice['status']) || 'Draft',
            dueDate: String(x.dueDate || ''),
            notes: String(x.notes || ''),
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setComms(
        cmSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            customerId: String(x.customerId || ''),
            customerName: String(x.customerName || ''),
            channel: (x.channel as CrmCommLog['channel']) || 'Call',
            direction: x.direction === 'Outbound' ? 'Outbound' : 'Inbound',
            summary: String(x.summary || ''),
            status: (x.status as CrmCommLog['status']) || 'Logged',
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setReviews(
        rSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            customerId: String(x.customerId || ''),
            customerName: String(x.customerName || ''),
            channel: (x.channel as CrmReviewRequest['channel']) || 'SMS',
            status: (x.status as CrmReviewRequest['status']) || 'Requested',
            rating: Number(x.rating) || 0,
            notes: String(x.notes || ''),
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setCampaigns(
        cpSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            title: String(x.title || ''),
            channel: (x.channel as CrmCampaign['channel']) || 'Google Post',
            scheduledDate: String(x.scheduledDate || ''),
            status: (x.status as CrmCampaign['status']) || 'Draft',
            caption: String(x.caption || ''),
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setVoiceAgents(
        vaSnap.docs.map((d) => {
          const x = d.data();
          const rawLang = String(x.language || 'fr');
          const language: VoiceAgentLang = rawLang === 'en' || rawLang === 'es' ? rawLang : 'fr';
          const collectFields = Array.isArray(x.collectFields)
            ? x.collectFields
                .map(String)
                .filter((f): f is VoiceCollectField => (VOICE_COLLECT_FIELDS as string[]).includes(f))
                .slice(0, 8)
            : [];
          const rawColor = String(x.widgetColor || '#16B8A6');
          const widgetColor = /^#[0-9a-fA-F]{6}$/.test(rawColor) ? rawColor : '#16B8A6';
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            name: String(x.name || ''),
            businessName: String(x.businessName || ''),
            language,
            voiceId: String(x.voiceId || 'claire'),
            voiceName: String(x.voiceName || 'Claire'),
            timezone: String(x.timezone || 'Europe/Paris'),
            llmModel: String(x.llmModel || 'recommended-fast'),
            initialMessage: String(x.initialMessage || ''),
            goalsMode: x.goalsMode === 'advanced' ? 'advanced' : 'basic',
            collectFields,
            knowledgeBase: String(x.knowledgeBase || ''),
            customPrompt: String(x.customPrompt || ''),
            addSummaryNote: Boolean(x.addSummaryNote ?? true),
            notifyEmail: Boolean(x.notifyEmail ?? true),
            triggerWorkflow: Boolean(x.triggerWorkflow ?? false),
            phoneNumber: String(x.phoneNumber || ''),
            backupEnabled: Boolean(x.backupEnabled ?? true),
            workingHoursEnabled: Boolean(x.workingHoursEnabled ?? false),
            workingHours: String(x.workingHours || ''),
            status: x.status === 'active' ? 'active' : 'draft',
            widgetEnabled: Boolean(x.widgetEnabled ?? true),
            widgetTitle: String(x.widgetTitle || ''),
            widgetGreeting: String(x.widgetGreeting || ''),
            widgetPosition:
              x.widgetPosition === 'top-right' || x.widgetPosition === 'bottom-left'
                ? x.widgetPosition
                : 'bottom-right',
            widgetColor,
            widgetMode: x.widgetMode === 'voice' ? 'voice' : 'voice-chat',
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setTrackingNumbers(
        tnSnap.docs.map((d) => {
          const x = d.data();
          const rawChannel = String(x.sourceChannel || 'direct');
          const sourceChannel: TrackingSourceChannel = (TRACKING_SOURCE_CHANNELS as string[]).includes(rawChannel)
            ? (rawChannel as TrackingSourceChannel)
            : 'direct';
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            label: String(x.label || ''),
            phoneNumber: String(x.phoneNumber || ''),
            forwardTo: String(x.forwardTo || ''),
            sourceChannel,
            active: Boolean(x.active ?? true),
            whisperText: String(x.whisperText || ''),
            recordCalls: Boolean(x.recordCalls ?? false),
            smsAutoReply: Boolean(x.smsAutoReply ?? true),
            notes: String(x.notes || ''),
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setTrackedCalls(
        tcSnap.docs
          .map((d) => {
            const x = d.data();
            const rawChannel = String(x.sourceChannel || 'direct');
            const sourceChannel: TrackingSourceChannel = (TRACKING_SOURCE_CHANNELS as string[]).includes(rawChannel)
              ? (rawChannel as TrackingSourceChannel)
              : 'direct';
            const rawOutcome = String(x.outcome || 'answered');
            const outcome: TrackedCallOutcome = (TRACKED_CALL_OUTCOMES as string[]).includes(rawOutcome)
              ? (rawOutcome as TrackedCallOutcome)
              : 'answered';
            return {
              id: d.id,
              ownerId: String(x.ownerId || user.uid),
              trackingNumberId: String(x.trackingNumberId || ''),
              trackingNumberLabel: String(x.trackingNumberLabel || ''),
              sourceChannel,
              callerName: String(x.callerName || ''),
              callerPhone: String(x.callerPhone || ''),
              direction: x.direction === 'outbound' ? ('outbound' as const) : ('inbound' as const),
              outcome,
              durationSec: Math.max(0, Number(x.durationSec) || 0),
              smsTextBackSent: Boolean(x.smsTextBackSent),
              needsFollowUp: Boolean(x.needsFollowUp),
              summary: String(x.summary || ''),
              ...(x.customerId ? { customerId: String(x.customerId) } : {}),
              calledAtIso: typeof x.calledAtIso === 'string' && x.calledAtIso ? x.calledAtIso : toIso(x.createdAt),
              createdAtIso: toIso(x.createdAt),
              updatedAtIso: toIso(x.updatedAt),
            };
          })
          .sort((a, b) => b.calledAtIso.localeCompare(a.calledAtIso)),
      );

      setMissedSmsRules(
        srSnap.docs.map((d) => {
          const x = d.data();
          const rawTrigger = String(x.trigger || 'during-hours');
          const trigger: MissedSmsTrigger = (MISSED_SMS_TRIGGERS as string[]).includes(rawTrigger)
            ? (rawTrigger as MissedSmsTrigger)
            : 'during-hours';
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            name: String(x.name || ''),
            trigger,
            delaySeconds: Math.max(0, Number(x.delaySeconds) || 0),
            messageTemplate: String(x.messageTemplate || ''),
            includeBookingLink: Boolean(x.includeBookingLink ?? false),
            bookingUrl: typeof x.bookingUrl === 'string' ? x.bookingUrl : '',
            active: Boolean(x.active ?? true),
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setMissedSmsLogs(
        slSnap.docs
          .map((d) => {
            const x = d.data();
            const rawTrigger = String(x.trigger || 'during-hours');
            const trigger: MissedSmsTrigger = (MISSED_SMS_TRIGGERS as string[]).includes(rawTrigger)
              ? (rawTrigger as MissedSmsTrigger)
              : 'during-hours';
            const rawStatus = String(x.status || 'sent');
            const status: MissedSmsLogStatus = (MISSED_SMS_LOG_STATUSES as string[]).includes(rawStatus)
              ? (rawStatus as MissedSmsLogStatus)
              : 'sent';
            return {
              id: d.id,
              ownerId: String(x.ownerId || user.uid),
              ruleId: String(x.ruleId || ''),
              ruleName: String(x.ruleName || ''),
              trigger,
              callerName: String(x.callerName || ''),
              callerPhone: String(x.callerPhone || ''),
              messageSent: String(x.messageSent || ''),
              replyText: String(x.replyText || ''),
              status,
              delaySeconds: Math.max(0, Number(x.delaySeconds) || 0),
              ...(x.customerId ? { customerId: String(x.customerId) } : {}),
              sentAtIso: typeof x.sentAtIso === 'string' && x.sentAtIso ? x.sentAtIso : toIso(x.createdAt),
              createdAtIso: toIso(x.createdAt),
              updatedAtIso: toIso(x.updatedAt),
            };
          })
          .sort((a, b) => b.sentAtIso.localeCompare(a.sentAtIso)),
      );

      setCallRecordings(
        crSnap.docs
          .map((d) => {
            const x = d.data();
            const rawDir = String(x.direction || 'inbound');
            const direction: TrackedCallDirection = rawDir === 'outbound' ? 'outbound' : 'inbound';
            const rawChannel = String(x.sourceChannel || 'direct');
            const sourceChannel: TrackingSourceChannel = (TRACKING_SOURCE_CHANNELS as string[]).includes(rawChannel)
              ? (rawChannel as TrackingSourceChannel)
              : 'direct';
            const rawSentiment = String(x.sentiment || 'neutral');
            const sentiment: CallRecordingSentiment = (CALL_RECORDING_SENTIMENTS as string[]).includes(rawSentiment)
              ? (rawSentiment as CallRecordingSentiment)
              : 'neutral';
            return {
              id: d.id,
              ownerId: String(x.ownerId || user.uid),
              callerName: String(x.callerName || ''),
              callerPhone: String(x.callerPhone || ''),
              direction,
              sourceChannel,
              durationSec: Math.max(0, Math.min(CALL_RECORDING_LIMITS.maxDurationSec, Number(x.durationSec) || 0)),
              consentRecorded: Boolean(x.consentRecorded ?? false),
              sentiment,
              summary: String(x.summary || ''),
              transcript: String(x.transcript || ''),
              actionItems: Array.isArray(x.actionItems)
                ? x.actionItems.map((s) => clampText(String(s || ''), 160)).filter(Boolean).slice(0, CALL_RECORDING_LIMITS.maxActionItems)
                : [],
              tags: Array.isArray(x.tags)
                ? x.tags.map((s) => clampText(String(s || ''), 40)).filter(Boolean).slice(0, CALL_RECORDING_LIMITS.maxTags)
                : [],
              reviewed: Boolean(x.reviewed ?? false),
              ...(x.customerId ? { customerId: String(x.customerId) } : {}),
              recordedAtIso: typeof x.recordedAtIso === 'string' && x.recordedAtIso ? x.recordedAtIso : toIso(x.createdAt),
              createdAtIso: toIso(x.createdAt),
              updatedAtIso: toIso(x.updatedAt),
            };
          })
          .sort((a, b) => b.recordedAtIso.localeCompare(a.recordedAtIso)),
      );

      setSocialThreads(
        dmSnap.docs
          .map((d) => {
            const x = d.data();
            const rawCh = String(x.channel || 'instagram');
            const channel: SocialDmChannel = (SOCIAL_DM_CHANNELS as string[]).includes(rawCh)
              ? (rawCh as SocialDmChannel)
              : 'instagram';
            const rawSt = String(x.status || 'open');
            const status: SocialDmStatus = (SOCIAL_DM_STATUSES as string[]).includes(rawSt)
              ? (rawSt as SocialDmStatus)
              : 'open';
            return {
              id: d.id,
              ownerId: String(x.ownerId || user.uid),
              channel,
              contactName: String(x.contactName || ''),
              contactHandle: String(x.contactHandle || ''),
              ...(x.contactPhone ? { contactPhone: String(x.contactPhone) } : {}),
              status,
              unreadCount: Math.max(0, Math.min(SOCIAL_DM_LIMITS.maxUnread, Number(x.unreadCount) || 0)),
              lastMessagePreview: String(x.lastMessagePreview || ''),
              lastMessageAtIso: typeof x.lastMessageAtIso === 'string' && x.lastMessageAtIso ? x.lastMessageAtIso : toIso(x.updatedAt),
              tags: Array.isArray(x.tags)
                ? x.tags.map((s) => clampText(String(s || ''), SOCIAL_DM_LIMITS.tagLen)).filter(Boolean).slice(0, SOCIAL_DM_LIMITS.maxTags)
                : [],
              ...(x.customerId ? { customerId: String(x.customerId) } : {}),
              ...(x.assignedTo ? { assignedTo: String(x.assignedTo) } : {}),
              createdAtIso: toIso(x.createdAt),
              updatedAtIso: toIso(x.updatedAt),
            };
          })
          .sort((a, b) => b.lastMessageAtIso.localeCompare(a.lastMessageAtIso)),
      );
      setSocialMessages({});

      setEmailSequences(
        esSnap.docs.map((d) => {
          const x = d.data();
          const rawTrigger = String(x.trigger || 'welcome');
          const trigger: EmailAutoTrigger = (EMAIL_AUTO_TRIGGERS as string[]).includes(rawTrigger)
            ? (rawTrigger as EmailAutoTrigger)
            : 'welcome';
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            name: String(x.name || ''),
            trigger,
            delayHours: Math.max(0, Math.min(EMAIL_AUTO_LIMITS.maxDelayHours, Number(x.delayHours) || 0)),
            subject: String(x.subject || ''),
            bodyTemplate: String(x.bodyTemplate || ''),
            includeReviewLink: Boolean(x.includeReviewLink ?? false),
            active: Boolean(x.active ?? true),
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setEmailLogs(
        elSnap.docs
          .map((d) => {
            const x = d.data();
            const rawTrigger = String(x.trigger || 'welcome');
            const trigger: EmailAutoTrigger = (EMAIL_AUTO_TRIGGERS as string[]).includes(rawTrigger)
              ? (rawTrigger as EmailAutoTrigger)
              : 'welcome';
            const rawStatus = String(x.status || 'sent');
            const status: EmailAutoLogStatus = (EMAIL_AUTO_LOG_STATUSES as string[]).includes(rawStatus)
              ? (rawStatus as EmailAutoLogStatus)
              : 'sent';
            return {
              id: d.id,
              ownerId: String(x.ownerId || user.uid),
              sequenceId: String(x.sequenceId || ''),
              sequenceName: String(x.sequenceName || ''),
              trigger,
              recipientName: String(x.recipientName || ''),
              recipientEmail: String(x.recipientEmail || ''),
              subject: String(x.subject || ''),
              bodySent: String(x.bodySent || ''),
              status,
              ...(x.customerId ? { customerId: String(x.customerId) } : {}),
              sentAtIso: typeof x.sentAtIso === 'string' && x.sentAtIso ? x.sentAtIso : toIso(x.createdAt),
              createdAtIso: toIso(x.createdAt),
              updatedAtIso: toIso(x.updatedAt),
            };
          })
          .sort((a, b) => b.sentAtIso.localeCompare(a.sentAtIso)),
      );

      setReputationEntries(
        repSnap.docs
          .map((d) => {
            const x = d.data();
            const rawPlat = String(x.platform || 'google');
            const platform: ReputationPlatform = (REPUTATION_PLATFORMS as string[]).includes(rawPlat)
              ? (rawPlat as ReputationPlatform)
              : 'google';
            const rawStatus = String(x.status || 'pending');
            const status: ReputationStatus = (REPUTATION_STATUSES as string[]).includes(rawStatus)
              ? (rawStatus as ReputationStatus)
              : 'pending';
            const rating = Math.max(1, Math.min(5, Math.round(Number(x.rating) || 5)));
            const rawSent = String(x.sentiment || '');
            const sentiment: ReputationSentiment = (REPUTATION_SENTIMENTS as string[]).includes(rawSent)
              ? (rawSent as ReputationSentiment)
              : inferReputationSentiment(rating);
            return {
              id: d.id,
              ownerId: String(x.ownerId || user.uid),
              platform,
              authorName: String(x.authorName || ''),
              rating,
              comment: String(x.comment || ''),
              replyText: String(x.replyText || ''),
              status,
              sentiment,
              verified: Boolean(x.verified ?? false),
              ...(x.customerId ? { customerId: String(x.customerId) } : {}),
              reviewedAtIso: typeof x.reviewedAtIso === 'string' && x.reviewedAtIso ? x.reviewedAtIso : toIso(x.createdAt),
              createdAtIso: toIso(x.createdAt),
              updatedAtIso: toIso(x.updatedAt),
            };
          })
          .sort((a, b) => b.reviewedAtIso.localeCompare(a.reviewedAtIso)),
      );

      setReviewCards(
        rcardSnap.docs
          .map((d) => {
            const x = d.data();
            const rawTheme = String(x.theme || 'light');
            const theme: ReviewCardTheme = (REVIEW_CARD_THEMES as string[]).includes(rawTheme)
              ? (rawTheme as ReviewCardTheme)
              : 'light';
            const rawHex = String(x.accentColor || '#16B8A6');
            const accentColor = /^#[0-9a-fA-F]{6}$/.test(rawHex) ? rawHex : '#16B8A6';
            return {
              id: d.id,
              ownerId: String(x.ownerId || user.uid),
              name: String(x.name || ''),
              headline: String(x.headline || ''),
              message: String(x.message || ''),
              ctaLabel: String(x.ctaLabel || ''),
              accentColor,
              theme,
              showStars: Boolean(x.showStars ?? true),
              showPhone: Boolean(x.showPhone ?? true),
              showWebsite: Boolean(x.showWebsite ?? true),
              logoUrl: sanitizeSafeHttpUrl(String(x.logoUrl || '')),
              reviewUrl: sanitizeSafeHttpUrl(String(x.reviewUrl || '')),
              createdAtIso: toIso(x.createdAt),
              updatedAtIso: toIso(x.updatedAt),
            };
          })
          .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso)),
      );

      setReviewReminders(
        rremSnap.docs
          .map((d) => {
            const x = d.data();
            const rawCh = String(x.channel || 'sms');
            const channel: ReviewReminderChannel = (REVIEW_REMINDER_CHANNELS as string[]).includes(rawCh)
              ? (rawCh as ReviewReminderChannel)
              : 'sms';
            return {
              id: d.id,
              ownerId: String(x.ownerId || user.uid),
              name: String(x.name || ''),
              channel,
              delayDays: Math.max(1, Math.min(30, Math.round(Number(x.delayDays) || 3))),
              maxAttempts: Math.max(1, Math.min(5, Math.round(Number(x.maxAttempts) || 2))),
              stopOnClick: Boolean(x.stopOnClick ?? true),
              stopOnReview: Boolean(x.stopOnReview ?? true),
              quietHours: String(x.quietHours || ''),
              messageTemplate: String(x.messageTemplate || ''),
              active: Boolean(x.active ?? true),
              createdAtIso: toIso(x.createdAt),
              updatedAtIso: toIso(x.updatedAt),
            };
          })
          .sort((a, b) => a.delayDays - b.delayDays),
      );

      setPastReviewCampaigns(
        pcampSnap.docs
          .map((d) => {
            const x = d.data();
            const rawCh = String(x.channel || 'sms');
            const channel: ReviewReminderChannel = (REVIEW_REMINDER_CHANNELS as string[]).includes(rawCh)
              ? (rawCh as ReviewReminderChannel)
              : 'sms';
            const rawAud = String(x.audienceFilter || 'all_unreviewed');
            const audienceFilter: PastCampaignAudience = (PAST_CAMPAIGN_AUDIENCES as string[]).includes(rawAud)
              ? (rawAud as PastCampaignAudience)
              : 'all_unreviewed';
            const rawSt = String(x.status || 'draft');
            const status: PastCampaignStatus = (PAST_CAMPAIGN_STATUSES as string[]).includes(rawSt)
              ? (rawSt as PastCampaignStatus)
              : 'draft';
            return {
              id: d.id,
              ownerId: String(x.ownerId || user.uid),
              name: String(x.name || ''),
              channel,
              audienceFilter,
              batchSizePerDay: Math.max(1, Math.min(100, Math.round(Number(x.batchSizePerDay) || 15))),
              status,
              messageTemplate: String(x.messageTemplate || ''),
              invitedCount: Math.max(0, Math.min(10000, Math.round(Number(x.invitedCount) || 0))),
              convertedCount: Math.max(0, Math.min(10000, Math.round(Number(x.convertedCount) || 0))),
              createdAtIso: toIso(x.createdAt),
              updatedAtIso: toIso(x.updatedAt),
            };
          })
          .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso)),
      );

      setReplyTemplates(
        rtplSnap.docs
          .map((d) => {
            const x = d.data();
            const rawTone = String(x.tone || 'warm');
            const tone: ReplyDraftTone = (REPLY_DRAFT_TONES as string[]).includes(rawTone)
              ? (rawTone as ReplyDraftTone)
              : 'warm';
            const rawLang = String(x.language || 'fr');
            const language: ReplyTemplateLang = (REPLY_TEMPLATE_LANGS as string[]).includes(rawLang)
              ? (rawLang as ReplyTemplateLang)
              : 'fr';
            const rawBand = String(x.ratingBand || 'high');
            const ratingBand: ReplyRatingBand = (REPLY_RATING_BANDS as string[]).includes(rawBand)
              ? (rawBand as ReplyRatingBand)
              : 'high';
            return {
              id: d.id,
              ownerId: String(x.ownerId || user.uid),
              name: String(x.name || ''),
              tone,
              language,
              ratingBand,
              body: String(x.body || ''),
              signature: String(x.signature || ''),
              createdAtIso: toIso(x.createdAt),
              updatedAtIso: toIso(x.updatedAt),
            };
          })
          .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso)),
      );

      setSocialAccounts(
        saccSnap.docs
          .map((d) => {
            const x = d.data();
            const rawPlat = String(x.platform || 'google');
            const platform: SocialAccountPlatform = (SOCIAL_ACCOUNT_PLATFORMS as string[]).includes(rawPlat)
              ? (rawPlat as SocialAccountPlatform)
              : 'google';
            const rawSt = String(x.status || 'not_connected');
            const status: SocialAccountStatus = (SOCIAL_ACCOUNT_STATUSES as string[]).includes(rawSt)
              ? (rawSt as SocialAccountStatus)
              : 'not_connected';
            return {
              id: d.id,
              ownerId: String(x.ownerId || user.uid),
              platform,
              displayName: String(x.displayName || ''),
              handle: String(x.handle || ''),
              profileUrl: sanitizeSafeHttpUrl(String(x.profileUrl || '')),
              status,
              postsPerWeekTarget: Math.max(0, Math.min(21, Math.round(Number(x.postsPerWeekTarget) || 0))),
              autoCrosspostEnabled: Boolean(x.autoCrosspostEnabled),
              notes: String(x.notes || ''),
              createdAtIso: toIso(x.createdAt),
              updatedAtIso: toIso(x.updatedAt),
            };
          })
          .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso)),
      );

      if (sSnap.exists()) {
        const s = sSnap.data();
        setSettings({
          ownerId: user.uid,
          companyName: String(s.companyName || 'Northside Home Services'),
          phone: String(s.phone || ''),
          email: String(s.email || ''),
          address: String(s.address || ''),
          city: String(s.city || ''),
          state: String(s.state || ''),
          postalCode: String(s.postalCode || ''),
          timezone: String(s.timezone || 'America/Chicago'),
          currency: (s.currency as CrmSettings['currency']) || 'USD',
          taxRate: typeof s.taxRate === 'number' ? s.taxRate : 8.25,
          enabledModules: Array.isArray(s.enabledModules)
            ? s.enabledModules.map(String).slice(0, CRM_LIMITS.maxModules)
            : [...DEFAULT_ENABLED_MODULES],
          updatedAtIso: toIso(s.updatedAt),
        });
      } else {
        setSettings(createDefaultSettings(user.uid));
      }

      if (cfgSnap.exists()) {
        const cfg = cfgSnap.data();
        setConfig({
          ownerId: user.uid,
          automations: Array.isArray(cfg.automations) ? cfg.automations.map(String).slice(0, 20) : [],
          receptionistEnabled: Boolean(cfg.receptionistEnabled),
          receptionistGreeting: String(cfg.receptionistGreeting || ''),
          receptionistHours: String(cfg.receptionistHours || ''),
          receptionistForwardPhone: String(cfg.receptionistForwardPhone || ''),
          receptionistFaq: String(cfg.receptionistFaq || ''),
          googleReviewUrl: String(cfg.googleReviewUrl || ''),
          updatedAtIso: toIso(cfg.updatedAt),
        });
      } else {
        setConfig(createDefaultConfig(user.uid));
      }

      if (entSnap.exists()) {
        const ent = entSnap.data();
        setEntitlements({
          ownerId: user.uid,
          suiteEnabled: Boolean(ent.suiteEnabled),
          enabledSuiteModules: Array.isArray(ent.enabledSuiteModules)
            ? ent.enabledSuiteModules.map(String).slice(0, 20)
            : [],
          updatedAtIso: toIso(ent.updatedAt),
        });
      } else {
        // Default: Admin gets full preview; regular clients get Core Section 1 ONLY until Admin activates Section 2!
        setEntitlements({
          ownerId: user.uid,
          suiteEnabled: Boolean(isAdmin),
          enabledSuiteModules: isAdmin ? SECTION_2_SUITE_MODULES.map((m) => m.id) : [],
          updatedAtIso: new Date().toISOString(),
        });
      }

      if (gbpSnap.exists()) {
        const g = gbpSnap.data();
        const rawSt = String(g.connectionStatus || 'not_connected');
        const connectionStatus: GbpConnectionStatus = (GBP_CONNECTION_STATUSES as string[]).includes(rawSt)
          ? (rawSt as GbpConnectionStatus)
          : 'not_connected';
        setGbpProfile({
          ownerId: user.uid,
          businessName: String(g.businessName || ''),
          primaryCategory: String(g.primaryCategory || ''),
          phone: String(g.phone || ''),
          websiteUrl: sanitizeSafeHttpUrl(String(g.websiteUrl || '')),
          reviewUrl: sanitizeSafeHttpUrl(String(g.reviewUrl || '')),
          mapsUrl: sanitizeSafeHttpUrl(String(g.mapsUrl || '')),
          address: String(g.address || ''),
          openingHours: String(g.openingHours || ''),
          description: String(g.description || ''),
          connectionStatus,
          syncReviewsEnabled: Boolean(g.syncReviewsEnabled ?? true),
          syncPostsEnabled: Boolean(g.syncPostsEnabled ?? true),
          syncQaEnabled: Boolean(g.syncQaEnabled ?? false),
          syncHoursEnabled: Boolean(g.syncHoursEnabled ?? true),
          updatedAtIso: toIso(g.updatedAt),
        });
      } else {
        setGbpProfile(createDefaultGbpProfile(user.uid));
      }

      if (alertSnap.exists()) {
        const a = alertSnap.data();
        setReviewAlertRule({
          ownerId: user.uid,
          alertLowRatingEnabled: Boolean(a.alertLowRatingEnabled ?? true),
          lowRatingThreshold: Math.max(1, Math.min(4, Math.round(Number(a.lowRatingThreshold) || 3))),
          alertNewReviewEnabled: Boolean(a.alertNewReviewEnabled ?? true),
          alertUnrepliedHours: Math.max(4, Math.min(168, Math.round(Number(a.alertUnrepliedHours) || 24))),
          alertMissedCallEnabled: Boolean(a.alertMissedCallEnabled ?? true),
          notifyEmail: Boolean(a.notifyEmail ?? true),
          notifySms: Boolean(a.notifySms ?? false),
          notifyInApp: Boolean(a.notifyInApp ?? true),
          recipientEmail: String(a.recipientEmail || ''),
          recipientPhone: String(a.recipientPhone || ''),
          quietHoursStart: String(a.quietHoursStart || '21:00'),
          quietHoursEnd: String(a.quietHoursEnd || '08:00'),
          weeklyDigestEnabled: Boolean(a.weeklyDigestEnabled ?? true),
          updatedAtIso: toIso(a.updatedAt),
        });
      } else {
        setReviewAlertRule(createDefaultReviewAlertRule(user.uid));
      }
    } catch (err) {
      setError('Could not load CRM data from Firestore. Verify permissions and connection.');
      handleFirestoreError(err, OperationType.LIST, 'crmCustomers');
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    void loadFromFirestore();
  }, [loadFromFirestore]);

  // Real-time automatic sync across phone, tablet, and desktop (auth-gated, bounded limit(100), clean unsubscribe)
  const uid = user?.uid || '';
  useEffect(() => {
    if (!uid) {
      setRealtimeActive(false);
      return;
    }

    const mkQ = (colName: string) =>
      isAdmin
        ? query(collection(db, colName), limit(100))
        : query(collection(db, colName), where('ownerId', '==', uid), limit(100));

    const onErr = (path: string) => (err: unknown) => {
      setRealtimeActive(false);
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch {
        // Diagnostics logged without crashing the UI
      }
    };

    const unsubs: Array<() => void> = [];

    unsubs.push(
      onSnapshot(
        mkQ('crmCustomers'),
        (snap) => {
          setRealtimeActive(true);
          setCustomers(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                name: String(x.name || ''),
                phone: String(x.phone || ''),
                email: String(x.email || ''),
                street: String(x.street || ''),
                city: String(x.city || ''),
                state: String(x.state || ''),
                postalCode: String(x.postalCode || ''),
                lat: typeof x.lat === 'number' ? x.lat : undefined,
                lng: typeof x.lng === 'number' ? x.lng : undefined,
                mapsUrl: typeof x.mapsUrl === 'string' ? x.mapsUrl : '',
                website: typeof x.website === 'string' ? x.website : '',
                facebook: typeof x.facebook === 'string' ? x.facebook : '',
                instagram: typeof x.instagram === 'string' ? x.instagram : '',
                whatsapp: typeof x.whatsapp === 'string' ? x.whatsapp : '',
                status: (x.status as CrmCustomer['status']) || 'active',
                source: String(x.source || ''),
                tags: Array.isArray(x.tags) ? x.tags.map(String).slice(0, CRM_LIMITS.maxTags) : [],
                notes: String(x.notes || ''),
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmCustomers'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmLeads'),
        (snap) => {
          setLeads(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                name: String(x.name || ''),
                phone: String(x.phone || ''),
                email: String(x.email || ''),
                source: String(x.source || ''),
                serviceNeeded: String(x.serviceNeeded || ''),
                estimatedValue: Number(x.estimatedValue) || 0,
                status: (x.status as CrmLead['status']) || 'New',
                assigneeName: String(x.assigneeName || ''),
                followUpDate: String(x.followUpDate || ''),
                notes: String(x.notes || ''),
                convertedCustomerId: x.convertedCustomerId ? String(x.convertedCustomerId) : undefined,
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmLeads'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmJobs'),
        (snap) => {
          setJobs(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                customerId: String(x.customerId || ''),
                customerName: String(x.customerName || ''),
                title: String(x.title || ''),
                description: String(x.description || ''),
                address: String(x.address || ''),
                technicianName: String(x.technicianName || ''),
                scheduledDate: String(x.scheduledDate || ''),
                scheduledTime: String(x.scheduledTime || '09:00'),
                durationMins: Number(x.durationMins) || 60,
                status: (x.status as CrmJob['status']) || 'Scheduled',
                laborCost: Number(x.laborCost) || 0,
                materialsCost: Number(x.materialsCost) || 0,
                notes: String(x.notes || ''),
                signedBy: String(x.signedBy || ''),
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmJobs'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmTeam'),
        (snap) => {
          setTeam(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                name: String(x.name || ''),
                role: (x.role as CrmTeamMember['role']) || 'Technician',
                phone: String(x.phone || ''),
                email: String(x.email || ''),
                specialty: String(x.specialty || ''),
                status: x.status === 'off' ? 'off' : 'active',
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmTeam'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmEstimates'),
        (snap) => {
          setEstimates(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                customerId: String(x.customerId || ''),
                customerName: String(x.customerName || ''),
                number: String(x.number || 'EST-1000'),
                title: String(x.title || ''),
                lineSummary: String(x.lineSummary || ''),
                subtotal: Number(x.subtotal) || 0,
                discount: Number(x.discount) || 0,
                taxRate: Number(x.taxRate) || 0,
                total: Number(x.total) || 0,
                status: (x.status as CrmEstimate['status']) || 'Draft',
                notes: String(x.notes || ''),
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmEstimates'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmInvoices'),
        (snap) => {
          setInvoices(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                customerId: String(x.customerId || ''),
                customerName: String(x.customerName || ''),
                number: String(x.number || 'INV-2000'),
                title: String(x.title || ''),
                lineSummary: String(x.lineSummary || ''),
                subtotal: Number(x.subtotal) || 0,
                discount: Number(x.discount) || 0,
                taxRate: Number(x.taxRate) || 0,
                total: Number(x.total) || 0,
                amountPaid: Number(x.amountPaid) || 0,
                status: (x.status as CrmInvoice['status']) || 'Draft',
                dueDate: String(x.dueDate || ''),
                notes: String(x.notes || ''),
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmInvoices'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmComms'),
        (snap) => {
          setComms(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                customerId: String(x.customerId || ''),
                customerName: String(x.customerName || ''),
                channel: (x.channel as CrmCommLog['channel']) || 'Call',
                direction: x.direction === 'Outbound' ? 'Outbound' : 'Inbound',
                summary: String(x.summary || ''),
                status: (x.status as CrmCommLog['status']) || 'Logged',
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmComms'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmReviews'),
        (snap) => {
          setReviews(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                customerId: String(x.customerId || ''),
                customerName: String(x.customerName || ''),
                channel: (x.channel as CrmReviewRequest['channel']) || 'SMS',
                status: (x.status as CrmReviewRequest['status']) || 'Requested',
                rating: Number(x.rating) || 0,
                notes: String(x.notes || ''),
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmReviews'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmCampaigns'),
        (snap) => {
          setCampaigns(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                title: String(x.title || ''),
                channel: (x.channel as CrmCampaign['channel']) || 'Google Post',
                scheduledDate: String(x.scheduledDate || ''),
                status: (x.status as CrmCampaign['status']) || 'Draft',
                caption: String(x.caption || ''),
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmCampaigns'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmVoiceAgents'),
        (snap) => {
          setVoiceAgents(
            snap.docs.map((d) => {
              const x = d.data();
              const rawLang = String(x.language || 'fr');
              const language: VoiceAgentLang = rawLang === 'en' || rawLang === 'es' ? rawLang : 'fr';
              const collectFields = Array.isArray(x.collectFields)
                ? x.collectFields
                    .map(String)
                    .filter((f): f is VoiceCollectField => (VOICE_COLLECT_FIELDS as string[]).includes(f))
                    .slice(0, 8)
                : [];
              const rawColor = String(x.widgetColor || '#16B8A6');
              const widgetColor = /^#[0-9a-fA-F]{6}$/.test(rawColor) ? rawColor : '#16B8A6';
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                name: String(x.name || ''),
                businessName: String(x.businessName || ''),
                language,
                voiceId: String(x.voiceId || 'claire'),
                voiceName: String(x.voiceName || 'Claire'),
                timezone: String(x.timezone || 'Europe/Paris'),
                llmModel: String(x.llmModel || 'recommended-fast'),
                initialMessage: String(x.initialMessage || ''),
                goalsMode: x.goalsMode === 'advanced' ? 'advanced' : 'basic',
                collectFields,
                knowledgeBase: String(x.knowledgeBase || ''),
                customPrompt: String(x.customPrompt || ''),
                addSummaryNote: Boolean(x.addSummaryNote ?? true),
                notifyEmail: Boolean(x.notifyEmail ?? true),
                triggerWorkflow: Boolean(x.triggerWorkflow ?? false),
                phoneNumber: String(x.phoneNumber || ''),
                backupEnabled: Boolean(x.backupEnabled ?? true),
                workingHoursEnabled: Boolean(x.workingHoursEnabled ?? false),
                workingHours: String(x.workingHours || ''),
                status: x.status === 'active' ? 'active' : 'draft',
                widgetEnabled: Boolean(x.widgetEnabled ?? true),
                widgetTitle: String(x.widgetTitle || ''),
                widgetGreeting: String(x.widgetGreeting || ''),
                widgetPosition:
                  x.widgetPosition === 'top-right' || x.widgetPosition === 'bottom-left'
                    ? x.widgetPosition
                    : 'bottom-right',
                widgetColor,
                widgetMode: x.widgetMode === 'voice' ? 'voice' : 'voice-chat',
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmVoiceAgents'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmTrackingNumbers'),
        (snap) => {
          setTrackingNumbers(
            snap.docs.map((d) => {
              const x = d.data();
              const rawChannel = String(x.sourceChannel || 'direct');
              const sourceChannel: TrackingSourceChannel = (TRACKING_SOURCE_CHANNELS as string[]).includes(rawChannel)
                ? (rawChannel as TrackingSourceChannel)
                : 'direct';
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                label: String(x.label || ''),
                phoneNumber: String(x.phoneNumber || ''),
                forwardTo: String(x.forwardTo || ''),
                sourceChannel,
                active: Boolean(x.active ?? true),
                whisperText: String(x.whisperText || ''),
                recordCalls: Boolean(x.recordCalls ?? false),
                smsAutoReply: Boolean(x.smsAutoReply ?? true),
                notes: String(x.notes || ''),
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmTrackingNumbers'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmTrackedCalls'),
        (snap) => {
          setTrackedCalls(
            snap.docs
              .map((d) => {
                const x = d.data();
                const rawChannel = String(x.sourceChannel || 'direct');
                const sourceChannel: TrackingSourceChannel = (TRACKING_SOURCE_CHANNELS as string[]).includes(rawChannel)
                  ? (rawChannel as TrackingSourceChannel)
                  : 'direct';
                const rawOutcome = String(x.outcome || 'answered');
                const outcome: TrackedCallOutcome = (TRACKED_CALL_OUTCOMES as string[]).includes(rawOutcome)
                  ? (rawOutcome as TrackedCallOutcome)
                  : 'answered';
                return {
                  id: d.id,
                  ownerId: String(x.ownerId || uid),
                  trackingNumberId: String(x.trackingNumberId || ''),
                  trackingNumberLabel: String(x.trackingNumberLabel || ''),
                  sourceChannel,
                  callerName: String(x.callerName || ''),
                  callerPhone: String(x.callerPhone || ''),
                  direction: x.direction === 'outbound' ? ('outbound' as const) : ('inbound' as const),
                  outcome,
                  durationSec: Math.max(0, Number(x.durationSec) || 0),
                  smsTextBackSent: Boolean(x.smsTextBackSent),
                  needsFollowUp: Boolean(x.needsFollowUp),
                  summary: String(x.summary || ''),
                  ...(x.customerId ? { customerId: String(x.customerId) } : {}),
                  calledAtIso: typeof x.calledAtIso === 'string' && x.calledAtIso ? x.calledAtIso : toIso(x.createdAt),
                  createdAtIso: toIso(x.createdAt),
                  updatedAtIso: toIso(x.updatedAt),
                };
              })
              .sort((a, b) => b.calledAtIso.localeCompare(a.calledAtIso)),
          );
        },
        onErr('crmTrackedCalls'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmMissedSmsRules'),
        (snap) => {
          setMissedSmsRules(
            snap.docs.map((d) => {
              const x = d.data();
              const rawTrigger = String(x.trigger || 'during-hours');
              const trigger: MissedSmsTrigger = (MISSED_SMS_TRIGGERS as string[]).includes(rawTrigger)
                ? (rawTrigger as MissedSmsTrigger)
                : 'during-hours';
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                name: String(x.name || ''),
                trigger,
                delaySeconds: Math.max(0, Number(x.delaySeconds) || 0),
                messageTemplate: String(x.messageTemplate || ''),
                includeBookingLink: Boolean(x.includeBookingLink ?? false),
                bookingUrl: typeof x.bookingUrl === 'string' ? x.bookingUrl : '',
                active: Boolean(x.active ?? true),
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmMissedSmsRules'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmMissedSmsLogs'),
        (snap) => {
          setMissedSmsLogs(
            snap.docs
              .map((d) => {
                const x = d.data();
                const rawTrigger = String(x.trigger || 'during-hours');
                const trigger: MissedSmsTrigger = (MISSED_SMS_TRIGGERS as string[]).includes(rawTrigger)
                  ? (rawTrigger as MissedSmsTrigger)
                  : 'during-hours';
                const rawStatus = String(x.status || 'sent');
                const status: MissedSmsLogStatus = (MISSED_SMS_LOG_STATUSES as string[]).includes(rawStatus)
                  ? (rawStatus as MissedSmsLogStatus)
                  : 'sent';
                return {
                  id: d.id,
                  ownerId: String(x.ownerId || uid),
                  ruleId: String(x.ruleId || ''),
                  ruleName: String(x.ruleName || ''),
                  trigger,
                  callerName: String(x.callerName || ''),
                  callerPhone: String(x.callerPhone || ''),
                  messageSent: String(x.messageSent || ''),
                  replyText: String(x.replyText || ''),
                  status,
                  delaySeconds: Math.max(0, Number(x.delaySeconds) || 0),
                  ...(x.customerId ? { customerId: String(x.customerId) } : {}),
                  sentAtIso: typeof x.sentAtIso === 'string' && x.sentAtIso ? x.sentAtIso : toIso(x.createdAt),
                  createdAtIso: toIso(x.createdAt),
                  updatedAtIso: toIso(x.updatedAt),
                };
              })
              .sort((a, b) => b.sentAtIso.localeCompare(a.sentAtIso)),
          );
        },
        onErr('crmMissedSmsLogs'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmCallRecordings'),
        (snap) => {
          setCallRecordings(
            snap.docs
              .map((d) => {
                const x = d.data();
                const rawDir = String(x.direction || 'inbound');
                const direction: TrackedCallDirection = rawDir === 'outbound' ? 'outbound' : 'inbound';
                const rawChannel = String(x.sourceChannel || 'direct');
                const sourceChannel: TrackingSourceChannel = (TRACKING_SOURCE_CHANNELS as string[]).includes(rawChannel)
                  ? (rawChannel as TrackingSourceChannel)
                  : 'direct';
                const rawSentiment = String(x.sentiment || 'neutral');
                const sentiment: CallRecordingSentiment = (CALL_RECORDING_SENTIMENTS as string[]).includes(rawSentiment)
                  ? (rawSentiment as CallRecordingSentiment)
                  : 'neutral';
                return {
                  id: d.id,
                  ownerId: String(x.ownerId || uid),
                  callerName: String(x.callerName || ''),
                  callerPhone: String(x.callerPhone || ''),
                  direction,
                  sourceChannel,
                  durationSec: Math.max(0, Math.min(CALL_RECORDING_LIMITS.maxDurationSec, Number(x.durationSec) || 0)),
                  consentRecorded: Boolean(x.consentRecorded ?? false),
                  sentiment,
                  summary: String(x.summary || ''),
                  transcript: String(x.transcript || ''),
                  actionItems: Array.isArray(x.actionItems)
                    ? x.actionItems.map((s) => clampText(String(s || ''), 160)).filter(Boolean).slice(0, CALL_RECORDING_LIMITS.maxActionItems)
                    : [],
                  tags: Array.isArray(x.tags)
                    ? x.tags.map((s) => clampText(String(s || ''), 40)).filter(Boolean).slice(0, CALL_RECORDING_LIMITS.maxTags)
                    : [],
                  reviewed: Boolean(x.reviewed ?? false),
                  ...(x.customerId ? { customerId: String(x.customerId) } : {}),
                  recordedAtIso: typeof x.recordedAtIso === 'string' && x.recordedAtIso ? x.recordedAtIso : toIso(x.createdAt),
                  createdAtIso: toIso(x.createdAt),
                  updatedAtIso: toIso(x.updatedAt),
                };
              })
              .sort((a, b) => b.recordedAtIso.localeCompare(a.recordedAtIso)),
          );
        },
        onErr('crmCallRecordings'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmSocialThreads'),
        (snap) => {
          setSocialThreads(
            snap.docs
              .map((d) => {
                const x = d.data();
                const rawCh = String(x.channel || 'instagram');
                const channel: SocialDmChannel = (SOCIAL_DM_CHANNELS as string[]).includes(rawCh)
                  ? (rawCh as SocialDmChannel)
                  : 'instagram';
                const rawSt = String(x.status || 'open');
                const status: SocialDmStatus = (SOCIAL_DM_STATUSES as string[]).includes(rawSt)
                  ? (rawSt as SocialDmStatus)
                  : 'open';
                return {
                  id: d.id,
                  ownerId: String(x.ownerId || uid),
                  channel,
                  contactName: String(x.contactName || ''),
                  contactHandle: String(x.contactHandle || ''),
                  ...(x.contactPhone ? { contactPhone: String(x.contactPhone) } : {}),
                  status,
                  unreadCount: Math.max(0, Math.min(SOCIAL_DM_LIMITS.maxUnread, Number(x.unreadCount) || 0)),
                  lastMessagePreview: String(x.lastMessagePreview || ''),
                  lastMessageAtIso: typeof x.lastMessageAtIso === 'string' && x.lastMessageAtIso ? x.lastMessageAtIso : toIso(x.updatedAt),
                  tags: Array.isArray(x.tags)
                    ? x.tags.map((s) => clampText(String(s || ''), SOCIAL_DM_LIMITS.tagLen)).filter(Boolean).slice(0, SOCIAL_DM_LIMITS.maxTags)
                    : [],
                  ...(x.customerId ? { customerId: String(x.customerId) } : {}),
                  ...(x.assignedTo ? { assignedTo: String(x.assignedTo) } : {}),
                  createdAtIso: toIso(x.createdAt),
                  updatedAtIso: toIso(x.updatedAt),
                };
              })
              .sort((a, b) => b.lastMessageAtIso.localeCompare(a.lastMessageAtIso)),
          );
        },
        onErr('crmSocialThreads'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmEmailSequences'),
        (snap) => {
          setEmailSequences(
            snap.docs.map((d) => {
              const x = d.data();
              const rawTrigger = String(x.trigger || 'welcome');
              const trigger: EmailAutoTrigger = (EMAIL_AUTO_TRIGGERS as string[]).includes(rawTrigger)
                ? (rawTrigger as EmailAutoTrigger)
                : 'welcome';
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                name: String(x.name || ''),
                trigger,
                delayHours: Math.max(0, Math.min(EMAIL_AUTO_LIMITS.maxDelayHours, Number(x.delayHours) || 0)),
                subject: String(x.subject || ''),
                bodyTemplate: String(x.bodyTemplate || ''),
                includeReviewLink: Boolean(x.includeReviewLink ?? false),
                active: Boolean(x.active ?? true),
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmEmailSequences'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmEmailLogs'),
        (snap) => {
          setEmailLogs(
            snap.docs
              .map((d) => {
                const x = d.data();
                const rawTrigger = String(x.trigger || 'welcome');
                const trigger: EmailAutoTrigger = (EMAIL_AUTO_TRIGGERS as string[]).includes(rawTrigger)
                  ? (rawTrigger as EmailAutoTrigger)
                  : 'welcome';
                const rawStatus = String(x.status || 'sent');
                const status: EmailAutoLogStatus = (EMAIL_AUTO_LOG_STATUSES as string[]).includes(rawStatus)
                  ? (rawStatus as EmailAutoLogStatus)
                  : 'sent';
                return {
                  id: d.id,
                  ownerId: String(x.ownerId || uid),
                  sequenceId: String(x.sequenceId || ''),
                  sequenceName: String(x.sequenceName || ''),
                  trigger,
                  recipientName: String(x.recipientName || ''),
                  recipientEmail: String(x.recipientEmail || ''),
                  subject: String(x.subject || ''),
                  bodySent: String(x.bodySent || ''),
                  status,
                  ...(x.customerId ? { customerId: String(x.customerId) } : {}),
                  sentAtIso: typeof x.sentAtIso === 'string' && x.sentAtIso ? x.sentAtIso : toIso(x.createdAt),
                  createdAtIso: toIso(x.createdAt),
                  updatedAtIso: toIso(x.updatedAt),
                };
              })
              .sort((a, b) => b.sentAtIso.localeCompare(a.sentAtIso)),
          );
        },
        onErr('crmEmailLogs'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmReputationEntries'),
        (snap) => {
          setReputationEntries(
            snap.docs
              .map((d) => {
                const x = d.data();
                const rawPlat = String(x.platform || 'google');
                const platform: ReputationPlatform = (REPUTATION_PLATFORMS as string[]).includes(rawPlat)
                  ? (rawPlat as ReputationPlatform)
                  : 'google';
                const rawStatus = String(x.status || 'pending');
                const status: ReputationStatus = (REPUTATION_STATUSES as string[]).includes(rawStatus)
                  ? (rawStatus as ReputationStatus)
                  : 'pending';
                const rating = Math.max(1, Math.min(5, Math.round(Number(x.rating) || 5)));
                const rawSent = String(x.sentiment || '');
                const sentiment: ReputationSentiment = (REPUTATION_SENTIMENTS as string[]).includes(rawSent)
                  ? (rawSent as ReputationSentiment)
                  : inferReputationSentiment(rating);
                return {
                  id: d.id,
                  ownerId: String(x.ownerId || uid),
                  platform,
                  authorName: String(x.authorName || ''),
                  rating,
                  comment: String(x.comment || ''),
                  replyText: String(x.replyText || ''),
                  status,
                  sentiment,
                  verified: Boolean(x.verified ?? false),
                  ...(x.customerId ? { customerId: String(x.customerId) } : {}),
                  reviewedAtIso: typeof x.reviewedAtIso === 'string' && x.reviewedAtIso ? x.reviewedAtIso : toIso(x.createdAt),
                  createdAtIso: toIso(x.createdAt),
                  updatedAtIso: toIso(x.updatedAt),
                };
              })
              .sort((a, b) => b.reviewedAtIso.localeCompare(a.reviewedAtIso)),
          );
        },
        onErr('crmReputationEntries'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmReviewCards'),
        (snap) => {
          setReviewCards(
            snap.docs
              .map((d) => {
                const x = d.data();
                const rawTheme = String(x.theme || 'light');
                const theme: ReviewCardTheme = (REVIEW_CARD_THEMES as string[]).includes(rawTheme)
                  ? (rawTheme as ReviewCardTheme)
                  : 'light';
                const rawHex = String(x.accentColor || '#16B8A6');
                const accentColor = /^#[0-9a-fA-F]{6}$/.test(rawHex) ? rawHex : '#16B8A6';
                return {
                  id: d.id,
                  ownerId: String(x.ownerId || uid),
                  name: String(x.name || ''),
                  headline: String(x.headline || ''),
                  message: String(x.message || ''),
                  ctaLabel: String(x.ctaLabel || ''),
                  accentColor,
                  theme,
                  showStars: Boolean(x.showStars ?? true),
                  showPhone: Boolean(x.showPhone ?? true),
                  showWebsite: Boolean(x.showWebsite ?? true),
                  logoUrl: sanitizeSafeHttpUrl(String(x.logoUrl || '')),
                  reviewUrl: sanitizeSafeHttpUrl(String(x.reviewUrl || '')),
                  createdAtIso: toIso(x.createdAt),
                  updatedAtIso: toIso(x.updatedAt),
                };
              })
              .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso)),
          );
        },
        onErr('crmReviewCards'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmReviewReminders'),
        (snap) => {
          setReviewReminders(
            snap.docs
              .map((d) => {
                const x = d.data();
                const rawCh = String(x.channel || 'sms');
                const channel: ReviewReminderChannel = (REVIEW_REMINDER_CHANNELS as string[]).includes(rawCh)
                  ? (rawCh as ReviewReminderChannel)
                  : 'sms';
                return {
                  id: d.id,
                  ownerId: String(x.ownerId || uid),
                  name: String(x.name || ''),
                  channel,
                  delayDays: Math.max(1, Math.min(30, Math.round(Number(x.delayDays) || 3))),
                  maxAttempts: Math.max(1, Math.min(5, Math.round(Number(x.maxAttempts) || 2))),
                  stopOnClick: Boolean(x.stopOnClick ?? true),
                  stopOnReview: Boolean(x.stopOnReview ?? true),
                  quietHours: String(x.quietHours || ''),
                  messageTemplate: String(x.messageTemplate || ''),
                  active: Boolean(x.active ?? true),
                  createdAtIso: toIso(x.createdAt),
                  updatedAtIso: toIso(x.updatedAt),
                };
              })
              .sort((a, b) => a.delayDays - b.delayDays),
          );
        },
        onErr('crmReviewReminders'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmPastReviewCampaigns'),
        (snap) => {
          setPastReviewCampaigns(
            snap.docs
              .map((d) => {
                const x = d.data();
                const rawCh = String(x.channel || 'sms');
                const channel: ReviewReminderChannel = (REVIEW_REMINDER_CHANNELS as string[]).includes(rawCh)
                  ? (rawCh as ReviewReminderChannel)
                  : 'sms';
                const rawAud = String(x.audienceFilter || 'all_unreviewed');
                const audienceFilter: PastCampaignAudience = (PAST_CAMPAIGN_AUDIENCES as string[]).includes(rawAud)
                  ? (rawAud as PastCampaignAudience)
                  : 'all_unreviewed';
                const rawSt = String(x.status || 'draft');
                const status: PastCampaignStatus = (PAST_CAMPAIGN_STATUSES as string[]).includes(rawSt)
                  ? (rawSt as PastCampaignStatus)
                  : 'draft';
                return {
                  id: d.id,
                  ownerId: String(x.ownerId || uid),
                  name: String(x.name || ''),
                  channel,
                  audienceFilter,
                  batchSizePerDay: Math.max(1, Math.min(100, Math.round(Number(x.batchSizePerDay) || 15))),
                  status,
                  messageTemplate: String(x.messageTemplate || ''),
                  invitedCount: Math.max(0, Math.min(10000, Math.round(Number(x.invitedCount) || 0))),
                  convertedCount: Math.max(0, Math.min(10000, Math.round(Number(x.convertedCount) || 0))),
                  createdAtIso: toIso(x.createdAt),
                  updatedAtIso: toIso(x.updatedAt),
                };
              })
              .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso)),
          );
        },
        onErr('crmPastReviewCampaigns'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmReplyTemplates'),
        (snap) => {
          setReplyTemplates(
            snap.docs
              .map((d) => {
                const x = d.data();
                const rawTone = String(x.tone || 'warm');
                const tone: ReplyDraftTone = (REPLY_DRAFT_TONES as string[]).includes(rawTone)
                  ? (rawTone as ReplyDraftTone)
                  : 'warm';
                const rawLang = String(x.language || 'fr');
                const language: ReplyTemplateLang = (REPLY_TEMPLATE_LANGS as string[]).includes(rawLang)
                  ? (rawLang as ReplyTemplateLang)
                  : 'fr';
                const rawBand = String(x.ratingBand || 'high');
                const ratingBand: ReplyRatingBand = (REPLY_RATING_BANDS as string[]).includes(rawBand)
                  ? (rawBand as ReplyRatingBand)
                  : 'high';
                return {
                  id: d.id,
                  ownerId: String(x.ownerId || uid),
                  name: String(x.name || ''),
                  tone,
                  language,
                  ratingBand,
                  body: String(x.body || ''),
                  signature: String(x.signature || ''),
                  createdAtIso: toIso(x.createdAt),
                  updatedAtIso: toIso(x.updatedAt),
                };
              })
              .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso)),
          );
        },
        onErr('crmReplyTemplates'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmSocialAccounts'),
        (snap) => {
          setSocialAccounts(
            snap.docs
              .map((d) => {
                const x = d.data();
                const rawPlat = String(x.platform || 'google');
                const platform: SocialAccountPlatform = (SOCIAL_ACCOUNT_PLATFORMS as string[]).includes(rawPlat)
                  ? (rawPlat as SocialAccountPlatform)
                  : 'google';
                const rawSt = String(x.status || 'not_connected');
                const status: SocialAccountStatus = (SOCIAL_ACCOUNT_STATUSES as string[]).includes(rawSt)
                  ? (rawSt as SocialAccountStatus)
                  : 'not_connected';
                return {
                  id: d.id,
                  ownerId: String(x.ownerId || uid),
                  platform,
                  displayName: String(x.displayName || ''),
                  handle: String(x.handle || ''),
                  profileUrl: sanitizeSafeHttpUrl(String(x.profileUrl || '')),
                  status,
                  postsPerWeekTarget: Math.max(0, Math.min(21, Math.round(Number(x.postsPerWeekTarget) || 0))),
                  autoCrosspostEnabled: Boolean(x.autoCrosspostEnabled),
                  notes: String(x.notes || ''),
                  createdAtIso: toIso(x.createdAt),
                  updatedAtIso: toIso(x.updatedAt),
                };
              })
              .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso)),
          );
        },
        onErr('crmSocialAccounts'),
      ),
    );

    unsubs.push(
      onSnapshot(
        doc(db, 'crmEntitlements', uid),
        (entSnap) => {
          if (entSnap.exists()) {
            const ent = entSnap.data();
            setEntitlements({
              ownerId: uid,
              suiteEnabled: Boolean(ent.suiteEnabled),
              enabledSuiteModules: Array.isArray(ent.enabledSuiteModules)
                ? ent.enabledSuiteModules.map(String).slice(0, 20)
                : [],
              updatedAtIso: toIso(ent.updatedAt),
            });
          } else {
            setEntitlements({
              ownerId: uid,
              suiteEnabled: Boolean(isAdmin),
              enabledSuiteModules: isAdmin ? SECTION_2_SUITE_MODULES.map((m) => m.id) : [],
              updatedAtIso: new Date().toISOString(),
            });
          }
        },
        onErr(`crmEntitlements/${uid}`),
      ),
    );

    unsubs.push(
      onSnapshot(
        doc(db, 'crmGbpProfiles', uid),
        (gbpSnap) => {
          if (gbpSnap.exists()) {
            const g = gbpSnap.data();
            const rawSt = String(g.connectionStatus || 'not_connected');
            const connectionStatus: GbpConnectionStatus = (GBP_CONNECTION_STATUSES as string[]).includes(rawSt)
              ? (rawSt as GbpConnectionStatus)
              : 'not_connected';
            setGbpProfile({
              ownerId: uid,
              businessName: String(g.businessName || ''),
              primaryCategory: String(g.primaryCategory || ''),
              phone: String(g.phone || ''),
              websiteUrl: sanitizeSafeHttpUrl(String(g.websiteUrl || '')),
              reviewUrl: sanitizeSafeHttpUrl(String(g.reviewUrl || '')),
              mapsUrl: sanitizeSafeHttpUrl(String(g.mapsUrl || '')),
              address: String(g.address || ''),
              openingHours: String(g.openingHours || ''),
              description: String(g.description || ''),
              connectionStatus,
              syncReviewsEnabled: Boolean(g.syncReviewsEnabled ?? true),
              syncPostsEnabled: Boolean(g.syncPostsEnabled ?? true),
              syncQaEnabled: Boolean(g.syncQaEnabled ?? false),
              syncHoursEnabled: Boolean(g.syncHoursEnabled ?? true),
              updatedAtIso: toIso(g.updatedAt),
            });
          } else {
            setGbpProfile(createDefaultGbpProfile(uid));
          }
        },
        onErr(`crmGbpProfiles/${uid}`),
      ),
    );

    unsubs.push(
      onSnapshot(
        doc(db, 'crmReviewAlertRules', uid),
        (alertSnap) => {
          if (alertSnap.exists()) {
            const a = alertSnap.data();
            setReviewAlertRule({
              ownerId: uid,
              alertLowRatingEnabled: Boolean(a.alertLowRatingEnabled ?? true),
              lowRatingThreshold: Math.max(1, Math.min(4, Math.round(Number(a.lowRatingThreshold) || 3))),
              alertNewReviewEnabled: Boolean(a.alertNewReviewEnabled ?? true),
              alertUnrepliedHours: Math.max(4, Math.min(168, Math.round(Number(a.alertUnrepliedHours) || 24))),
              alertMissedCallEnabled: Boolean(a.alertMissedCallEnabled ?? true),
              notifyEmail: Boolean(a.notifyEmail ?? true),
              notifySms: Boolean(a.notifySms ?? false),
              notifyInApp: Boolean(a.notifyInApp ?? true),
              recipientEmail: String(a.recipientEmail || ''),
              recipientPhone: String(a.recipientPhone || ''),
              quietHoursStart: String(a.quietHoursStart || '21:00'),
              quietHoursEnd: String(a.quietHoursEnd || '08:00'),
              weeklyDigestEnabled: Boolean(a.weeklyDigestEnabled ?? true),
              updatedAtIso: toIso(a.updatedAt),
            });
          } else {
            setReviewAlertRule(createDefaultReviewAlertRule(uid));
          }
        },
        onErr(`crmReviewAlertRules/${uid}`),
      ),
    );

    return () => {
      unsubs.forEach((unsub) => unsub());
    };
  }, [uid, isAdmin]);

  const ownerId = user?.uid || 'demo-tenant';

  // ── CUSTOMERS ────────────────────────────────────────────────────────────
  const saveCustomer = async (
    input: Omit<CrmCustomer, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmCustomer> => {
    const cleanName = clampText(input.name, CRM_LIMITS.name);
    if (!cleanName) throw new Error('Customer name is required.');
    const id = existingId || makeDocId('cust');
    const now = new Date().toISOString();
    const cleanTags = input.tags.map((t) => clampText(t, 40)).filter(Boolean).slice(0, CRM_LIMITS.maxTags);
    const hasLat = typeof input.lat === 'number' && Number.isFinite(input.lat) && input.lat >= -90 && input.lat <= 90;
    const hasLng = typeof input.lng === 'number' && Number.isFinite(input.lng) && input.lng >= -180 && input.lng <= 180;
    const mapsUrl = sanitizeSafeHttpUrl(input.mapsUrl, CRM_LIMITS.mapsUrl);
    const website = sanitizeSafeHttpUrl(input.website, CRM_LIMITS.socialUrl);
    const facebook = sanitizeSafeHttpUrl(input.facebook, CRM_LIMITS.socialUrl);
    const instagram = sanitizeSafeHttpUrl(input.instagram, CRM_LIMITS.socialUrl);
    const whatsapp = sanitizeSafeHttpUrl(input.whatsapp, CRM_LIMITS.socialUrl);

    const record: CrmCustomer = {
      id,
      ownerId: existingId ? (customers.find((c) => c.id === existingId)?.ownerId || ownerId) : ownerId,
      name: cleanName,
      phone: clampText(input.phone, CRM_LIMITS.phone),
      email: clampText(input.email, CRM_LIMITS.email),
      street: clampText(input.street, CRM_LIMITS.street),
      city: clampText(input.city, CRM_LIMITS.city),
      state: clampText(input.state, CRM_LIMITS.state),
      postalCode: clampText(input.postalCode, CRM_LIMITS.postalCode),
      ...(hasLat ? { lat: input.lat } : {}),
      ...(hasLng ? { lng: input.lng } : {}),
      mapsUrl,
      website,
      facebook,
      instagram,
      whatsapp,
      status: input.status,
      source: clampText(input.source, CRM_LIMITS.source),
      tags: cleanTags,
      notes: clampText(input.notes, CRM_LIMITS.notes),
      createdAtIso: existingId ? (customers.find((c) => c.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          name: record.name,
          phone: record.phone,
          email: record.email,
          street: record.street,
          city: record.city,
          state: record.state,
          postalCode: record.postalCode,
          ...(hasLat ? { lat: record.lat } : {}),
          ...(hasLng ? { lng: record.lng } : {}),
          mapsUrl: record.mapsUrl || '',
          website: record.website || '',
          facebook: record.facebook || '',
          instagram: record.instagram || '',
          whatsapp: record.whatsapp || '',
          status: record.status,
          source: record.source,
          tags: record.tags,
          notes: record.notes,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmCustomers', id), {
            ...baseFields,
            lat: hasLat ? record.lat : deleteField(),
            lng: hasLng ? record.lng : deleteField(),
          });
        } else {
          await setDoc(doc(db, 'crmCustomers', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmCustomers/${id}`);
      }
    }

    setCustomers((prev) =>
      existingId ? prev.map((c) => (c.id === id ? record : c)) : [record, ...prev],
    );
    onLog?.(`${existingId ? 'Customer updated' : 'Customer added'}: ${record.name}`, 'Plateforme');
    return record;
  };

  const deleteCustomer = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmCustomers', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmCustomers/${id}`);
      }
    }
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    onLog?.('Customer removed', 'Plateforme');
  };

  // ── LEADS ────────────────────────────────────────────────────────────────
  const saveLead = async (
    input: Omit<CrmLead, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmLead> => {
    const cleanName = clampText(input.name, CRM_LIMITS.name);
    if (!cleanName) throw new Error('Lead name is required.');
    const id = existingId || makeDocId('lead');
    const now = new Date().toISOString();
    const estVal = Math.max(0, Math.min(10000000, Number(input.estimatedValue) || 0));

    const record: CrmLead = {
      id,
      ownerId: existingId ? (leads.find((l) => l.id === existingId)?.ownerId || ownerId) : ownerId,
      name: cleanName,
      phone: clampText(input.phone, CRM_LIMITS.phone),
      email: clampText(input.email, CRM_LIMITS.email),
      source: clampText(input.source, CRM_LIMITS.source),
      serviceNeeded: clampText(input.serviceNeeded, 140),
      estimatedValue: estVal,
      status: input.status,
      assigneeName: clampText(input.assigneeName, CRM_LIMITS.assigneeName),
      followUpDate: clampText(input.followUpDate, 32),
      notes: clampText(input.notes, CRM_LIMITS.notes),
      ...(input.convertedCustomerId ? { convertedCustomerId: input.convertedCustomerId } : {}),
      createdAtIso: existingId ? (leads.find((l) => l.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          name: record.name,
          phone: record.phone,
          email: record.email,
          source: record.source,
          serviceNeeded: record.serviceNeeded,
          estimatedValue: record.estimatedValue,
          status: record.status,
          assigneeName: record.assigneeName,
          followUpDate: record.followUpDate,
          notes: record.notes,
          ...(record.convertedCustomerId ? { convertedCustomerId: record.convertedCustomerId } : {}),
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmLeads', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmLeads', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmLeads/${id}`);
      }
    }

    setLeads((prev) =>
      existingId ? prev.map((l) => (l.id === id ? record : l)) : [record, ...prev],
    );
    onLog?.(`${existingId ? 'Lead updated' : 'Lead created'}: ${record.name}`, 'Plateforme');
    return record;
  };

  const deleteLead = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmLeads', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmLeads/${id}`);
      }
    }
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  // ── JOBS & APPOINTMENTS ──────────────────────────────────────────────────
  const saveJob = async (
    input: Omit<CrmJob, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmJob> => {
    const cleanTitle = clampText(input.title, CRM_LIMITS.title);
    if (!cleanTitle) throw new Error('Job title is required.');
    const id = existingId || makeDocId('job');
    const now = new Date().toISOString();

    const record: CrmJob = {
      id,
      ownerId: existingId ? (jobs.find((j) => j.id === existingId)?.ownerId || ownerId) : ownerId,
      customerId: input.customerId,
      customerName: clampText(input.customerName, CRM_LIMITS.name),
      title: cleanTitle,
      description: clampText(input.description, CRM_LIMITS.description),
      address: clampText(input.address, CRM_LIMITS.address),
      technicianName: clampText(input.technicianName, CRM_LIMITS.assigneeName),
      scheduledDate: clampText(input.scheduledDate, 20),
      scheduledTime: clampText(input.scheduledTime, 16),
      durationMins: Math.max(15, Math.min(1440, Number(input.durationMins) || 60)),
      status: input.status,
      laborCost: Math.max(0, Math.min(1000000, Number(input.laborCost) || 0)),
      materialsCost: Math.max(0, Math.min(1000000, Number(input.materialsCost) || 0)),
      notes: clampText(input.notes, CRM_LIMITS.notes),
      signedBy: clampText(input.signedBy, CRM_LIMITS.signedBy),
      createdAtIso: existingId ? (jobs.find((j) => j.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          customerName: record.customerName,
          title: record.title,
          description: record.description,
          address: record.address,
          technicianName: record.technicianName,
          scheduledDate: record.scheduledDate,
          scheduledTime: record.scheduledTime,
          durationMins: record.durationMins,
          status: record.status,
          laborCost: record.laborCost,
          materialsCost: record.materialsCost,
          notes: record.notes,
          signedBy: record.signedBy,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmJobs', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmJobs', id), {
            ...baseFields,
            ownerId: user.uid,
            customerId: record.customerId,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmJobs/${id}`);
      }
    }

    setJobs((prev) =>
      existingId ? prev.map((j) => (j.id === id ? record : j)) : [record, ...prev],
    );
    onLog?.(`${existingId ? 'Job updated' : 'Job scheduled'}: ${record.title}`, 'Plateforme');
    return record;
  };

  const deleteJob = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmJobs', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmJobs/${id}`);
      }
    }
    setJobs((prev) => prev.filter((j) => j.id !== id));
  };

  // ── TEAM ─────────────────────────────────────────────────────────────────
  const saveTeamMember = async (
    input: Omit<CrmTeamMember, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmTeamMember> => {
    const cleanName = clampText(input.name, 100);
    if (!cleanName) throw new Error('Name is required.');
    const id = existingId || makeDocId('tm');
    const now = new Date().toISOString();

    const record: CrmTeamMember = {
      id,
      ownerId: existingId ? (team.find((m) => m.id === existingId)?.ownerId || ownerId) : ownerId,
      name: cleanName,
      role: input.role,
      phone: clampText(input.phone, CRM_LIMITS.phone),
      email: clampText(input.email, CRM_LIMITS.email),
      specialty: clampText(input.specialty, CRM_LIMITS.specialty),
      status: input.status,
      createdAtIso: existingId ? (team.find((m) => m.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          name: record.name,
          role: record.role,
          phone: record.phone,
          email: record.email,
          specialty: record.specialty,
          status: record.status,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmTeam', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmTeam', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmTeam/${id}`);
      }
    }

    setTeam((prev) =>
      existingId ? prev.map((m) => (m.id === id ? record : m)) : [record, ...prev],
    );
    onLog?.(`Team member ${existingId ? 'updated' : 'added'}: ${record.name}`, 'Plateforme');
    return record;
  };

  const deleteTeamMember = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmTeam', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmTeam/${id}`);
      }
    }
    setTeam((prev) => prev.filter((m) => m.id !== id));
  };

  // ── ESTIMATES ────────────────────────────────────────────────────────────
  const saveEstimate = async (
    input: Omit<CrmEstimate, 'id' | 'ownerId' | 'total' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmEstimate> => {
    const cleanTitle = clampText(input.title, CRM_LIMITS.title);
    if (!cleanTitle) throw new Error('Estimate title is required.');
    const id = existingId || makeDocId('est');
    const now = new Date().toISOString();
    const total = calcDocumentTotal(input.subtotal, input.discount, input.taxRate);

    const record: CrmEstimate = {
      id,
      ownerId: existingId ? (estimates.find((e) => e.id === existingId)?.ownerId || ownerId) : ownerId,
      customerId: input.customerId,
      customerName: clampText(input.customerName, CRM_LIMITS.name),
      number: clampText(input.number || `EST-${Math.floor(1000 + Math.random() * 9000)}`, CRM_LIMITS.number),
      title: cleanTitle,
      lineSummary: clampText(input.lineSummary, CRM_LIMITS.lineSummary),
      subtotal: Math.max(0, Number(input.subtotal) || 0),
      discount: Math.max(0, Number(input.discount) || 0),
      taxRate: Math.max(0, Math.min(50, Number(input.taxRate) || 0)),
      total,
      status: input.status,
      notes: clampText(input.notes, CRM_LIMITS.shortNotes),
      createdAtIso: existingId ? (estimates.find((e) => e.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          customerName: record.customerName,
          number: record.number,
          title: record.title,
          lineSummary: record.lineSummary,
          subtotal: record.subtotal,
          discount: record.discount,
          taxRate: record.taxRate,
          total: record.total,
          status: record.status,
          notes: record.notes,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmEstimates', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmEstimates', id), {
            ...baseFields,
            ownerId: user.uid,
            customerId: record.customerId,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmEstimates/${id}`);
      }
    }

    setEstimates((prev) =>
      existingId ? prev.map((e) => (e.id === id ? record : e)) : [record, ...prev],
    );
    onLog?.(`Estimate ${record.number} saved`, 'Plateforme');
    return record;
  };

  const deleteEstimate = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmEstimates', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmEstimates/${id}`);
      }
    }
    setEstimates((prev) => prev.filter((e) => e.id !== id));
  };

  // ── INVOICES ─────────────────────────────────────────────────────────────
  const saveInvoice = async (
    input: Omit<CrmInvoice, 'id' | 'ownerId' | 'total' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmInvoice> => {
    const cleanTitle = clampText(input.title, CRM_LIMITS.title);
    if (!cleanTitle) throw new Error('Invoice title is required.');
    const id = existingId || makeDocId('inv');
    const now = new Date().toISOString();
    const total = calcDocumentTotal(input.subtotal, input.discount, input.taxRate);
    const amountPaid = Math.max(0, Math.min(total, Number(input.amountPaid) || 0));

    const record: CrmInvoice = {
      id,
      ownerId: existingId ? (invoices.find((i) => i.id === existingId)?.ownerId || ownerId) : ownerId,
      customerId: input.customerId,
      customerName: clampText(input.customerName, CRM_LIMITS.name),
      number: clampText(input.number || `INV-${Math.floor(2000 + Math.random() * 7999)}`, CRM_LIMITS.number),
      title: cleanTitle,
      lineSummary: clampText(input.lineSummary, CRM_LIMITS.lineSummary),
      subtotal: Math.max(0, Number(input.subtotal) || 0),
      discount: Math.max(0, Number(input.discount) || 0),
      taxRate: Math.max(0, Math.min(50, Number(input.taxRate) || 0)),
      total,
      amountPaid,
      status: input.status,
      dueDate: clampText(input.dueDate, 20),
      notes: clampText(input.notes, CRM_LIMITS.shortNotes),
      createdAtIso: existingId ? (invoices.find((i) => i.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          customerName: record.customerName,
          number: record.number,
          title: record.title,
          lineSummary: record.lineSummary,
          subtotal: record.subtotal,
          discount: record.discount,
          taxRate: record.taxRate,
          total: record.total,
          amountPaid: record.amountPaid,
          status: record.status,
          dueDate: record.dueDate,
          notes: record.notes,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmInvoices', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmInvoices', id), {
            ...baseFields,
            ownerId: user.uid,
            customerId: record.customerId,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmInvoices/${id}`);
      }
    }

    setInvoices((prev) =>
      existingId ? prev.map((i) => (i.id === id ? record : i)) : [record, ...prev],
    );
    onLog?.(`Invoice ${record.number} saved`, 'Plateforme');
    return record;
  };

  const deleteInvoice = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmInvoices', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmInvoices/${id}`);
      }
    }
    setInvoices((prev) => prev.filter((i) => i.id !== id));
  };

  // ── SETTINGS ─────────────────────────────────────────────────────────────
  const saveSettings = async (next: Omit<CrmSettings, 'ownerId' | 'updatedAtIso'>) => {
    const cleanName = clampText(next.companyName, CRM_LIMITS.name) || 'Northside Home Services';
    const record: CrmSettings = {
      ownerId,
      companyName: cleanName,
      phone: clampText(next.phone, CRM_LIMITS.phone),
      email: clampText(next.email, CRM_LIMITS.email),
      address: clampText(next.address, CRM_LIMITS.street),
      city: clampText(next.city, CRM_LIMITS.city),
      state: clampText(next.state, CRM_LIMITS.state),
      postalCode: clampText(next.postalCode, CRM_LIMITS.postalCode),
      timezone: clampText(next.timezone, 60),
      currency: next.currency,
      taxRate: Math.max(0, Math.min(50, Number(next.taxRate) || 0)),
      enabledModules: next.enabledModules.slice(0, CRM_LIMITS.maxModules),
      updatedAtIso: new Date().toISOString(),
    };

    if (user) {
      try {
        await setDoc(doc(db, 'crmSettings', user.uid), {
          ownerId: user.uid,
          companyName: record.companyName,
          phone: record.phone,
          email: record.email,
          address: record.address,
          city: record.city,
          state: record.state,
          postalCode: record.postalCode,
          timezone: record.timezone,
          currency: record.currency,
          taxRate: record.taxRate,
          enabledModules: record.enabledModules,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `crmSettings/${user.uid}`);
      }
    }
    setSettings(record);
    onLog?.('CRM settings updated', 'Plateforme');
  };

  // Explicit user-triggered seed helper (never runs automatically on mount)
  const seedDemoDataToFirestore = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const seed = buildDemoSeedData(user.uid);
      // Create customers first so parent exists() rule checks succeed on jobs/estimates/invoices
      for (const c of seed.customers.slice(0, 3)) {
        await setDoc(doc(db, 'crmCustomers', c.id), {
          ownerId: user.uid,
          name: c.name,
          phone: c.phone,
          email: c.email,
          street: c.street,
          city: c.city,
          state: c.state,
          postalCode: c.postalCode,
          ...(typeof c.lat === 'number' ? { lat: c.lat } : {}),
          ...(typeof c.lng === 'number' ? { lng: c.lng } : {}),
          status: c.status,
          source: c.source,
          tags: c.tags,
          notes: c.notes,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const t of seed.team.slice(0, 3)) {
        await setDoc(doc(db, 'crmTeam', t.id), {
          ownerId: user.uid,
          name: t.name,
          role: t.role,
          phone: t.phone,
          email: t.email,
          specialty: t.specialty,
          status: t.status,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const l of seed.leads.slice(0, 3)) {
        await setDoc(doc(db, 'crmLeads', l.id), {
          ownerId: user.uid,
          name: l.name,
          phone: l.phone,
          email: l.email,
          source: l.source,
          serviceNeeded: l.serviceNeeded,
          estimatedValue: l.estimatedValue,
          status: l.status,
          assigneeName: l.assigneeName,
          followUpDate: l.followUpDate,
          notes: l.notes,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const j of seed.jobs.slice(0, 2)) {
        await setDoc(doc(db, 'crmJobs', j.id), {
          ownerId: user.uid,
          customerId: j.customerId,
          customerName: j.customerName,
          title: j.title,
          description: j.description,
          address: j.address,
          technicianName: j.technicianName,
          scheduledDate: j.scheduledDate,
          scheduledTime: j.scheduledTime,
          durationMins: j.durationMins,
          status: j.status,
          laborCost: j.laborCost,
          materialsCost: j.materialsCost,
          notes: j.notes,
          signedBy: j.signedBy,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await loadFromFirestore();
      onLog?.('Sample US CRM records loaded into workspace', 'Plateforme');
    } catch (err) {
      setError('Could not load sample data.');
      handleFirestoreError(err, OperationType.WRITE, 'crmCustomers');
    } finally {
      setLoading(false);
    }
  };

  // ── COMMUNICATIONS ───────────────────────────────────────────────────────
  const saveComm = async (
    input: Omit<CrmCommLog, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmCommLog> => {
    const summary = clampText(input.summary, CRM_LIMITS.summary);
    if (!summary) throw new Error('Summary is required.');
    const id = existingId || makeDocId('comm');
    const now = new Date().toISOString();
    const record: CrmCommLog = {
      id,
      ownerId: existingId ? (comms.find((c) => c.id === existingId)?.ownerId || ownerId) : ownerId,
      customerId: input.customerId,
      customerName: clampText(input.customerName, CRM_LIMITS.name),
      channel: input.channel,
      direction: input.direction,
      summary,
      status: input.status,
      createdAtIso: existingId ? (comms.find((c) => c.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };
    if (user) {
      try {
        const baseFields = {
          customerName: record.customerName,
          channel: record.channel,
          direction: record.direction,
          summary: record.summary,
          status: record.status,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmComms', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmComms', id), {
            ...baseFields,
            ownerId: user.uid,
            customerId: record.customerId,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmComms/${id}`);
      }
    }
    setComms((prev) => (existingId ? prev.map((c) => (c.id === id ? record : c)) : [record, ...prev]));
    onLog?.(`${record.channel} logged for ${record.customerName}`, 'Plateforme');
    return record;
  };

  const deleteComm = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmComms', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmComms/${id}`);
      }
    }
    setComms((prev) => prev.filter((c) => c.id !== id));
  };

  // ── REVIEWS ──────────────────────────────────────────────────────────────
  const saveReview = async (
    input: Omit<CrmReviewRequest, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmReviewRequest> => {
    const id = existingId || makeDocId('rev');
    const now = new Date().toISOString();
    const record: CrmReviewRequest = {
      id,
      ownerId: existingId ? (reviews.find((r) => r.id === existingId)?.ownerId || ownerId) : ownerId,
      customerId: input.customerId,
      customerName: clampText(input.customerName, CRM_LIMITS.name),
      channel: input.channel,
      status: input.status,
      rating: Math.max(0, Math.min(5, Math.round(Number(input.rating) || 0))),
      notes: clampText(input.notes, 500),
      createdAtIso: existingId ? (reviews.find((r) => r.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };
    if (user) {
      try {
        const baseFields = {
          customerName: record.customerName,
          channel: record.channel,
          status: record.status,
          rating: record.rating,
          notes: record.notes,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmReviews', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmReviews', id), {
            ...baseFields,
            ownerId: user.uid,
            customerId: record.customerId,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmReviews/${id}`);
      }
    }
    setReviews((prev) => (existingId ? prev.map((r) => (r.id === id ? record : r)) : [record, ...prev]));
    onLog?.(`Review request saved for ${record.customerName}`, 'Plateforme');
    return record;
  };

  const deleteReview = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmReviews', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmReviews/${id}`);
      }
    }
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  // ── MARKETING CAMPAIGNS ──────────────────────────────────────────────────
  const saveCampaign = async (
    input: Omit<CrmCampaign, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmCampaign> => {
    const title = clampText(input.title, 120);
    if (!title) throw new Error('Campaign title is required.');
    const id = existingId || makeDocId('camp');
    const now = new Date().toISOString();
    const record: CrmCampaign = {
      id,
      ownerId: existingId ? (campaigns.find((c) => c.id === existingId)?.ownerId || ownerId) : ownerId,
      title,
      channel: input.channel,
      scheduledDate: clampText(input.scheduledDate, 20),
      status: input.status,
      caption: clampText(input.caption, CRM_LIMITS.caption),
      createdAtIso: existingId ? (campaigns.find((c) => c.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };
    if (user) {
      try {
        const baseFields = {
          title: record.title,
          channel: record.channel,
          scheduledDate: record.scheduledDate,
          status: record.status,
          caption: record.caption,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmCampaigns', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmCampaigns', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmCampaigns/${id}`);
      }
    }
    setCampaigns((prev) => (existingId ? prev.map((c) => (c.id === id ? record : c)) : [record, ...prev]));
    onLog?.(`Campaign saved: ${record.title}`, 'Plateforme');
    return record;
  };

  const deleteCampaign = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmCampaigns', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmCampaigns/${id}`);
      }
    }
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
  };

  // ── AUTOMATIONS, AI RECEPTIONIST & REVIEW LINK CONFIG ────────────────────
  const saveConfig = async (next: Omit<CrmConfig, 'ownerId' | 'updatedAtIso'>) => {
    const cleanReviewUrl = next.googleReviewUrl.trim();
    const safeUrl = /^https?:\/\//i.test(cleanReviewUrl) ? cleanReviewUrl.slice(0, 400) : '';
    const record: CrmConfig = {
      ownerId,
      automations: next.automations.map((a) => clampText(a, 40)).filter(Boolean).slice(0, 20),
      receptionistEnabled: Boolean(next.receptionistEnabled),
      receptionistGreeting: clampText(next.receptionistGreeting, 600),
      receptionistHours: clampText(next.receptionistHours, 200),
      receptionistForwardPhone: clampText(next.receptionistForwardPhone, 40),
      receptionistFaq: clampText(next.receptionistFaq, 1000),
      googleReviewUrl: safeUrl,
      updatedAtIso: new Date().toISOString(),
    };
    if (user) {
      try {
        await setDoc(doc(db, 'crmConfig', user.uid), {
          ownerId: user.uid,
          automations: record.automations,
          receptionistEnabled: record.receptionistEnabled,
          receptionistGreeting: record.receptionistGreeting,
          receptionistHours: record.receptionistHours,
          receptionistForwardPhone: record.receptionistForwardPhone,
          receptionistFaq: record.receptionistFaq,
          googleReviewUrl: record.googleReviewUrl,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `crmConfig/${user.uid}`);
      }
    }
    setConfig(record);
    onLog?.('CRM automation & receptionist config saved', 'Plateforme');
  };

  // ── VOICE AI RECEPTIONIST AGENTS ─────────────────────────────────────────
  const saveVoiceAgent = async (
    input: Omit<CrmVoiceAgent, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmVoiceAgent> => {
    const cleanName = clampText(input.name, 60);
    const cleanBusiness = clampText(input.businessName, 120);
    if (!cleanName) throw new Error('Agent name is required.');
    if (!cleanBusiness) throw new Error('Business name is required.');
    const id = existingId || makeDocId('va');
    const now = new Date().toISOString();
    const safeColor = /^#[0-9a-fA-F]{6}$/.test(input.widgetColor) ? input.widgetColor : '#16B8A6';
    const cleanFields = input.collectFields
      .filter((f): f is VoiceCollectField => (VOICE_COLLECT_FIELDS as string[]).includes(f))
      .slice(0, 8);

    const record: CrmVoiceAgent = {
      id,
      ownerId: existingId ? (voiceAgents.find((a) => a.id === existingId)?.ownerId || ownerId) : ownerId,
      name: cleanName,
      businessName: cleanBusiness,
      language: input.language,
      voiceId: clampText(input.voiceId, 40) || 'claire',
      voiceName: clampText(input.voiceName, 60) || 'Claire',
      timezone: clampText(input.timezone, 60),
      llmModel: clampText(input.llmModel, 40),
      initialMessage: clampText(input.initialMessage, 400),
      goalsMode: input.goalsMode === 'advanced' ? 'advanced' : 'basic',
      collectFields: cleanFields,
      knowledgeBase: clampText(input.knowledgeBase, 1500),
      customPrompt: clampText(input.customPrompt, 3000),
      addSummaryNote: Boolean(input.addSummaryNote),
      notifyEmail: Boolean(input.notifyEmail),
      triggerWorkflow: Boolean(input.triggerWorkflow),
      phoneNumber: clampText(input.phoneNumber, 40),
      backupEnabled: Boolean(input.backupEnabled),
      workingHoursEnabled: Boolean(input.workingHoursEnabled),
      workingHours: clampText(input.workingHours, 200),
      status: input.status === 'active' ? 'active' : 'draft',
      widgetEnabled: Boolean(input.widgetEnabled),
      widgetTitle: clampText(input.widgetTitle, 80),
      widgetGreeting: clampText(input.widgetGreeting, 200),
      widgetPosition:
        input.widgetPosition === 'top-right' || input.widgetPosition === 'bottom-left'
          ? input.widgetPosition
          : 'bottom-right',
      widgetColor: safeColor,
      widgetMode: input.widgetMode === 'voice' ? 'voice' : 'voice-chat',
      createdAtIso: existingId ? (voiceAgents.find((a) => a.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          name: record.name,
          businessName: record.businessName,
          language: record.language,
          voiceId: record.voiceId,
          voiceName: record.voiceName,
          timezone: record.timezone,
          llmModel: record.llmModel,
          initialMessage: record.initialMessage,
          goalsMode: record.goalsMode,
          collectFields: record.collectFields,
          knowledgeBase: record.knowledgeBase,
          customPrompt: record.customPrompt,
          addSummaryNote: record.addSummaryNote,
          notifyEmail: record.notifyEmail,
          triggerWorkflow: record.triggerWorkflow,
          phoneNumber: record.phoneNumber,
          backupEnabled: record.backupEnabled,
          workingHoursEnabled: record.workingHoursEnabled,
          workingHours: record.workingHours,
          status: record.status,
          widgetEnabled: record.widgetEnabled,
          widgetTitle: record.widgetTitle,
          widgetGreeting: record.widgetGreeting,
          widgetPosition: record.widgetPosition,
          widgetColor: record.widgetColor,
          widgetMode: record.widgetMode,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmVoiceAgents', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmVoiceAgents', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmVoiceAgents/${id}`);
      }
    }

    setVoiceAgents((prev) =>
      existingId ? prev.map((a) => (a.id === id ? record : a)) : [record, ...prev],
    );
    onLog?.(`Voice AI agent ${existingId ? 'updated' : 'created'}: ${record.name}`, 'Plateforme');
    return record;
  };

  const deleteVoiceAgent = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmVoiceAgents', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmVoiceAgents/${id}`);
      }
    }
    setVoiceAgents((prev) => prev.filter((a) => a.id !== id));
    onLog?.('Voice AI agent deleted', 'Plateforme');
  };

  // ── CALL TRACKING NUMBERS ────────────────────────────────────────────────
  const saveTrackingNumber = async (
    input: Omit<CrmTrackingNumber, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmTrackingNumber> => {
    const cleanLabel = clampText(input.label, CALL_TRACKING_LIMITS.label);
    const cleanPhone = clampText(input.phoneNumber, CALL_TRACKING_LIMITS.phone);
    if (!cleanLabel) throw new Error('Tracking number label is required.');
    if (cleanPhone.length < 3) throw new Error('Phone number is required.');
    const id = existingId || makeDocId('trk');
    const now = new Date().toISOString();
    const record: CrmTrackingNumber = {
      id,
      ownerId: existingId ? (trackingNumbers.find((n) => n.id === existingId)?.ownerId || ownerId) : ownerId,
      label: cleanLabel,
      phoneNumber: cleanPhone,
      forwardTo: clampText(input.forwardTo, CALL_TRACKING_LIMITS.phone),
      sourceChannel: (TRACKING_SOURCE_CHANNELS as string[]).includes(input.sourceChannel)
        ? input.sourceChannel
        : 'direct',
      active: Boolean(input.active),
      whisperText: clampText(input.whisperText, CALL_TRACKING_LIMITS.whisperText),
      recordCalls: Boolean(input.recordCalls),
      smsAutoReply: Boolean(input.smsAutoReply),
      notes: clampText(input.notes, CALL_TRACKING_LIMITS.notes),
      createdAtIso: existingId ? (trackingNumbers.find((n) => n.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          label: record.label,
          phoneNumber: record.phoneNumber,
          forwardTo: record.forwardTo,
          sourceChannel: record.sourceChannel,
          active: record.active,
          whisperText: record.whisperText,
          recordCalls: record.recordCalls,
          smsAutoReply: record.smsAutoReply,
          notes: record.notes,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmTrackingNumbers', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmTrackingNumbers', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmTrackingNumbers/${id}`);
      }
    }

    setTrackingNumbers((prev) =>
      existingId ? prev.map((n) => (n.id === id ? record : n)) : [record, ...prev],
    );
    onLog?.(`Tracking number ${existingId ? 'updated' : 'created'}: ${record.label}`, 'Plateforme');
    return record;
  };

  const deleteTrackingNumber = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmTrackingNumbers', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmTrackingNumbers/${id}`);
      }
    }
    setTrackingNumbers((prev) => prev.filter((n) => n.id !== id));
    onLog?.('Tracking number deleted', 'Plateforme');
  };

  // ── TRACKED CALL LOGS ────────────────────────────────────────────────────
  const saveTrackedCall = async (
    input: Omit<CrmTrackedCall, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmTrackedCall> => {
    const cleanPhone = clampText(input.callerPhone, CALL_TRACKING_LIMITS.phone);
    if (cleanPhone.length < 3) throw new Error('Caller phone number is required.');
    const id = existingId || makeDocId('tcall');
    const now = new Date().toISOString();
    const record: CrmTrackedCall = {
      id,
      ownerId: existingId ? (trackedCalls.find((c) => c.id === existingId)?.ownerId || ownerId) : ownerId,
      trackingNumberId: clampText(input.trackingNumberId, 128),
      trackingNumberLabel: clampText(input.trackingNumberLabel, CALL_TRACKING_LIMITS.label),
      sourceChannel: (TRACKING_SOURCE_CHANNELS as string[]).includes(input.sourceChannel)
        ? input.sourceChannel
        : 'direct',
      callerName: clampText(input.callerName, CALL_TRACKING_LIMITS.callerName),
      callerPhone: cleanPhone,
      direction: input.direction === 'outbound' ? 'outbound' : 'inbound',
      outcome: (TRACKED_CALL_OUTCOMES as string[]).includes(input.outcome) ? input.outcome : 'answered',
      durationSec: Math.max(0, Math.min(CALL_TRACKING_LIMITS.maxDurationSec, Math.round(Number(input.durationSec) || 0))),
      smsTextBackSent: Boolean(input.smsTextBackSent),
      needsFollowUp: Boolean(input.needsFollowUp),
      summary: clampText(input.summary, CALL_TRACKING_LIMITS.summary),
      ...(input.customerId ? { customerId: clampText(input.customerId, 128) } : {}),
      calledAtIso: clampText(input.calledAtIso || now, 40),
      createdAtIso: existingId ? (trackedCalls.find((c) => c.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          trackingNumberId: record.trackingNumberId,
          trackingNumberLabel: record.trackingNumberLabel,
          sourceChannel: record.sourceChannel,
          callerName: record.callerName,
          callerPhone: record.callerPhone,
          direction: record.direction,
          outcome: record.outcome,
          durationSec: record.durationSec,
          smsTextBackSent: record.smsTextBackSent,
          needsFollowUp: record.needsFollowUp,
          summary: record.summary,
          ...(record.customerId ? { customerId: record.customerId } : {}),
          calledAtIso: record.calledAtIso,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmTrackedCalls', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmTrackedCalls', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmTrackedCalls/${id}`);
      }
    }

    setTrackedCalls((prev) =>
      (existingId ? prev.map((c) => (c.id === id ? record : c)) : [record, ...prev]).sort((a, b) =>
        b.calledAtIso.localeCompare(a.calledAtIso),
      ),
    );
    onLog?.(`Tracked call ${existingId ? 'updated' : 'logged'}: ${record.callerName || record.callerPhone}`, 'Plateforme');
    return record;
  };

  const deleteTrackedCall = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmTrackedCalls', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmTrackedCalls/${id}`);
      }
    }
    setTrackedCalls((prev) => prev.filter((c) => c.id !== id));
    onLog?.('Tracked call deleted', 'Plateforme');
  };

  // ── MISSED-CALL SMS RULES ────────────────────────────────────────────────
  const saveMissedSmsRule = async (
    input: Omit<CrmMissedSmsRule, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmMissedSmsRule> => {
    const cleanName = clampText(input.name, MISSED_SMS_LIMITS.name);
    const cleanTemplate = clampText(input.messageTemplate, MISSED_SMS_LIMITS.template);
    if (!cleanName) throw new Error('Rule name is required.');
    if (!cleanTemplate) throw new Error('SMS message template is required.');
    const id = existingId || makeDocId('smsr');
    const now = new Date().toISOString();
    const record: CrmMissedSmsRule = {
      id,
      ownerId: existingId ? (missedSmsRules.find((r) => r.id === existingId)?.ownerId || ownerId) : ownerId,
      name: cleanName,
      trigger: (MISSED_SMS_TRIGGERS as string[]).includes(input.trigger) ? input.trigger : 'during-hours',
      delaySeconds: Math.max(0, Math.min(MISSED_SMS_LIMITS.maxDelaySeconds, Math.round(Number(input.delaySeconds) || 0))),
      messageTemplate: cleanTemplate,
      includeBookingLink: Boolean(input.includeBookingLink),
      bookingUrl: sanitizeSafeHttpUrl(input.bookingUrl, MISSED_SMS_LIMITS.bookingUrl),
      active: Boolean(input.active),
      createdAtIso: existingId ? (missedSmsRules.find((r) => r.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          name: record.name,
          trigger: record.trigger,
          delaySeconds: record.delaySeconds,
          messageTemplate: record.messageTemplate,
          includeBookingLink: record.includeBookingLink,
          bookingUrl: record.bookingUrl,
          active: record.active,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmMissedSmsRules', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmMissedSmsRules', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmMissedSmsRules/${id}`);
      }
    }

    setMissedSmsRules((prev) =>
      existingId ? prev.map((r) => (r.id === id ? record : r)) : [record, ...prev],
    );
    onLog?.(`Missed-call SMS rule ${existingId ? 'updated' : 'created'}: ${record.name}`, 'Plateforme');
    return record;
  };

  const deleteMissedSmsRule = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmMissedSmsRules', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmMissedSmsRules/${id}`);
      }
    }
    setMissedSmsRules((prev) => prev.filter((r) => r.id !== id));
    onLog?.('Missed-call SMS rule deleted', 'Plateforme');
  };

  // ── MISSED-CALL SMS LOGS ─────────────────────────────────────────────────
  const saveMissedSmsLog = async (
    input: Omit<CrmMissedSmsLog, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmMissedSmsLog> => {
    const cleanPhone = clampText(input.callerPhone, MISSED_SMS_LIMITS.phone);
    const cleanMessage = clampText(input.messageSent, MISSED_SMS_LIMITS.template);
    if (cleanPhone.length < 3) throw new Error('Caller phone number is required.');
    if (!cleanMessage) throw new Error('SMS message content is required.');
    const id = existingId || makeDocId('smsl');
    const now = new Date().toISOString();
    const record: CrmMissedSmsLog = {
      id,
      ownerId: existingId ? (missedSmsLogs.find((l) => l.id === existingId)?.ownerId || ownerId) : ownerId,
      ruleId: clampText(input.ruleId, 128),
      ruleName: clampText(input.ruleName, MISSED_SMS_LIMITS.name),
      trigger: (MISSED_SMS_TRIGGERS as string[]).includes(input.trigger) ? input.trigger : 'during-hours',
      callerName: clampText(input.callerName, MISSED_SMS_LIMITS.callerName),
      callerPhone: cleanPhone,
      messageSent: cleanMessage,
      replyText: clampText(input.replyText, MISSED_SMS_LIMITS.replyText),
      status: (MISSED_SMS_LOG_STATUSES as string[]).includes(input.status) ? input.status : 'sent',
      delaySeconds: Math.max(0, Math.min(MISSED_SMS_LIMITS.maxDelaySeconds, Math.round(Number(input.delaySeconds) || 0))),
      ...(input.customerId ? { customerId: clampText(input.customerId, 128) } : {}),
      sentAtIso: clampText(input.sentAtIso || now, 40),
      createdAtIso: existingId ? (missedSmsLogs.find((l) => l.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          ruleId: record.ruleId,
          ruleName: record.ruleName,
          trigger: record.trigger,
          callerName: record.callerName,
          callerPhone: record.callerPhone,
          messageSent: record.messageSent,
          replyText: record.replyText,
          status: record.status,
          delaySeconds: record.delaySeconds,
          ...(record.customerId ? { customerId: record.customerId } : {}),
          sentAtIso: record.sentAtIso,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmMissedSmsLogs', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmMissedSmsLogs', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmMissedSmsLogs/${id}`);
      }
    }

    setMissedSmsLogs((prev) =>
      (existingId ? prev.map((l) => (l.id === id ? record : l)) : [record, ...prev]).sort((a, b) =>
        b.sentAtIso.localeCompare(a.sentAtIso),
      ),
    );
    onLog?.(`Missed-call SMS ${existingId ? 'updated' : 'logged'}: ${record.callerName || record.callerPhone}`, 'Plateforme');
    return record;
  };

  const deleteMissedSmsLog = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmMissedSmsLogs', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmMissedSmsLogs/${id}`);
      }
    }
    setMissedSmsLogs((prev) => prev.filter((l) => l.id !== id));
    onLog?.('Missed-call SMS log deleted', 'Plateforme');
  };

  // ── CALL RECORDINGS & TRANSCRIPTS ────────────────────────────────────────
  const saveCallRecording = async (
    input: Omit<CrmCallRecording, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmCallRecording> => {
    const cleanPhone = clampText(input.callerPhone, CALL_RECORDING_LIMITS.phone);
    if (cleanPhone.length < 3) throw new Error('Caller phone number is required.');
    const id = existingId || makeDocId('rec');
    const now = new Date().toISOString();
    const actionItems = Array.isArray(input.actionItems)
      ? input.actionItems.map((s) => clampText(String(s || ''), 160)).filter(Boolean).slice(0, CALL_RECORDING_LIMITS.maxActionItems)
      : [];
    const tags = Array.isArray(input.tags)
      ? input.tags.map((s) => clampText(String(s || ''), 40)).filter(Boolean).slice(0, CALL_RECORDING_LIMITS.maxTags)
      : [];
    const existingRec = existingId ? callRecordings.find((r) => r.id === existingId) : undefined;
    const record: CrmCallRecording = {
      id,
      ownerId: existingRec?.ownerId || ownerId,
      callerName: clampText(input.callerName, CALL_RECORDING_LIMITS.callerName),
      callerPhone: cleanPhone,
      direction: input.direction === 'outbound' ? 'outbound' : 'inbound',
      sourceChannel: (TRACKING_SOURCE_CHANNELS as string[]).includes(input.sourceChannel) ? input.sourceChannel : 'direct',
      durationSec: Math.max(0, Math.min(CALL_RECORDING_LIMITS.maxDurationSec, Math.round(Number(input.durationSec) || 0))),
      consentRecorded: Boolean(input.consentRecorded),
      sentiment: (CALL_RECORDING_SENTIMENTS as string[]).includes(input.sentiment) ? input.sentiment : 'neutral',
      summary: clampText(input.summary, CALL_RECORDING_LIMITS.summary),
      transcript: clampText(input.transcript, CALL_RECORDING_LIMITS.transcript),
      actionItems,
      tags,
      reviewed: Boolean(input.reviewed),
      ...(input.customerId ? { customerId: clampText(input.customerId, 128) } : {}),
      recordedAtIso: clampText(input.recordedAtIso || now, 40),
      createdAtIso: existingRec?.createdAtIso || now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          callerName: record.callerName,
          callerPhone: record.callerPhone,
          direction: record.direction,
          sourceChannel: record.sourceChannel,
          durationSec: record.durationSec,
          consentRecorded: record.consentRecorded,
          sentiment: record.sentiment,
          summary: record.summary,
          transcript: record.transcript,
          actionItems: record.actionItems,
          tags: record.tags,
          reviewed: record.reviewed,
          ...(record.customerId ? { customerId: record.customerId } : {}),
          recordedAtIso: record.recordedAtIso,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmCallRecordings', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmCallRecordings', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmCallRecordings/${id}`);
      }
    }

    setCallRecordings((prev) =>
      (existingId ? prev.map((r) => (r.id === id ? record : r)) : [record, ...prev]).sort((a, b) =>
        b.recordedAtIso.localeCompare(a.recordedAtIso),
      ),
    );
    onLog?.(`Call recording ${existingId ? 'updated' : 'saved'}: ${record.callerName || record.callerPhone}`, 'Plateforme');
    return record;
  };

  const deleteCallRecording = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmCallRecordings', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmCallRecordings/${id}`);
      }
    }
    setCallRecordings((prev) => prev.filter((r) => r.id !== id));
    onLog?.('Call recording deleted', 'Plateforme');
  };

  // ── SOCIAL DMs (THREADS + MESSAGES SUBCOLLECTION) ────────────────────────
  const subscribeSocialMessages = useCallback(
    (threadId: string) => {
      if (!user || !threadId) return () => {};
      const colRef = collection(db, 'crmSocialThreads', threadId, 'messages');
      const q = isAdmin
        ? query(colRef, limit(50))
        : query(colRef, where('ownerId', '==', user.uid), limit(50));
      return onSnapshot(
        q,
        (snap) => {
          const list: CrmSocialMessage[] = snap.docs
            .map((d) => {
              const x = d.data();
              const sender: SocialDmSender = x.sender === 'team' ? 'team' : 'contact';
              return {
                id: d.id,
                ownerId: String(x.ownerId || user.uid),
                sender,
                body: String(x.body || ''),
                sentAtIso: typeof x.sentAtIso === 'string' && x.sentAtIso ? x.sentAtIso : toIso(x.createdAt),
                createdAtIso: toIso(x.createdAt),
              };
            })
            .sort((a, b) => a.sentAtIso.localeCompare(b.sentAtIso));
          setSocialMessages((prev) => ({ ...prev, [threadId]: list }));
        },
        (err) => {
          handleFirestoreError(err, OperationType.LIST, `crmSocialThreads/${threadId}/messages`);
        },
      );
    },
    [user, isAdmin],
  );

  const saveSocialThread = async (
    input: Omit<CrmSocialThread, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmSocialThread> => {
    const cleanName = clampText(input.contactName, SOCIAL_DM_LIMITS.contactName);
    if (!cleanName) throw new Error('Contact name is required.');
    const id = existingId || makeDocId('dm');
    const now = new Date().toISOString();
    const existing = existingId ? socialThreads.find((t) => t.id === existingId) : undefined;
    const tags = Array.isArray(input.tags)
      ? input.tags.map((s) => clampText(String(s || ''), SOCIAL_DM_LIMITS.tagLen)).filter(Boolean).slice(0, SOCIAL_DM_LIMITS.maxTags)
      : [];
    const cleanPhone = input.contactPhone ? clampText(input.contactPhone, SOCIAL_DM_LIMITS.contactPhone) : '';
    const cleanCustomer = input.customerId ? clampText(input.customerId, 128) : '';
    const cleanAssigned = input.assignedTo ? clampText(input.assignedTo, SOCIAL_DM_LIMITS.assignedTo) : '';

    const record: CrmSocialThread = {
      id,
      ownerId: existing?.ownerId || ownerId,
      channel: (SOCIAL_DM_CHANNELS as string[]).includes(input.channel) ? input.channel : 'instagram',
      contactName: cleanName,
      contactHandle: clampText(input.contactHandle, SOCIAL_DM_LIMITS.contactHandle),
      ...(cleanPhone ? { contactPhone: cleanPhone } : {}),
      status: (SOCIAL_DM_STATUSES as string[]).includes(input.status) ? input.status : 'open',
      unreadCount: Math.max(0, Math.min(SOCIAL_DM_LIMITS.maxUnread, Math.round(Number(input.unreadCount) || 0))),
      lastMessagePreview: clampText(input.lastMessagePreview, SOCIAL_DM_LIMITS.lastMessagePreview),
      lastMessageAtIso: clampText(input.lastMessageAtIso || now, 40),
      tags,
      ...(cleanCustomer ? { customerId: cleanCustomer } : {}),
      ...(cleanAssigned ? { assignedTo: cleanAssigned } : {}),
      createdAtIso: existing?.createdAtIso || now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          channel: record.channel,
          contactName: record.contactName,
          contactHandle: record.contactHandle,
          ...(cleanPhone ? { contactPhone: cleanPhone } : {}),
          status: record.status,
          unreadCount: record.unreadCount,
          lastMessagePreview: record.lastMessagePreview,
          lastMessageAtIso: record.lastMessageAtIso,
          tags: record.tags,
          ...(cleanCustomer ? { customerId: cleanCustomer } : {}),
          ...(cleanAssigned ? { assignedTo: cleanAssigned } : {}),
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmSocialThreads', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmSocialThreads', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmSocialThreads/${id}`);
      }
    }

    setSocialThreads((prev) =>
      (existingId ? prev.map((t) => (t.id === id ? record : t)) : [record, ...prev]).sort((a, b) =>
        b.lastMessageAtIso.localeCompare(a.lastMessageAtIso),
      ),
    );
    onLog?.(`Social DM thread ${existingId ? 'updated' : 'created'}: ${record.contactName}`, 'Plateforme');
    return record;
  };

  const sendSocialMessage = async (
    threadId: string,
    sender: SocialDmSender,
    body: string,
  ): Promise<CrmSocialMessage> => {
    const cleanBody = clampText(body, SOCIAL_DM_LIMITS.messageBody);
    if (!cleanBody) throw new Error('Message content is required.');
    const thread = socialThreads.find((t) => t.id === threadId);
    const msgOwnerId = thread?.ownerId || ownerId;
    const msgId = makeDocId('msg');
    const now = new Date().toISOString();
    const preview = clampText(cleanBody, SOCIAL_DM_LIMITS.lastMessagePreview);
    const nextUnread = sender === 'contact' ? Math.min(SOCIAL_DM_LIMITS.maxUnread, (thread?.unreadCount || 0) + 1) : 0;

    const msg: CrmSocialMessage = {
      id: msgId,
      ownerId: msgOwnerId,
      sender: sender === 'team' ? 'team' : 'contact',
      body: cleanBody,
      sentAtIso: now,
      createdAtIso: now,
    };

    if (user) {
      try {
        await setDoc(doc(db, 'crmSocialThreads', threadId, 'messages', msgId), {
          ownerId: thread?.ownerId || user.uid,
          sender: msg.sender,
          body: msg.body,
          sentAtIso: now,
          createdAt: serverTimestamp(),
        });
        await updateDoc(doc(db, 'crmSocialThreads', threadId), {
          lastMessagePreview: preview,
          lastMessageAtIso: now,
          unreadCount: nextUnread,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `crmSocialThreads/${threadId}/messages/${msgId}`);
      }
    }

    setSocialMessages((prev) => ({
      ...prev,
      [threadId]: [...(prev[threadId] || []), msg],
    }));
    setSocialThreads((prev) =>
      prev
        .map((t) =>
          t.id === threadId
            ? { ...t, lastMessagePreview: preview, lastMessageAtIso: now, unreadCount: nextUnread, updatedAtIso: now }
            : t,
        )
        .sort((a, b) => b.lastMessageAtIso.localeCompare(a.lastMessageAtIso)),
    );
    return msg;
  };

  const deleteSocialThread = async (threadId: string) => {
    if (user) {
      try {
        const colRef = collection(db, 'crmSocialThreads', threadId, 'messages');
        const q = isAdmin
          ? query(colRef, limit(50))
          : query(colRef, where('ownerId', '==', user.uid), limit(50));
        const mSnap = await getDocs(q);
        await Promise.all(mSnap.docs.map((d) => deleteDoc(doc(db, 'crmSocialThreads', threadId, 'messages', d.id))));
        await deleteDoc(doc(db, 'crmSocialThreads', threadId));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmSocialThreads/${threadId}`);
      }
    }
    setSocialThreads((prev) => prev.filter((t) => t.id !== threadId));
    setSocialMessages((prev) => {
      const copy = { ...prev };
      delete copy[threadId];
      return copy;
    });
    onLog?.('Social DM thread deleted', 'Plateforme');
  };

  // ── EMAIL AUTOMATION (SEQUENCES & LOGS) ──────────────────────────────────
  const saveEmailSequence = async (
    input: Omit<CrmEmailSequence, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmEmailSequence> => {
    const cleanName = clampText(input.name, EMAIL_AUTO_LIMITS.name);
    const cleanSubject = clampText(input.subject, EMAIL_AUTO_LIMITS.subject);
    const cleanBody = clampText(input.bodyTemplate, EMAIL_AUTO_LIMITS.body);
    if (!cleanName) throw new Error('Sequence name is required.');
    if (!cleanSubject) throw new Error('Email subject is required.');
    if (!cleanBody) throw new Error('Email body template is required.');

    const id = existingId || makeDocId('eseq');
    const now = new Date().toISOString();
    const existing = existingId ? emailSequences.find((s) => s.id === existingId) : undefined;
    const record: CrmEmailSequence = {
      id,
      ownerId: existing?.ownerId || ownerId,
      name: cleanName,
      trigger: (EMAIL_AUTO_TRIGGERS as string[]).includes(input.trigger) ? input.trigger : 'welcome',
      delayHours: Math.max(0, Math.min(EMAIL_AUTO_LIMITS.maxDelayHours, Math.round(Number(input.delayHours) || 0))),
      subject: cleanSubject,
      bodyTemplate: cleanBody,
      includeReviewLink: Boolean(input.includeReviewLink),
      active: Boolean(input.active),
      createdAtIso: existing?.createdAtIso || now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          name: record.name,
          trigger: record.trigger,
          delayHours: record.delayHours,
          subject: record.subject,
          bodyTemplate: record.bodyTemplate,
          includeReviewLink: record.includeReviewLink,
          active: record.active,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmEmailSequences', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmEmailSequences', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmEmailSequences/${id}`);
      }
    }

    setEmailSequences((prev) =>
      existingId ? prev.map((s) => (s.id === id ? record : s)) : [record, ...prev],
    );
    onLog?.(`Email sequence ${existingId ? 'updated' : 'created'}: ${record.name}`, 'Plateforme');
    return record;
  };

  const deleteEmailSequence = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmEmailSequences', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmEmailSequences/${id}`);
      }
    }
    setEmailSequences((prev) => prev.filter((s) => s.id !== id));
    onLog?.('Email sequence deleted', 'Plateforme');
  };

  const saveEmailLog = async (
    input: Omit<CrmEmailLog, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmEmailLog> => {
    const cleanEmail = clampText(input.recipientEmail, EMAIL_AUTO_LIMITS.recipientEmail);
    const cleanSubject = clampText(input.subject, EMAIL_AUTO_LIMITS.subject);
    const cleanBody = clampText(input.bodySent, EMAIL_AUTO_LIMITS.body);
    if (cleanEmail.length < 3) throw new Error('Recipient email is required.');
    if (!cleanSubject) throw new Error('Email subject is required.');
    if (!cleanBody) throw new Error('Email content is required.');

    const id = existingId || makeDocId('elog');
    const now = new Date().toISOString();
    const existing = existingId ? emailLogs.find((l) => l.id === existingId) : undefined;
    const cleanCustomer = input.customerId ? clampText(input.customerId, 128) : '';

    const record: CrmEmailLog = {
      id,
      ownerId: existing?.ownerId || ownerId,
      sequenceId: clampText(input.sequenceId, 128),
      sequenceName: clampText(input.sequenceName, EMAIL_AUTO_LIMITS.name),
      trigger: (EMAIL_AUTO_TRIGGERS as string[]).includes(input.trigger) ? input.trigger : 'welcome',
      recipientName: clampText(input.recipientName, EMAIL_AUTO_LIMITS.recipientName),
      recipientEmail: cleanEmail,
      subject: cleanSubject,
      bodySent: cleanBody,
      status: (EMAIL_AUTO_LOG_STATUSES as string[]).includes(input.status) ? input.status : 'sent',
      ...(cleanCustomer ? { customerId: cleanCustomer } : {}),
      sentAtIso: clampText(input.sentAtIso || now, 40),
      createdAtIso: existing?.createdAtIso || now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          sequenceId: record.sequenceId,
          sequenceName: record.sequenceName,
          trigger: record.trigger,
          recipientName: record.recipientName,
          recipientEmail: record.recipientEmail,
          subject: record.subject,
          bodySent: record.bodySent,
          status: record.status,
          ...(cleanCustomer ? { customerId: cleanCustomer } : {}),
          sentAtIso: record.sentAtIso,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmEmailLogs', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmEmailLogs', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmEmailLogs/${id}`);
      }
    }

    setEmailLogs((prev) =>
      (existingId ? prev.map((l) => (l.id === id ? record : l)) : [record, ...prev]).sort((a, b) =>
        b.sentAtIso.localeCompare(a.sentAtIso),
      ),
    );
    onLog?.(`Email log ${existingId ? 'updated' : 'saved'}: ${record.recipientEmail}`, 'Plateforme');
    return record;
  };

  const deleteEmailLog = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmEmailLogs', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmEmailLogs/${id}`);
      }
    }
    setEmailLogs((prev) => prev.filter((l) => l.id !== id));
    onLog?.('Email log deleted', 'Plateforme');
  };

  // ── MULTI-PLATFORM REPUTATION MANAGEMENT ─────────────────────────────────
  const saveReputationEntry = async (
    input: Omit<CrmReputationEntry, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmReputationEntry> => {
    const cleanAuthor = clampText(input.authorName, REPUTATION_LIMITS.authorName);
    if (!cleanAuthor) throw new Error('Author name is required.');
    const rating = Math.max(1, Math.min(5, Math.round(Number(input.rating) || 5)));
    const id = existingId || makeDocId('rep');
    const now = new Date().toISOString();
    const existing = existingId ? reputationEntries.find((r) => r.id === existingId) : undefined;
    const cleanCustomer = input.customerId ? clampText(input.customerId, 128) : '';

    const record: CrmReputationEntry = {
      id,
      ownerId: existing?.ownerId || ownerId,
      platform: (REPUTATION_PLATFORMS as string[]).includes(input.platform) ? input.platform : 'google',
      authorName: cleanAuthor,
      rating,
      comment: clampText(input.comment, REPUTATION_LIMITS.comment),
      replyText: clampText(input.replyText, REPUTATION_LIMITS.replyText),
      status: (REPUTATION_STATUSES as string[]).includes(input.status) ? input.status : 'pending',
      sentiment: (REPUTATION_SENTIMENTS as string[]).includes(input.sentiment)
        ? input.sentiment
        : inferReputationSentiment(rating),
      verified: Boolean(input.verified),
      ...(cleanCustomer ? { customerId: cleanCustomer } : {}),
      reviewedAtIso: clampText(input.reviewedAtIso || now, 40),
      createdAtIso: existing?.createdAtIso || now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          platform: record.platform,
          authorName: record.authorName,
          rating: record.rating,
          comment: record.comment,
          replyText: record.replyText,
          status: record.status,
          sentiment: record.sentiment,
          verified: record.verified,
          ...(cleanCustomer ? { customerId: cleanCustomer } : {}),
          reviewedAtIso: record.reviewedAtIso,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmReputationEntries', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmReputationEntries', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmReputationEntries/${id}`);
      }
    }

    setReputationEntries((prev) =>
      (existingId ? prev.map((r) => (r.id === id ? record : r)) : [record, ...prev]).sort((a, b) =>
        b.reviewedAtIso.localeCompare(a.reviewedAtIso),
      ),
    );
    onLog?.(`Reputation entry ${existingId ? 'updated' : 'saved'}: ${record.authorName}`, 'Plateforme');
    return record;
  };

  const deleteReputationEntry = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmReputationEntries', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmReputationEntries/${id}`);
      }
    }
    setReputationEntries((prev) => prev.filter((r) => r.id !== id));
    onLog?.('Reputation entry deleted', 'Plateforme');
  };

  // ── CUSTOM BRANDED REVIEW CARDS (#17) ────────────────────────────────────
  const saveReviewCard = async (
    input: Omit<CrmReviewCard, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmReviewCard> => {
    const cleanName = clampText(input.name, REVIEW_CARD_LIMITS.name);
    const cleanHeadline = clampText(input.headline, REVIEW_CARD_LIMITS.headline);
    if (!cleanName || !cleanHeadline) throw new Error('Card name and headline are required.');
    const rawHex = (input.accentColor || '').trim();
    const accentColor = /^#[0-9a-fA-F]{6}$/.test(rawHex) ? rawHex : '#16B8A6';
    const theme: ReviewCardTheme = (REVIEW_CARD_THEMES as string[]).includes(input.theme)
      ? input.theme
      : 'light';
    const id = existingId || makeDocId('rcard');
    const now = new Date().toISOString();
    const existing = existingId ? reviewCards.find((r) => r.id === existingId) : undefined;
    const record: CrmReviewCard = {
      id,
      ownerId: existing?.ownerId || ownerId,
      name: cleanName,
      headline: cleanHeadline,
      message: clampText(input.message, REVIEW_CARD_LIMITS.message),
      ctaLabel: clampText(input.ctaLabel, REVIEW_CARD_LIMITS.ctaLabel),
      accentColor,
      theme,
      showStars: Boolean(input.showStars),
      showPhone: Boolean(input.showPhone),
      showWebsite: Boolean(input.showWebsite),
      logoUrl: clampText(sanitizeSafeHttpUrl(input.logoUrl || ''), REVIEW_CARD_LIMITS.logoUrl),
      reviewUrl: clampText(sanitizeSafeHttpUrl(input.reviewUrl || ''), REVIEW_CARD_LIMITS.reviewUrl),
      createdAtIso: existing?.createdAtIso || now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          name: record.name,
          headline: record.headline,
          message: record.message,
          ctaLabel: record.ctaLabel,
          accentColor: record.accentColor,
          theme: record.theme,
          showStars: record.showStars,
          showPhone: record.showPhone,
          showWebsite: record.showWebsite,
          logoUrl: record.logoUrl,
          reviewUrl: record.reviewUrl,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmReviewCards', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmReviewCards', id), {
            ...baseFields,
            ownerId: record.ownerId,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmReviewCards/${id}`);
      }
    }

    setReviewCards((prev) =>
      (existingId ? prev.map((r) => (r.id === id ? record : r)) : [record, ...prev]).sort((a, b) =>
        b.updatedAtIso.localeCompare(a.updatedAtIso),
      ),
    );
    onLog?.(`Review card ${existingId ? 'updated' : 'saved'}: ${record.name}`, 'Plateforme');
    return record;
  };

  const deleteReviewCard = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmReviewCards', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmReviewCards/${id}`);
      }
    }
    setReviewCards((prev) => prev.filter((r) => r.id !== id));
    onLog?.('Review card deleted', 'Plateforme');
  };

  // ── AUTOMATED REVIEW REMINDERS (#18) ─────────────────────────────────────
  const saveReviewReminder = async (
    input: Omit<CrmReviewReminder, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmReviewReminder> => {
    const cleanName = clampText(input.name, REVIEW_REMINDER_LIMITS.name);
    const cleanMsg = clampText(input.messageTemplate, REVIEW_REMINDER_LIMITS.messageTemplate);
    if (!cleanName || !cleanMsg) throw new Error('Reminder name and message are required.');
    const channel: ReviewReminderChannel = (REVIEW_REMINDER_CHANNELS as string[]).includes(input.channel)
      ? input.channel
      : 'sms';
    const id = existingId || makeDocId('rrem');
    const now = new Date().toISOString();
    const existing = existingId ? reviewReminders.find((r) => r.id === existingId) : undefined;
    const record: CrmReviewReminder = {
      id,
      ownerId: existing?.ownerId || ownerId,
      name: cleanName,
      channel,
      delayDays: Math.max(1, Math.min(30, Math.round(Number(input.delayDays) || 3))),
      maxAttempts: Math.max(1, Math.min(5, Math.round(Number(input.maxAttempts) || 2))),
      stopOnClick: Boolean(input.stopOnClick),
      stopOnReview: Boolean(input.stopOnReview),
      quietHours: clampText(input.quietHours || '', REVIEW_REMINDER_LIMITS.quietHours),
      messageTemplate: cleanMsg,
      active: Boolean(input.active),
      createdAtIso: existing?.createdAtIso || now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          name: record.name,
          channel: record.channel,
          delayDays: record.delayDays,
          maxAttempts: record.maxAttempts,
          stopOnClick: record.stopOnClick,
          stopOnReview: record.stopOnReview,
          quietHours: record.quietHours,
          messageTemplate: record.messageTemplate,
          active: record.active,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmReviewReminders', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmReviewReminders', id), {
            ...baseFields,
            ownerId: record.ownerId,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmReviewReminders/${id}`);
      }
    }

    setReviewReminders((prev) =>
      (existingId ? prev.map((r) => (r.id === id ? record : r)) : [record, ...prev]).sort(
        (a, b) => a.delayDays - b.delayDays,
      ),
    );
    onLog?.(`Review reminder ${existingId ? 'updated' : 'saved'}: ${record.name}`, 'Plateforme');
    return record;
  };

  const deleteReviewReminder = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmReviewReminders', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmReviewReminders/${id}`);
      }
    }
    setReviewReminders((prev) => prev.filter((r) => r.id !== id));
    onLog?.('Review reminder deleted', 'Plateforme');
  };

  // ── PAST-CUSTOMER REVIEW CAMPAIGNS (#19) ─────────────────────────────────
  const savePastReviewCampaign = async (
    input: Omit<CrmPastReviewCampaign, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmPastReviewCampaign> => {
    const cleanName = clampText(input.name, PAST_CAMPAIGN_LIMITS.name);
    const cleanMsg = clampText(input.messageTemplate, PAST_CAMPAIGN_LIMITS.messageTemplate);
    if (!cleanName || !cleanMsg) throw new Error('Campaign name and message are required.');
    const channel: ReviewReminderChannel = (REVIEW_REMINDER_CHANNELS as string[]).includes(input.channel)
      ? input.channel
      : 'sms';
    const audienceFilter: PastCampaignAudience = (PAST_CAMPAIGN_AUDIENCES as string[]).includes(input.audienceFilter)
      ? input.audienceFilter
      : 'all_unreviewed';
    const status: PastCampaignStatus = (PAST_CAMPAIGN_STATUSES as string[]).includes(input.status)
      ? input.status
      : 'draft';
    const id = existingId || makeDocId('pcamp');
    const now = new Date().toISOString();
    const existing = existingId ? pastReviewCampaigns.find((c) => c.id === existingId) : undefined;
    const record: CrmPastReviewCampaign = {
      id,
      ownerId: existing?.ownerId || ownerId,
      name: cleanName,
      channel,
      audienceFilter,
      batchSizePerDay: Math.max(1, Math.min(100, Math.round(Number(input.batchSizePerDay) || 15))),
      status,
      messageTemplate: cleanMsg,
      invitedCount: Math.max(0, Math.min(10000, Math.round(Number(input.invitedCount) || 0))),
      convertedCount: Math.max(0, Math.min(10000, Math.round(Number(input.convertedCount) || 0))),
      createdAtIso: existing?.createdAtIso || now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          name: record.name,
          channel: record.channel,
          audienceFilter: record.audienceFilter,
          batchSizePerDay: record.batchSizePerDay,
          status: record.status,
          messageTemplate: record.messageTemplate,
          invitedCount: record.invitedCount,
          convertedCount: record.convertedCount,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmPastReviewCampaigns', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmPastReviewCampaigns', id), {
            ...baseFields,
            ownerId: record.ownerId,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmPastReviewCampaigns/${id}`);
      }
    }

    setPastReviewCampaigns((prev) =>
      (existingId ? prev.map((c) => (c.id === id ? record : c)) : [record, ...prev]).sort((a, b) =>
        b.updatedAtIso.localeCompare(a.updatedAtIso),
      ),
    );
    onLog?.(`Past-customer campaign ${existingId ? 'updated' : 'saved'}: ${record.name}`, 'Plateforme');
    return record;
  };

  const deletePastReviewCampaign = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmPastReviewCampaigns', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmPastReviewCampaigns/${id}`);
      }
    }
    setPastReviewCampaigns((prev) => prev.filter((c) => c.id !== id));
    onLog?.('Past-customer campaign deleted', 'Plateforme');
  };

  // ── GOOGLE BUSINESS PROFILE INTEGRATION (#20) ────────────────────────────
  const saveGbpProfile = async (
    next: Omit<CrmGbpProfile, 'ownerId' | 'updatedAtIso'>,
  ): Promise<CrmGbpProfile> => {
    const cleanName = clampText(next.businessName, GBP_LIMITS.businessName);
    if (!cleanName) throw new Error('Business name is required.');
    const connectionStatus: GbpConnectionStatus = (GBP_CONNECTION_STATUSES as string[]).includes(next.connectionStatus)
      ? next.connectionStatus
      : 'not_connected';
    const record: CrmGbpProfile = {
      ownerId,
      businessName: cleanName,
      primaryCategory: clampText(next.primaryCategory || '', GBP_LIMITS.primaryCategory),
      phone: clampText(next.phone || '', GBP_LIMITS.phone),
      websiteUrl: clampText(sanitizeSafeHttpUrl(next.websiteUrl || ''), GBP_LIMITS.url),
      reviewUrl: clampText(sanitizeSafeHttpUrl(next.reviewUrl || ''), GBP_LIMITS.url),
      mapsUrl: clampText(sanitizeSafeHttpUrl(next.mapsUrl || ''), GBP_LIMITS.url),
      address: clampText(next.address || '', GBP_LIMITS.address),
      openingHours: clampText(next.openingHours || '', GBP_LIMITS.openingHours),
      description: clampText(next.description || '', GBP_LIMITS.description),
      connectionStatus,
      syncReviewsEnabled: Boolean(next.syncReviewsEnabled),
      syncPostsEnabled: Boolean(next.syncPostsEnabled),
      syncQaEnabled: Boolean(next.syncQaEnabled),
      syncHoursEnabled: Boolean(next.syncHoursEnabled),
      updatedAtIso: new Date().toISOString(),
    };

    if (user) {
      try {
        await setDoc(doc(db, 'crmGbpProfiles', user.uid), {
          ownerId: user.uid,
          businessName: record.businessName,
          primaryCategory: record.primaryCategory,
          phone: record.phone,
          websiteUrl: record.websiteUrl,
          reviewUrl: record.reviewUrl,
          mapsUrl: record.mapsUrl,
          address: record.address,
          openingHours: record.openingHours,
          description: record.description,
          connectionStatus: record.connectionStatus,
          syncReviewsEnabled: record.syncReviewsEnabled,
          syncPostsEnabled: record.syncPostsEnabled,
          syncQaEnabled: record.syncQaEnabled,
          syncHoursEnabled: record.syncHoursEnabled,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `crmGbpProfiles/${user.uid}`);
      }
    }

    setGbpProfile(record);
    onLog?.(`Google Business Profile updated: ${record.businessName}`, 'Plateforme');
    return record;
  };

  // ── AI REVIEW REPLY TEMPLATES (#21) ──────────────────────────────────────
  const saveReplyTemplate = async (
    input: Omit<CrmReplyTemplate, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmReplyTemplate> => {
    const cleanName = clampText(input.name, REPLY_TEMPLATE_LIMITS.name);
    const cleanBody = clampText(input.body, REPLY_TEMPLATE_LIMITS.body);
    if (!cleanName || !cleanBody) throw new Error('Template name and body are required.');
    const tone: ReplyDraftTone = (REPLY_DRAFT_TONES as string[]).includes(input.tone)
      ? input.tone
      : 'warm';
    const language: ReplyTemplateLang = (REPLY_TEMPLATE_LANGS as string[]).includes(input.language)
      ? input.language
      : 'fr';
    const ratingBand: ReplyRatingBand = (REPLY_RATING_BANDS as string[]).includes(input.ratingBand)
      ? input.ratingBand
      : 'high';
    const cleanSignature = clampText(input.signature || '', REPLY_TEMPLATE_LIMITS.signature);
    const id = existingId || makeDocId('rtpl');
    const now = new Date().toISOString();
    const existing = existingId ? replyTemplates.find((t) => t.id === existingId) : undefined;
    const record: CrmReplyTemplate = {
      id,
      ownerId: existing?.ownerId || ownerId,
      name: cleanName,
      tone,
      language,
      ratingBand,
      body: cleanBody,
      signature: cleanSignature,
      createdAtIso: existing?.createdAtIso || now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          name: record.name,
          tone: record.tone,
          language: record.language,
          ratingBand: record.ratingBand,
          body: record.body,
          signature: record.signature,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmReplyTemplates', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmReplyTemplates', id), {
            ...baseFields,
            ownerId: record.ownerId,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmReplyTemplates/${id}`);
      }
    }

    setReplyTemplates((prev) =>
      (existingId ? prev.map((t) => (t.id === id ? record : t)) : [record, ...prev]).sort((a, b) =>
        b.updatedAtIso.localeCompare(a.updatedAtIso),
      ),
    );
    onLog?.(`Reply template ${existingId ? 'updated' : 'saved'}: ${record.name}`, 'Plateforme');
    return record;
  };

  const deleteReplyTemplate = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmReplyTemplates', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmReplyTemplates/${id}`);
      }
    }
    setReplyTemplates((prev) => prev.filter((t) => t.id !== id));
    onLog?.('Reply template deleted', 'Plateforme');
  };

  // ── REVIEW & REPUTATION ALERTS (#23) ─────────────────────────────────────
  const saveReviewAlertRule = async (
    next: Omit<CrmReviewAlertRule, 'ownerId' | 'updatedAtIso'>,
  ): Promise<CrmReviewAlertRule> => {
    const now = new Date().toISOString();
    const targetOwnerId = user?.uid || ownerId;
    const record: CrmReviewAlertRule = {
      ownerId: targetOwnerId,
      alertLowRatingEnabled: Boolean(next.alertLowRatingEnabled),
      lowRatingThreshold: Math.max(1, Math.min(4, Math.round(Number(next.lowRatingThreshold) || 3))),
      alertNewReviewEnabled: Boolean(next.alertNewReviewEnabled),
      alertUnrepliedHours: Math.max(4, Math.min(168, Math.round(Number(next.alertUnrepliedHours) || 24))),
      alertMissedCallEnabled: Boolean(next.alertMissedCallEnabled),
      notifyEmail: Boolean(next.notifyEmail),
      notifySms: Boolean(next.notifySms),
      notifyInApp: Boolean(next.notifyInApp),
      recipientEmail: clampText(next.recipientEmail || '', REVIEW_ALERT_LIMITS.recipientEmail),
      recipientPhone: clampText(next.recipientPhone || '', REVIEW_ALERT_LIMITS.recipientPhone),
      quietHoursStart: clampText(next.quietHoursStart || '', REVIEW_ALERT_LIMITS.quietTime),
      quietHoursEnd: clampText(next.quietHoursEnd || '', REVIEW_ALERT_LIMITS.quietTime),
      weeklyDigestEnabled: Boolean(next.weeklyDigestEnabled),
      updatedAtIso: now,
    };

    if (user) {
      try {
        await setDoc(doc(db, 'crmReviewAlertRules', user.uid), {
          ownerId: user.uid,
          alertLowRatingEnabled: record.alertLowRatingEnabled,
          lowRatingThreshold: record.lowRatingThreshold,
          alertNewReviewEnabled: record.alertNewReviewEnabled,
          alertUnrepliedHours: record.alertUnrepliedHours,
          alertMissedCallEnabled: record.alertMissedCallEnabled,
          notifyEmail: record.notifyEmail,
          notifySms: record.notifySms,
          notifyInApp: record.notifyInApp,
          recipientEmail: record.recipientEmail,
          recipientPhone: record.recipientPhone,
          quietHoursStart: record.quietHoursStart,
          quietHoursEnd: record.quietHoursEnd,
          weeklyDigestEnabled: record.weeklyDigestEnabled,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `crmReviewAlertRules/${user.uid}`);
      }
    }

    setReviewAlertRule(record);
    onLog?.('Review alert rules updated', 'Plateforme');
    return record;
  };

  // ── SOCIAL ACCOUNTS MANAGER (#25) ────────────────────────────────────────
  const saveSocialAccount = async (
    input: Omit<CrmSocialAccount, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmSocialAccount> => {
    const cleanName = clampText(input.displayName, SOCIAL_ACCOUNT_LIMITS.displayName);
    if (!cleanName) throw new Error('Account display name is required.');
    const platform: SocialAccountPlatform = (SOCIAL_ACCOUNT_PLATFORMS as string[]).includes(input.platform)
      ? input.platform
      : 'google';
    const status: SocialAccountStatus = (SOCIAL_ACCOUNT_STATUSES as string[]).includes(input.status)
      ? input.status
      : 'not_connected';
    const id = existingId || makeDocId('sacc');
    const now = new Date().toISOString();
    const existing = existingId ? socialAccounts.find((a) => a.id === existingId) : undefined;
    const record: CrmSocialAccount = {
      id,
      ownerId: existing?.ownerId || ownerId,
      platform,
      displayName: cleanName,
      handle: clampText(input.handle || '', SOCIAL_ACCOUNT_LIMITS.handle),
      profileUrl: sanitizeSafeHttpUrl(clampText(input.profileUrl || '', SOCIAL_ACCOUNT_LIMITS.profileUrl)),
      status,
      postsPerWeekTarget: Math.max(0, Math.min(21, Math.round(Number(input.postsPerWeekTarget) || 0))),
      autoCrosspostEnabled: Boolean(input.autoCrosspostEnabled),
      notes: clampText(input.notes || '', SOCIAL_ACCOUNT_LIMITS.notes),
      createdAtIso: existing?.createdAtIso || now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          platform: record.platform,
          displayName: record.displayName,
          handle: record.handle,
          profileUrl: record.profileUrl,
          status: record.status,
          postsPerWeekTarget: record.postsPerWeekTarget,
          autoCrosspostEnabled: record.autoCrosspostEnabled,
          notes: record.notes,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmSocialAccounts', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmSocialAccounts', id), {
            ...baseFields,
            ownerId: record.ownerId,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmSocialAccounts/${id}`);
      }
    }

    setSocialAccounts((prev) =>
      (existingId ? prev.map((a) => (a.id === id ? record : a)) : [record, ...prev]).sort((a, b) =>
        b.updatedAtIso.localeCompare(a.updatedAtIso),
      ),
    );
    onLog?.(`Social account ${existingId ? 'updated' : 'saved'}: ${record.displayName}`, 'Plateforme');
    return record;
  };

  const deleteSocialAccount = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmSocialAccounts', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmSocialAccounts/${id}`);
      }
    }
    setSocialAccounts((prev) => prev.filter((a) => a.id !== id));
    onLog?.('Social account deleted', 'Plateforme');
  };

  return {
    isLive,
    realtimeActive,
    loading,
    error,
    customers,
    leads,
    jobs,
    team,
    estimates,
    invoices,
    comms,
    reviews,
    campaigns,
    voiceAgents,
    trackingNumbers,
    trackedCalls,
    missedSmsRules,
    missedSmsLogs,
    callRecordings,
    socialThreads,
    socialMessages,
    emailSequences,
    emailLogs,
    reputationEntries,
    reviewCards,
    reviewReminders,
    pastReviewCampaigns,
    gbpProfile,
    replyTemplates,
    reviewAlertRule,
    socialAccounts,
    settings,
    config,
    entitlements,
    reload: loadFromFirestore,
    saveCustomer,
    deleteCustomer,
    saveLead,
    deleteLead,
    saveJob,
    deleteJob,
    saveTeamMember,
    deleteTeamMember,
    saveEstimate,
    deleteEstimate,
    saveInvoice,
    deleteInvoice,
    saveComm,
    deleteComm,
    saveReview,
    deleteReview,
    saveCampaign,
    deleteCampaign,
    saveVoiceAgent,
    deleteVoiceAgent,
    saveTrackingNumber,
    deleteTrackingNumber,
    saveTrackedCall,
    deleteTrackedCall,
    saveMissedSmsRule,
    deleteMissedSmsRule,
    saveMissedSmsLog,
    deleteMissedSmsLog,
    saveCallRecording,
    deleteCallRecording,
    subscribeSocialMessages,
    saveSocialThread,
    sendSocialMessage,
    deleteSocialThread,
    saveEmailSequence,
    deleteEmailSequence,
    saveEmailLog,
    deleteEmailLog,
    saveReputationEntry,
    deleteReputationEntry,
    saveReviewCard,
    deleteReviewCard,
    saveReviewReminder,
    deleteReviewReminder,
    savePastReviewCampaign,
    deletePastReviewCampaign,
    saveGbpProfile,
    saveReplyTemplate,
    deleteReplyTemplate,
    saveReviewAlertRule,
    saveSocialAccount,
    deleteSocialAccount,
    saveSettings,
    saveConfig,
    seedDemoDataToFirestore,
  };
}
