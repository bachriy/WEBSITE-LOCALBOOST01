import { useMemo, useState, type FormEvent } from 'react';
import {
  PhoneMissed,
  MessageSquare,
  Plus,
  Search,
  Copy,
  Check,
  Edit3,
  Trash2,
  Download,
  UserPlus,
  Clock,
  CheckCircle2,
  Zap,
  Moon,
  Sun,
  CalendarClock,
  Send,
  Link2,
  Ban,
  Info,
  X,
  Smartphone,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmConfig,
  type CrmCustomer,
  type CrmSettings,
  type CrmMissedSmsRule,
  type CrmMissedSmsLog,
  type MissedSmsTrigger,
  type MissedSmsLogStatus,
  MISSED_SMS_TRIGGERS,
  MISSED_SMS_LOG_STATUSES,
  renderMissedSmsTemplate,
} from '../../types/crm';
import { CrmModal, KpiStat, crmInputClass, crmLabelClass } from './CrmShared';

interface MissedCallSmsViewProps {
  lang: Lang;
  rules: CrmMissedSmsRule[];
  logs: CrmMissedSmsLog[];
  customers: CrmCustomer[];
  settings: CrmSettings;
  config: CrmConfig;
  onSaveRule: (
    input: Omit<CrmMissedSmsRule, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmMissedSmsRule>;
  onDeleteRule: (id: string) => Promise<void>;
  onSaveLog: (
    input: Omit<CrmMissedSmsLog, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmMissedSmsLog>;
  onDeleteLog: (id: string) => Promise<void>;
  onConvertCallerToCustomer: (log: CrmMissedSmsLog) => Promise<void>;
}

type TabId = 'overview' | 'rules' | 'logs';

const TRIGGER_META: Record<
  MissedSmsTrigger,
  { fr: string; en: string; es: string; badge: string }
> = {
  'during-hours': {
    fr: 'En journée (occupé)',
    en: 'Business hours (busy)',
    es: 'Horario laboral (ocupado)',
    badge: 'bg-[#16B8A6]/12 text-[#0E7A6E] dark:text-[#16B8A6]',
  },
  'after-hours': {
    fr: 'Soir & hors horaires',
    en: 'After hours / night',
    es: 'Fuera de horario',
    badge: 'bg-indigo-50 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300',
  },
  weekend: {
    fr: 'Week-end & urgence',
    en: 'Weekend & emergency',
    es: 'Fin de semana',
    badge: 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
  },
  'no-reply-followup': {
    fr: 'Relance douce 24h',
    en: '24h gentle follow-up',
    es: 'Recordatorio 24h',
    badge: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  },
};

function TriggerIcon({ trigger, className = 'h-4 w-4' }: { trigger: MissedSmsTrigger; className?: string }) {
  switch (trigger) {
    case 'during-hours':
      return <Sun className={className} />;
    case 'after-hours':
      return <Moon className={className} />;
    case 'weekend':
      return <CalendarClock className={className} />;
    default:
      return <Clock className={className} />;
  }
}

const COPY = {
  fr: {
    title: 'Rappel SMS automatique',
    subtitle: 'Quand vous êtes occupé et manquez un appel, un SMS chaleureux part en quelques secondes pour rassurer le client et décrocher le rendez-vous.',
    addRule: 'Nouveau scénario',
    simulateTab: 'Simulateur & aperçu',
    rulesTab: 'Règles & messages',
    logsTab: 'Historique & réponses',
    telephonyNotice: 'L’envoi réel des SMS et la réception automatique des réponses (dont STOP) se connecteront lors du branchement de votre fournisseur téléphonique. Toutes vos règles, messages, simulations et suivis sont sauvegardés en direct.',
    kpiSent: 'SMS de rattrapage',
    kpiSentSub: (n: number) => `${n} actifs ce mois`,
    kpiReplyRate: 'Taux de réponse',
    kpiReplyRateSub: (r: number) => `${r} clients ont répondu`,
    kpiBooked: 'RDV / clients récupérés',
    kpiBookedSub: 'Appels sauvés grâce au SMS',
    kpiDelay: 'Délai moyen',
    kpiDelaySub: 'Avant l’envoi du SMS',
    simTitle: 'Tester un appel manqué maintenant',
    simSubtitle: 'Choisissez un scénario pour voir exactement quel SMS partira vers votre client et l’enregistrer dans le journal.',
    simScenario: 'Scénario déclenché',
    simCallerName: 'Nom de l’appelant (test)',
    simCallerPhone: 'Numéro de l’appelant *',
    simRunBtn: 'Simuler l’appel manqué',
    simNoRule: 'Aucune règle active pour ce créneau. Activez-en une dans l’onglet « Règles & messages ».',
    simPreviewLabel: 'Aperçu du SMS reçu par le client',
    simDelayLabel: (d: string) => `Partira automatiquement après ${d}`,
    simSaved: 'Appel manqué simulé et SMS de rattrapage enregistré dans l’historique.',
    recentRepliesTitle: 'Dernières réponses clients',
    recentRepliesEmpty: 'Aucune réponse SMS enregistrée pour le moment.',
    openLogs: 'Tout voir',
    rulesTitle: 'Vos scénarios de rappel SMS',
    rulesSubtitle: 'Adaptez le ton et le délai selon le moment de la journée.',
    noRules: 'Aucun scénario configuré.',
    active: 'Actif',
    paused: 'En pause',
    delayPrefix: 'Délai :',
    bookingLinkOn: 'Lien RDV inclus',
    edit: 'Modifier',
    delete: 'Supprimer',
    confirmDelete: 'Confirmer',
    cancel: 'Annuler',
    save: 'Enregistrer',
    saving: 'Enregistrement...',
    searchPlaceholder: 'Rechercher un nom, numéro, message ou réponse...',
    allStatuses: 'Tous les statuts',
    allTriggers: 'Tous les scénarios',
    exportCsv: 'Exporter CSV',
    noLogsMatch: 'Aucun envoi SMS ne correspond à vos filtres.',
    statusSent: 'Envoyé',
    statusReplied: 'A répondu',
    statusBooked: 'RDV récupéré',
    statusOptedOut: 'STOP',
    markReplied: 'Marquer répondu',
    markBooked: 'Marquer RDV',
    copySms: 'Copier',
    copied: 'Copié',
    openSmsApp: 'SMS',
    toCustomer: 'Créer client',
    customerLinked: 'Client lié',
    clientReplyLabel: 'Réponse client :',
    ruleModalCreate: 'Nouveau scénario SMS',
    ruleModalEdit: 'Modifier le scénario SMS',
    ruleName: 'Nom du scénario *',
    ruleTrigger: 'Moment de déclenchement',
    ruleDelay: 'Délai avant envoi (en secondes)',
    ruleTemplate: 'Message SMS *',
    ruleVarsHint: 'Variables disponibles :',
    ruleIncludeLink: 'Inclure un lien de réservation / devis',
    ruleBookingUrl: 'Lien de réservation (https://...)',
    ruleActive: 'Scénario actif',
    charsLabel: (len: number, segs: number) => `${len} caractères · ${segs} SMS`,
    logModalEdit: 'Modifier la fiche SMS',
    logReplyLabel: 'Réponse reçue du client',
    logStatusLabel: 'Statut',
    noticeRuleSaved: 'Scénario SMS enregistré.',
    noticeRuleDeleted: 'Scénario supprimé.',
    noticeLogUpdated: 'Suivi SMS mis à jour.',
    noticeLogDeleted: 'Entrée supprimée.',
    noticeCustomerCreated: (name: string) => `Fiche client créée pour ${name}.`,
    csvDone: 'Export CSV téléchargé.',
  },
  en: {
    title: 'Missed-Call Auto SMS',
    subtitle: 'When you are busy and miss a call, a friendly SMS goes out within seconds to reassure the caller and book the job.',
    addRule: 'New Scenario',
    simulateTab: 'Simulator & Overview',
    rulesTab: 'Rules & Templates',
    logsTab: 'History & Replies',
    telephonyNotice: 'Live carrier SMS delivery and automatic inbound reply handling (including STOP opt-outs) connect at telephony launch. Every rule, template, simulation, and recovery log here saves live.',
    kpiSent: 'Recovery SMS Sent',
    kpiSentSub: (n: number) => `${n} active scenarios`,
    kpiReplyRate: 'Reply Rate',
    kpiReplyRateSub: (r: number) => `${r} callers replied`,
    kpiBooked: 'Jobs / Calls Saved',
    kpiBookedSub: 'Recovered through SMS',
    kpiDelay: 'Avg. Send Delay',
    kpiDelaySub: 'Before SMS leaves',
    simTitle: 'Test a Missed Call Now',
    simSubtitle: 'Pick a time scenario to preview the exact personalized SMS your caller receives and log it live.',
    simScenario: 'Trigger scenario',
    simCallerName: 'Caller name (test)',
    simCallerPhone: 'Caller phone *',
    simRunBtn: 'Simulate Missed Call',
    simNoRule: 'No active rule for this window. Enable one under Rules & Templates.',
    simPreviewLabel: 'Live SMS preview on caller phone',
    simDelayLabel: (d: string) => `Automatically sends after ${d}`,
    simSaved: 'Missed call simulated and recovery SMS added to history.',
    recentRepliesTitle: 'Latest Caller Replies',
    recentRepliesEmpty: 'No SMS replies logged yet.',
    openLogs: 'View all',
    rulesTitle: 'Your Missed-Call SMS Scenarios',
    rulesSubtitle: 'Adjust message tone and timing based on business hours.',
    noRules: 'No SMS scenarios configured yet.',
    active: 'Active',
    paused: 'Paused',
    delayPrefix: 'Delay:',
    bookingLinkOn: 'Booking link included',
    edit: 'Edit',
    delete: 'Delete',
    confirmDelete: 'Confirm',
    cancel: 'Cancel',
    save: 'Save',
    saving: 'Saving...',
    searchPlaceholder: 'Search caller, phone, message, or reply...',
    allStatuses: 'All statuses',
    allTriggers: 'All scenarios',
    exportCsv: 'Export CSV',
    noLogsMatch: 'No SMS logs match your current filters.',
    statusSent: 'Sent',
    statusReplied: 'Replied',
    statusBooked: 'Booked',
    statusOptedOut: 'STOP',
    markReplied: 'Mark Replied',
    markBooked: 'Mark Booked',
    copySms: 'Copy',
    copied: 'Copied',
    openSmsApp: 'SMS',
    toCustomer: 'Create Customer',
    customerLinked: 'Customer linked',
    clientReplyLabel: 'Caller reply:',
    ruleModalCreate: 'New SMS Scenario',
    ruleModalEdit: 'Edit SMS Scenario',
    ruleName: 'Scenario Name *',
    ruleTrigger: 'Trigger Window',
    ruleDelay: 'Send Delay (seconds)',
    ruleTemplate: 'SMS Message *',
    ruleVarsHint: 'Tap to insert variable:',
    ruleIncludeLink: 'Include booking / quote link',
    ruleBookingUrl: 'Booking URL (https://...)',
    ruleActive: 'Scenario active',
    charsLabel: (len: number, segs: number) => `${len} chars · ${segs} SMS`,
    logModalEdit: 'Update SMS Recovery Log',
    logReplyLabel: 'Caller Reply Text',
    logStatusLabel: 'Status',
    noticeRuleSaved: 'SMS scenario saved.',
    noticeRuleDeleted: 'SMS scenario deleted.',
    noticeLogUpdated: 'SMS log updated.',
    noticeLogDeleted: 'Log entry deleted.',
    noticeCustomerCreated: (name: string) => `Customer record created for ${name}.`,
    csvDone: 'CSV export downloaded.',
  },
  es: {
    title: 'SMS automático por llamada perdida',
    subtitle: 'Cuando estás ocupado y pierdes una llamada, enviamos un SMS amable en segundos para tranquilizar al cliente y cerrar la cita.',
    addRule: 'Nuevo escenario',
    simulateTab: 'Simulador y resumen',
    rulesTab: 'Reglas y plantillas',
    logsTab: 'Historial y respuestas',
    telephonyNotice: 'El envío real de SMS y la recepción automática de respuestas (incluido STOP) se conectarán al activar tu proveedor de telefonía. Todo lo que configures o simules aquí se guarda en vivo.',
    kpiSent: 'SMS enviados',
    kpiSentSub: (n: number) => `${n} escenarios activos`,
    kpiReplyRate: 'Tasa de respuesta',
    kpiReplyRateSub: (r: number) => `${r} clientes respondieron`,
    kpiBooked: 'Citas recuperadas',
    kpiBookedSub: 'Llamadas salvadas por SMS',
    kpiDelay: 'Demora media',
    kpiDelaySub: 'Antes del envío',
    simTitle: 'Probar una llamada perdida ahora',
    simSubtitle: 'Elige un escenario para ver el SMS exacto que recibirá tu cliente y guardarlo en el historial.',
    simScenario: 'Escenario',
    simCallerName: 'Nombre (prueba)',
    simCallerPhone: 'Teléfono *',
    simRunBtn: 'Simular llamada perdida',
    simNoRule: 'No hay regla activa para este horario. Activa una en Reglas y plantillas.',
    simPreviewLabel: 'Vista previa en el móvil del cliente',
    simDelayLabel: (d: string) => `Se enviará automáticamente tras ${d}`,
    simSaved: 'Llamada perdida simulada y SMS guardado en el historial.',
    recentRepliesTitle: 'Últimas respuestas',
    recentRepliesEmpty: 'Aún no hay respuestas registradas.',
    openLogs: 'Ver todo',
    rulesTitle: 'Tus escenarios de SMS',
    rulesSubtitle: 'Adapta el mensaje y la espera según el momento del día.',
    noRules: 'Sin escenarios configurados.',
    active: 'Activo',
    paused: 'Pausado',
    delayPrefix: 'Espera:',
    bookingLinkOn: 'Enlace incluido',
    edit: 'Editar',
    delete: 'Eliminar',
    confirmDelete: 'Confirmar',
    cancel: 'Cancelar',
    save: 'Guardar',
    saving: 'Guardando...',
    searchPlaceholder: 'Buscar nombre, teléfono, mensaje o respuesta...',
    allStatuses: 'Todos los estados',
    allTriggers: 'Todos los escenarios',
    exportCsv: 'Exportar CSV',
    noLogsMatch: 'Ningún SMS coincide con tus filtros.',
    statusSent: 'Enviado',
    statusReplied: 'Respondido',
    statusBooked: 'Cita cerrada',
    statusOptedOut: 'STOP',
    markReplied: 'Marcar respondido',
    markBooked: 'Marcar cita',
    copySms: 'Copiar',
    copied: 'Copiado',
    openSmsApp: 'SMS',
    toCustomer: 'Crear cliente',
    customerLinked: 'Cliente vinculado',
    clientReplyLabel: 'Respuesta:',
    ruleModalCreate: 'Nuevo escenario SMS',
    ruleModalEdit: 'Editar escenario SMS',
    ruleName: 'Nombre del escenario *',
    ruleTrigger: 'Momento de envío',
    ruleDelay: 'Demora antes de enviar (seg)',
    ruleTemplate: 'Mensaje SMS *',
    ruleVarsHint: 'Variables disponibles:',
    ruleIncludeLink: 'Incluir enlace de reserva',
    ruleBookingUrl: 'Enlace (https://...)',
    ruleActive: 'Escenario activo',
    charsLabel: (len: number, segs: number) => `${len} caracteres · ${segs} SMS`,
    logModalEdit: 'Editar registro SMS',
    logReplyLabel: 'Respuesta del cliente',
    logStatusLabel: 'Estado',
    noticeRuleSaved: 'Escenario SMS guardado.',
    noticeRuleDeleted: 'Escenario eliminado.',
    noticeLogUpdated: 'Registro SMS actualizado.',
    noticeLogDeleted: 'Registro eliminado.',
    noticeCustomerCreated: (name: string) => `Ficha de cliente creada para ${name}.`,
    csvDone: 'Exportación CSV descargada.',
  },
};

function formatDelay(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} min`;
  return `${Math.round(seconds / 3600)} h`;
}

function formatDateTime(iso: string, lang: Lang): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
    const locale = lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'en-US';
    return d.toLocaleString(locale, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch {
    return iso.slice(0, 10);
  }
}

export function MissedCallSmsView({
  lang,
  rules,
  logs,
  customers,
  settings,
  config,
  onSaveRule,
  onDeleteRule,
  onSaveLog,
  onDeleteLog,
  onConvertCallerToCustomer,
}: MissedCallSmsViewProps) {
  const c = COPY[lang] || COPY.fr;
  const [tab, setTab] = useState<TabId>('overview');
  const [notice, setNotice] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDeleteRuleId, setConfirmDeleteRuleId] = useState<string | null>(null);
  const [confirmDeleteLogId, setConfirmDeleteLogId] = useState<string | null>(null);

  // Simulator state
  const [simTrigger, setSimTrigger] = useState<MissedSmsTrigger>('during-hours');
  const [simName, setSimName] = useState('Laurent Martin');
  const [simPhone, setSimPhone] = useState('+33 6 48 12 34 56');
  const [simSaving, setSimSaving] = useState(false);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | MissedSmsLogStatus>('all');
  const [triggerFilter, setTriggerFilter] = useState<'all' | MissedSmsTrigger>('all');

  // Rule Modal
  const [ruleModalOpen, setRuleModalOpen] = useState(false);
  const [editingRuleId, setEditingRuleId] = useState<string | null>(null);
  const [ruleSaving, setRuleSaving] = useState(false);
  const [ruleErr, setRuleErr] = useState('');
  const [ruleForm, setRuleForm] = useState({
    name: '',
    trigger: 'during-hours' as MissedSmsTrigger,
    delaySeconds: '15',
    messageTemplate: '',
    includeBookingLink: true,
    bookingUrl: 'https://localboost.app/rdv',
    active: true,
  });

  // Log Edit Modal
  const [editingLog, setEditingLog] = useState<CrmMissedSmsLog | null>(null);
  const [logReplyDraft, setLogReplyDraft] = useState('');
  const [logStatusDraft, setLogStatusDraft] = useState<MissedSmsLogStatus>('replied');
  const [logSaving, setLogSaving] = useState(false);

  const flashNotice = (text: string) => {
    setNotice(text);
    window.setTimeout(() => setNotice((prev) => (prev === text ? '' : prev)), 3500);
  };

  const stats = useMemo(() => {
    const total = logs.length;
    const activeRules = rules.filter((r) => r.active).length;
    const replied = logs.filter((l) => l.status === 'replied' || l.status === 'booked').length;
    const booked = logs.filter((l) => l.status === 'booked').length;
    const replyRate = total > 0 ? Math.round((replied / total) * 100) : 0;
    const instantLogs = logs.filter((l) => l.delaySeconds > 0 && l.delaySeconds < 3600);
    const avgDelay =
      instantLogs.length > 0
        ? Math.round(instantLogs.reduce((a, b) => a + b.delaySeconds, 0) / instantLogs.length)
        : 0;
    const recentReplies = logs.filter((l) => l.replyText.trim().length > 0).slice(0, 4);
    return { total, activeRules, replied, booked, replyRate, avgDelay, recentReplies };
  }, [logs, rules]);

  const matchedSimRule = useMemo(
    () => rules.find((r) => r.trigger === simTrigger && r.active) || null,
    [rules, simTrigger],
  );

  const simPreviewText = useMemo(() => {
    if (!matchedSimRule) return '';
    return renderMissedSmsTemplate(matchedSimRule.messageTemplate, {
      companyName: settings.companyName,
      callerName: simName,
      hours: config.receptionistHours || 'lun–ven 8h30–18h30',
      bookingUrl: matchedSimRule.includeBookingLink ? matchedSimRule.bookingUrl : '',
    });
  }, [matchedSimRule, settings.companyName, simName, config.receptionistHours]);

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return logs.filter((l) => {
      if (statusFilter !== 'all' && l.status !== statusFilter) return false;
      if (triggerFilter !== 'all' && l.trigger !== triggerFilter) return false;
      if (!q) return true;
      return (
        l.callerName.toLowerCase().includes(q) ||
        l.callerPhone.toLowerCase().includes(q) ||
        l.messageSent.toLowerCase().includes(q) ||
        l.replyText.toLowerCase().includes(q)
      );
    });
  }, [logs, search, statusFilter, triggerFilter]);

  const statusLabel = (s: MissedSmsLogStatus) => {
    if (s === 'booked') return c.statusBooked;
    if (s === 'replied') return c.statusReplied;
    if (s === 'opted-out') return c.statusOptedOut;
    return c.statusSent;
  };

  const statusTone = (s: MissedSmsLogStatus) => {
    if (s === 'booked') return 'bg-[#16B8A6]/15 text-[#0E7A6E] dark:text-[#16B8A6]';
    if (s === 'replied') return 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300';
    if (s === 'opted-out') return 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300';
    return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
  };

  const isLinkedCustomer = (log: CrmMissedSmsLog) => {
    if (log.customerId) return true;
    const digits = log.callerPhone.replace(/\D+/g, '');
    if (digits.length < 7) return false;
    return customers.some((cust) => {
      const cd = cust.phone.replace(/\D+/g, '');
      return cd.length >= 7 && (cd === digits || cd.endsWith(digits.slice(-7)));
    });
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard may be blocked in restricted iframes
    }
  };

  const handleSimulate = async (e: FormEvent) => {
    e.preventDefault();
    if (!matchedSimRule || simPhone.trim().length < 3) return;
    setSimSaving(true);
    try {
      await onSaveLog({
        ruleId: matchedSimRule.id,
        ruleName: matchedSimRule.name,
        trigger: matchedSimRule.trigger,
        callerName: simName.trim(),
        callerPhone: simPhone.trim(),
        messageSent: simPreviewText,
        replyText: '',
        status: 'sent',
        delaySeconds: matchedSimRule.delaySeconds,
        sentAtIso: new Date().toISOString(),
      });
      flashNotice(c.simSaved);
      setTab('logs');
    } finally {
      setSimSaving(false);
    }
  };

  const openAddRule = () => {
    setEditingRuleId(null);
    setRuleErr('');
    setRuleForm({
      name: '',
      trigger: 'during-hours',
      delaySeconds: '15',
      messageTemplate:
        lang === 'fr'
          ? 'Bonjour, désolé d’avoir manqué votre appel chez {entreprise}. Répondez ici et nous vous rappellerons très vite !'
          : lang === 'es'
            ? '¡Hola! Disculpa que perdimos tu llamada en {entreprise}. Respóndenos aquí y te llamamos enseguida.'
            : 'Hi! Sorry we missed your call at {company}. Reply here and we will call you right back!',
      includeBookingLink: true,
      bookingUrl: 'https://localboost.app/rdv',
      active: true,
    });
    setRuleModalOpen(true);
  };

  const openEditRule = (r: CrmMissedSmsRule) => {
    setEditingRuleId(r.id);
    setRuleErr('');
    setRuleForm({
      name: r.name,
      trigger: r.trigger,
      delaySeconds: String(r.delaySeconds),
      messageTemplate: r.messageTemplate,
      includeBookingLink: r.includeBookingLink,
      bookingUrl: r.bookingUrl,
      active: r.active,
    });
    setRuleModalOpen(true);
  };

  const handleSubmitRule = async (e: FormEvent) => {
    e.preventDefault();
    setRuleErr('');
    if (!ruleForm.name.trim() || !ruleForm.messageTemplate.trim()) {
      setRuleErr(c.ruleName);
      return;
    }
    setRuleSaving(true);
    try {
      await onSaveRule(
        {
          name: ruleForm.name.trim(),
          trigger: ruleForm.trigger,
          delaySeconds: Math.max(0, Math.round(Number(ruleForm.delaySeconds) || 0)),
          messageTemplate: ruleForm.messageTemplate.trim(),
          includeBookingLink: ruleForm.includeBookingLink,
          bookingUrl: ruleForm.includeBookingLink ? ruleForm.bookingUrl.trim() : '',
          active: ruleForm.active,
        },
        editingRuleId || undefined,
      );
      setRuleModalOpen(false);
      flashNotice(c.noticeRuleSaved);
    } catch (err) {
      setRuleErr(err instanceof Error ? err.message : 'Error');
    } finally {
      setRuleSaving(false);
    }
  };

  const toggleRuleActive = async (r: CrmMissedSmsRule) => {
    await onSaveRule(
      {
        name: r.name,
        trigger: r.trigger,
        delaySeconds: r.delaySeconds,
        messageTemplate: r.messageTemplate,
        includeBookingLink: r.includeBookingLink,
        bookingUrl: r.bookingUrl,
        active: !r.active,
      },
      r.id,
    );
  };

  const patchLogStatus = async (log: CrmMissedSmsLog, status: MissedSmsLogStatus) => {
    await onSaveLog(
      {
        ruleId: log.ruleId,
        ruleName: log.ruleName,
        trigger: log.trigger,
        callerName: log.callerName,
        callerPhone: log.callerPhone,
        messageSent: log.messageSent,
        replyText: log.replyText,
        status,
        delaySeconds: log.delaySeconds,
        ...(log.customerId ? { customerId: log.customerId } : {}),
        sentAtIso: log.sentAtIso,
      },
      log.id,
    );
  };

  const handleSaveLogEdit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingLog) return;
    setLogSaving(true);
    try {
      await onSaveLog(
        {
          ruleId: editingLog.ruleId,
          ruleName: editingLog.ruleName,
          trigger: editingLog.trigger,
          callerName: editingLog.callerName,
          callerPhone: editingLog.callerPhone,
          messageSent: editingLog.messageSent,
          replyText: logReplyDraft.trim(),
          status: logStatusDraft,
          delaySeconds: editingLog.delaySeconds,
          ...(editingLog.customerId ? { customerId: editingLog.customerId } : {}),
          sentAtIso: editingLog.sentAtIso,
        },
        editingLog.id,
      );
      setEditingLog(null);
      flashNotice(c.noticeLogUpdated);
    } finally {
      setLogSaving(false);
    }
  };

  const handleExportCsv = () => {
    const header = ['Date', 'Scenario', 'Caller', 'Phone', 'Status', 'Delay (s)', 'SMS Sent', 'Reply'];
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const rows = filteredLogs.map((l) => [
      l.sentAtIso,
      l.ruleName || TRIGGER_META[l.trigger][lang],
      l.callerName,
      l.callerPhone,
      l.status,
      String(l.delaySeconds),
      l.messageSent,
      l.replyText,
    ]);
    const csv = [header, ...rows].map((r) => r.map(esc).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `missed-call-sms-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    flashNotice(c.csvDone);
  };

  const insertVariable = (token: string) => {
    setRuleForm((prev) => ({
      ...prev,
      messageTemplate: `${prev.messageTemplate}${prev.messageTemplate && !prev.messageTemplate.endsWith(' ') ? ' ' : ''}${token}`,
    }));
  };

  const tplLength = ruleForm.messageTemplate.length;
  const tplSegments = Math.max(1, Math.ceil(tplLength / 160));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E7A6E] dark:text-[#16B8A6]">
            <PhoneMissed className="h-4 w-4" />
            <span>{c.title}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D] dark:text-white tracking-tight">
            {c.title}
          </h2>
          <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
            {c.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={openAddRule}
          className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-5 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>{c.addRule}</span>
        </button>
      </div>

      {/* Inline Feedback Notice */}
      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 dark:border-emerald-900/60 dark:bg-emerald-950/40 px-4 py-3 flex items-center justify-between gap-2 text-sm font-medium text-emerald-800 dark:text-emerald-200">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{notice}</span>
          </span>
          <button type="button" onClick={() => setNotice('')} className="opacity-70 hover:opacity-100">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Honest Carrier Integration Note */}
      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50 px-4 py-3 flex items-start gap-2.5 text-xs text-[#475569] dark:text-slate-300">
        <Info className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
        <p className="leading-relaxed">{c.telephonyNotice}</p>
      </div>

      {/* Tabs */}
      <div className="inline-flex flex-wrap rounded-xl bg-[#EEF2F6] dark:bg-slate-800/80 p-1 gap-1">
        {([
          { id: 'overview', label: c.simulateTab, icon: Zap },
          { id: 'rules', label: `${c.rulesTab} (${rules.length})`, icon: MessageSquare },
          { id: 'logs', label: `${c.logsTab} (${logs.length})`, icon: Clock },
        ] as const).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                active
                  ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm'
                  : 'text-[#64748B] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* ── TAB 1: OVERVIEW & SIMULATOR ────────────────────────────────────── */}
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiStat label={c.kpiSent} value={String(stats.total)} sub={c.kpiSentSub(stats.activeRules)} />
            <KpiStat label={c.kpiReplyRate} value={`${stats.replyRate}%`} sub={c.kpiReplyRateSub(stats.replied)} />
            <KpiStat label={c.kpiBooked} value={String(stats.booked)} sub={c.kpiBookedSub} />
            <KpiStat label={c.kpiDelay} value={formatDelay(stats.avgDelay || 15)} sub={c.kpiDelaySub} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
            {/* Interactive Missed-Call Simulator */}
            <form
              onSubmit={handleSimulate}
              className="lg:col-span-3 rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-4"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white flex items-center gap-2">
                  <Zap className="h-5 w-5 text-[#16B8A6]" />
                  <span>{c.simTitle}</span>
                </h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1">{c.simSubtitle}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label className={crmLabelClass}>{c.simScenario}</label>
                  <select
                    value={simTrigger}
                    onChange={(e) => setSimTrigger(e.target.value as MissedSmsTrigger)}
                    className={crmInputClass}
                  >
                    {MISSED_SMS_TRIGGERS.map((t) => (
                      <option key={t} value={t}>
                        {TRIGGER_META[t][lang]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={crmLabelClass}>{c.simCallerName}</label>
                  <input
                    value={simName}
                    onChange={(e) => setSimName(e.target.value)}
                    className={crmInputClass}
                  />
                </div>
                <div>
                  <label className={crmLabelClass}>{c.simCallerPhone}</label>
                  <input
                    required
                    type="tel"
                    value={simPhone}
                    onChange={(e) => setSimPhone(e.target.value)}
                    className={`${crmInputClass} tabular-nums`}
                  />
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#64748B] dark:text-slate-400">
                  {matchedSimRule ? c.simDelayLabel(formatDelay(matchedSimRule.delaySeconds)) : c.simNoRule}
                </span>
                <button
                  type="submit"
                  disabled={!matchedSimRule || simSaving}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-5 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span>{simSaving ? c.saving : c.simRunBtn}</span>
                </button>
              </div>
            </form>

            {/* Phone SMS Preview */}
            <div className="lg:col-span-2 rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-[#14213D] dark:bg-slate-900 text-white p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-white/75">
                <Smartphone className="h-4 w-4 text-[#16B8A6]" />
                <span>{c.simPreviewLabel}</span>
              </div>

              <div className="space-y-3 my-auto">
                <div className="rounded-xl bg-white/10 px-3 py-2 text-[11px] text-white/70 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5">
                    <PhoneMissed className="h-3.5 w-3.5 text-rose-400" />
                    <span>{simPhone || '+33 6 •• •• ••'}</span>
                  </span>
                  <span>{matchedSimRule ? formatDelay(matchedSimRule.delaySeconds) : '—'}</span>
                </div>

                {matchedSimRule ? (
                  <div className="rounded-2xl rounded-tl-sm bg-[#16B8A6] text-[#0B1426] p-4 text-sm leading-relaxed font-medium shadow-sm">
                    {simPreviewText}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-white/25 p-4 text-xs text-white/70 text-center">
                    {c.simNoRule}
                  </div>
                )}
              </div>

              <p className="text-[11px] text-white/60 text-right tabular-nums">
                {simPreviewText ? c.charsLabel(simPreviewText.length, Math.max(1, Math.ceil(simPreviewText.length / 160))) : ''}
              </p>
            </div>
          </div>

          {/* Latest Caller Replies */}
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                {c.recentRepliesTitle}
              </h3>
              <button
                type="button"
                onClick={() => setTab('logs')}
                className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline"
              >
                {c.openLogs}
              </button>
            </div>

            {stats.recentReplies.length === 0 ? (
              <p className="text-sm text-[#64748B] dark:text-slate-400">{c.recentRepliesEmpty}</p>
            ) : (
              <div className="divide-y divide-[#EEF2F6] dark:divide-slate-800">
                {stats.recentReplies.map((log) => (
                  <div key={log.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-sm font-bold text-[#14213D] dark:text-white flex flex-wrap items-center gap-2">
                        <span>{log.callerName || log.callerPhone}</span>
                        <span className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-semibold ${statusTone(log.status)}`}>
                          {statusLabel(log.status)}
                        </span>
                      </p>
                      <p className="text-xs text-[#475569] dark:text-slate-300 max-w-2xl">
                        « {log.replyText} »
                      </p>
                    </div>
                    <span className="text-[11px] text-[#64748B] dark:text-slate-400 tabular-nums">
                      {formatDateTime(log.sentAtIso, lang)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── TAB 2: RULES & TEMPLATES ───────────────────────────────────────── */}
      {tab === 'rules' && (
        <div className="space-y-4">
          <div>
            <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">{c.rulesTitle}</h3>
            <p className="text-xs text-[#64748B] dark:text-slate-400">{c.rulesSubtitle}</p>
          </div>

          {rules.length === 0 ? (
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-8 text-center text-sm text-[#64748B] dark:text-slate-400">
              {c.noRules}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rules.map((r) => (
                <div
                  key={r.id}
                  className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold ${TRIGGER_META[r.trigger].badge}`}>
                          <TriggerIcon trigger={r.trigger} className="h-3 w-3" />
                          <span>{TRIGGER_META[r.trigger][lang]}</span>
                        </span>
                        <h4 className="font-display text-lg font-bold text-[#14213D] dark:text-white truncate">
                          {r.name}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => void toggleRuleActive(r)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold shrink-0 transition-colors ${
                          r.active
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {r.active ? c.active : c.paused}
                      </button>
                    </div>

                    <p className="rounded-xl bg-[#F8FAFC] dark:bg-slate-900/60 border border-[#E5EAF1] dark:border-slate-800 p-3 text-xs leading-relaxed text-[#334155] dark:text-slate-200">
                      {r.messageTemplate}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="h-3.5 w-3.5 text-[#16B8A6]" />
                        <span>{c.delayPrefix} {formatDelay(r.delaySeconds)}</span>
                      </span>
                      {r.includeBookingLink && (
                        <span className="inline-flex items-center gap-1 text-[#0E7A6E] dark:text-[#16B8A6]">
                          <Link2 className="h-3.5 w-3.5" />
                          <span>{c.bookingLinkOn}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#EEF2F6] dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => void handleCopy(r.id, r.messageTemplate)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                    >
                      {copiedId === r.id ? <Check className="h-3.5 w-3.5 text-[#16B8A6]" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copiedId === r.id ? c.copied : c.copySms}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditRule(r)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>{c.edit}</span>
                    </button>
                    {confirmDeleteRuleId === r.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={async () => {
                            await onDeleteRule(r.id);
                            setConfirmDeleteRuleId(null);
                            flashNotice(c.noticeRuleDeleted);
                          }}
                          className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          {c.confirmDelete}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteRuleId(null)}
                          className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs text-[#475569] dark:text-slate-300"
                        >
                          {c.cancel}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteRuleId(r.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:border-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>{c.delete}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── TAB 3: HISTORY & REPLIES ───────────────────────────────────────── */}
      {tab === 'logs' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="h-4 w-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={c.searchPlaceholder}
                className={`${crmInputClass} pl-9`}
              />
            </div>
            <select
              value={triggerFilter}
              onChange={(e) => setTriggerFilter(e.target.value as 'all' | MissedSmsTrigger)}
              className={`${crmInputClass} sm:w-48`}
            >
              <option value="all">{c.allTriggers}</option>
              {MISSED_SMS_TRIGGERS.map((t) => (
                <option key={t} value={t}>
                  {TRIGGER_META[t][lang]}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | MissedSmsLogStatus)}
              className={`${crmInputClass} sm:w-44`}
            >
              <option value="all">{c.allStatuses}</option>
              {MISSED_SMS_LOG_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {statusLabel(s)}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-4 py-2 text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] whitespace-nowrap"
            >
              <Download className="h-4 w-4 text-[#16B8A6]" />
              <span>{c.exportCsv}</span>
            </button>
          </div>

          {filteredLogs.length === 0 ? (
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-8 text-center text-sm text-[#64748B] dark:text-slate-400">
              {c.noLogsMatch}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] divide-y divide-[#EEF2F6] dark:divide-slate-800 overflow-hidden">
              {filteredLogs.map((log) => {
                const linked = isLinkedCustomer(log);
                return (
                  <div key={log.id} className="p-4 sm:p-5 flex flex-col gap-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-sm font-bold text-[#14213D] dark:text-white">
                            {log.callerName || log.callerPhone}
                          </span>
                          <span className="text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
                            {log.callerPhone}
                          </span>
                          <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${statusTone(log.status)}`}>
                            {log.status === 'opted-out' && <Ban className="h-3 w-3" />}
                            <span>{statusLabel(log.status)}</span>
                          </span>
                          <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${TRIGGER_META[log.trigger].badge}`}>
                            <TriggerIcon trigger={log.trigger} className="h-3 w-3" />
                            <span>{TRIGGER_META[log.trigger][lang]}</span>
                          </span>
                        </div>
                        <p className="text-[11px] text-[#64748B] dark:text-slate-400 tabular-nums">
                          {formatDateTime(log.sentAtIso, lang)} · {formatDelay(log.delaySeconds)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        {log.status === 'sent' && (
                          <button
                            type="button"
                            onClick={() => void patchLogStatus(log, 'replied')}
                            className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                          >
                            {c.markReplied}
                          </button>
                        )}
                        {log.status !== 'booked' && log.status !== 'opted-out' && (
                          <button
                            type="button"
                            onClick={() => void patchLogStatus(log, 'booked')}
                            className="rounded-lg bg-[#16B8A6] px-2.5 py-1.5 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8]"
                          >
                            {c.markBooked}
                          </button>
                        )}
                        {!linked && log.status !== 'opted-out' ? (
                          <button
                            type="button"
                            onClick={async () => {
                              await onConvertCallerToCustomer(log);
                              flashNotice(c.noticeCustomerCreated(log.callerName || log.callerPhone));
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#16B8A6]/40 bg-[#16B8A6]/10 px-2.5 py-1.5 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6]"
                          >
                            <UserPlus className="h-3.5 w-3.5" />
                            <span>{c.toCustomer}</span>
                          </button>
                        ) : linked ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 px-2">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>{c.customerLinked}</span>
                          </span>
                        ) : null}
                        <a
                          href={`sms:${log.callerPhone}`}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                        >
                          <MessageSquare className="h-3.5 w-3.5 text-[#16B8A6]" />
                          <span>{c.openSmsApp}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingLog(log);
                            setLogReplyDraft(log.replyText);
                            setLogStatusDraft(log.status);
                          }}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D8E1EC] dark:border-slate-700 text-[#475569] dark:text-slate-300 hover:border-[#16B8A6]"
                          aria-label={c.edit}
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        {confirmDeleteLogId === log.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={async () => {
                                await onDeleteLog(log.id);
                                setConfirmDeleteLogId(null);
                                flashNotice(c.noticeLogDeleted);
                              }}
                              className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white"
                            >
                              {c.confirmDelete}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteLogId(null)}
                              className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2 py-1.5 text-xs text-[#475569] dark:text-slate-300"
                            >
                              {c.cancel}
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteLogId(log.id)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D8E1EC] dark:border-slate-700 text-rose-600 dark:text-rose-400 hover:border-rose-400"
                            aria-label={c.delete}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed max-w-3xl">
                      {log.messageSent}
                    </p>

                    {log.replyText && (
                      <div className="rounded-xl bg-[#F0FDFA] dark:bg-[#16B8A6]/10 border border-[#16B8A6]/30 px-3.5 py-2 text-xs text-[#0F172A] dark:text-slate-100 max-w-3xl">
                        <strong className="text-[#0E7A6E] dark:text-[#16B8A6] mr-1.5">{c.clientReplyLabel}</strong>
                        <span>{log.replyText}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── MODAL: RULE CREATE / EDIT ──────────────────────────────────────── */}
      <CrmModal
        open={ruleModalOpen}
        title={editingRuleId ? c.ruleModalEdit : c.ruleModalCreate}
        onClose={() => setRuleModalOpen(false)}
      >
        <form onSubmit={handleSubmitRule} className="space-y-4">
          {ruleErr && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 dark:border-rose-900/60 dark:bg-rose-950/40 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-200">
              {ruleErr}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{c.ruleName}</label>
              <input
                required
                value={ruleForm.name}
                onChange={(e) => setRuleForm({ ...ruleForm, name: e.target.value })}
                className={crmInputClass}
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.ruleTrigger}</label>
              <select
                value={ruleForm.trigger}
                onChange={(e) => setRuleForm({ ...ruleForm, trigger: e.target.value as MissedSmsTrigger })}
                className={crmInputClass}
              >
                {MISSED_SMS_TRIGGERS.map((t) => (
                  <option key={t} value={t}>
                    {TRIGGER_META[t][lang]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>{c.ruleDelay}</label>
              <input
                type="number"
                min="0"
                max="172800"
                value={ruleForm.delaySeconds}
                onChange={(e) => setRuleForm({ ...ruleForm, delaySeconds: e.target.value })}
                className={`${crmInputClass} tabular-nums`}
              />
            </div>
            <div className="sm:col-span-2 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className={crmLabelClass}>{c.ruleTemplate}</label>
                <span className="text-[11px] text-[#64748B] dark:text-slate-400 tabular-nums">
                  {c.charsLabel(tplLength, tplSegments)}
                </span>
              </div>
              <textarea
                required
                rows={4}
                maxLength={600}
                value={ruleForm.messageTemplate}
                onChange={(e) => setRuleForm({ ...ruleForm, messageTemplate: e.target.value })}
                className={crmInputClass}
              />
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="text-[#64748B] dark:text-slate-400 mr-1">{c.ruleVarsHint}</span>
                {['{entreprise}', '{horaires}', '{lien_rdv}', '{nom}'].map((tok) => (
                  <button
                    key={tok}
                    type="button"
                    onClick={() => insertVariable(tok)}
                    className="rounded-md border border-[#D8E1EC] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 px-2 py-0.5 font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                  >
                    {tok}
                  </button>
                ))}
              </div>
            </div>

            {ruleForm.includeBookingLink && (
              <div className="sm:col-span-2">
                <label className={crmLabelClass}>{c.ruleBookingUrl}</label>
                <input
                  type="url"
                  value={ruleForm.bookingUrl}
                  onChange={(e) => setRuleForm({ ...ruleForm, bookingUrl: e.target.value })}
                  placeholder="https://..."
                  className={crmInputClass}
                />
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-4 text-xs font-medium text-[#334155] dark:text-slate-300">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={ruleForm.active}
                onChange={(e) => setRuleForm({ ...ruleForm, active: e.target.checked })}
                className="rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
              />
              <span>{c.ruleActive}</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={ruleForm.includeBookingLink}
                onChange={(e) => setRuleForm({ ...ruleForm, includeBookingLink: e.target.checked })}
                className="rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
              />
              <span>{c.ruleIncludeLink}</span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setRuleModalOpen(false)}
              className="rounded-xl border border-[#D8E1EC] dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-[#475569] dark:text-slate-300"
            >
              {c.cancel}
            </button>
            <button
              type="submit"
              disabled={ruleSaving}
              className="rounded-xl bg-[#16B8A6] px-6 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] disabled:opacity-50"
            >
              {ruleSaving ? c.saving : c.save}
            </button>
          </div>
        </form>
      </CrmModal>

      {/* ── MODAL: LOG EDIT (REPLY & STATUS) ──────────────────────────────── */}
      <CrmModal
        open={Boolean(editingLog)}
        title={c.logModalEdit}
        subtitle={editingLog ? `${editingLog.callerName || editingLog.callerPhone} · ${editingLog.callerPhone}` : ''}
        onClose={() => setEditingLog(null)}
      >
        <form onSubmit={handleSaveLogEdit} className="space-y-4">
          <div>
            <label className={crmLabelClass}>{c.logStatusLabel}</label>
            <select
              value={logStatusDraft}
              onChange={(e) => setLogStatusDraft(e.target.value as MissedSmsLogStatus)}
              className={crmInputClass}
            >
              {MISSED_SMS_LOG_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {statusLabel(s)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={crmLabelClass}>{c.logReplyLabel}</label>
            <textarea
              rows={3}
              maxLength={500}
              value={logReplyDraft}
              onChange={(e) => setLogReplyDraft(e.target.value)}
              className={crmInputClass}
            />
          </div>
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setEditingLog(null)}
              className="rounded-xl border border-[#D8E1EC] dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-[#475569] dark:text-slate-300"
            >
              {c.cancel}
            </button>
            <button
              type="submit"
              disabled={logSaving}
              className="rounded-xl bg-[#16B8A6] px-6 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] disabled:opacity-50"
            >
              {logSaving ? c.saving : c.save}
            </button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}
