import { useMemo, useState, type FormEvent } from 'react';
import {
  BellRing,
  Plus,
  Edit3,
  Trash2,
  Copy,
  Check,
  Clock,
  Info,
  MessageSquare,
  Mail,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  MousePointerClick,
  ShieldCheck,
  Star,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmConfig,
  type CrmCustomer,
  type CrmReviewReminder,
  type CrmReviewRequest,
  type CrmSettings,
  type ReviewReminderChannel,
  REVIEW_REMINDER_CHANNELS,
  REVIEW_REMINDER_LIMITS,
} from '../../types/crm';
import { normalizeSafeUrl, normalizeWhatsAppInput } from './cardOcr';
import { CrmModal, KpiStat, crmInputClass, crmLabelClass } from './CrmShared';

interface ReviewRemindersViewProps {
  lang: Lang;
  reminders: CrmReviewReminder[];
  reviews: CrmReviewRequest[];
  customers: CrmCustomer[];
  settings: CrmSettings;
  config: CrmConfig;
  onSaveReminder: (
    input: Omit<CrmReviewReminder, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmReviewReminder>;
  onDeleteReminder: (id: string) => Promise<void>;
  onSaveReview: (
    input: Omit<CrmReviewRequest, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmReviewRequest>;
}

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
    title: 'Relances automatiques d’avis',
    subtitle: 'Programmez vos rappels amicaux (J+3, J+5, J+7) pour ne plus oublier aucun client satisfait et arrêtez les relances dès réception de l’avis.',
    newRule: 'Nouvelle règle',
    notice: 'Vos règles de relance, délais et modèles sont sauvegardés en direct. Les boutons SMS, WhatsApp et e-mail ouvrent immédiatement vos messages préremplis ; l’envoi 100 % automatique en arrière-plan s’activera dès le branchement de vos comptes SMS, e-mail ou Google Business Profile.',
    kpiActive: 'Règles actives',
    kpiActiveSub: (total: number) => `Sur ${total} scénario(s)`,
    kpiPending: 'Demandes en attente',
    kpiPendingSub: 'Sans avis reçu pour le moment',
    kpiDue: 'À relancer maintenant',
    kpiDueSub: (delay: number) => `Délai ≥ J+${delay}`,
    kpiConv: 'Taux de conversion',
    kpiConvSub: 'Demandes → avis reçus',
    rulesTitle: 'Vos scénarios de relance',
    rulesEmpty: 'Aucune règle configurée. Créez votre première relance ci-dessus.',
    active: 'Active',
    paused: 'En pause',
    dayLabel: (d: number) => `J+${d}`,
    maxAttemptsLabel: (n: number) => `Max ${n} relance${n > 1 ? 's' : ''}`,
    stopClick: 'Stop si lien cliqué',
    stopReview: 'Stop si avis reçu',
    edit: 'Modifier',
    delete: 'Supprimer',
    confirmDelete: 'Confirmer ?',
    cancel: 'Annuler',
    queueTitle: 'File de relance en direct',
    queueEmpty: 'Toutes vos demandes d’avis ont déjà reçu une réponse !',
    dueNow: 'À relancer',
    scheduledSoon: (daysLeft: number) => `Dans ${daysLeft} j`,
    daysAgo: (d: number) => (d === 0 ? 'Aujourd’hui' : `Il y a ${d} j`),
    clickedTag: 'Lien déjà cliqué',
    copyBtn: 'Copier le rappel',
    copied: 'Copié',
    sendSms: 'SMS',
    sendWa: 'WhatsApp',
    sendEmail: 'E-mail',
    markReceived: 'Avis reçu (5★)',
    markClicked: 'Marquer cliqué',
    modalNew: 'Nouvelle règle de relance',
    modalEdit: 'Modifier la règle de relance',
    modalSub: 'Variables disponibles dans le message : {nom}, {entreprise}, {lien}',
    fName: 'Nom du scénario *',
    fChannel: 'Canal',
    fDelay: 'Délai après la demande (jours)',
    fMax: 'Nombre max de relances',
    fQuiet: 'Plage horaire respectée',
    fMsg: 'Modèle de message *',
    fStopClick: 'Arrêter dès que le client clique sur le lien',
    fStopReview: 'Arrêter dès que l’avis est reçu',
    fActive: 'Activer cette règle',
    save: 'Enregistrer',
    saving: 'Enregistrement...',
    errReq: 'Le nom et le modèle de message sont obligatoires.',
    reminderNotePrefix: 'Relance envoyée',
    emailSubject: (company: string) => `Petit rappel : votre avis sur ${company}`,
    defaultMsg: 'Bonjour {nom}, petit rappel amical suite à notre passage chez {entreprise}. Votre avis Google en 30 secondes nous aide beaucoup : {lien}',
  },
  en: {
    title: 'Automated Review Reminders',
    subtitle: 'Set friendly follow-up cadences (day 3, 5, 7) and automatically stop nudging customers once they click or post a review.',
    newRule: 'New Rule',
    notice: 'Your reminder rules, delays, and templates persist live. SMS, WhatsApp, and email launch links open pre-filled messages immediately; fully unattended background sending activates once your SMS, email, or Google Business Profile account is connected.',
    kpiActive: 'Active Rules',
    kpiActiveSub: (total: number) => `Of ${total} total`,
    kpiPending: 'Pending Requests',
    kpiPendingSub: 'Awaiting a posted review',
    kpiDue: 'Due to Follow Up',
    kpiDueSub: (delay: number) => `Age ≥ ${delay} day(s)`,
    kpiConv: 'Conversion Rate',
    kpiConvSub: 'Requests → received',
    rulesTitle: 'Reminder Cadence Rules',
    rulesEmpty: 'No reminder rules configured yet. Create your first one above.',
    active: 'Active',
    paused: 'Paused',
    dayLabel: (d: number) => `Day ${d}`,
    maxAttemptsLabel: (n: number) => `Max ${n} reminder${n > 1 ? 's' : ''}`,
    stopClick: 'Stop on click',
    stopReview: 'Stop on review',
    edit: 'Edit',
    delete: 'Delete',
    confirmDelete: 'Confirm?',
    cancel: 'Cancel',
    queueTitle: 'Live Follow-Up Queue',
    queueEmpty: 'Every review request has already been answered!',
    dueNow: 'Due now',
    scheduledSoon: (daysLeft: number) => `In ${daysLeft}d`,
    daysAgo: (d: number) => (d === 0 ? 'Today' : `${d}d ago`),
    clickedTag: 'Link clicked',
    copyBtn: 'Copy reminder',
    copied: 'Copied',
    sendSms: 'SMS',
    sendWa: 'WhatsApp',
    sendEmail: 'Email',
    markReceived: 'Received (5★)',
    markClicked: 'Mark clicked',
    modalNew: 'New Reminder Rule',
    modalEdit: 'Edit Reminder Rule',
    modalSub: 'Available variables: {nom}, {entreprise}, {lien}',
    fName: 'Rule Name *',
    fChannel: 'Channel',
    fDelay: 'Delay after request (days)',
    fMax: 'Max reminders',
    fQuiet: 'Quiet hours window',
    fMsg: 'Message Template *',
    fStopClick: 'Stop once the customer clicks the link',
    fStopReview: 'Stop once the review is received',
    fActive: 'Rule is active',
    save: 'Save',
    saving: 'Saving...',
    errReq: 'Rule name and message template are required.',
    reminderNotePrefix: 'Reminder sent',
    emailSubject: (company: string) => `Friendly reminder: share your review for ${company}`,
    defaultMsg: 'Hi {nom}, just a friendly reminder after your recent visit with {entreprise}. A quick Google review helps us a lot: {lien}',
  },
  es: {
    title: 'Recordatorios automáticos de reseñas',
    subtitle: 'Configura recordatorios amables (día 3, 5, 7) y detén los envíos en cuanto el cliente haga clic o deje su reseña.',
    newRule: 'Nueva regla',
    notice: 'Tus reglas, plazos y plantillas se guardan en tiempo real. Los enlaces de SMS, WhatsApp y correo abren el mensaje listo ahora mismo; el envío automático en segundo plano se activará al conectar tus cuentas de SMS, correo o Google Business Profile.',
    kpiActive: 'Reglas activas',
    kpiActiveSub: (total: number) => `De ${total} en total`,
    kpiPending: 'Solicitudes pendientes',
    kpiPendingSub: 'Sin reseña recibida aún',
    kpiDue: 'Por recordar hoy',
    kpiDueSub: (delay: number) => `Antigüedad ≥ ${delay} día(s)`,
    kpiConv: 'Tasa de conversión',
    kpiConvSub: 'Solicitudes → recibidas',
    rulesTitle: 'Tus reglas de recordatorio',
    rulesEmpty: 'No hay reglas configuradas todavía. Crea la primera arriba.',
    active: 'Activa',
    paused: 'Pausada',
    dayLabel: (d: number) => `Día ${d}`,
    maxAttemptsLabel: (n: number) => `Máx. ${n} aviso${n > 1 ? 's' : ''}`,
    stopClick: 'Parar al abrir enlace',
    stopReview: 'Parar al recibir reseña',
    edit: 'Editar',
    delete: 'Eliminar',
    confirmDelete: '¿Confirmar?',
    cancel: 'Cancelar',
    queueTitle: 'Cola de recordatorios en vivo',
    queueEmpty: '¡Todas tus solicitudes ya tienen respuesta!',
    dueNow: 'Recordar ahora',
    scheduledSoon: (daysLeft: number) => `En ${daysLeft} d`,
    daysAgo: (d: number) => (d === 0 ? 'Hoy' : `Hace ${d} d`),
    clickedTag: 'Enlace abierto',
    copyBtn: 'Copiar recordatorio',
    copied: 'Copiado',
    sendSms: 'SMS',
    sendWa: 'WhatsApp',
    sendEmail: 'Correo',
    markReceived: 'Recibida (5★)',
    markClicked: 'Marcar clic',
    modalNew: 'Nueva regla de recordatorio',
    modalEdit: 'Editar regla de recordatorio',
    modalSub: 'Variables disponibles: {nom}, {entreprise}, {lien}',
    fName: 'Nombre de la regla *',
    fChannel: 'Canal',
    fDelay: 'Espera tras solicitud (días)',
    fMax: 'Máximo de recordatorios',
    fQuiet: 'Horario permitido',
    fMsg: 'Plantilla de mensaje *',
    fStopClick: 'Detener cuando el cliente abra el enlace',
    fStopReview: 'Detener cuando llegue la reseña',
    fActive: 'Activar esta regla',
    save: 'Guardar',
    saving: 'Guardando...',
    errReq: 'El nombre y la plantilla son obligatorios.',
    reminderNotePrefix: 'Recordatorio enviado',
    emailSubject: (company: string) => `Recordatorio amable: tu opinión sobre ${company}`,
    defaultMsg: 'Hola {nom}, un recordatorio amable tras tu visita con {entreprise}. Tu reseña en Google nos ayuda mucho: {lien}',
  },
} as const;

function daysSince(iso: string): number {
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return 0;
  return Math.max(0, Math.floor((Date.now() - ts) / 86_400_000));
}

function cleanPhone(phone: string): string {
  return phone.replace(/[^\d+]/g, '');
}

export function ReviewRemindersView({
  lang,
  reminders,
  reviews,
  customers,
  settings,
  config,
  onSaveReminder,
  onDeleteReminder,
  onSaveReview,
}: ReviewRemindersViewProps) {
  const c = COPY[lang];
  const company = settings.companyName || 'LocalBoost';
  const safeReviewUrl = normalizeSafeUrl((config.googleReviewUrl || '').trim()) || '[lien-google]';

  const [copiedId, setCopiedId] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState('');
  const [busyId, setBusyId] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CrmReviewReminder | null>(null);
  const [form, setForm] = useState<{
    name: string;
    channel: ReviewReminderChannel;
    delayDays: number;
    maxAttempts: number;
    quietHours: string;
    messageTemplate: string;
    stopOnClick: boolean;
    stopOnReview: boolean;
    active: boolean;
  }>({
    name: '',
    channel: 'sms',
    delayDays: 3,
    maxAttempts: 2,
    quietHours: '09:00–19:00',
    messageTemplate: c.defaultMsg,
    stopOnClick: true,
    stopOnReview: true,
    active: true,
  });
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const customerById = useMemo(() => {
    const map = new Map<string, CrmCustomer>();
    for (const cust of customers) map.set(cust.id, cust);
    return map;
  }, [customers]);

  const activeRules = useMemo(() => reminders.filter((r) => r.active), [reminders]);
  const minDelay = useMemo(
    () => (activeRules.length > 0 ? Math.min(...activeRules.map((r) => r.delayDays)) : 3),
    [activeRules],
  );

  const primaryRule = activeRules[0] || reminders[0] || null;

  const queueItems = useMemo(() => {
    return reviews
      .filter((r) => r.status !== 'Received')
      .map((r) => {
        const ageDays = daysSince(r.createdAtIso);
        const matchingRule =
          activeRules.find(
            (rule) =>
              !(rule.stopOnClick && r.status === 'Clicked') && ageDays >= rule.delayDays,
          ) ||
          primaryRule ||
          null;
        const blockedByClick =
          activeRules.length > 0 &&
          activeRules.every((rule) => rule.stopOnClick) &&
          r.status === 'Clicked';
        const isDue = !blockedByClick && ageDays >= minDelay;
        const daysLeft = Math.max(0, minDelay - ageDays);
        return { review: r, ageDays, isDue, daysLeft, blockedByClick, matchingRule };
      })
      .sort((a, b) => Number(b.isDue) - Number(a.isDue) || b.ageDays - a.ageDays);
  }, [reviews, activeRules, primaryRule, minDelay]);

  const stats = useMemo(() => {
    const total = reviews.length;
    const received = reviews.filter((r) => r.status === 'Received').length;
    const pending = reviews.filter((r) => r.status !== 'Received').length;
    const due = queueItems.filter((item) => item.isDue).length;
    const conversion = total > 0 ? Math.round((received / total) * 100) : 0;
    return { activeCount: activeRules.length, totalRules: reminders.length, pending, due, conversion };
  }, [reviews, activeRules.length, reminders.length, queueItems]);

  const interpolateMessage = (template: string, name: string) =>
    template
      .replace(/\{nom\}/gi, name.split(' ')[0] || name)
      .replace(/\{entreprise\}/gi, company)
      .replace(/\{lien\}/gi, safeReviewUrl);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((p) => (p === id ? '' : p)), 1800);
  };

  const toggleRuleActive = async (rule: CrmReviewReminder) => {
    setBusyId(rule.id);
    try {
      await onSaveReminder(
        {
          name: rule.name,
          channel: rule.channel,
          delayDays: rule.delayDays,
          maxAttempts: rule.maxAttempts,
          stopOnClick: rule.stopOnClick,
          stopOnReview: rule.stopOnReview,
          quietHours: rule.quietHours,
          messageTemplate: rule.messageTemplate,
          active: !rule.active,
        },
        rule.id,
      );
    } finally {
      setBusyId('');
    }
  };

  const openNewModal = () => {
    setEditing(null);
    setForm({
      name: '',
      channel: 'sms',
      delayDays: 3,
      maxAttempts: 2,
      quietHours: '09:00–19:00',
      messageTemplate: c.defaultMsg,
      stopOnClick: true,
      stopOnReview: true,
      active: true,
    });
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (rule: CrmReviewReminder) => {
    setEditing(rule);
    setForm({
      name: rule.name,
      channel: rule.channel,
      delayDays: rule.delayDays,
      maxAttempts: rule.maxAttempts,
      quietHours: rule.quietHours,
      messageTemplate: rule.messageTemplate,
      stopOnClick: rule.stopOnClick,
      stopOnReview: rule.stopOnReview,
      active: rule.active,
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
      await onSaveReminder(
        {
          name: form.name.trim(),
          channel: form.channel,
          delayDays: Math.max(1, Math.min(30, Number(form.delayDays) || 3)),
          maxAttempts: Math.max(1, Math.min(5, Number(form.maxAttempts) || 2)),
          quietHours: form.quietHours.trim(),
          messageTemplate: form.messageTemplate.trim(),
          stopOnClick: form.stopOnClick,
          stopOnReview: form.stopOnReview,
          active: form.active,
        },
        editing?.id,
      );
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const logReminderSent = async (review: CrmReviewRequest, channelLabel: string) => {
    const today = new Date().toISOString().slice(0, 10);
    const stamp = `${c.reminderNotePrefix} (${channelLabel}, ${today})`;
    const nextNotes = review.notes ? `${review.notes} · ${stamp}` : stamp;
    await onSaveReview(
      {
        customerId: review.customerId,
        customerName: review.customerName,
        channel: review.channel,
        status: review.status,
        rating: review.rating,
        notes: nextNotes.slice(0, 500),
      },
      review.id,
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white flex items-center gap-2.5">
            <BellRing className="h-6 w-6 text-[#16B8A6] shrink-0" />
            <span>{c.title}</span>
          </h2>
          <p className="mt-1 text-sm text-[#475569] dark:text-slate-300 max-w-2xl">
            {c.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={openNewModal}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-[#0B1426] hover:opacity-95"
        >
          <Plus className="h-4 w-4" />
          <span>{c.newRule}</span>
        </button>
      </div>

      {/* Transparency banner */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F7F9FC] dark:bg-slate-900/60 px-4 py-3 text-xs text-[#475569] dark:text-slate-300">
        <Info className="h-4 w-4 shrink-0 text-[#16B8A6] mt-0.5" />
        <span>{c.notice}</span>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiStat
          label={c.kpiActive}
          value={stats.activeCount}
          sub={c.kpiActiveSub(stats.totalRules)}
        />
        <KpiStat
          label={c.kpiPending}
          value={stats.pending}
          sub={c.kpiPendingSub}
        />
        <KpiStat
          label={c.kpiDue}
          value={stats.due}
          sub={c.kpiDueSub(minDelay)}
        />
        <KpiStat
          label={c.kpiConv}
          value={`${stats.conversion}%`}
          sub={c.kpiConvSub}
        />
      </div>

      {/* Reminder Rules */}
      <section className="space-y-3">
        <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
          {c.rulesTitle}
        </h3>
        {reminders.length === 0 ? (
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-8 text-center text-xs text-[#64748B] dark:text-slate-400">
            {c.rulesEmpty}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {reminders.map((rule) => {
              const meta = CHANNEL_META[rule.channel] || CHANNEL_META.sms;
              return (
                <div
                  key={rule.id}
                  className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-[#14213D] dark:text-white truncate">
                          {rule.name}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${meta.badge}`}>
                            {meta[lang]}
                          </span>
                          <span className="rounded-md bg-[#EEF2F6] dark:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-[#334155] dark:text-slate-200">
                            {c.dayLabel(rule.delayDays)}
                          </span>
                          <span className="rounded-md bg-[#EEF2F6] dark:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-[#334155] dark:text-slate-200">
                            {c.maxAttemptsLabel(rule.maxAttempts)}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={busyId === rule.id}
                        onClick={() => void toggleRuleActive(rule)}
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                          rule.active
                            ? 'bg-[#16B8A6]/15 text-[#0E7A6E] dark:text-[#16B8A6]'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {rule.active ? c.active : c.paused}
                      </button>
                    </div>

                    <p className="rounded-xl bg-[#F7F9FC] dark:bg-slate-900/60 p-3 text-xs text-[#475569] dark:text-slate-300 leading-relaxed whitespace-pre-line line-clamp-4">
                      {rule.messageTemplate}
                    </p>

                    <div className="flex flex-wrap gap-2 text-[11px] text-[#64748B] dark:text-slate-400">
                      {rule.quietHours && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3 text-[#16B8A6]" />
                          <span>{rule.quietHours}</span>
                        </span>
                      )}
                      {rule.stopOnClick && (
                        <span className="inline-flex items-center gap-1">
                          <ShieldCheck className="h-3 w-3 text-[#16B8A6]" />
                          <span>{c.stopClick}</span>
                        </span>
                      )}
                      {rule.stopOnReview && (
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3 text-[#16B8A6]" />
                          <span>{c.stopReview}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E5EAF1] dark:border-slate-800 flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditModal(rule)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>{c.edit}</span>
                    </button>
                    {confirmDeleteId === rule.id ? (
                      <>
                        <button
                          type="button"
                          onClick={async () => {
                            await onDeleteReminder(rule.id);
                            setConfirmDeleteId('');
                          }}
                          className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white"
                        >
                          {c.confirmDelete}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId('')}
                          className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#475569] dark:text-slate-300"
                        >
                          {c.cancel}
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(rule.id)}
                        title={c.delete}
                        className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 p-1.5 text-[#64748B] hover:text-rose-600 hover:border-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Live Follow-Up Queue */}
      <section className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-4">
        <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
          {c.queueTitle}
        </h3>
        {queueItems.length === 0 ? (
          <p className="text-xs text-[#64748B] dark:text-slate-400 py-4 text-center">
            {c.queueEmpty}
          </p>
        ) : (
          <div className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
            {queueItems.map(({ review, ageDays, isDue, daysLeft, blockedByClick, matchingRule }) => {
              const cust = customerById.get(review.customerId);
              const rawTemplate = matchingRule?.messageTemplate || c.defaultMsg;
              const msg = interpolateMessage(rawTemplate, review.customerName);
              const smsHref = cust?.phone
                ? `sms:${cleanPhone(cust.phone)}?body=${encodeURIComponent(msg)}`
                : '';
              const waDigits = normalizeWhatsAppInput(cust?.phone || '');
              const waHref = waDigits
                ? `https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`
                : '';
              const emailHref = cust?.email
                ? `mailto:${encodeURIComponent(cust.email)}?subject=${encodeURIComponent(
                    c.emailSubject(company),
                  )}&body=${encodeURIComponent(msg)}`
                : '';

              return (
                <div
                  key={review.id}
                  className="py-3.5 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[#14213D] dark:text-white">
                        {review.customerName}
                      </span>
                      {blockedByClick ? (
                        <span className="rounded-md bg-sky-50 dark:bg-sky-950/40 px-2 py-0.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                          {c.clickedTag}
                        </span>
                      ) : isDue ? (
                        <span className="rounded-md bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                          {c.dueNow}
                        </span>
                      ) : (
                        <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                          {c.scheduledSoon(daysLeft)}
                        </span>
                      )}
                      <span className="text-xs text-[#64748B] dark:text-slate-400">
                        {c.daysAgo(ageDays)}
                        {matchingRule ? ` · ${matchingRule.name}` : ''}
                      </span>
                    </div>
                    {review.notes && (
                      <p className="text-xs text-[#64748B] dark:text-slate-400 truncate max-w-xl">
                        {review.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(review.id, msg)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                    >
                      {copiedId === review.id ? (
                        <Check className="h-3.5 w-3.5 text-[#16B8A6]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedId === review.id ? c.copied : c.copyBtn}</span>
                    </button>

                    {smsHref && (
                      <a
                        href={smsHref}
                        onClick={() => void logReminderSent(review, 'SMS')}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:border-[#16B8A6]"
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
                        onClick={() => void logReminderSent(review, 'WhatsApp')}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-500"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{c.sendWa}</span>
                        <ExternalLink className="h-3 w-3 opacity-60" />
                      </a>
                    )}

                    {emailHref && (
                      <a
                        href={emailHref}
                        onClick={() => void logReminderSent(review, 'E-mail')}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:border-indigo-500"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{c.sendEmail}</span>
                      </a>
                    )}

                    {review.status === 'Requested' && (
                      <button
                        type="button"
                        onClick={() =>
                          void onSaveReview(
                            {
                              customerId: review.customerId,
                              customerName: review.customerName,
                              channel: review.channel,
                              status: 'Clicked',
                              rating: review.rating,
                              notes: review.notes,
                            },
                            review.id,
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 hover:border-sky-400"
                      >
                        <MousePointerClick className="h-3.5 w-3.5" />
                        <span>{c.markClicked}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        void onSaveReview(
                          {
                            customerId: review.customerId,
                            customerName: review.customerName,
                            channel: review.channel,
                            status: 'Received',
                            rating: review.rating || 5,
                            notes: review.notes,
                          },
                          review.id,
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-[#16B8A6]/15 px-2.5 py-1.5 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:bg-[#16B8A6]/25"
                    >
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span>{c.markReceived}</span>
                    </button>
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
                  maxLength={REVIEW_REMINDER_LIMITS.name}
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
                <label className={crmLabelClass}>{c.fDelay}</label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={form.delayDays}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, delayDays: Number(e.target.value) || 1 }))
                  }
                  className={crmInputClass}
                />
              </div>
              <div>
                <label className={crmLabelClass}>{c.fMax}</label>
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={form.maxAttempts}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, maxAttempts: Number(e.target.value) || 1 }))
                  }
                  className={crmInputClass}
                />
              </div>
              <div>
                <label className={crmLabelClass}>{c.fQuiet}</label>
                <input
                  value={form.quietHours}
                  maxLength={REVIEW_REMINDER_LIMITS.quietHours}
                  placeholder="09:00–19:00"
                  onChange={(e) => setForm((p) => ({ ...p, quietHours: e.target.value }))}
                  className={crmInputClass}
                />
              </div>
            </div>

            <div>
              <label className={crmLabelClass}>{c.fMsg}</label>
              <textarea
                rows={4}
                maxLength={REVIEW_REMINDER_LIMITS.messageTemplate}
                value={form.messageTemplate}
                onChange={(e) => setForm((p) => ({ ...p, messageTemplate: e.target.value }))}
                className={crmInputClass}
                required
              />
            </div>

            <div className="space-y-2 pt-1">
              <label className="flex items-center gap-2 text-xs font-semibold text-[#14213D] dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.stopOnClick}
                  onChange={(e) => setForm((p) => ({ ...p, stopOnClick: e.target.checked }))}
                  className="h-4 w-4 accent-[#16B8A6]"
                />
                <span>{c.fStopClick}</span>
              </label>
              <label className="flex items-center gap-2 text-xs font-semibold text-[#14213D] dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.stopOnReview}
                  onChange={(e) => setForm((p) => ({ ...p, stopOnReview: e.target.checked }))}
                  className="h-4 w-4 accent-[#16B8A6]"
                />
                <span>{c.fStopReview}</span>
              </label>
              <label className="flex items-center gap-2 text-xs font-semibold text-[#14213D] dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={(e) => setForm((p) => ({ ...p, active: e.target.checked }))}
                  className="h-4 w-4 accent-[#16B8A6]"
                />
                <span>{c.fActive}</span>
              </label>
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
