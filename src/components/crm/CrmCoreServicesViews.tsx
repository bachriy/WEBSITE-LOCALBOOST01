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
  Search,
  MessageCircle,
  Clock,
  Edit3,
  Download,
  PhoneCall,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import { normalizeWhatsAppInput } from './cardOcr';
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
  sanitizeSafeHttpUrl,
} from '../../types/crm';
import {
  CrmModal,
  KpiStat,
  statusTextColor,
  exportCsv,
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
const COMMS_COPY = {
  en: {
    title: 'Calls & Messages',
    subtitle: 'Track every customer call, SMS, email, and callback in one simple place.',
    addBtn: 'Add Call / Message',
    exportCsv: 'Export CSV',
    tabHub: 'All Messages',
    tabPhone: 'Phone & Calls',
    tabEmail: 'Email Replies',
    tabSocial: 'Social DMs',
    kpiTotal: 'Total Exchanges',
    kpiTotalSub: 'Logged calls, SMS & emails',
    kpiCalls: 'Phone Calls',
    kpiCallsSub: 'Inbound + outbound',
    kpiMissed: 'Missed Calls',
    kpiMissedSub: 'Ready for quick text-back',
    kpiFollowUp: 'Pending Callbacks',
    kpiFollowUpSub: 'Marked for follow-up',
    searchPlaceholder: 'Search customer or summary...',
    filterAll: 'All',
    filterFollowUp: 'Follow-up',
    filterMissed: 'Missed Call',
    filterCall: 'Call',
    filterSms: 'SMS',
    filterEmail: 'Email',
    colCustomer: 'Customer',
    colChannel: 'Channel',
    colSummary: 'Summary',
    colStatus: 'Status',
    colReach: 'Quick Reach',
    colAction: 'Action',
    empty: 'No communications match this filter yet.',
    copy: 'Copy',
    copied: 'Copied',
    copyEmail: 'Copy Email',
    markDone: 'Done',
    markFollowUp: 'Follow-up',
    confirmDelete: 'Delete?',
    cancel: 'Cancel',
    callTitle: 'Call',
    smsTitle: 'SMS',
    emailTitle: 'Email',
    whatsappTitle: 'WhatsApp',
    emailIntro: 'Copy any ready-made email below to send from your mail app. Automatic sending can be connected later.',
    subjectLabel: 'Subject:',
    phoneLineLabel: 'Business Phone Line',
    notSet: 'Not set',
    phoneLineSub: 'Linked to CRM call intake',
    trackedCallsSub: 'Inbound + outbound records',
    missedFlagSub: 'Ready for instant SMS follow-up',
    telephonyTitle: 'Business Telephony & Call Tracking',
    telephonyDesc: 'Direct dial links (tel:) work today. Virtual numbers, automatic caller-ID matching, and missed-call text-back triggers will be connected when you enable your telephony service.',
    telephonyStatus: 'Planned connection: Telephony API',
    recordingTitle: 'Call Recording & AI Transcription',
    recordingDesc: 'Store authorized call summaries inside customer logs today. Automated audio recording and speech-to-text summaries can be connected once all core services are ready.',
    recordingStatus: 'Planned connection: Speech / AI API',
    socialTitle: 'Social Media Direct Messaging (DM Inbox)',
    socialDesc: 'Centralize Facebook Messenger, Instagram DMs, and Google Messages alongside customer profiles. Live sync will be connected later.',
    socialStatus: 'Planned connection',
    phoneSettingsTitle: 'Business Line & Opening Hours',
    phoneNumberField: 'Main Business Phone',
    phoneHoursField: 'Opening Hours',
    phoneFallbackField: 'Transfer / Backup Phone',
    phoneSaveBtn: 'Save Phone Line',
    phoneSavedOk: 'Business phone line saved.',
    phoneCopyLine: 'Copy Number',
    phoneTestCall: 'Test Call',
    dialerTitle: 'Quick Dialer',
    dialerSubtitle: 'Pick a customer or type any phone number to call, text, or message on WhatsApp.',
    dialerPickCustomer: 'Choose a saved customer...',
    dialerNumberPlaceholder: '+1 (512) 555-0148',
    dialerLogBtn: 'Log This Call',
    dialerLoggedNote: 'Quick outbound call placed from Business Phone.',
    queueTitle: 'Missed Calls & Callbacks Queue',
    queueEmpty: 'No missed calls or pending callbacks right now.',
    queueCopySms: 'Copy SMS',
    modalAddTitle: 'Log Call / Message',
    modalEditTitle: 'Edit Call / Message',
    customerLabel: 'Customer *',
    selectCustomer: 'Select customer...',
    channelLabel: 'Channel',
    directionLabel: 'Direction',
    statusLabel: 'Status',
    summaryLabel: 'Summary *',
    saveLog: 'Save Log',
    dirInbound: 'Inbound',
    dirOutbound: 'Outbound',
    statusLogged: 'Logged',
    statusFollowUp: 'Follow-up',
    statusDraft: 'Draft',
  },
  fr: {
    title: 'Appels & Messages',
    subtitle: 'Centralisez chaque appel, SMS, e-mail et rappel client au même endroit.',
    addBtn: 'Ajouter un échange',
    exportCsv: 'Exporter CSV',
    tabHub: 'Tous les messages',
    tabPhone: 'Téléphone & appels',
    tabEmail: 'Réponses e-mail',
    tabSocial: 'Messages réseaux',
    kpiTotal: 'Total des échanges',
    kpiTotalSub: 'Appels, SMS et e-mails enregistrés',
    kpiCalls: 'Appels téléphoniques',
    kpiCallsSub: 'Entrants + sortants',
    kpiMissed: 'Appels manqués',
    kpiMissedSub: 'Prêts pour un SMS rapide',
    kpiFollowUp: 'Rappels en attente',
    kpiFollowUpSub: 'Marqués « À rappeler »',
    searchPlaceholder: 'Rechercher un client ou un résumé...',
    filterAll: 'Tous',
    filterFollowUp: 'À rappeler',
    filterMissed: 'Appel manqué',
    filterCall: 'Appel',
    filterSms: 'SMS',
    filterEmail: 'E-mail',
    colCustomer: 'Client',
    colChannel: 'Canal',
    colSummary: 'Résumé',
    colStatus: 'Statut',
    colReach: 'Contact rapide',
    colAction: 'Action',
    empty: 'Aucun échange ne correspond à ce filtre pour le moment.',
    copy: 'Copier',
    copied: 'Copié !',
    copyEmail: 'Copier l’e-mail',
    markDone: 'Fait',
    markFollowUp: 'À rappeler',
    confirmDelete: 'Supprimer ?',
    cancel: 'Annuler',
    callTitle: 'Appeler',
    smsTitle: 'SMS',
    emailTitle: 'E-mail',
    whatsappTitle: 'WhatsApp',
    emailIntro: 'Copiez un modèle ci-dessous pour l’envoyer depuis votre messagerie. L’envoi automatique sera activé plus tard.',
    subjectLabel: 'Objet :',
    phoneLineLabel: 'Ligne professionnelle',
    notSet: 'Non définie',
    phoneLineSub: 'Liée à la saisie d’appel',
    trackedCallsSub: 'Appels entrants + sortants',
    missedFlagSub: 'Prêts pour un SMS de rappel',
    telephonyTitle: 'Téléphonie pro & suivi des appels',
    telephonyDesc: 'Les appels directs depuis le téléphone fonctionnent déjà. Les numéros virtuels et le SMS automatique après appel manqué seront connectés lors de l’activation des API.',
    telephonyStatus: 'Connexion prévue plus tard : API Téléphonie',
    recordingTitle: 'Enregistrement & transcription',
    recordingDesc: 'Vous pouvez enregistrer vos résumés d’appel dans chaque fiche client dès aujourd’hui. La transcription vocale automatique sera ajoutée dans l’étape API.',
    recordingStatus: 'Connexion prévue plus tard : API Audio / IA',
    socialTitle: 'Messagerie réseaux sociaux (DM)',
    socialDesc: 'Regroupez Messenger, Instagram Direct et Google Messages au même endroit. La synchronisation en direct sera ajoutée avec les API.',
    socialStatus: 'Connexion prévue plus tard',
    phoneSettingsTitle: 'Numéro pro & horaires d’ouverture',
    phoneNumberField: 'Numéro principal de l’entreprise',
    phoneHoursField: 'Horaires d’ouverture',
    phoneFallbackField: 'Numéro de transfert / secours',
    phoneSaveBtn: 'Enregistrer la ligne',
    phoneSavedOk: 'Ligne professionnelle enregistrée.',
    phoneCopyLine: 'Copier le numéro',
    phoneTestCall: 'Tester l’appel',
    dialerTitle: 'Composeur rapide',
    dialerSubtitle: 'Choisissez un client ou tapez un numéro pour appeler, envoyer un SMS ou ouvrir WhatsApp.',
    dialerPickCustomer: 'Choisir un client enregistré...',
    dialerNumberPlaceholder: '+33 6 12 34 56 78',
    dialerLogBtn: 'Noter cet appel',
    dialerLoggedNote: 'Appel sortant lancé depuis la ligne pro.',
    queueTitle: 'Appels manqués & rappels à faire',
    queueEmpty: 'Aucun appel manqué ni rappel en attente pour le moment.',
    queueCopySms: 'Copier SMS',
    modalAddTitle: 'Enregistrer un appel / message',
    modalEditTitle: 'Modifier l’échange',
    customerLabel: 'Client *',
    selectCustomer: 'Choisir un client...',
    channelLabel: 'Canal',
    directionLabel: 'Sens',
    statusLabel: 'Statut',
    summaryLabel: 'Résumé *',
    saveLog: 'Enregistrer',
    dirInbound: 'Entrant',
    dirOutbound: 'Sortant',
    statusLogged: 'Enregistré',
    statusFollowUp: 'À rappeler',
    statusDraft: 'Brouillon',
  },
  es: {
    title: 'Llamadas y Mensajes',
    subtitle: 'Centraliza cada llamada, SMS, correo y seguimiento en un solo lugar.',
    addBtn: 'Añadir registro',
    exportCsv: 'Exportar CSV',
    tabHub: 'Todos los mensajes',
    tabPhone: 'Teléfono y llamadas',
    tabEmail: 'Respuestas de correo',
    tabSocial: 'Mensajes sociales',
    kpiTotal: 'Total de mensajes',
    kpiTotalSub: 'Llamadas, SMS y correos',
    kpiCalls: 'Llamadas',
    kpiCallsSub: 'Entrantes + salientes',
    kpiMissed: 'Llamadas perdidas',
    kpiMissedSub: 'Listas para SMS rápido',
    kpiFollowUp: 'Pendientes de llamar',
    kpiFollowUpSub: 'Marcados para seguimiento',
    searchPlaceholder: 'Buscar cliente o resumen...',
    filterAll: 'Todos',
    filterFollowUp: 'Seguimiento',
    filterMissed: 'Perdida',
    filterCall: 'Llamada',
    filterSms: 'SMS',
    filterEmail: 'Correo',
    colCustomer: 'Cliente',
    colChannel: 'Canal',
    colSummary: 'Resumen',
    colStatus: 'Estado',
    colReach: 'Contacto rápido',
    colAction: 'Acción',
    empty: 'No hay mensajes que coincidan con este filtro.',
    copy: 'Copiar',
    copied: '¡Copiado!',
    copyEmail: 'Copiar correo',
    markDone: 'Hecho',
    markFollowUp: 'Seguimiento',
    confirmDelete: '¿Borrar?',
    cancel: 'Cancelar',
    callTitle: 'Llamar',
    smsTitle: 'SMS',
    emailTitle: 'Correo',
    whatsappTitle: 'WhatsApp',
    emailIntro: 'Copia cualquiera de estas plantillas para enviarla desde tu correo. El envío automático se conectará después.',
    subjectLabel: 'Asunto:',
    phoneLineLabel: 'Línea profesional',
    notSet: 'Sin configurar',
    phoneLineSub: 'Vinculada al registro de llamadas',
    trackedCallsSub: 'Entrantes + salientes',
    missedFlagSub: 'Listas para SMS rápido',
    telephonyTitle: 'Telefonía profesional y seguimiento',
    telephonyDesc: 'La marcación directa funciona hoy. Los números virtuales y los SMS automáticos de llamada perdida se conectarán al activar las API.',
    telephonyStatus: 'Conexión prevista: API de telefonía',
    recordingTitle: 'Grabación y transcripción',
    recordingDesc: 'Hoy puedes guardar resúmenes de llamadas en cada ficha. La transcripción automática se conectará más adelante.',
    recordingStatus: 'Conexión prevista: API de voz / IA',
    socialTitle: 'Mensajería social (DM)',
    socialDesc: 'Reúne Messenger, Instagram Direct y Google Messages junto a tus clientes. La sincronización en vivo se conectará después.',
    socialStatus: 'Conexión prevista',
    phoneSettingsTitle: 'Número profesional y horarios',
    phoneNumberField: 'Teléfono principal del negocio',
    phoneHoursField: 'Horario de atención',
    phoneFallbackField: 'Teléfono de desvío / respaldo',
    phoneSaveBtn: 'Guardar línea',
    phoneSavedOk: 'Línea profesional guardada.',
    phoneCopyLine: 'Copiar número',
    phoneTestCall: 'Probar llamada',
    dialerTitle: 'Marcador rápido',
    dialerSubtitle: 'Elige un cliente o escribe un número para llamar, enviar SMS o abrir WhatsApp.',
    dialerPickCustomer: 'Elegir cliente guardado...',
    dialerNumberPlaceholder: '+34 612 345 678',
    dialerLogBtn: 'Registrar llamada',
    dialerLoggedNote: 'Llamada saliente realizada desde la línea profesional.',
    queueTitle: 'Llamadas perdidas y pendientes',
    queueEmpty: 'No hay llamadas perdidas ni devoluciones pendientes.',
    queueCopySms: 'Copiar SMS',
    modalAddTitle: 'Registrar llamada / mensaje',
    modalEditTitle: 'Editar registro',
    customerLabel: 'Cliente *',
    selectCustomer: 'Seleccionar cliente...',
    channelLabel: 'Canal',
    directionLabel: 'Dirección',
    statusLabel: 'Estado',
    summaryLabel: 'Resumen *',
    saveLog: 'Guardar',
    dirInbound: 'Entrante',
    dirOutbound: 'Saliente',
    statusLogged: 'Registrado',
    statusFollowUp: 'Seguimiento',
    statusDraft: 'Borrador',
  },
};

export function CoreCommsHubView({
  lang = 'en',
  comms,
  customers,
  settings,
  config,
  onSave,
  onDelete,
  onSaveSettings,
  onSaveConfig,
}: {
  lang?: Lang;
  comms: CrmCommLog[];
  customers: CrmCustomer[];
  settings: CrmSettings;
  config?: CrmConfig;
  onSave: (input: Omit<CrmCommLog, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>, existingId?: string) => Promise<CrmCommLog>;
  onDelete: (id: string) => Promise<void>;
  onSaveSettings?: (next: Omit<CrmSettings, 'ownerId' | 'updatedAtIso'>) => Promise<void>;
  onSaveConfig?: (next: Omit<CrmConfig, 'ownerId' | 'updatedAtIso'>) => Promise<void>;
}) {
  const t = COMMS_COPY[lang] || COMMS_COPY.en;
  const [subTab, setSubTab] = useState<'hub' | 'phone' | 'email' | 'social'>('hub');
  const [search, setSearch] = useState('');
  const [channelFilter, setChannelFilter] = useState<'all' | 'followup' | CommChannel>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CrmCommLog | null>(null);
  const [dialCustomerId, setDialCustomerId] = useState('');
  const [dialNumber, setDialNumber] = useState('');
  const [phoneForm, setPhoneForm] = useState({
    phone: settings.phone || '',
    hours: config?.receptionistHours || '',
    fallback: config?.receptionistForwardPhone || '',
  });
  const [phoneSaving, setPhoneSaving] = useState(false);
  const [phoneSavedMsg, setPhoneSavedMsg] = useState('');
  const [form, setForm] = useState({
    customerId: customers[0]?.id || '',
    channel: 'Call' as CommChannel,
    direction: 'Outbound' as CommDirection,
    status: 'Logged' as CommStatus,
    summary: '',
  });
  const { copiedKey, copy } = useCopyFlag();

  const SMS_TEMPLATES = lang === 'fr'
    ? [
        { key: 'missed', label: 'SMS après appel manqué', text: `Bonjour ! Désolé d’avoir manqué votre appel chez ${settings.companyName}. Répondez ici ou dites-nous quand vous rappeler.` },
        { key: 'onway', label: 'Confirmation d’arrivée', text: 'Votre intervenant est en route et arrivera dans 20 à 30 minutes. Appelez-nous en cas de changement.' },
        { key: 'followup', label: 'Message de suivi', text: 'Merci pour votre message ! N’hésitez pas si vous avez des questions ou souhaitez confirmer votre rendez-vous.' },
      ]
    : lang === 'es'
      ? [
          { key: 'missed', label: 'SMS por llamada perdida', text: `¡Hola! Disculpa que perdimos tu llamada en ${settings.companyName}. Respóndenos aquí o dinos a qué hora llamarte.` },
          { key: 'onway', label: 'Confirmación de llegada', text: 'Nuestro técnico va en camino y llegará en 20–30 minutos. Avísanos si surge algún cambio.' },
          { key: 'followup', label: 'Mensaje de seguimiento', text: '¡Gracias por contactarnos! Cuéntanos si tienes alguna duda o deseas confirmar tu visita.' },
        ]
      : [
          { key: 'missed', label: 'Missed-Call Auto SMS', text: `Hi! Sorry we missed your call at ${settings.companyName}. Reply here or let us know the best time to call you back!` },
          { key: 'onway', label: 'Arrival Confirmation', text: 'Your technician is on the way and will arrive within 20–30 minutes. Call our office if anything changes.' },
          { key: 'followup', label: 'Follow-Up Message', text: 'Thanks for reaching out today! Let us know if you have any questions or would like to confirm your visit.' },
        ];

  const EMAIL_TEMPLATES = lang === 'fr'
    ? [
        { key: 'confirm', label: 'Confirmation de rendez-vous', subject: `Votre rendez-vous avec ${settings.companyName}`, body: 'Merci pour votre réservation. Votre créneau est bien noté et nous vous enverrons un rappel 24 h avant.' },
        { key: 'quote', label: 'Envoi de devis', subject: `Votre devis — ${settings.companyName}`, body: 'Votre devis est prêt. Répondez à cet e-mail ou appelez-nous pour valider la date qui vous convient.' },
        { key: 'invoice', label: 'Rappel de facture', subject: `Rappel amical de paiement — ${settings.companyName}`, body: 'Petit rappel concernant votre dernière facture en attente. Contactez-nous si vous avez besoin d’une copie.' },
        { key: 'thanks', label: 'Remerciement & avis Google', subject: `Merci d’avoir choisi ${settings.companyName}`, body: 'Merci pour votre confiance ! Si tout vous a plu, un court avis sur Google Maps nous aide beaucoup.' },
      ]
    : lang === 'es'
      ? [
          { key: 'confirm', label: 'Confirmación de cita', subject: `Tu cita con ${settings.companyName}`, body: 'Gracias por reservar con nosotros. Tu horario está reservado y te enviaremos un recordatorio 24 horas antes.' },
          { key: 'quote', label: 'Presupuesto enviado', subject: `Tu presupuesto de ${settings.companyName}`, body: 'Tu presupuesto está listo. Responde a este correo o llámanos para confirmar la fecha.' },
          { key: 'invoice', label: 'Recordatorio de factura', subject: `Recordatorio de pago — ${settings.companyName}`, body: 'Solo un breve recordatorio sobre el saldo pendiente de tu factura. Escríbenos si necesitas copia.' },
          { key: 'thanks', label: 'Gracias y reseña Google', subject: `Gracias por elegir ${settings.companyName}`, body: '¡Apreciamos tu confianza! Si todo fue bien, una breve reseña en Google Maps nos ayuda mucho.' },
        ]
      : [
          { key: 'confirm', label: 'Appointment Confirmation', subject: `Your appointment with ${settings.companyName}`, body: 'Thank you for booking with us. We have reserved your service window and will send a reminder 24 hours prior.' },
          { key: 'quote', label: 'Estimate Sent', subject: `Your estimate from ${settings.companyName}`, body: 'Your estimate is ready for review. Reply to this email or call us to approve and lock in your preferred date.' },
          { key: 'invoice', label: 'Invoice Reminder', subject: `Friendly payment reminder — ${settings.companyName}`, body: 'Just a quick reminder that your recent invoice has an open balance. Please contact us if you need a copy or receipt.' },
          { key: 'thanks', label: 'Post-Service Follow-Up', subject: `Thank you for choosing ${settings.companyName}`, body: 'We appreciate your business! If everything looks great, a quick Google Maps review helps other local homeowners find us.' },
        ];

  const openNew = () => {
    setEditing(null);
    setForm({
      customerId: customers[0]?.id || '',
      channel: 'Call',
      direction: 'Outbound',
      status: 'Logged',
      summary: '',
    });
    setModalOpen(true);
  };

  const openEdit = (cm: CrmCommLog) => {
    setEditing(cm);
    setForm({
      customerId: cm.customerId,
      channel: cm.channel,
      direction: cm.direction,
      status: cm.status,
      summary: cm.summary,
    });
    setModalOpen(true);
  };

  const handleToggleFollowUp = async (cm: CrmCommLog) => {
    await onSave(
      {
        customerId: cm.customerId,
        customerName: cm.customerName,
        channel: cm.channel,
        direction: cm.direction,
        summary: cm.summary,
        status: cm.status === 'Follow-up' ? 'Logged' : 'Follow-up',
      },
      cm.id,
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cust = customers.find((c) => c.id === form.customerId);
    if (!cust || !form.summary.trim()) return;
    await onSave(
      {
        customerId: cust.id,
        customerName: cust.name,
        channel: form.channel,
        direction: form.direction,
        status: form.status,
        summary: form.summary,
      },
      editing?.id,
    );
    setEditing(null);
    setForm({ ...form, summary: '' });
    setModalOpen(false);
  };

  const missedCount = comms.filter((c) => c.channel === 'Missed Call').length;
  const callCount = comms.filter((c) => c.channel === 'Call' || c.channel === 'Missed Call').length;
  const followUpCount = comms.filter((c) => c.status === 'Follow-up').length;

  const filteredComms = comms
    .filter((cm) => {
      const matchFilter =
        channelFilter === 'all' ||
        (channelFilter === 'followup' ? cm.status === 'Follow-up' : cm.channel === channelFilter);
      const q = search.trim().toLowerCase();
      const matchQ =
        !q ||
        cm.customerName.toLowerCase().includes(q) ||
        cm.summary.toLowerCase().includes(q) ||
        cm.channel.toLowerCase().includes(q);
      return matchFilter && matchQ;
    })
    .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));

  const filterChips: Array<{ id: typeof channelFilter; label: string; count: number }> = [
    { id: 'all', label: t.filterAll, count: comms.length },
    { id: 'followup', label: t.filterFollowUp, count: followUpCount },
    { id: 'Missed Call', label: t.filterMissed, count: missedCount },
    { id: 'Call', label: t.filterCall, count: comms.filter((c) => c.channel === 'Call').length },
    { id: 'SMS', label: t.filterSms, count: comms.filter((c) => c.channel === 'SMS').length },
    { id: 'Email', label: t.filterEmail, count: comms.filter((c) => c.channel === 'Email').length },
  ];

  const translateDirection = (dir: CommDirection) => (dir === 'Inbound' ? t.dirInbound : t.dirOutbound);
  const translateChannel = (ch: CommChannel) => {
    if (ch === 'Missed Call') return t.filterMissed;
    if (ch === 'Call') return t.filterCall;
    if (ch === 'Email') return t.filterEmail;
    return t.filterSms;
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">{t.title}</h2>
          <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
            {t.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              exportCsv(
                'communications.csv',
                ['Date', 'Customer', 'Channel', 'Direction', 'Status', 'Summary'],
                filteredComms.map((cm) => [
                  formatUsDate(cm.createdAtIso),
                  cm.customerName,
                  cm.channel,
                  cm.direction,
                  cm.status,
                  cm.summary,
                ]),
              )
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8E1EC] dark:border-slate-700 px-3.5 py-2.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.exportCsv}</span>
          </button>
          <button type="button" onClick={openNew} className={primaryBtn}>
            <Plus className="h-4 w-4" />
            <span>{t.addBtn}</span>
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <KpiStat label={t.kpiTotal} value={comms.length} sub={t.kpiTotalSub} />
        <KpiStat label={t.kpiCalls} value={callCount} sub={t.kpiCallsSub} />
        <KpiStat label={t.kpiMissed} value={missedCount} sub={t.kpiMissedSub} />
        <KpiStat label={t.kpiFollowUp} value={followUpCount} sub={t.kpiFollowUpSub} />
      </div>

      {/* Simple 4-choice view switch */}
      <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#EEF2F6] dark:bg-slate-800 p-1">
        {([
          ['hub', t.tabHub],
          ['phone', t.tabPhone],
          ['email', t.tabEmail],
          ['social', t.tabSocial],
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
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#14213D] dark:text-white">{tpl.label}</p>
                  <button type="button" onClick={() => copy(tpl.key, tpl.text)} className="text-[11px] font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline shrink-0">
                    {copiedKey === tpl.key ? t.copied : t.copy}
                  </button>
                </div>
                <p className="text-[11px] text-[#64748B] dark:text-slate-400 leading-relaxed">{tpl.text}</p>
              </div>
            ))}
          </div>

          {/* Search & Channel Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.searchPlaceholder}
                className={`${crmInputClass} pl-9`}
              />
            </div>
            <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#EEF2F6] dark:bg-slate-800 p-1">
              {filterChips.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setChannelFilter(chip.id)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 ${
                    channelFilter === chip.id
                      ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm'
                      : 'text-[#64748B] dark:text-slate-300'
                  }`}
                >
                  {chip.label} ({chip.count})
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[740px]">
              <thead className="bg-[#F7F9FC] dark:bg-slate-900 text-xs font-semibold text-[#475569] dark:text-slate-300 border-b border-[#E5EAF1] dark:border-slate-800">
                <tr>
                  <th className="py-2.5 px-5">{t.colCustomer}</th>
                  <th className="py-2.5 px-4">{t.colChannel}</th>
                  <th className="py-2.5 px-4">{t.colSummary}</th>
                  <th className="py-2.5 px-4">{t.colStatus}</th>
                  <th className="py-2.5 px-4">{t.colReach}</th>
                  <th className="py-2.5 px-5 text-right">{t.colAction}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
                {filteredComms.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-xs text-[#64748B] dark:text-slate-400">
                      {t.empty}
                    </td>
                  </tr>
                ) : (
                  filteredComms.map((cm) => {
                    const cust = customers.find((c) => c.id === cm.customerId);
                    const waHref = sanitizeSafeHttpUrl(cust?.whatsapp, 300);
                    return (
                      <tr key={cm.id} className="hover:bg-[#F7F9FC] dark:hover:bg-slate-900/50">
                        <td className="py-3 px-5">
                          <p className="font-semibold text-[#14213D] dark:text-white text-xs">{cm.customerName}</p>
                          <p className="text-[11px] text-[#64748B]">{formatUsDate(cm.createdAtIso)}</p>
                        </td>
                        <td className="py-3 px-4 text-xs text-[#475569] dark:text-slate-300 whitespace-nowrap">
                          {translateDirection(cm.direction)} · {translateChannel(cm.channel)}
                        </td>
                        <td className="py-3 px-4 text-xs text-[#334155] dark:text-slate-200 max-w-xs leading-snug">
                          {cm.summary}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => void handleToggleFollowUp(cm)}
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                              cm.status === 'Follow-up'
                                ? 'bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-950/60 dark:text-amber-300'
                                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300'
                            }`}
                          >
                            {cm.status === 'Follow-up' && <Clock className="h-3 w-3" />}
                            <span>{cm.status === 'Follow-up' ? t.markDone : t.markFollowUp}</span>
                          </button>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap space-x-2.5">
                          {cust?.phone && (
                            <>
                              <a href={`tel:${cust.phone}`} className="text-[#0E7A6E] dark:text-[#16B8A6] hover:opacity-80" title={t.callTitle}>
                                <Phone className="h-3.5 w-3.5 inline" />
                              </a>
                              <a href={`sms:${cust.phone}`} className="text-[#0E7A6E] dark:text-[#16B8A6] hover:opacity-80" title={t.smsTitle}>
                                <MessageSquare className="h-3.5 w-3.5 inline" />
                              </a>
                            </>
                          )}
                          {waHref && (
                            <a href={waHref} target="_blank" rel="noopener noreferrer" className="text-[#0E7A6E] dark:text-[#16B8A6] hover:opacity-80" title={t.whatsappTitle}>
                              <MessageCircle className="h-3.5 w-3.5 inline" />
                            </a>
                          )}
                          {cust?.email && (
                            <a href={`mailto:${cust.email}`} className="text-[#0E7A6E] dark:text-[#16B8A6] hover:opacity-80" title={t.emailTitle}>
                              <Mail className="h-3.5 w-3.5 inline" />
                            </a>
                          )}
                        </td>
                        <td className="py-3 px-5 text-right whitespace-nowrap">
                          {confirmDeleteId === cm.id ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setConfirmDeleteId(null);
                                  void onDelete(cm.id);
                                }}
                                className="rounded-md bg-rose-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-rose-700"
                              >
                                {t.confirmDelete}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-md border border-[#D8E1EC] dark:border-slate-700 px-2 py-1 text-[11px] font-semibold text-[#64748B]"
                              >
                                {t.cancel}
                              </button>
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => openEdit(cm)}
                                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#64748B] hover:text-[#14213D] dark:hover:text-white hover:bg-[#EEF2F6] dark:hover:bg-slate-800"
                                aria-label="Edit"
                              >
                                <Edit3 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(cm.id)}
                                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#64748B] hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                                aria-label="Delete"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          )}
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

      {subTab === 'phone' && (() => {
        const dialCustomer = customers.find((c) => c.id === dialCustomerId) || null;
        const cleanDial = dialNumber.trim();
        const dialWa = normalizeWhatsAppInput(cleanDial);
        const missedSmsText = SMS_TEMPLATES[0]?.text || '';
        const callbackQueue = comms
          .filter((cm) => cm.channel === 'Missed Call' || cm.status === 'Follow-up')
          .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));

        const handleSaveBusinessLine = async (e: FormEvent) => {
          e.preventDefault();
          setPhoneSaving(true);
          try {
            if (onSaveSettings) {
              await onSaveSettings({
                companyName: settings.companyName,
                phone: phoneForm.phone,
                email: settings.email,
                address: settings.address,
                city: settings.city,
                state: settings.state,
                postalCode: settings.postalCode,
                timezone: settings.timezone,
                currency: settings.currency,
                taxRate: settings.taxRate,
                enabledModules: settings.enabledModules,
              });
            }
            if (onSaveConfig && config) {
              await onSaveConfig({
                automations: config.automations,
                receptionistEnabled: config.receptionistEnabled,
                receptionistGreeting: config.receptionistGreeting,
                receptionistHours: phoneForm.hours,
                receptionistForwardPhone: phoneForm.fallback,
                receptionistFaq: config.receptionistFaq,
                googleReviewUrl: config.googleReviewUrl,
              });
            }
            setPhoneSavedMsg(t.phoneSavedOk);
            setTimeout(() => setPhoneSavedMsg(''), 2500);
          } finally {
            setPhoneSaving(false);
          }
        };

        const handleQuickLogDial = async () => {
          if (!dialCustomer) return;
          await onSave({
            customerId: dialCustomer.id,
            customerName: dialCustomer.name,
            channel: 'Call',
            direction: 'Outbound',
            status: 'Logged',
            summary: t.dialerLoggedNote,
          });
          setPhoneSavedMsg(t.dialerLoggedNote);
          setTimeout(() => setPhoneSavedMsg(''), 2500);
        };

        return (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <KpiStat label={t.phoneLineLabel} value={settings.phone || t.notSet} sub={t.phoneLineSub} />
              <KpiStat label={t.kpiCalls} value={callCount} sub={t.trackedCallsSub} />
              <KpiStat label={t.kpiMissed} value={missedCount} sub={t.missedFlagSub} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Quick Dialer */}
              <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
                    <PhoneCall className="h-4 w-4 text-[#16B8A6]" />
                    <span>{t.dialerTitle}</span>
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1">{t.dialerSubtitle}</p>
                </div>

                <div className="space-y-3">
                  <select
                    value={dialCustomerId}
                    onChange={(e) => {
                      const nextId = e.target.value;
                      setDialCustomerId(nextId);
                      const picked = customers.find((c) => c.id === nextId);
                      if (picked?.phone) setDialNumber(picked.phone);
                    }}
                    className={crmInputClass}
                  >
                    <option value="">{t.dialerPickCustomer}</option>
                    {customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}{c.phone ? ` · ${c.phone}` : ''}
                      </option>
                    ))}
                  </select>

                  <input
                    value={dialNumber}
                    onChange={(e) => setDialNumber(e.target.value)}
                    placeholder={t.dialerNumberPlaceholder}
                    type="tel"
                    className={`${crmInputClass} tabular-nums font-medium`}
                  />

                  <div className="flex flex-wrap gap-2">
                    <a
                      href={cleanDial ? `tel:${cleanDial}` : undefined}
                      onClick={(e) => { if (!cleanDial) e.preventDefault(); }}
                      className={`inline-flex items-center gap-1.5 rounded-xl bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8] ${!cleanDial ? 'opacity-50 pointer-events-none' : ''}`}
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>{t.callTitle}</span>
                    </a>
                    <a
                      href={cleanDial ? `sms:${cleanDial}` : undefined}
                      onClick={(e) => { if (!cleanDial) e.preventDefault(); }}
                      className={`inline-flex items-center gap-1.5 rounded-xl border border-[#D8E1EC] dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] ${!cleanDial ? 'opacity-50 pointer-events-none' : ''}`}
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-[#16B8A6]" />
                      <span>{t.smsTitle}</span>
                    </a>
                    <a
                      href={dialWa || undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => { if (!dialWa) e.preventDefault(); }}
                      className={`inline-flex items-center gap-1.5 rounded-xl border border-[#D8E1EC] dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] ${!dialWa ? 'opacity-50 pointer-events-none' : ''}`}
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#16B8A6]" />
                      <span>{t.whatsappTitle}</span>
                    </a>
                    {dialCustomer && (
                      <button
                        type="button"
                        onClick={() => void handleQuickLogDial()}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8E1EC] dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:border-[#16B8A6]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>{t.dialerLogBtn}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Editable Business Line & Opening Hours */}
              <form onSubmit={handleSaveBusinessLine} className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#16B8A6]" />
                    <span>{t.phoneSettingsTitle}</span>
                  </h3>
                  {phoneForm.phone.trim() && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => copy('biz-phone', phoneForm.phone.trim())}
                        className="text-[11px] font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline"
                      >
                        {copiedKey === 'biz-phone' ? t.copied : t.phoneCopyLine}
                      </button>
                      <a
                        href={`tel:${phoneForm.phone.trim()}`}
                        className="text-[11px] font-semibold text-[#14213D] dark:text-slate-200 hover:underline"
                      >
                        {t.phoneTestCall}
                      </a>
                    </div>
                  )}
                </div>
                <div>
                  <label className={crmLabelClass}>{t.phoneNumberField}</label>
                  <input
                    value={phoneForm.phone}
                    onChange={(e) => setPhoneForm((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder={t.dialerNumberPlaceholder}
                    className={crmInputClass}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={crmLabelClass}>{t.phoneHoursField}</label>
                    <input
                      value={phoneForm.hours}
                      onChange={(e) => setPhoneForm((prev) => ({ ...prev, hours: e.target.value }))}
                      className={crmInputClass}
                    />
                  </div>
                  <div>
                    <label className={crmLabelClass}>{t.phoneFallbackField}</label>
                    <input
                      value={phoneForm.fallback}
                      onChange={(e) => setPhoneForm((prev) => ({ ...prev, fallback: e.target.value }))}
                      className={crmInputClass}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={phoneSaving || (!onSaveSettings && !onSaveConfig)}
                    className="rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426] disabled:opacity-50"
                  >
                    {t.phoneSaveBtn}
                  </button>
                  {phoneSavedMsg && (
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {phoneSavedMsg}
                    </span>
                  )}
                </div>
              </form>
            </div>

            {/* Callback Queue */}
            <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-3">
              <h3 className="text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber-500" />
                <span>{t.queueTitle} ({callbackQueue.length})</span>
              </h3>
              {callbackQueue.length === 0 ? (
                <p className="text-xs text-[#64748B] dark:text-slate-400">{t.queueEmpty}</p>
              ) : (
                <div className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
                  {callbackQueue.map((cm) => {
                    const cust = customers.find((c) => c.id === cm.customerId);
                    const waHref = sanitizeSafeHttpUrl(cust?.whatsapp, 300);
                    return (
                      <div key={cm.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#14213D] dark:text-white">
                            {cm.customerName}
                            <span className="ml-2 font-normal text-[#64748B]">{formatUsDate(cm.createdAtIso)}</span>
                          </p>
                          <p className="text-xs text-[#475569] dark:text-slate-300 truncate max-w-lg">{cm.summary}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {cust?.phone && (
                            <>
                              <a href={`tel:${cust.phone}`} className="inline-flex items-center gap-1 rounded-lg bg-[#16B8A6] px-2.5 py-1.5 text-[11px] font-semibold text-[#0B1426]">
                                <Phone className="h-3 w-3" />
                                <span>{t.callTitle}</span>
                              </a>
                              <a href={`sms:${cust.phone}`} className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-[11px] font-semibold text-[#14213D] dark:text-slate-200">
                                <MessageSquare className="h-3 w-3 text-[#16B8A6]" />
                                <span>{t.smsTitle}</span>
                              </a>
                            </>
                          )}
                          {waHref && (
                            <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-[11px] font-semibold text-[#14213D] dark:text-slate-200">
                              <MessageCircle className="h-3 w-3 text-[#16B8A6]" />
                              <span>{t.whatsappTitle}</span>
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => copy(`q-${cm.id}`, missedSmsText)}
                            className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-[11px] font-semibold text-[#0E7A6E] dark:text-[#16B8A6]"
                          >
                            {copiedKey === `q-${cm.id}` ? t.copied : t.queueCopySms}
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleToggleFollowUp(cm)}
                            className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300"
                          >
                            {t.markDone}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-2">
                <p className="text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#16B8A6]" />
                  <span>{t.telephonyTitle}</span>
                </p>
                <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {t.telephonyDesc}
                </p>
                <span className="inline-block text-[11px] font-semibold text-amber-700 dark:text-amber-400 pt-1">
                  {t.telephonyStatus}
                </span>
              </div>
              <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-2">
                <p className="text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
                  <FileAudio className="h-4 w-4 text-[#16B8A6]" />
                  <span>{t.recordingTitle}</span>
                </p>
                <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {t.recordingDesc}
                </p>
                <span className="inline-block text-[11px] font-semibold text-amber-700 dark:text-amber-400 pt-1">
                  {t.recordingStatus}
                </span>
              </div>
            </div>
          </div>
        );
      })()}

      {subTab === 'email' && (
        <div className="space-y-4">
          <p className="text-sm text-[#64748B] dark:text-slate-400">
            {t.emailIntro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EMAIL_TEMPLATES.map((tpl) => (
              <div key={tpl.key} className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#14213D] dark:text-white">{tpl.label}</h3>
                  <button type="button" onClick={() => copy(tpl.key, `${tpl.subject}\n\n${tpl.body}`)} className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline shrink-0">
                    {copiedKey === tpl.key ? t.copied : t.copyEmail}
                  </button>
                </div>
                <p className="text-[11px] font-semibold text-[#475569] dark:text-slate-300">{t.subjectLabel} {tpl.subject}</p>
                <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">{tpl.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === 'social' && (
        <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-3">
          <p className="text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
            <Share2 className="h-4 w-4 text-[#16B8A6]" />
            <span>{t.socialTitle}</span>
          </p>
          <p className="text-xs text-[#64748B] dark:text-slate-400 max-w-2xl leading-relaxed">
            {t.socialDesc}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {['Facebook Messenger', 'Instagram Direct', 'Google Business Chat'].map((ch) => (
              <div key={ch} className="rounded-lg border border-[#E5EAF1] dark:border-slate-800 p-4 space-y-1">
                <p className="text-xs font-bold text-[#14213D] dark:text-white">{ch}</p>
                <p className="text-[11px] text-amber-700 dark:text-amber-400 font-semibold">{t.socialStatus}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <CrmModal open={modalOpen} title={editing ? t.modalEditTitle : t.modalAddTitle} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className={crmLabelClass}>{t.customerLabel}</label>
            <select
              value={form.customerId}
              onChange={(e) => setForm({ ...form, customerId: e.target.value })}
              className={crmInputClass}
              disabled={Boolean(editing)}
              required
            >
              <option value="">{t.selectCustomer}</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className={crmLabelClass}>{t.channelLabel}</label>
              <select value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value as CommChannel })} className={crmInputClass}>
                {COMM_CHANNELS.map((ch) => <option key={ch} value={ch}>{translateChannel(ch)}</option>)}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>{t.directionLabel}</label>
              <select value={form.direction} onChange={(e) => setForm({ ...form, direction: e.target.value as CommDirection })} className={crmInputClass}>
                <option value="Inbound">{t.dirInbound}</option>
                <option value="Outbound">{t.dirOutbound}</option>
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>{t.statusLabel}</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as CommStatus })} className={crmInputClass}>
                <option value="Logged">{t.statusLogged}</option>
                <option value="Follow-up">{t.statusFollowUp}</option>
                <option value="Draft">{t.statusDraft}</option>
              </select>
            </div>
          </div>
          <div>
            <label className={crmLabelClass}>{t.summaryLabel}</label>
            <textarea rows={3} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className={crmInputClass} required />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300">
              {t.cancel}
            </button>
            <button type="submit" className={primaryBtn}>{t.saveLog}</button>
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
