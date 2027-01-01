import { useMemo, useState, type FormEvent } from 'react';
import {
  Users,
  Plus,
  Edit3,
  Trash2,
  Send,
  Play,
  Pause,
  CheckCircle2,
  Info,
  Download,
  MessageSquare,
  Mail,
  MessageCircle,
  ExternalLink,
  Copy,
  Check,
  Gauge,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmConfig,
  type CrmCustomer,
  type CrmPastReviewCampaign,
  type CrmReviewRequest,
  type CrmSettings,
  type PastCampaignAudience,
  type PastCampaignStatus,
  type ReviewChannel,
  type ReviewReminderChannel,
  PAST_CAMPAIGN_AUDIENCES,
  PAST_CAMPAIGN_LIMITS,
  PAST_CAMPAIGN_STATUSES,
  REVIEW_REMINDER_CHANNELS,
} from '../../types/crm';
import { normalizeSafeUrl, normalizeWhatsAppInput } from './cardOcr';
import { CrmModal, KpiStat, crmInputClass, crmLabelClass, exportCsv } from './CrmShared';

interface PastCustomerCampaignsViewProps {
  lang: Lang;
  campaigns: CrmPastReviewCampaign[];
  customers: CrmCustomer[];
  reviews: CrmReviewRequest[];
  settings: CrmSettings;
  config: CrmConfig;
  onSaveCampaign: (
    input: Omit<CrmPastReviewCampaign, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmPastReviewCampaign>;
  onDeleteCampaign: (id: string) => Promise<void>;
  onSaveReview: (
    input: Omit<CrmReviewRequest, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmReviewRequest>;
}

const AUDIENCE_LABELS: Record<PastCampaignAudience, { fr: string; en: string; es: string }> = {
  all_unreviewed: {
    fr: 'Tous sans demande d’avis',
    en: 'All unreviewed customers',
    es: 'Todos sin solicitud',
  },
  completed: {
    fr: 'Clients actifs / terminés',
    en: 'Active / completed customers',
    es: 'Clientes activos / finalizados',
  },
  vip: {
    fr: 'Clients VIP / fidèles',
    en: 'VIP / repeat customers',
    es: 'Clientes VIP / fieles',
  },
  recent_90d: {
    fr: '90 derniers jours',
    en: 'Last 90 days',
    es: 'Últimos 90 días',
  },
};

const STATUS_META: Record<
  PastCampaignStatus,
  { fr: string; en: string; es: string; badge: string }
> = {
  draft: {
    fr: 'Brouillon',
    en: 'Draft',
    es: 'Borrador',
    badge: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  },
  active: {
    fr: 'Active',
    en: 'Active',
    es: 'Activa',
    badge: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300',
  },
  paused: {
    fr: 'En pause',
    en: 'Paused',
    es: 'Pausada',
    badge: 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
  },
  completed: {
    fr: 'Terminée',
    en: 'Completed',
    es: 'Finalizada',
    badge: 'bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300',
  },
};

const CHANNEL_META: Record<
  ReviewReminderChannel,
  { fr: string; en: string; es: string; badge: string }
> = {
  sms: {
    fr: 'SMS',
    en: 'SMS',
    es: 'SMS',
    badge: 'bg-[#16B8A6]/12 text-[#0E7A6E] dark:text-[#16B8A6]',
  },
  whatsapp: {
    fr: 'WhatsApp',
    en: 'WhatsApp',
    es: 'WhatsApp',
    badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
  },
  email: {
    fr: 'E-mail',
    en: 'Email',
    es: 'Correo',
    badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300',
  },
};

const COPY = {
  fr: {
    title: 'Campagnes anciens clients',
    subtitle: 'Réactivez vos anciens clients satisfaits par petits lots quotidiens pour obtenir un flux régulier d’avis Google naturels.',
    exportCsv: 'Exporter CSV',
    newCampaign: 'Nouvelle campagne',
    notice: 'Vos campagnes, segments d’audience et lots ajoutés au suivi sont sauvegardés en direct. Les liens SMS, WhatsApp et e-mail fonctionnent immédiatement ; l’envoi automatique cadencé chaque jour s’activera dès le branchement de vos comptes SMS, e-mail ou Google Business Profile.',
    kpiEligible: 'Clients éligibles',
    kpiEligibleSub: 'Sans demande d’avis à ce jour',
    kpiActive: 'Campagnes actives',
    kpiActiveSub: (total: number) => `Sur ${total} campagne(s)`,
    kpiInvited: 'Invitations lancées',
    kpiInvitedSub: 'Cumul sur vos campagnes',
    kpiReceived: 'Avis reçus (global)',
    kpiReceivedSub: 'Depuis votre suivi d’avis',
    campaignsTitle: 'Vos campagnes',
    campaignsEmpty: 'Aucune campagne pour le moment. Créez votre première campagne ci-dessus.',
    perDay: (n: number) => `${n} / jour`,
    invitedStat: (n: number) => `${n} invité(s)`,
    convertedStat: (n: number) => `${n} avis`,
    launchBtn: 'Activer',
    pauseBtn: 'Pause',
    completeBtn: 'Terminer',
    edit: 'Modifier',
    delete: 'Supprimer',
    confirmDelete: 'Confirmer ?',
    cancel: 'Annuler',
    batchTitle: 'Sélectionner un lot à inviter',
    batchSub: 'Cochez des anciens clients puis ajoutez-les en une fois à votre suivi des demandes d’avis.',
    activeCampaignLabel: 'Campagne associée',
    selectDailyBatch: (n: number) => `Sélectionner le lot (${n})`,
    clearSelection: 'Tout désélectionner',
    queueSelected: (n: number) => `Lancer le lot (${n})`,
    queueing: 'Ajout en cours...',
    queuedToast: (n: number) => `${n} client(s) ajouté(s) au suivi des demandes d’avis.`,
    noEligible: 'Tous les clients de ce segment ont déjà une demande d’avis enregistrée.',
    copyMsg: 'Copier',
    copied: 'Copié',
    sendSms: 'SMS (1 clic)',
    sendWa: 'WhatsApp',
    sendEmail: 'E-mail',
    modalNew: 'Nouvelle campagne anciens clients',
    modalEdit: 'Modifier la campagne',
    modalSub: 'Variables disponibles : {nom}, {entreprise}, {lien}',
    fName: 'Nom de la campagne *',
    fChannel: 'Canal principal',
    fAudience: 'Segment cible',
    fBatch: 'Cadence max (clients / jour)',
    fStatus: 'Statut',
    fMsg: 'Message d’invitation *',
    save: 'Enregistrer',
    saving: 'Enregistrement...',
    errReq: 'Le nom et le message sont obligatoires.',
    emailSubject: (company: string) => `Merci pour votre confiance envers ${company}`,
    defaultMsg: 'Bonjour {nom}, merci d’avoir fait confiance à {entreprise} ! Si vous êtes satisfait de notre travail, un petit avis Google nous aide énormément : {lien}',
  },
  en: {
    title: 'Past-Customer Campaigns',
    subtitle: 'Re-engage satisfied past customers in steady daily batches to earn a natural, consistent stream of Google reviews.',
    exportCsv: 'Export CSV',
    newCampaign: 'New Campaign',
    notice: 'Your campaigns, audience filters, and queued batches persist live. SMS, WhatsApp, and email launch links work right away; unattended daily throttled sending activates once your SMS, email, or Google Business Profile account is connected.',
    kpiEligible: 'Eligible Customers',
    kpiEligibleSub: 'No review request logged yet',
    kpiActive: 'Active Campaigns',
    kpiActiveSub: (total: number) => `Of ${total} total`,
    kpiInvited: 'Invites Launched',
    kpiInvitedSub: 'Across all campaigns',
    kpiReceived: 'Reviews Received',
    kpiReceivedSub: 'Across your review tracker',
    campaignsTitle: 'Your Campaigns',
    campaignsEmpty: 'No past-customer campaigns yet. Create your first one above.',
    perDay: (n: number) => `${n} / day`,
    invitedStat: (n: number) => `${n} invited`,
    convertedStat: (n: number) => `${n} reviews`,
    launchBtn: 'Activate',
    pauseBtn: 'Pause',
    completeBtn: 'Complete',
    edit: 'Edit',
    delete: 'Delete',
    confirmDelete: 'Confirm?',
    cancel: 'Cancel',
    batchTitle: 'Select a Batch to Invite',
    batchSub: 'Pick past customers and queue them into your review request tracker in one click.',
    activeCampaignLabel: 'Linked campaign',
    selectDailyBatch: (n: number) => `Select daily batch (${n})`,
    clearSelection: 'Clear selection',
    queueSelected: (n: number) => `Queue batch (${n})`,
    queueing: 'Queueing...',
    queuedToast: (n: number) => `${n} customer(s) added to your review request tracker.`,
    noEligible: 'Every customer in this segment already has a logged review request.',
    copyMsg: 'Copy',
    copied: 'Copied',
    sendSms: 'SMS (1-click)',
    sendWa: 'WhatsApp',
    sendEmail: 'Email',
    modalNew: 'New Past-Customer Campaign',
    modalEdit: 'Edit Campaign',
    modalSub: 'Available variables: {nom}, {entreprise}, {lien}',
    fName: 'Campaign Name *',
    fChannel: 'Primary Channel',
    fAudience: 'Target Audience',
    fBatch: 'Daily Pacing (customers / day)',
    fStatus: 'Status',
    fMsg: 'Invitation Message *',
    save: 'Save',
    saving: 'Saving...',
    errReq: 'Campaign name and message are required.',
    emailSubject: (company: string) => `Thank you for choosing ${company}`,
    defaultMsg: 'Hi {nom}, thanks again for choosing {entreprise}! If you enjoyed our service, a quick Google review means a lot to us: {lien}',
  },
  es: {
    title: 'Campañas de clientes anteriores',
    subtitle: 'Reactiva a tus clientes satisfechos en pequeños lotes diarios para conseguir un flujo constante y natural de reseñas Google.',
    exportCsv: 'Exportar CSV',
    newCampaign: 'Nueva campaña',
    notice: 'Tus campañas, segmentos y lotes añadidos se guardan en tiempo real. Los enlaces de SMS, WhatsApp y correo funcionan ahora mismo; el envío automático diario se activará al conectar tus cuentas de SMS, correo o Google Business Profile.',
    kpiEligible: 'Clientes elegibles',
    kpiEligibleSub: 'Sin solicitud de reseña aún',
    kpiActive: 'Campañas activas',
    kpiActiveSub: (total: number) => `De ${total} en total`,
    kpiInvited: 'Invitaciones lanzadas',
    kpiInvitedSub: 'Total en campañas',
    kpiReceived: 'Reseñas recibidas',
    kpiReceivedSub: 'En tu seguimiento global',
    campaignsTitle: 'Tus campañas',
    campaignsEmpty: 'Aún no hay campañas. Crea tu primera campaña arriba.',
    perDay: (n: number) => `${n} / día`,
    invitedStat: (n: number) => `${n} invitado(s)`,
    convertedStat: (n: number) => `${n} reseñas`,
    launchBtn: 'Activar',
    pauseBtn: 'Pausar',
    completeBtn: 'Finalizar',
    edit: 'Editar',
    delete: 'Eliminar',
    confirmDelete: '¿Confirmar?',
    cancel: 'Cancelar',
    batchTitle: 'Seleccionar un lote para invitar',
    batchSub: 'Marca clientes anteriores y añádelos en un clic a tu seguimiento de solicitudes.',
    activeCampaignLabel: 'Campaña asociada',
    selectDailyBatch: (n: number) => `Seleccionar lote (${n})`,
    clearSelection: 'Limpiar selección',
    queueSelected: (n: number) => `Lanzar lote (${n})`,
    queueing: 'Añadiendo...',
    queuedToast: (n: number) => `${n} cliente(s) añadidos al seguimiento de reseñas.`,
    noEligible: 'Todos los clientes de este segmento ya tienen una solicitud registrada.',
    copyMsg: 'Copiar',
    copied: 'Copiado',
    sendSms: 'SMS (1 clic)',
    sendWa: 'WhatsApp',
    sendEmail: 'Correo',
    modalNew: 'Nueva campaña de clientes',
    modalEdit: 'Editar campaña',
    modalSub: 'Variables disponibles: {nom}, {entreprise}, {lien}',
    fName: 'Nombre de la campaña *',
    fChannel: 'Canal principal',
    fAudience: 'Audiencia objetivo',
    fBatch: 'Ritmo diario (clientes / día)',
    fStatus: 'Estado',
    fMsg: 'Mensaje de invitación *',
    save: 'Guardar',
    saving: 'Guardando...',
    errReq: 'El nombre y el mensaje son obligatorios.',
    emailSubject: (company: string) => `Gracias por confiar en ${company}`,
    defaultMsg: 'Hola {nom}, gracias de nuevo por confiar en {entreprise}. Si quedaste satisfecho, una reseña rápida en Google nos ayuda mucho: {lien}',
  },
} as const;

function cleanPhone(phone: string): string {
  return phone.replace(/[^\d+]/g, '');
}

function mapCampaignChannelToReviewChannel(ch: ReviewReminderChannel): ReviewChannel {
  return ch === 'email' ? 'Email' : 'SMS';
}

export function PastCustomerCampaignsView({
  lang,
  campaigns,
  customers,
  reviews,
  settings,
  config,
  onSaveCampaign,
  onDeleteCampaign,
  onSaveReview,
}: PastCustomerCampaignsViewProps) {
  const c = COPY[lang];
  const company = settings.companyName || 'LocalBoost';
  const safeUrl = normalizeSafeUrl((config.googleReviewUrl || '').trim()) || '[lien-google]';

  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(campaigns[0]?.id || '');
  const [audienceFilter, setAudienceFilter] = useState<PastCampaignAudience>('all_unreviewed');
  const [selectedCustomerIds, setSelectedCustomerIds] = useState<string[]>([]);
  const [queueing, setQueueing] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CrmPastReviewCampaign | null>(null);
  const [form, setForm] = useState<{
    name: string;
    channel: ReviewReminderChannel;
    audienceFilter: PastCampaignAudience;
    batchSizePerDay: number;
    status: PastCampaignStatus;
    messageTemplate: string;
  }>({
    name: '',
    channel: 'sms',
    audienceFilter: 'all_unreviewed',
    batchSizePerDay: 15,
    status: 'draft',
    messageTemplate: c.defaultMsg,
  });
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const selectedCampaign = useMemo(
    () => campaigns.find((x) => x.id === selectedCampaignId) || campaigns[0] || null,
    [campaigns, selectedCampaignId],
  );

  const unreviewedCustomers = useMemo(
    () => customers.filter((cust) => !reviews.some((r) => r.customerId === cust.id)),
    [customers, reviews],
  );

  const filteredAudience = useMemo(() => {
    const cutoff = Date.now() - 90 * 86_400_000;
    return unreviewedCustomers.filter((cust) => {
      if (audienceFilter === 'vip') {
        const hay = `${(cust.tags || []).join(' ')} ${cust.notes || ''}`.toLowerCase();
        return hay.includes('vip') || hay.includes('fid') || hay.includes('repeat') || cust.status === 'active';
      }
      if (audienceFilter === 'completed') {
        return cust.status === 'active';
      }
      if (audienceFilter === 'recent_90d') {
        const ts = Date.parse(cust.createdAtIso || '');
        return !Number.isNaN(ts) && ts >= cutoff;
      }
      return true;
    });
  }, [unreviewedCustomers, audienceFilter]);

  const stats = useMemo(() => {
    const activeCount = campaigns.filter((x) => x.status === 'active').length;
    const totalInvited = campaigns.reduce((s, x) => s + (x.invitedCount || 0), 0);
    const totalReceived = reviews.filter((r) => r.status === 'Received').length;
    return {
      eligible: unreviewedCustomers.length,
      activeCount,
      totalCampaigns: campaigns.length,
      totalInvited,
      totalReceived,
    };
  }, [campaigns, reviews, unreviewedCustomers.length]);

  const interpolate = (tpl: string, name: string) =>
    tpl
      .replace(/\{nom\}/gi, name.split(' ')[0] || name)
      .replace(/\{entreprise\}/gi, company)
      .replace(/\{lien\}/gi, safeUrl);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((p) => (p === id ? '' : p)), 1800);
  };

  const toggleCustomer = (id: string) => {
    setSelectedCustomerIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const selectDailyBatch = () => {
    const size = Math.min(20, selectedCampaign?.batchSizePerDay || 15);
    setSelectedCustomerIds(filteredAudience.slice(0, size).map((cust) => cust.id));
  };

  const handleQueueBatch = async () => {
    const targets = filteredAudience.filter((cust) => selectedCustomerIds.includes(cust.id)).slice(0, 20);
    if (targets.length === 0) return;
    setQueueing(true);
    try {
      const ch = mapCampaignChannelToReviewChannel(selectedCampaign?.channel || 'sms');
      const campName = selectedCampaign?.name || c.title;
      for (const cust of targets) {
        await onSaveReview({
          customerId: cust.id,
          customerName: cust.name,
          channel: ch,
          status: 'Requested',
          rating: 0,
          notes: `Campagne : ${campName}`.slice(0, 500),
        });
      }
      if (selectedCampaign) {
        await onSaveCampaign(
          {
            name: selectedCampaign.name,
            channel: selectedCampaign.channel,
            audienceFilter: selectedCampaign.audienceFilter,
            batchSizePerDay: selectedCampaign.batchSizePerDay,
            status: selectedCampaign.status === 'draft' ? 'active' : selectedCampaign.status,
            messageTemplate: selectedCampaign.messageTemplate,
            invitedCount: selectedCampaign.invitedCount + targets.length,
            convertedCount: selectedCampaign.convertedCount,
          },
          selectedCampaign.id,
        );
      }
      setSelectedCustomerIds([]);
      setToastMsg(c.queuedToast(targets.length));
      window.setTimeout(() => setToastMsg(''), 3200);
    } finally {
      setQueueing(false);
    }
  };

  const handleQuickStatus = async (camp: CrmPastReviewCampaign, status: PastCampaignStatus) => {
    await onSaveCampaign(
      {
        name: camp.name,
        channel: camp.channel,
        audienceFilter: camp.audienceFilter,
        batchSizePerDay: camp.batchSizePerDay,
        status,
        messageTemplate: camp.messageTemplate,
        invitedCount: camp.invitedCount,
        convertedCount: camp.convertedCount,
      },
      camp.id,
    );
  };

  const openNewModal = () => {
    setEditing(null);
    setForm({
      name: '',
      channel: 'sms',
      audienceFilter: 'all_unreviewed',
      batchSizePerDay: 15,
      status: 'draft',
      messageTemplate: c.defaultMsg,
    });
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (camp: CrmPastReviewCampaign) => {
    setEditing(camp);
    setForm({
      name: camp.name,
      channel: camp.channel,
      audienceFilter: camp.audienceFilter,
      batchSizePerDay: camp.batchSizePerDay,
      status: camp.status,
      messageTemplate: camp.messageTemplate,
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.messageTemplate.trim()) {
      setFormError(c.errReq);
      return;
    }
    setFormError('');
    setSaving(true);
    try {
      const saved = await onSaveCampaign(
        {
          name: form.name.trim(),
          channel: form.channel,
          audienceFilter: form.audienceFilter,
          batchSizePerDay: Math.max(1, Math.min(100, Number(form.batchSizePerDay) || 15)),
          status: form.status,
          messageTemplate: form.messageTemplate.trim(),
          invitedCount: editing?.invitedCount || 0,
          convertedCount: editing?.convertedCount || 0,
        },
        editing?.id,
      );
      setSelectedCampaignId(saved.id);
      setAudienceFilter(saved.audienceFilter);
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleExportCsv = () => {
    exportCsv(
      'campagnes-anciens-clients.csv',
      ['Name', 'Phone', 'Email', 'City', 'Status'],
      filteredAudience.map((cust) => [cust.name, cust.phone, cust.email, cust.city, cust.status]),
    );
  };

  const activeTemplate = selectedCampaign?.messageTemplate || c.defaultMsg;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white flex items-center gap-2.5">
            <Users className="h-6 w-6 text-[#16B8A6] shrink-0" />
            <span>{c.title}</span>
          </h2>
          <p className="mt-1 text-sm text-[#475569] dark:text-slate-300 max-w-2xl">
            {c.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredAudience.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3.5 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-100 hover:border-[#16B8A6] disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            <span>{c.exportCsv}</span>
          </button>
          <button
            type="button"
            onClick={openNewModal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-[#0B1426] hover:opacity-95"
          >
            <Plus className="h-4 w-4" />
            <span>{c.newCampaign}</span>
          </button>
        </div>
      </div>

      {/* Transparency banner */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F7F9FC] dark:bg-slate-900/60 px-4 py-3 text-xs text-[#475569] dark:text-slate-300">
        <Info className="h-4 w-4 shrink-0 text-[#16B8A6] mt-0.5" />
        <span>{c.notice}</span>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiStat label={c.kpiEligible} value={stats.eligible} sub={c.kpiEligibleSub} />
        <KpiStat
          label={c.kpiActive}
          value={stats.activeCount}
          sub={c.kpiActiveSub(stats.totalCampaigns)}
        />
        <KpiStat label={c.kpiInvited} value={stats.totalInvited} sub={c.kpiInvitedSub} />
        <KpiStat label={c.kpiReceived} value={stats.totalReceived} sub={c.kpiReceivedSub} />
      </div>

      {/* Campaign Cards */}
      <section className="space-y-3">
        <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
          {c.campaignsTitle}
        </h3>
        {campaigns.length === 0 ? (
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-8 text-center text-xs text-[#64748B] dark:text-slate-400">
            {c.campaignsEmpty}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {campaigns.map((camp) => {
              const stMeta = STATUS_META[camp.status] || STATUS_META.draft;
              const chMeta = CHANNEL_META[camp.channel] || CHANNEL_META.sms;
              const isSelected = selectedCampaign?.id === camp.id;

              return (
                <div
                  key={camp.id}
                  onClick={() => {
                    setSelectedCampaignId(camp.id);
                    setAudienceFilter(camp.audienceFilter);
                  }}
                  className={`cursor-pointer rounded-2xl border bg-white dark:bg-[#0D1117] p-5 flex flex-col justify-between gap-4 transition-colors ${
                    isSelected
                      ? 'border-[#16B8A6] ring-1 ring-[#16B8A6]/30'
                      : 'border-[#E5EAF1] dark:border-slate-800 hover:border-[#16B8A6]/60'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-display text-base font-bold text-[#14213D] dark:text-white truncate">
                          {camp.name}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${stMeta.badge}`}>
                            {stMeta[lang]}
                          </span>
                          <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${chMeta.badge}`}>
                            {chMeta[lang]}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-md bg-[#EEF2F6] dark:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-[#334155] dark:text-slate-200">
                            <Gauge className="h-3 w-3 text-[#16B8A6]" />
                            <span>{c.perDay(camp.batchSizePerDay)}</span>
                          </span>
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400 whitespace-nowrap">
                        {AUDIENCE_LABELS[camp.audienceFilter][lang]}
                      </span>
                    </div>

                    <p className="rounded-xl bg-[#F7F9FC] dark:bg-slate-900/60 p-3 text-xs text-[#475569] dark:text-slate-300 leading-relaxed whitespace-pre-line line-clamp-3">
                      {camp.messageTemplate}
                    </p>

                    <div className="flex items-center gap-4 text-xs font-semibold text-[#14213D] dark:text-slate-200">
                      <span>{c.invitedStat(camp.invitedCount)}</span>
                      <span className="text-[#0E7A6E] dark:text-[#16B8A6]">
                        {c.convertedStat(camp.convertedCount)}
                      </span>
                    </div>
                  </div>

                  <div
                    className="pt-3 border-t border-[#E5EAF1] dark:border-slate-800 flex flex-wrap items-center justify-between gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex flex-wrap items-center gap-1.5">
                      {camp.status !== 'active' && camp.status !== 'completed' && (
                        <button
                          type="button"
                          onClick={() => void handleQuickStatus(camp, 'active')}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#16B8A6]/15 px-2.5 py-1.5 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6]"
                        >
                          <Play className="h-3 w-3" />
                          <span>{c.launchBtn}</span>
                        </button>
                      )}
                      {camp.status === 'active' && (
                        <button
                          type="button"
                          onClick={() => void handleQuickStatus(camp, 'paused')}
                          className="inline-flex items-center gap-1 rounded-lg bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300"
                        >
                          <Pause className="h-3 w-3" />
                          <span>{c.pauseBtn}</span>
                        </button>
                      )}
                      {camp.status !== 'completed' && (
                        <button
                          type="button"
                          onClick={() => void handleQuickStatus(camp, 'completed')}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#475569] dark:text-slate-300"
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          <span>{c.completeBtn}</span>
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(camp)}
                        className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 p-1.5 text-[#475569] dark:text-slate-300 hover:border-[#16B8A6]"
                        title={c.edit}
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      {confirmDeleteId === camp.id ? (
                        <>
                          <button
                            type="button"
                            onClick={async () => {
                              await onDeleteCampaign(camp.id);
                              setConfirmDeleteId('');
                            }}
                            className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white"
                          >
                            {c.confirmDelete}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId('')}
                            className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2 py-1 text-xs font-semibold text-[#475569] dark:text-slate-300"
                          >
                            {c.cancel}
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(camp.id)}
                          className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 p-1.5 text-[#64748B] hover:text-rose-600 hover:border-rose-400"
                          title={c.delete}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Batch Queue Picker */}
      <section className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
              {c.batchTitle}
            </h3>
            <p className="text-xs text-[#64748B] dark:text-slate-400">{c.batchSub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={audienceFilter}
              onChange={(e) => {
                setAudienceFilter(e.target.value as PastCampaignAudience);
                setSelectedCustomerIds([]);
              }}
              className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-100"
            >
              {PAST_CAMPAIGN_AUDIENCES.map((aud) => (
                <option key={aud} value={aud}>
                  {AUDIENCE_LABELS[aud][lang]}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={selectDailyBatch}
              disabled={filteredAudience.length === 0}
              className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] disabled:opacity-50"
            >
              {c.selectDailyBatch(
                Math.min(20, filteredAudience.length, selectedCampaign?.batchSizePerDay || 15),
              )}
            </button>
            {selectedCustomerIds.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={() => setSelectedCustomerIds([])}
                  className="text-xs font-semibold text-[#64748B] hover:underline"
                >
                  {c.clearSelection}
                </button>
                <button
                  type="button"
                  disabled={queueing}
                  onClick={handleQueueBatch}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-3.5 py-1.5 text-xs font-bold text-[#0B1426] hover:opacity-95 disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{queueing ? c.queueing : c.queueSelected(selectedCustomerIds.length)}</span>
                </button>
              </>
            )}
          </div>
        </div>

        {toastMsg && (
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 px-4 py-2.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            {toastMsg}
          </div>
        )}

        {filteredAudience.length === 0 ? (
          <p className="text-xs text-[#64748B] dark:text-slate-400 py-6 text-center">
            {c.noEligible}
          </p>
        ) : (
          <div className="divide-y divide-[#E5EAF1] dark:divide-slate-800 max-h-96 overflow-y-auto pr-1">
            {filteredAudience.map((cust) => {
              const checked = selectedCustomerIds.includes(cust.id);
              const msg = interpolate(activeTemplate, cust.name);
              const smsHref = cust.phone
                ? `sms:${cleanPhone(cust.phone)}?body=${encodeURIComponent(msg)}`
                : '';
              const waDigits = normalizeWhatsAppInput(cust.phone || '');
              const waHref = waDigits
                ? `https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`
                : '';
              const emailHref = cust.email
                ? `mailto:${encodeURIComponent(cust.email)}?subject=${encodeURIComponent(
                    c.emailSubject(company),
                  )}&body=${encodeURIComponent(msg)}`
                : '';

              return (
                <div
                  key={cust.id}
                  className="py-3 flex flex-wrap items-center justify-between gap-3"
                >
                  <label className="flex items-center gap-3 min-w-0 flex-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCustomer(cust.id)}
                      className="h-4 w-4 accent-[#16B8A6] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#14213D] dark:text-white truncate">
                        {cust.name}
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 truncate">
                        {[cust.phone, cust.email, cust.city].filter(Boolean).join(' · ') || '—'}
                      </p>
                    </div>
                  </label>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(cust.id, msg)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                    >
                      {copiedId === cust.id ? (
                        <Check className="h-3.5 w-3.5 text-[#16B8A6]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedId === cust.id ? c.copied : c.copyMsg}</span>
                    </button>
                    {smsHref && (
                      <a
                        href={smsHref}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6]"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>{c.sendSms}</span>
                      </a>
                    )}
                    {waHref && (
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{c.sendWa}</span>
                        <ExternalLink className="h-3 w-3 opacity-60" />
                      </a>
                    )}
                    {emailHref && (
                      <a
                        href={emailHref}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{c.sendEmail}</span>
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <CrmModal
          open={modalOpen}
          title={editing ? c.modalEdit : c.modalNew}
          subtitle={c.modalSub}
          onClose={() => setModalOpen(false)}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={crmLabelClass}>{c.fName}</label>
                <input
                  value={form.name}
                  maxLength={PAST_CAMPAIGN_LIMITS.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  className={crmInputClass}
                  required
                />
              </div>
              <div>
                <label className={crmLabelClass}>{c.fChannel}</label>
                <select
                  value={form.channel}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, channel: e.target.value as ReviewReminderChannel }))
                  }
                  className={crmInputClass}
                >
                  {REVIEW_REMINDER_CHANNELS.map((ch) => (
                    <option key={ch} value={ch}>
                      {CHANNEL_META[ch][lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={crmLabelClass}>{c.fAudience}</label>
                <select
                  value={form.audienceFilter}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      audienceFilter: e.target.value as PastCampaignAudience,
                    }))
                  }
                  className={crmInputClass}
                >
                  {PAST_CAMPAIGN_AUDIENCES.map((aud) => (
                    <option key={aud} value={aud}>
                      {AUDIENCE_LABELS[aud][lang]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={crmLabelClass}>{c.fBatch}</label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={form.batchSizePerDay}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, batchSizePerDay: Number(e.target.value) || 15 }))
                  }
                  className={crmInputClass}
                />
              </div>
              <div>
                <label className={crmLabelClass}>{c.fStatus}</label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, status: e.target.value as PastCampaignStatus }))
                  }
                  className={crmInputClass}
                >
                  {PAST_CAMPAIGN_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {STATUS_META[st][lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className={crmLabelClass}>{c.fMsg}</label>
              <textarea
                rows={4}
                maxLength={PAST_CAMPAIGN_LIMITS.messageTemplate}
                value={form.messageTemplate}
                onChange={(e) => setForm((p) => ({ ...p, messageTemplate: e.target.value }))}
                className={crmInputClass}
                required
              />
            </div>

            {formError && <p className="text-xs font-medium text-rose-600">{formError}</p>}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300"
              >
                {c.cancel}
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-[#0B1426] hover:opacity-95 disabled:opacity-60"
              >
                {saving ? c.saving : c.save}
              </button>
            </div>
          </form>
        </CrmModal>
      )}
    </div>
  );
}
