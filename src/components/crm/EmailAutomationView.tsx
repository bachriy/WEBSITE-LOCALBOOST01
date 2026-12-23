import { useMemo, useState, type FormEvent } from 'react';
import {
  Mail,
  Plus,
  Search,
  Send,
  Download,
  Edit3,
  Trash2,
  Copy,
  Check,
  CheckCircle2,
  Clock,
  Info,
  Star,
  CalendarClock,
  FileText,
  Receipt,
  Sparkles,
  RefreshCw,
  Ban,
  Eye,
  Reply,
  Power,
  UserPlus,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmConfig,
  type CrmCustomer,
  type CrmSettings,
  type CrmEmailSequence,
  type CrmEmailLog,
  type EmailAutoTrigger,
  type EmailAutoLogStatus,
  EMAIL_AUTO_LIMITS,
  EMAIL_AUTO_LOG_STATUSES,
  EMAIL_AUTO_TRIGGERS,
  renderEmailAutoTemplate,
} from '../../types/crm';
import { CrmModal, KpiStat, crmInputClass, crmLabelClass, exportCsv } from './CrmShared';

interface EmailAutomationViewProps {
  lang: Lang;
  sequences: CrmEmailSequence[];
  logs: CrmEmailLog[];
  customers: CrmCustomer[];
  settings: CrmSettings;
  config: CrmConfig;
  onSaveSequence: (
    input: Omit<CrmEmailSequence, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmEmailSequence>;
  onDeleteSequence: (id: string) => Promise<void>;
  onSaveLog: (
    input: Omit<CrmEmailLog, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmEmailLog>;
  onDeleteLog: (id: string) => Promise<void>;
  onConvertRecipientToCustomer: (log: CrmEmailLog) => Promise<void>;
}

type TabId = 'overview' | 'sequences' | 'logs';

const TRIGGER_META: Record<
  EmailAutoTrigger,
  { fr: string; en: string; es: string; badge: string }
> = {
  welcome: {
    fr: 'Bienvenue',
    en: 'Welcome',
    es: 'Bienvenida',
    badge: 'bg-[#16B8A6]/12 text-[#0E7A6E] dark:text-[#16B8A6]',
  },
  'estimate-followup': {
    fr: 'Relance devis',
    en: 'Quote follow-up',
    es: 'Seguimiento presupuesto',
    badge: 'bg-indigo-50 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300',
  },
  'appointment-reminder': {
    fr: 'Rappel RDV',
    en: 'Visit reminder',
    es: 'Recordatorio cita',
    badge: 'bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300',
  },
  'invoice-reminder': {
    fr: 'Suivi facture',
    en: 'Invoice reminder',
    es: 'Recordatorio factura',
    badge: 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
  },
  'review-request': {
    fr: 'Demande d’avis',
    en: 'Review request',
    es: 'Solicitud reseña',
    badge: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300',
  },
  'seasonal-reengage': {
    fr: 'Relance saisonnière',
    en: 'Seasonal check-in',
    es: 'Campaña estacional',
    badge: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  },
};

const STATUS_META: Record<
  EmailAutoLogStatus,
  { fr: string; en: string; es: string; badge: string }
> = {
  scheduled: {
    fr: 'Planifié',
    en: 'Scheduled',
    es: 'Programado',
    badge: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  },
  sent: {
    fr: 'Envoyé',
    en: 'Sent',
    es: 'Enviado',
    badge: 'bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300',
  },
  opened: {
    fr: 'Ouvert',
    en: 'Opened',
    es: 'Abierto',
    badge: 'bg-[#16B8A6]/12 text-[#0E7A6E] dark:text-[#16B8A6]',
  },
  replied: {
    fr: 'Répondu',
    en: 'Replied',
    es: 'Respondido',
    badge: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300',
  },
  unsubscribed: {
    fr: 'Désinscrit',
    en: 'Unsubscribed',
    es: 'Baja',
    badge: 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300',
  },
};

const VARIABLE_CHIPS = ['{{prenom}}', '{{entreprise}}', '{{service}}', '{{telephone}}', '{{lien_avis}}'];

function TriggerIcon({ trigger, className = 'h-4 w-4' }: { trigger: EmailAutoTrigger; className?: string }) {
  switch (trigger) {
    case 'estimate-followup':
      return <FileText className={className} />;
    case 'appointment-reminder':
      return <CalendarClock className={className} />;
    case 'invoice-reminder':
      return <Receipt className={className} />;
    case 'review-request':
      return <Star className={className} />;
    case 'seasonal-reengage':
      return <RefreshCw className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

function formatDelay(hours: number, lang: Lang): string {
  if (hours <= 0) return lang === 'fr' ? 'Immédiat' : lang === 'es' ? 'Inmediato' : 'Immediate';
  if (hours < 48) return `${hours}h`;
  const days = Math.round(hours / 24);
  if (days >= 30) {
    const months = Math.round(days / 30);
    return lang === 'fr' ? `${months} mois` : lang === 'es' ? `${months} meses` : `${months} mo`;
  }
  return lang === 'fr' ? `J+${days}` : lang === 'es' ? `D+${days}` : `Day +${days}`;
}

function formatDate(iso: string, lang: Lang): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const locale = lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'en-US';
  return d.toLocaleString(locale, {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const COPY = {
  fr: {
    title: 'Automatisation des e-mails',
    subtitle: 'Relancez vos devis, rappelez vos rendez-vous et demandez des avis Google automatiquement pour gagner du temps chaque semaine.',
    exportCsv: 'Exporter CSV',
    newSeq: 'Nouveau scénario',
    tabOverview: 'Aperçu & simulateur',
    tabSequences: 'Scénarios & modèles',
    tabLogs: 'Historique & suivi',
    notice: 'L’envoi automatique et le suivi d’ouverture en temps réel se connecteront dès le branchement de votre adresse d’envoi professionnelle. Vos scénarios, modèles, aperçus et historiques sont déjà sauvegardés en direct.',
    kpiActive: 'Scénarios actifs',
    kpiActiveSub: (n: number) => `${n} créés au total`,
    kpiSent: 'E-mails envoyés',
    kpiSentSub: (s: number) => `${s} planifiés`,
    kpiOpenRate: 'Taux d’ouverture',
    kpiOpenRateSub: (n: number) => `${n} ouverts ou répondus`,
    kpiReplies: 'Réponses reçues',
    kpiRepliesSub: (u: number) => `${u} désinscrits`,
    simTitle: 'Tester un scénario avant envoi',
    simSub: 'Choisissez un modèle et un destinataire pour voir le rendu exact dans la boîte mail.',
    simSeq: 'Scénario',
    simCustomer: 'Client existant (optionnel)',
    simCustomOption: 'Saisir manuellement',
    simName: 'Prénom / Nom',
    simEmail: 'E-mail du destinataire *',
    simService: 'Service / prestation',
    simSend: 'Simuler l’envoi',
    simSending: 'Envoi...',
    simSentOk: 'E-mail enregistré dans l’historique de suivi.',
    openMailto: 'Ouvrir dans ma messagerie',
    previewFrom: 'De',
    previewTo: 'À',
    previewSubject: 'Objet',
    active: 'Actif',
    paused: 'En pause',
    activate: 'Activer',
    pause: 'Mettre en pause',
    duplicate: 'Dupliquer',
    edit: 'Modifier',
    delete: 'Supprimer',
    confirmDelete: 'Confirmer ?',
    cancel: 'Annuler',
    copySuffix: '(copie)',
    emptySeq: 'Aucun scénario créé pour le moment.',
    emptyLogs: 'Aucun e-mail ne correspond à vos filtres.',
    searchPlaceholder: 'Rechercher un destinataire, e-mail, objet ou scénario...',
    allStatuses: 'Tous statuts',
    markOpened: 'Ouvert',
    markReplied: 'Répondu',
    markUnsub: 'Désinscrit',
    linkedCustomer: 'Client lié',
    createCustomer: 'Créer client',
    converting: 'Création...',
    copyBody: 'Copier',
    copied: 'Copié',
    modalNew: 'Nouveau scénario e-mail',
    modalEdit: 'Modifier le scénario e-mail',
    modalSub: 'Créez un message chaleureux avec variables automatiques pour vos clients.',
    fName: 'Nom du scénario *',
    fTrigger: 'Déclencheur',
    fDelay: 'Délai (en heures, 0 = immédiat)',
    fSubject: 'Objet de l’e-mail *',
    fBody: 'Message *',
    fVarsHint: 'Insérer une variable :',
    fIncludeReview: 'Inclure automatiquement le lien d’avis Google',
    fActive: 'Scénario actif',
    save: 'Enregistrer',
    saving: 'Enregistrement...',
    errReq: 'Veuillez renseigner le nom, l’objet et le message.',
    errEmail: 'Veuillez saisir une adresse e-mail valide.',
  },
  en: {
    title: 'Email Automation',
    subtitle: 'Follow up quotes, remind customers of appointments, and request Google reviews automatically to save hours every week.',
    exportCsv: 'Export CSV',
    newSeq: 'New sequence',
    tabOverview: 'Preview & simulator',
    tabSequences: 'Sequences & templates',
    tabLogs: 'History & tracking',
    notice: 'Live automated sending and open tracking connect when your business sender domain is linked. Your sequences, templates, previews, and send history already persist live.',
    kpiActive: 'Active sequences',
    kpiActiveSub: (n: number) => `${n} total created`,
    kpiSent: 'Emails sent',
    kpiSentSub: (s: number) => `${s} scheduled`,
    kpiOpenRate: 'Open rate',
    kpiOpenRateSub: (n: number) => `${n} opened or replied`,
    kpiReplies: 'Replies received',
    kpiRepliesSub: (u: number) => `${u} unsubscribed`,
    simTitle: 'Test a sequence before sending',
    simSub: 'Pick a template and recipient to preview the exact inbox email.',
    simSeq: 'Sequence',
    simCustomer: 'Existing customer (optional)',
    simCustomOption: 'Enter manually',
    simName: 'First / Full name',
    simEmail: 'Recipient email *',
    simService: 'Service / job',
    simSend: 'Simulate send',
    simSending: 'Sending...',
    simSentOk: 'Email logged in your tracking history.',
    openMailto: 'Open in mail app',
    previewFrom: 'From',
    previewTo: 'To',
    previewSubject: 'Subject',
    active: 'Active',
    paused: 'Paused',
    activate: 'Activate',
    pause: 'Pause',
    duplicate: 'Duplicate',
    edit: 'Edit',
    delete: 'Delete',
    confirmDelete: 'Confirm?',
    cancel: 'Cancel',
    copySuffix: '(copy)',
    emptySeq: 'No email sequences yet.',
    emptyLogs: 'No emails match your filters.',
    searchPlaceholder: 'Search recipient, email, subject, or sequence...',
    allStatuses: 'All statuses',
    markOpened: 'Opened',
    markReplied: 'Replied',
    markUnsub: 'Unsubscribed',
    linkedCustomer: 'Customer linked',
    createCustomer: 'Create customer',
    converting: 'Creating...',
    copyBody: 'Copy',
    copied: 'Copied',
    modalNew: 'New email sequence',
    modalEdit: 'Edit email sequence',
    modalSub: 'Write a friendly message with automatic variables for your customers.',
    fName: 'Sequence name *',
    fTrigger: 'Trigger',
    fDelay: 'Delay (hours, 0 = immediate)',
    fSubject: 'Email subject *',
    fBody: 'Message *',
    fVarsHint: 'Insert variable:',
    fIncludeReview: 'Include Google review link automatically',
    fActive: 'Sequence active',
    save: 'Save',
    saving: 'Saving...',
    errReq: 'Please fill in the name, subject, and message.',
    errEmail: 'Please enter a valid recipient email.',
  },
  es: {
    title: 'Automatización de correos',
    subtitle: 'Haz seguimiento de presupuestos, recuerda citas y solicita reseñas de Google automáticamente para ahorrar tiempo cada semana.',
    exportCsv: 'Exportar CSV',
    newSeq: 'Nueva secuencia',
    tabOverview: 'Vista previa y prueba',
    tabSequences: 'Secuencias y plantillas',
    tabLogs: 'Historial y seguimiento',
    notice: 'El envío automático y el seguimiento de aperturas en vivo se conectarán al vincular tu dominio de correo. Tus secuencias, plantillas, vistas previas e historial ya se guardan en tiempo real.',
    kpiActive: 'Secuencias activas',
    kpiActiveSub: (n: number) => `${n} creadas en total`,
    kpiSent: 'Correos enviados',
    kpiSentSub: (s: number) => `${s} programados`,
    kpiOpenRate: 'Tasa de apertura',
    kpiOpenRateSub: (n: number) => `${n} abiertos o respondidos`,
    kpiReplies: 'Respuestas recibidas',
    kpiRepliesSub: (u: number) => `${u} dados de baja`,
    simTitle: 'Prueba una secuencia antes de enviar',
    simSub: 'Elige una plantilla y un destinatario para ver el correo exacto.',
    simSeq: 'Secuencia',
    simCustomer: 'Cliente existente (opcional)',
    simCustomOption: 'Escribir manualmente',
    simName: 'Nombre',
    simEmail: 'Correo del destinatario *',
    simService: 'Servicio / trabajo',
    simSend: 'Simular envío',
    simSending: 'Enviando...',
    simSentOk: 'Correo guardado en el historial.',
    openMailto: 'Abrir en mi correo',
    previewFrom: 'De',
    previewTo: 'Para',
    previewSubject: 'Asunto',
    active: 'Activa',
    paused: 'Pausada',
    activate: 'Activar',
    pause: 'Pausar',
    duplicate: 'Duplicar',
    edit: 'Editar',
    delete: 'Eliminar',
    confirmDelete: '¿Confirmar?',
    cancel: 'Cancelar',
    copySuffix: '(copia)',
    emptySeq: 'No hay secuencias creadas todavía.',
    emptyLogs: 'Ningún correo coincide con tus filtros.',
    searchPlaceholder: 'Buscar destinatario, correo, asunto o secuencia...',
    allStatuses: 'Todos los estados',
    markOpened: 'Abierto',
    markReplied: 'Respondido',
    markUnsub: 'Baja',
    linkedCustomer: 'Cliente vinculado',
    createCustomer: 'Crear cliente',
    converting: 'Creando...',
    copyBody: 'Copiar',
    copied: 'Copiado',
    modalNew: 'Nueva secuencia de correo',
    modalEdit: 'Editar secuencia de correo',
    modalSub: 'Crea un mensaje cercano con variables automáticas para tus clientes.',
    fName: 'Nombre de la secuencia *',
    fTrigger: 'Disparador',
    fDelay: 'Espera (horas, 0 = inmediato)',
    fSubject: 'Asunto *',
    fBody: 'Mensaje *',
    fVarsHint: 'Insertar variable:',
    fIncludeReview: 'Incluir enlace de reseña de Google',
    fActive: 'Secuencia activa',
    save: 'Guardar',
    saving: 'Guardando...',
    errReq: 'Completa nombre, asunto y mensaje.',
    errEmail: 'Introduce un correo válido.',
  },
} as const;

interface SequenceForm {
  name: string;
  trigger: EmailAutoTrigger;
  delayHours: number;
  subject: string;
  bodyTemplate: string;
  includeReviewLink: boolean;
  active: boolean;
}

function emptySeqForm(): SequenceForm {
  return {
    name: '',
    trigger: 'estimate-followup',
    delayHours: 48,
    subject: '',
    bodyTemplate: '',
    includeReviewLink: false,
    active: true,
  };
}

export function EmailAutomationView({
  lang,
  sequences,
  logs,
  customers,
  settings,
  config,
  onSaveSequence,
  onDeleteSequence,
  onSaveLog,
  onDeleteLog,
  onConvertRecipientToCustomer,
}: EmailAutomationViewProps) {
  const c = COPY[lang] || COPY.fr;

  const [tab, setTab] = useState<TabId>('overview');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | EmailAutoLogStatus>('all');
  const [confirmDeleteSeqId, setConfirmDeleteSeqId] = useState('');
  const [confirmDeleteLogId, setConfirmDeleteLogId] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const [convertingId, setConvertingId] = useState('');

  // Simulator state
  const [simSeqId, setSimSeqId] = useState<string>(sequences[0]?.id || '');
  const [simCustomerId, setSimCustomerId] = useState('');
  const [simName, setSimName] = useState('Claire Moreau');
  const [simEmail, setSimEmail] = useState('claire.moreau@exemple.fr');
  const [simService, setSimService] = useState(
    lang === 'fr' ? 'entretien annuel' : lang === 'es' ? 'mantenimiento anual' : 'annual maintenance',
  );
  const [simSending, setSimSending] = useState(false);
  const [simNotice, setSimNotice] = useState('');

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [form, setForm] = useState<SequenceForm>(() => emptySeqForm());
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const selectedSeq = useMemo(
    () => sequences.find((s) => s.id === simSeqId) || sequences[0] || null,
    [sequences, simSeqId],
  );

  const renderedPreview = useMemo(() => {
    if (!selectedSeq) return { subject: '', body: '' };
    const vars = {
      firstName: simName.split(' ')[0] || simName,
      company: settings.companyName,
      service: simService,
      phone: settings.phone,
      reviewUrl: selectedSeq.includeReviewLink ? config.googleReviewUrl || 'https://g.page/r/votre-fiche/review' : '',
    };
    return {
      subject: renderEmailAutoTemplate(selectedSeq.subject, vars),
      body: renderEmailAutoTemplate(selectedSeq.bodyTemplate, vars),
    };
  }, [selectedSeq, simName, simService, settings.companyName, settings.phone, config.googleReviewUrl]);

  const stats = useMemo(() => {
    const active = sequences.filter((s) => s.active).length;
    const sent = logs.filter((l) => l.status !== 'scheduled').length;
    const scheduled = logs.filter((l) => l.status === 'scheduled').length;
    const engaged = logs.filter((l) => l.status === 'opened' || l.status === 'replied').length;
    const openRate = sent ? Math.round((engaged / sent) * 100) : 0;
    const replied = logs.filter((l) => l.status === 'replied').length;
    const unsub = logs.filter((l) => l.status === 'unsubscribed').length;
    return { active, sent, scheduled, engaged, openRate, replied, unsub };
  }, [sequences, logs]);

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return logs.filter((l) => {
      if (statusFilter !== 'all' && l.status !== statusFilter) return false;
      if (!q) return true;
      const haystack = [
        l.recipientName,
        l.recipientEmail,
        l.subject,
        l.sequenceName,
        l.bodySent,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [logs, search, statusFilter]);

  const customerMap = useMemo(() => {
    const map = new Map<string, CrmCustomer>();
    customers.forEach((cust) => map.set(cust.id, cust));
    return map;
  }, [customers]);

  const handleSelectCustomer = (custId: string) => {
    setSimCustomerId(custId);
    const cust = customerMap.get(custId);
    if (cust) {
      setSimName(cust.name || '');
      setSimEmail(cust.email || '');
    }
  };

  const handleSimulateSend = async () => {
    if (!selectedSeq) return;
    if (simEmail.trim().length < 3 || !simEmail.includes('@')) {
      setSimNotice(c.errEmail);
      return;
    }
    setSimSending(true);
    setSimNotice('');
    try {
      await onSaveLog({
        sequenceId: selectedSeq.id,
        sequenceName: selectedSeq.name,
        trigger: selectedSeq.trigger,
        recipientName: simName.trim(),
        recipientEmail: simEmail.trim(),
        subject: renderedPreview.subject || selectedSeq.subject,
        bodySent: renderedPreview.body || selectedSeq.bodyTemplate,
        status: 'sent',
        ...(simCustomerId ? { customerId: simCustomerId } : {}),
        sentAtIso: new Date().toISOString(),
      });
      setSimNotice(c.simSentOk);
      window.setTimeout(() => setSimNotice(''), 2600);
    } finally {
      setSimSending(false);
    }
  };

  const openCreateModal = () => {
    setEditingId(undefined);
    setForm(emptySeqForm());
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (seq: CrmEmailSequence) => {
    setEditingId(seq.id);
    setForm({
      name: seq.name,
      trigger: seq.trigger,
      delayHours: seq.delayHours,
      subject: seq.subject,
      bodyTemplate: seq.bodyTemplate,
      includeReviewLink: seq.includeReviewLink,
      active: seq.active,
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSeqSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.subject.trim() || !form.bodyTemplate.trim()) {
      setFormError(c.errReq);
      return;
    }
    setSaving(true);
    setFormError('');
    try {
      const saved = await onSaveSequence({
        name: form.name.trim(),
        trigger: form.trigger,
        delayHours: Math.max(0, Math.min(EMAIL_AUTO_LIMITS.maxDelayHours, Number(form.delayHours) || 0)),
        subject: form.subject.trim(),
        bodyTemplate: form.bodyTemplate.trim(),
        includeReviewLink: form.includeReviewLink,
        active: form.active,
      }, editingId);
      setSimSeqId(saved.id);
      setModalOpen(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : c.errReq);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (seq: CrmEmailSequence) => {
    await onSaveSequence(
      {
        name: seq.name,
        trigger: seq.trigger,
        delayHours: seq.delayHours,
        subject: seq.subject,
        bodyTemplate: seq.bodyTemplate,
        includeReviewLink: seq.includeReviewLink,
        active: !seq.active,
      },
      seq.id,
    );
  };

  const handleDuplicate = async (seq: CrmEmailSequence) => {
    await onSaveSequence({
      name: `${seq.name} ${c.copySuffix}`.slice(0, EMAIL_AUTO_LIMITS.name),
      trigger: seq.trigger,
      delayHours: seq.delayHours,
      subject: seq.subject,
      bodyTemplate: seq.bodyTemplate,
      includeReviewLink: seq.includeReviewLink,
      active: false,
    });
  };

  const handleUpdateLogStatus = async (log: CrmEmailLog, nextStatus: EmailAutoLogStatus) => {
    await onSaveLog(
      {
        sequenceId: log.sequenceId,
        sequenceName: log.sequenceName,
        trigger: log.trigger,
        recipientName: log.recipientName,
        recipientEmail: log.recipientEmail,
        subject: log.subject,
        bodySent: log.bodySent,
        status: nextStatus,
        ...(log.customerId ? { customerId: log.customerId } : {}),
        sentAtIso: log.sentAtIso,
      },
      log.id,
    );
  };

  const handleConvert = async (log: CrmEmailLog) => {
    setConvertingId(log.id);
    try {
      await onConvertRecipientToCustomer(log);
    } finally {
      setConvertingId('');
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(''), 1800);
    } catch {
      // ignore clipboard errors cleanly
    }
  };

  const handleExportCsv = () => {
    exportCsv(
      'automatisation_emails.csv',
      ['Date', 'Sequence', 'Trigger', 'Recipient', 'Email', 'Subject', 'Status'],
      logs.map((l) => [
        l.sentAtIso,
        l.sequenceName,
        l.trigger,
        l.recipientName,
        l.recipientEmail,
        l.subject,
        l.status,
      ]),
    );
  };

  const mailtoHref = selectedSeq
    ? `mailto:${encodeURIComponent(simEmail.trim())}?subject=${encodeURIComponent(renderedPreview.subject)}&body=${encodeURIComponent(renderedPreview.body)}`
    : '#';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white tracking-tight">
            {c.title}
          </h2>
          <p className="text-sm text-[#475569] dark:text-slate-300">{c.subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={logs.length === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3.5 py-2 text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] disabled:opacity-50 transition-colors"
          >
            <Download className="h-4 w-4" />
            {c.exportCsv}
          </button>
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] hover:bg-[#119C8C] px-4 py-2 text-sm font-semibold text-white transition-colors"
          >
            <Plus className="h-4 w-4" />
            {c.newSeq}
          </button>
        </div>
      </div>

      {/* Transparency Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50 px-4 py-3 text-xs text-[#475569] dark:text-slate-300">
        <Info className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
        <p>{c.notice}</p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <KpiStat label={c.kpiActive} value={stats.active} sub={c.kpiActiveSub(sequences.length)} />
        <KpiStat label={c.kpiSent} value={stats.sent} sub={c.kpiSentSub(stats.scheduled)} />
        <KpiStat label={c.kpiOpenRate} value={`${stats.openRate}%`} sub={c.kpiOpenRateSub(stats.engaged)} />
        <KpiStat label={c.kpiReplies} value={stats.replied} sub={c.kpiRepliesSub(stats.unsub)} />
      </div>

      {/* Tabs */}
      <div className="inline-flex flex-wrap rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-1 gap-1">
        {([
          { id: 'overview', label: c.tabOverview },
          { id: 'sequences', label: `${c.tabSequences} (${sequences.length})` },
          { id: 'logs', label: `${c.tabLogs} (${logs.length})` },
        ] as Array<{ id: TabId; label: string }>).map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-[#14213D] text-white dark:bg-[#16B8A6]'
                  : 'text-[#475569] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Overview & Simulator */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                {c.simTitle}
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">{c.simSub}</p>
            </div>

            <div>
              <label className={crmLabelClass}>{c.simSeq}</label>
              <select
                value={selectedSeq?.id || ''}
                onChange={(e) => setSimSeqId(e.target.value)}
                className={crmInputClass}
              >
                {sequences.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({formatDelay(s.delayHours, lang)})
                  </option>
                ))}
              </select>
            </div>

            {customers.length > 0 && (
              <div>
                <label className={crmLabelClass}>{c.simCustomer}</label>
                <select
                  value={simCustomerId}
                  onChange={(e) => handleSelectCustomer(e.target.value)}
                  className={crmInputClass}
                >
                  <option value="">{c.simCustomOption}</option>
                  {customers.filter((cust) => cust.email).map((cust) => (
                    <option key={cust.id} value={cust.id}>
                      {cust.name} — {cust.email}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={crmLabelClass}>{c.simName}</label>
                <input
                  type="text"
                  value={simName}
                  onChange={(e) => setSimName(e.target.value)}
                  className={crmInputClass}
                />
              </div>
              <div>
                <label className={crmLabelClass}>{c.simService}</label>
                <input
                  type="text"
                  value={simService}
                  onChange={(e) => setSimService(e.target.value)}
                  className={crmInputClass}
                />
              </div>
            </div>

            <div>
              <label className={crmLabelClass}>{c.simEmail}</label>
              <input
                type="email"
                value={simEmail}
                onChange={(e) => setSimEmail(e.target.value)}
                className={crmInputClass}
              />
            </div>

            {simNotice && (
              <p className="text-xs font-medium text-[#0E7A6E] dark:text-[#16B8A6]">{simNotice}</p>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                disabled={!selectedSeq || simSending}
                onClick={handleSimulateSend}
                className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] hover:bg-[#119C8C] disabled:opacity-50 px-4 py-2 text-sm font-semibold text-white"
              >
                <Send className="h-4 w-4" />
                {simSending ? c.simSending : c.simSend}
              </button>
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-3.5 py-2 text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
              >
                <Mail className="h-4 w-4" />
                {c.openMailto}
              </a>
            </div>
          </div>

          {/* Live Email Preview Card */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E5EAF1] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/60 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs text-[#475569] dark:text-slate-300">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 font-semibold text-[#14213D] dark:text-white">
                  {selectedSeq ? selectedSeq.name : '—'}
                </span>
              </div>
              {selectedSeq && (
                <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${TRIGGER_META[selectedSeq.trigger].badge}`}>
                  <TriggerIcon trigger={selectedSeq.trigger} className="h-3 w-3" />
                  {TRIGGER_META[selectedSeq.trigger][lang]} · {formatDelay(selectedSeq.delayHours, lang)}
                </span>
              )}
            </div>

            <div className="p-6 space-y-4">
              <div className="space-y-1.5 text-xs border-b border-[#E5EAF1] dark:border-slate-800 pb-4">
                <p className="text-[#64748B] dark:text-slate-400">
                  <strong className="text-[#14213D] dark:text-slate-200">{c.previewFrom}:</strong>{' '}
                  {settings.companyName} {settings.email ? `<${settings.email}>` : ''}
                </p>
                <p className="text-[#64748B] dark:text-slate-400">
                  <strong className="text-[#14213D] dark:text-slate-200">{c.previewTo}:</strong>{' '}
                  {simName || 'Client'} &lt;{simEmail || 'client@exemple.fr'}&gt;
                </p>
                <p className="text-sm text-[#14213D] dark:text-white font-semibold pt-1">
                  {c.previewSubject}: {renderedPreview.subject || '—'}
                </p>
              </div>

              <div className="text-sm text-[#1E293B] dark:text-slate-200 leading-relaxed whitespace-pre-wrap min-h-[180px]">
                {renderedPreview.body || '—'}
              </div>

              <div className="pt-3 border-t border-[#E5EAF1] dark:border-slate-800 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => handleCopy('preview', `${renderedPreview.subject}\n\n${renderedPreview.body}`)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                >
                  {copiedId === 'preview' ? <Check className="h-3.5 w-3.5 text-[#16B8A6]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedId === 'preview' ? c.copied : c.copyBody}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Sequences & Templates */}
      {tab === 'sequences' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {sequences.length === 0 ? (
            <div className="md:col-span-2 rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-12 text-center text-sm text-[#64748B]">
              {c.emptySeq}
            </div>
          ) : (
            sequences.map((seq) => {
              const tMeta = TRIGGER_META[seq.trigger];
              return (
                <div
                  key={seq.id}
                  className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold ${tMeta.badge}`}>
                        <TriggerIcon trigger={seq.trigger} className="h-3.5 w-3.5" />
                        {tMeta[lang]}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                        <Clock className="h-3.5 w-3.5" />
                        {formatDelay(seq.delayHours, lang)}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
                      {seq.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#334155] dark:text-slate-300">
                      {seq.subject}
                    </p>
                    <p className="text-xs text-[#64748B] dark:text-slate-400 line-clamp-3 leading-relaxed">
                      {seq.bodyTemplate}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E5EAF1] dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => handleToggleActive(seq)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold border transition-colors ${
                        seq.active
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-[#CBD5E1] bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                      }`}
                    >
                      <Power className="h-3.5 w-3.5" />
                      {seq.active ? c.active : c.paused}
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleDuplicate(seq)}
                        className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 p-1.5 text-[#475569] dark:text-slate-300 hover:border-[#16B8A6]"
                        title={c.duplicate}
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(seq)}
                        className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 p-1.5 text-[#475569] dark:text-slate-300 hover:border-[#16B8A6]"
                        title={c.edit}
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      {confirmDeleteSeqId === seq.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={async () => {
                              await onDeleteSequence(seq.id);
                              setConfirmDeleteSeqId('');
                            }}
                            className="rounded-xl bg-rose-600 hover:bg-rose-700 px-2.5 py-1.5 text-xs font-semibold text-white"
                          >
                            {c.confirmDelete}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteSeqId('')}
                            className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-2 py-1 text-xs text-[#475569] dark:text-slate-300"
                          >
                            {c.cancel}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteSeqId(seq.id)}
                          className="rounded-xl border border-rose-200 dark:border-rose-900/50 p-1.5 text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                          title={c.delete}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* TAB 3: Logs & Tracking */}
      {tab === 'logs' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={c.searchPlaceholder}
                className={`${crmInputClass} pl-10`}
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | EmailAutoLogStatus)}
              className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3 py-2.5 text-sm text-[#14213D] dark:text-slate-200 focus:outline-none focus:border-[#16B8A6]"
            >
              <option value="all">{c.allStatuses}</option>
              {EMAIL_AUTO_LOG_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {STATUS_META[st][lang]}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] divide-y divide-[#E5EAF1] dark:divide-slate-800 overflow-hidden">
            {filteredLogs.length === 0 ? (
              <div className="p-10 text-center text-sm text-[#64748B] dark:text-slate-400">
                {c.emptyLogs}
              </div>
            ) : (
              filteredLogs.map((log) => {
                const stMeta = STATUS_META[log.status];
                const linked = log.customerId ? customerMap.get(log.customerId) : undefined;
                return (
                  <div key={log.id} className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-sm text-[#14213D] dark:text-white">
                          {log.recipientName || log.recipientEmail}
                        </span>
                        <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${stMeta.badge}`}>
                          {stMeta[lang]}
                        </span>
                        <span className="text-[11px] text-[#64748B] dark:text-slate-400">
                          {formatDate(log.sentAtIso, lang)}
                        </span>
                      </div>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 truncate">
                        {log.recipientEmail} · {log.sequenceName}
                      </p>
                      <p className="text-xs font-medium text-[#14213D] dark:text-slate-200 truncate">
                        {log.subject}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleUpdateLogStatus(log, 'opened')}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                      >
                        <Eye className="h-3 w-3" />
                        {c.markOpened}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleUpdateLogStatus(log, 'replied')}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 hover:border-emerald-500"
                      >
                        <Reply className="h-3 w-3" />
                        {c.markReplied}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleUpdateLogStatus(log, 'unsubscribed')}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-rose-700 dark:text-rose-400 hover:border-rose-400"
                      >
                        <Ban className="h-3 w-3" />
                        {c.markUnsub}
                      </button>
                      <a
                        href={`mailto:${encodeURIComponent(log.recipientEmail)}?subject=${encodeURIComponent(log.subject)}`}
                        className="rounded-lg border border-[#CBD5E1] dark:border-slate-700 p-1.5 text-[#16B8A6] hover:border-[#16B8A6]"
                        title={c.openMailto}
                      >
                        <Mail className="h-3.5 w-3.5" />
                      </a>
                      {linked ? (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 px-2 py-1 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          {linked.name || c.linkedCustomer}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleConvert(log)}
                          disabled={convertingId === log.id}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#14213D] hover:bg-[#1E2F54] dark:bg-[#16B8A6] px-2.5 py-1 text-[11px] font-semibold text-white"
                        >
                          <UserPlus className="h-3 w-3" />
                          {convertingId === log.id ? c.converting : c.createCustomer}
                        </button>
                      )}
                      {confirmDeleteLogId === log.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={async () => {
                              await onDeleteLog(log.id);
                              setConfirmDeleteLogId('');
                            }}
                            className="rounded-lg bg-rose-600 px-2 py-1 text-[11px] font-semibold text-white"
                          >
                            {c.confirmDelete}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteLogId('')}
                            className="rounded-lg border border-[#CBD5E1] px-2 py-1 text-[11px]"
                          >
                            {c.cancel}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteLogId(log.id)}
                          className="rounded-lg border border-rose-200 dark:border-rose-900/50 p-1.5 text-rose-700 dark:text-rose-400 hover:bg-rose-50"
                          title={c.delete}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Create / Edit Sequence Modal */}
      <CrmModal
        open={modalOpen}
        title={editingId ? c.modalEdit : c.modalNew}
        subtitle={c.modalSub}
        onClose={() => setModalOpen(false)}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSeqSubmit} className="space-y-4">
          {formError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 dark:bg-rose-950/40 dark:border-rose-900 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
              {formError}
            </div>
          )}

          <div>
            <label className={crmLabelClass}>{c.fName}</label>
            <input
              type="text"
              required
              maxLength={EMAIL_AUTO_LIMITS.name}
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className={crmInputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={crmLabelClass}>{c.fTrigger}</label>
              <select
                value={form.trigger}
                onChange={(e) =>
                  setForm((p) => ({ ...p, trigger: e.target.value as EmailAutoTrigger }))
                }
                className={crmInputClass}
              >
                {EMAIL_AUTO_TRIGGERS.map((tr) => (
                  <option key={tr} value={tr}>
                    {TRIGGER_META[tr][lang]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>{c.fDelay}</label>
              <input
                type="number"
                min={0}
                max={EMAIL_AUTO_LIMITS.maxDelayHours}
                value={form.delayHours}
                onChange={(e) =>
                  setForm((p) => ({ ...p, delayHours: Number(e.target.value) || 0 }))
                }
                className={crmInputClass}
              />
            </div>
          </div>

          <div>
            <label className={crmLabelClass}>{c.fSubject}</label>
            <input
              type="text"
              required
              maxLength={EMAIL_AUTO_LIMITS.subject}
              value={form.subject}
              onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
              className={crmInputClass}
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <label className="text-xs font-semibold text-[#14213D] dark:text-slate-200">
                {c.fBody}
              </label>
              <div className="flex flex-wrap items-center gap-1">
                <span className="text-[11px] text-[#64748B] mr-1">{c.fVarsHint}</span>
                {VARIABLE_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        bodyTemplate: `${p.bodyTemplate}${p.bodyTemplate.endsWith(' ') || !p.bodyTemplate ? '' : ' '}${chip}`.slice(
                          0,
                          EMAIL_AUTO_LIMITS.body,
                        ),
                      }))
                    }
                    className="rounded-md border border-[#CBD5E1] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 px-2 py-0.5 text-[11px] font-mono text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              rows={7}
              required
              maxLength={EMAIL_AUTO_LIMITS.body}
              value={form.bodyTemplate}
              onChange={(e) => setForm((p) => ({ ...p, bodyTemplate: e.target.value }))}
              className={`${crmInputClass} leading-relaxed`}
            />
          </div>

          <div className="flex flex-wrap gap-5 pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#14213D] dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.includeReviewLink}
                onChange={(e) => setForm((p) => ({ ...p, includeReviewLink: e.target.checked }))}
                className="h-4 w-4 rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
              />
              {c.fIncludeReview}
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#14213D] dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm((p) => ({ ...p, active: e.target.checked }))}
                className="h-4 w-4 rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
              />
              {c.fActive}
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#E5EAF1] dark:border-slate-800">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-4 py-2 text-sm font-semibold text-[#475569] dark:text-slate-300"
            >
              {c.cancel}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#16B8A6] hover:bg-[#119C8C] disabled:opacity-60 px-5 py-2 text-sm font-semibold text-white"
            >
              {saving ? c.saving : c.save}
            </button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}
