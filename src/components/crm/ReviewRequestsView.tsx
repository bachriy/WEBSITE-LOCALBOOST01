import { useEffect, useMemo, useState, type FormEvent } from 'react';
import QRCode from 'qrcode';
import {
  Send,
  Star,
  Plus,
  Search,
  Download,
  Copy,
  Check,
  Edit3,
  Trash2,
  QrCode,
  MessageSquare,
  Mail,
  MessageCircle,
  ExternalLink,
  Info,
  MousePointerClick,
  CheckCircle2,
  Megaphone,
  Users,
  Link2,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmConfig,
  type CrmCustomer,
  type CrmReviewRequest,
  type CrmSettings,
  type ReviewChannel,
  type ReviewStatus,
  REVIEW_CHANNELS,
  REVIEW_STATUSES,
} from '../../types/crm';
import { normalizeSafeUrl, normalizeWhatsAppInput } from './cardOcr';
import { CrmModal, KpiStat, crmInputClass, crmLabelClass, exportCsv } from './CrmShared';

interface ReviewRequestsViewProps {
  lang: Lang;
  reviews: CrmReviewRequest[];
  customers: CrmCustomer[];
  settings: CrmSettings;
  config: CrmConfig;
  onSaveReview: (
    input: Omit<CrmReviewRequest, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmReviewRequest>;
  onDeleteReview: (id: string) => Promise<void>;
  onSaveConfig: (next: Omit<CrmConfig, 'ownerId' | 'updatedAtIso'>) => Promise<void>;
  onCreateSocialDraft: (review: CrmReviewRequest) => Promise<void>;
}

type TemplateKind = 'sms' | 'email' | 'reminder';

const STATUS_META: Record<
  ReviewStatus,
  { fr: string; en: string; es: string; badge: string }
> = {
  Requested: {
    fr: 'Demandé',
    en: 'Requested',
    es: 'Solicitada',
    badge: 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
  },
  Clicked: {
    fr: 'Lien cliqué',
    en: 'Clicked',
    es: 'Enlace abierto',
    badge: 'bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300',
  },
  Received: {
    fr: 'Avis reçu',
    en: 'Received',
    es: 'Recibida',
    badge: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300',
  },
};

const CHANNEL_META: Record<
  ReviewChannel,
  { fr: string; en: string; es: string; badge: string }
> = {
  SMS: {
    fr: 'SMS / WhatsApp',
    en: 'SMS / WhatsApp',
    es: 'SMS / WhatsApp',
    badge: 'bg-[#16B8A6]/12 text-[#0E7A6E] dark:text-[#16B8A6]',
  },
  Email: {
    fr: 'E-mail',
    en: 'Email',
    es: 'Correo',
    badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300',
  },
  QR: {
    fr: 'QR Code',
    en: 'QR Code',
    es: 'Código QR',
    badge: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  },
};

const COPY = {
  fr: {
    title: 'Demandes d’avis Google',
    subtitle: 'Invitez vos clients satisfaits en un clic par SMS, WhatsApp, e-mail ou QR code et suivez vos avis reçus.',
    exportCsv: 'Exporter CSV',
    newRequest: 'Nouvelle demande',
    notice: 'Les liens SMS, WhatsApp, e-mail et le QR code fonctionnent immédiatement. L’envoi automatique programmé après chaque intervention s’activera dès le branchement de vos comptes SMS, e-mail ou Google Business Profile.',
    kpiSent: 'Demandes envoyées',
    kpiSentSub: (pending: number) => `${pending} en attente`,
    kpiReceived: 'Avis reçus',
    kpiReceivedSub: (clicked: number) => `${clicked} lien(s) cliqué(s)`,
    kpiConversion: 'Taux de conversion',
    kpiConversionSub: 'Demandes → avis reçus',
    kpiAvg: 'Note moyenne reçue',
    kpiAvgSub: (rated: number) => `Sur ${rated} avis notés`,
    linkTitle: 'Lien direct d’avis Google',
    linkHint: 'Collez le lien court depuis votre fiche Google Business Profile (ex. https://g.page/r/...).',
    linkPlaceholder: 'https://g.page/r/votre-entreprise/review',
    saveLink: 'Enregistrer',
    savedLink: 'Lien enregistré',
    invalidLink: 'Veuillez saisir une URL valide commençant par https://',
    copyLink: 'Copier le lien',
    copied: 'Copié',
    tplSms: 'SMS / WhatsApp',
    tplEmail: 'E-mail',
    tplReminder: 'Relance douce',
    previewLabel: 'Message prêt à envoyer',
    copyMsg: 'Copier le message',
    qrTitle: 'QR Code imprimable',
    qrDesc: 'À afficher au comptoir, sur vos factures ou vos cartes de visite.',
    qrEmpty: 'Enregistrez d’abord votre lien d’avis Google pour générer le QR code.',
    qrDownload: 'Télécharger PNG',
    pastTitle: 'Clients à inviter',
    pastSub: (n: number) => `${n} client(s) sans demande d’avis enregistrée`,
    pastEmpty: 'Tous vos clients ont déjà reçu une demande d’avis.',
    sendSms: 'SMS',
    sendWa: 'WhatsApp',
    sendEmail: 'E-mail',
    logQr: 'QR',
    missingUrlHint: 'Ajoutez d’abord votre lien Google ci-dessus pour préremplir automatiquement le lien dans vos messages.',
    historyTitle: 'Suivi des demandes',
    searchPlaceholder: 'Rechercher un client ou une note...',
    allChannels: 'Tous canaux',
    allStatuses: 'Tous statuts',
    emptyList: 'Aucune demande ne correspond à vos filtres.',
    markClicked: 'Marquer cliqué',
    markReceived: 'Marquer reçu',
    toSocialPost: 'Post social',
    edit: 'Modifier',
    delete: 'Supprimer',
    confirmDelete: 'Confirmer ?',
    cancel: 'Annuler',
    modalNew: 'Nouvelle demande d’avis',
    modalEdit: 'Modifier la demande',
    modalSub: 'Chaque demande est liée à une fiche client de votre CRM.',
    noCustomers: 'Ajoutez d’abord au moins un client dans l’onglet Clients avant de créer une demande d’avis.',
    fCustomer: 'Client *',
    fChannel: 'Canal',
    fStatus: 'Statut',
    fRating: 'Note reçue (optionnelle)',
    fNotes: 'Notes internes',
    notesPlaceholder: 'Ex. : intervention terminée, client très satisfait...',
    save: 'Enregistrer',
    saving: 'Enregistrement...',
    errCustomer: 'Veuillez sélectionner un client.',
    errSave: 'Impossible d’enregistrer la demande. Réessayez.',
    emailSubject: (company: string) => `Votre avis sur ${company} compte beaucoup`,
    buildTpl: (kind: TemplateKind, name: string, company: string, url: string) => {
      const link = url || '[votre-lien-google]';
      const greet = name ? `Bonjour ${name},` : 'Bonjour,';
      if (kind === 'email') {
        return `${greet}\n\nMerci d’avoir fait confiance à ${company}. Votre retour aide les habitants de notre région à choisir un professionnel fiable.\n\nPourriez-vous prendre 30 secondes pour laisser un avis Google ?\n${link}\n\nUn grand merci d’avance !\nL’équipe ${company}`;
      }
      if (kind === 'reminder') {
        return `${greet} petit rappel amical suite à votre visite chez ${company}. Si vous avez une minute, votre avis Google nous aide énormément : ${link} Merci !`;
      }
      return `${greet} merci d’avoir choisi ${company} ! Pourriez-vous partager votre avis en 30 secondes sur Google ? ${link} Merci beaucoup.`;
    },
  },
  en: {
    title: 'Google Review Requests',
    subtitle: 'Invite happy customers in one click via SMS, WhatsApp, email, or QR code and track every received review.',
    exportCsv: 'Export CSV',
    newRequest: 'New Request',
    notice: 'SMS, WhatsApp, email launch links, and the printable QR code work immediately. Automatic post-job sending activates once your SMS, email, or Google Business Profile account is connected.',
    kpiSent: 'Requests Sent',
    kpiSentSub: (pending: number) => `${pending} pending`,
    kpiReceived: 'Reviews Received',
    kpiReceivedSub: (clicked: number) => `${clicked} link click(s)`,
    kpiConversion: 'Conversion Rate',
    kpiConversionSub: 'Requests → received',
    kpiAvg: 'Average Rating',
    kpiAvgSub: (rated: number) => `Across ${rated} rated review(s)`,
    linkTitle: 'Direct Google Review Link',
    linkHint: 'Paste the short review link from your Google Business Profile (e.g. https://g.page/r/...).',
    linkPlaceholder: 'https://g.page/r/your-business/review',
    saveLink: 'Save Link',
    savedLink: 'Link saved',
    invalidLink: 'Please enter a valid URL starting with https://',
    copyLink: 'Copy link',
    copied: 'Copied',
    tplSms: 'SMS / WhatsApp',
    tplEmail: 'Email',
    tplReminder: 'Friendly reminder',
    previewLabel: 'Ready-to-send message',
    copyMsg: 'Copy message',
    qrTitle: 'Printable QR Code',
    qrDesc: 'Place at your counter, on invoices, or on business cards.',
    qrEmpty: 'Save your Google review URL first to generate your QR code.',
    qrDownload: 'Download PNG',
    pastTitle: 'Customers Ready to Invite',
    pastSub: (n: number) => `${n} customer(s) without a logged review request`,
    pastEmpty: 'Every customer in your directory already has a review request.',
    sendSms: 'SMS',
    sendWa: 'WhatsApp',
    sendEmail: 'Email',
    logQr: 'QR',
    missingUrlHint: 'Add your Google review URL above to automatically include it in every message.',
    historyTitle: 'Request Tracker',
    searchPlaceholder: 'Search customer or note...',
    allChannels: 'All channels',
    allStatuses: 'All statuses',
    emptyList: 'No review requests match your filters.',
    markClicked: 'Mark clicked',
    markReceived: 'Mark received',
    toSocialPost: 'Social post',
    edit: 'Edit',
    delete: 'Delete',
    confirmDelete: 'Confirm?',
    cancel: 'Cancel',
    modalNew: 'New Review Request',
    modalEdit: 'Edit Request',
    modalSub: 'Each request is linked to an existing CRM customer.',
    noCustomers: 'Add at least one customer in the Customers tab before logging a review request.',
    fCustomer: 'Customer *',
    fChannel: 'Channel',
    fStatus: 'Status',
    fRating: 'Rating received (optional)',
    fNotes: 'Internal notes',
    notesPlaceholder: 'E.g. job completed, very happy customer...',
    save: 'Save',
    saving: 'Saving...',
    errCustomer: 'Please select a customer.',
    errSave: 'Could not save the request. Please try again.',
    emailSubject: (company: string) => `How did ${company} do?`,
    buildTpl: (kind: TemplateKind, name: string, company: string, url: string) => {
      const link = url || '[your-google-link]';
      const greet = name ? `Hi ${name},` : 'Hi,';
      if (kind === 'email') {
        return `${greet}\n\nThank you for choosing ${company}. Your feedback helps local homeowners find a trusted pro.\n\nCould you take 30 seconds to leave a quick Google review?\n${link}\n\nThank you so much!\nThe ${company} team`;
      }
      if (kind === 'reminder') {
        return `${greet} just a friendly reminder after your recent visit with ${company}. If you have a minute, a Google review means the world to us: ${link} Thanks!`;
      }
      return `${greet} thanks for choosing ${company}! Would you share a quick Google review in 30 seconds? ${link} Much appreciated.`;
    },
  },
  es: {
    title: 'Solicitudes de reseñas Google',
    subtitle: 'Invita a tus clientes satisfechos en un clic por SMS, WhatsApp, correo o código QR y sigue tus reseñas.',
    exportCsv: 'Exportar CSV',
    newRequest: 'Nueva solicitud',
    notice: 'Los enlaces de SMS, WhatsApp, correo y el código QR funcionan al instante. El envío automático programado se activará al conectar tus cuentas de SMS, correo o Google Business Profile.',
    kpiSent: 'Solicitudes enviadas',
    kpiSentSub: (pending: number) => `${pending} pendientes`,
    kpiReceived: 'Reseñas recibidas',
    kpiReceivedSub: (clicked: number) => `${clicked} clic(s)`,
    kpiConversion: 'Tasa de conversión',
    kpiConversionSub: 'Solicitudes → recibidas',
    kpiAvg: 'Nota media recibida',
    kpiAvgSub: (rated: number) => `Sobre ${rated} reseñas`,
    linkTitle: 'Enlace directo de reseña Google',
    linkHint: 'Pega el enlace corto de tu perfil de Google Business (ej. https://g.page/r/...).',
    linkPlaceholder: 'https://g.page/r/tu-negocio/review',
    saveLink: 'Guardar enlace',
    savedLink: 'Enlace guardado',
    invalidLink: 'Introduce una URL válida que empiece por https://',
    copyLink: 'Copiar enlace',
    copied: 'Copiado',
    tplSms: 'SMS / WhatsApp',
    tplEmail: 'Correo',
    tplReminder: 'Recordatorio',
    previewLabel: 'Mensaje listo para enviar',
    copyMsg: 'Copiar mensaje',
    qrTitle: 'Código QR imprimible',
    qrDesc: 'Para mostrar en el mostrador, facturas o tarjetas.',
    qrEmpty: 'Guarda primero tu enlace de Google para generar el código QR.',
    qrDownload: 'Descargar PNG',
    pastTitle: 'Clientes por invitar',
    pastSub: (n: number) => `${n} cliente(s) sin solicitud registrada`,
    pastEmpty: 'Todos tus clientes ya tienen una solicitud de reseña.',
    sendSms: 'SMS',
    sendWa: 'WhatsApp',
    sendEmail: 'Correo',
    logQr: 'QR',
    missingUrlHint: 'Añade arriba tu enlace de Google para incluirlo automáticamente en tus mensajes.',
    historyTitle: 'Seguimiento de solicitudes',
    searchPlaceholder: 'Buscar cliente o nota...',
    allChannels: 'Todos los canales',
    allStatuses: 'Todos los estados',
    emptyList: 'Ninguna solicitud coincide con tus filtros.',
    markClicked: 'Marcar clic',
    markReceived: 'Marcar recibida',
    toSocialPost: 'Post social',
    edit: 'Editar',
    delete: 'Eliminar',
    confirmDelete: '¿Confirmar?',
    cancel: 'Cancelar',
    modalNew: 'Nueva solicitud de reseña',
    modalEdit: 'Editar solicitud',
    modalSub: 'Cada solicitud está vinculada a un cliente de tu CRM.',
    noCustomers: 'Añade primero al menos un cliente antes de crear una solicitud.',
    fCustomer: 'Cliente *',
    fChannel: 'Canal',
    fStatus: 'Estado',
    fRating: 'Nota recibida (opcional)',
    fNotes: 'Notas internas',
    notesPlaceholder: 'Ej.: trabajo completado, cliente muy satisfecho...',
    save: 'Guardar',
    saving: 'Guardando...',
    errCustomer: 'Selecciona un cliente.',
    errSave: 'No se pudo guardar la solicitud. Inténtalo de nuevo.',
    emailSubject: (company: string) => `Tu opinión sobre ${company} nos ayuda mucho`,
    buildTpl: (kind: TemplateKind, name: string, company: string, url: string) => {
      const link = url || '[tu-enlace-google]';
      const greet = name ? `Hola ${name},` : 'Hola,';
      if (kind === 'email') {
        return `${greet}\n\nGracias por confiar en ${company}. Tu opinión ayuda a otros clientes locales a elegir un profesional de confianza.\n\n¿Podrías dedicar 30 segundos a dejarnos una reseña en Google?\n${link}\n\n¡Muchas gracias!\nEl equipo de ${company}`;
      }
      if (kind === 'reminder') {
        return `${greet} un recordatorio amable tras tu visita con ${company}. Si tienes un minuto, tu reseña en Google nos ayuda muchísimo: ${link} ¡Gracias!`;
      }
      return `${greet} gracias por elegir ${company}! ¿Podrías compartir tu opinión en 30 segundos en Google? ${link} Muchas gracias.`;
    },
  },
} as const;

function cleanPhoneForHref(phone: string): string {
  return phone.replace(/[^\d+]/g, '');
}

export function ReviewRequestsView({
  lang,
  reviews,
  customers,
  settings,
  config,
  onSaveReview,
  onDeleteReview,
  onSaveConfig,
  onCreateSocialDraft,
}: ReviewRequestsViewProps) {
  const c = COPY[lang];
  const company = settings.companyName || 'LocalBoost';

  const [reviewUrlInput, setReviewUrlInput] = useState(config.googleReviewUrl || '');
  const [linkSaved, setLinkSaved] = useState(false);
  const [linkError, setLinkError] = useState('');
  const [savingLink, setSavingLink] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [templateKind, setTemplateKind] = useState<TemplateKind>('sms');
  const [copiedKey, setCopiedKey] = useState('');

  const [search, setSearch] = useState('');
  const [channelFilter, setChannelFilter] = useState<'all' | ReviewChannel>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ReviewStatus>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState('');
  const [ratingPickerId, setRatingPickerId] = useState('');
  const [busyId, setBusyId] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CrmReviewRequest | null>(null);
  const [form, setForm] = useState<{
    customerId: string;
    channel: ReviewChannel;
    status: ReviewStatus;
    rating: number;
    notes: string;
  }>({
    customerId: customers[0]?.id || '',
    channel: 'SMS',
    status: 'Requested',
    rating: 0,
    notes: '',
  });
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setReviewUrlInput(config.googleReviewUrl || '');
  }, [config.googleReviewUrl]);

  const activeSafeUrl = useMemo(
    () => normalizeSafeUrl(reviewUrlInput.trim()),
    [reviewUrlInput],
  );

  useEffect(() => {
    let cancelled = false;
    if (!activeSafeUrl) {
      setQrDataUrl('');
      return;
    }
    QRCode.toDataURL(activeSafeUrl, {
      width: 240,
      margin: 2,
      color: { dark: '#14213D', light: '#FFFFFF' },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });
    return () => {
      cancelled = true;
    };
  }, [activeSafeUrl]);

  const customerById = useMemo(() => {
    const map = new Map<string, CrmCustomer>();
    for (const cust of customers) map.set(cust.id, cust);
    return map;
  }, [customers]);

  const unreviewedCustomers = useMemo(
    () => customers.filter((cust) => !reviews.some((r) => r.customerId === cust.id)),
    [customers, reviews],
  );

  const stats = useMemo(() => {
    const total = reviews.length;
    const received = reviews.filter((r) => r.status === 'Received');
    const clicked = reviews.filter((r) => r.status === 'Clicked').length;
    const pending = reviews.filter((r) => r.status !== 'Received').length;
    const rated = received.filter((r) => r.rating > 0);
    const avg = rated.length > 0 ? rated.reduce((s, r) => s + r.rating, 0) / rated.length : 0;
    const conversion = total > 0 ? Math.round((received.length / total) * 100) : 0;
    return { total, receivedCount: received.length, clicked, pending, ratedCount: rated.length, avg, conversion };
  }, [reviews]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return reviews.filter((r) => {
      if (channelFilter !== 'all' && r.channel !== channelFilter) return false;
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (q) {
        const hay = `${r.customerName} ${r.notes} ${r.channel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [reviews, search, channelFilter, statusFilter]);

  const previewText = useMemo(
    () => c.buildTpl(templateKind, '', company, activeSafeUrl || ''),
    [c, templateKind, company, activeSafeUrl],
  );

  const copyText = (key: string, text: string) => {
    if (!text) return;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? '' : prev)), 1800);
  };

  const handleSaveLink = async () => {
    const trimmed = reviewUrlInput.trim();
    if (trimmed && !normalizeSafeUrl(trimmed)) {
      setLinkError(c.invalidLink);
      return;
    }
    setLinkError('');
    setSavingLink(true);
    try {
      await onSaveConfig({
        ...config,
        googleReviewUrl: trimmed ? normalizeSafeUrl(trimmed) : '',
      });
      setLinkSaved(true);
      window.setTimeout(() => setLinkSaved(false), 2000);
    } finally {
      setSavingLink(false);
    }
  };

  const openNewModal = () => {
    setEditing(null);
    setForm({
      customerId: unreviewedCustomers[0]?.id || customers[0]?.id || '',
      channel: 'SMS',
      status: 'Requested',
      rating: 0,
      notes: '',
    });
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (r: CrmReviewRequest) => {
    setEditing(r);
    setForm({
      customerId: r.customerId,
      channel: r.channel,
      status: r.status,
      rating: r.rating,
      notes: r.notes,
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cust = customerById.get(form.customerId);
    if (!cust) {
      setFormError(c.errCustomer);
      return;
    }
    setFormError('');
    setSaving(true);
    try {
      await onSaveReview(
        {
          customerId: cust.id,
          customerName: cust.name,
          channel: form.channel,
          status: form.status,
          rating: form.status === 'Received' && form.rating === 0 ? 5 : form.rating,
          notes: form.notes.slice(0, 500),
        },
        editing?.id,
      );
      setModalOpen(false);
    } catch {
      setFormError(c.errSave);
    } finally {
      setSaving(false);
    }
  };

  const quickLogInvite = async (cust: CrmCustomer, channel: ReviewChannel, note: string) => {
    setBusyId(`${cust.id}-${channel}`);
    try {
      await onSaveReview({
        customerId: cust.id,
        customerName: cust.name,
        channel,
        status: 'Requested',
        rating: 0,
        notes: note.slice(0, 500),
      });
    } finally {
      setBusyId('');
    }
  };

  const handleStatusUpdate = async (r: CrmReviewRequest, status: ReviewStatus, rating?: number) => {
    setBusyId(r.id);
    try {
      await onSaveReview(
        {
          customerId: r.customerId,
          customerName: r.customerName,
          channel: r.channel,
          status,
          rating: rating !== undefined ? rating : r.rating,
          notes: r.notes,
        },
        r.id,
      );
      setRatingPickerId('');
    } finally {
      setBusyId('');
    }
  };

  const handleExportCsv = () => {
    exportCsv(
      'google-review-requests.csv',
      ['Date', 'Customer', 'Channel', 'Status', 'Rating', 'Notes'],
      filtered.map((r) => [
        r.createdAtIso.slice(0, 10),
        r.customerName,
        r.channel,
        r.status,
        r.rating || '',
        r.notes,
      ]),
    );
  };

  const buildCustomerInviteMessage = (cust: CrmCustomer, kind: TemplateKind) =>
    c.buildTpl(kind, cust.name.split(' ')[0] || cust.name, company, activeSafeUrl || '');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white flex items-center gap-2.5">
            <Send className="h-6 w-6 text-[#16B8A6] shrink-0" />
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
            disabled={filtered.length === 0}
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
            <span>{c.newRequest}</span>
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
        <KpiStat
          label={c.kpiSent}
          value={stats.total}
          sub={c.kpiSentSub(stats.pending)}
        />
        <KpiStat
          label={c.kpiReceived}
          value={stats.receivedCount}
          sub={c.kpiReceivedSub(stats.clicked)}
        />
        <KpiStat
          label={c.kpiConversion}
          value={`${stats.conversion}%`}
          sub={c.kpiConversionSub}
        />
        <KpiStat
          label={c.kpiAvg}
          value={stats.ratedCount > 0 ? `${stats.avg.toFixed(1)} ★` : '—'}
          sub={c.kpiAvgSub(stats.ratedCount)}
        />
      </div>

      {/* Google Review Link, Templates & Live QR Code */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-5">
          <div className="space-y-2">
            <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white flex items-center gap-2">
              <Link2 className="h-4 w-4 text-[#16B8A6]" />
              <span>{c.linkTitle}</span>
            </h3>
            <p className="text-xs text-[#64748B] dark:text-slate-400">{c.linkHint}</p>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="url"
                value={reviewUrlInput}
                onChange={(e) => {
                  setReviewUrlInput(e.target.value);
                  setLinkError('');
                }}
                placeholder={c.linkPlaceholder}
                className={`${crmInputClass} flex-1 min-w-[220px]`}
              />
              <button
                type="button"
                onClick={handleSaveLink}
                disabled={savingLink}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-[#0B1426] hover:opacity-95 disabled:opacity-60"
              >
                {linkSaved ? <Check className="h-4 w-4" /> : null}
                <span>{linkSaved ? c.savedLink : c.saveLink}</span>
              </button>
              {activeSafeUrl && (
                <button
                  type="button"
                  onClick={() => copyText('url', activeSafeUrl)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-100 hover:border-[#16B8A6]"
                >
                  {copiedKey === 'url' ? (
                    <Check className="h-3.5 w-3.5 text-[#16B8A6]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedKey === 'url' ? c.copied : c.copyLink}</span>
                </button>
              )}
            </div>
            {linkError && <p className="text-xs text-rose-600 font-medium">{linkError}</p>}
          </div>

          <div className="pt-4 border-t border-[#E5EAF1] dark:border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#14213D] dark:text-slate-200">
                {c.previewLabel}
              </span>
              <div className="inline-flex flex-wrap gap-1 rounded-lg bg-[#EEF2F6] dark:bg-slate-800 p-1">
                {(
                  [
                    ['sms', c.tplSms],
                    ['email', c.tplEmail],
                    ['reminder', c.tplReminder],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTemplateKind(id)}
                    className={`px-3 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                      templateKind === id
                        ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm'
                        : 'text-[#475569] dark:text-slate-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F7F9FC] dark:bg-slate-900/50 p-3.5 text-xs text-[#334155] dark:text-slate-200 whitespace-pre-line leading-relaxed">
              {previewText}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              {!activeSafeUrl ? (
                <span className="text-[11px] text-amber-700 dark:text-amber-300">
                  {c.missingUrlHint}
                </span>
              ) : (
                <span />
              )}
              <button
                type="button"
                onClick={() => copyText('tpl', previewText)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-100 hover:border-[#16B8A6]"
              >
                {copiedKey === 'tpl' ? (
                  <Check className="h-3.5 w-3.5 text-[#16B8A6]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copiedKey === 'tpl' ? c.copied : c.copyMsg}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Live QR Code */}
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-col items-center justify-between text-center space-y-4">
          <div className="space-y-1">
            <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white flex items-center justify-center gap-2">
              <QrCode className="h-4 w-4 text-[#16B8A6]" />
              <span>{c.qrTitle}</span>
            </h3>
            <p className="text-xs text-[#64748B] dark:text-slate-400">{c.qrDesc}</p>
          </div>
          {qrDataUrl ? (
            <>
              <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-700 bg-white p-3">
                <img
                  src={qrDataUrl}
                  alt="Google Review QR Code"
                  className="h-40 w-40 object-contain"
                />
              </div>
              <a
                href={qrDataUrl}
                download={`qr-avis-google-${company.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'business'}.png`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426] hover:opacity-90"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{c.qrDownload}</span>
              </a>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center py-6 px-4 rounded-xl border border-dashed border-[#CBD5E1] dark:border-slate-700 w-full text-xs text-[#64748B] dark:text-slate-400">
              <QrCode className="h-10 w-10 mb-2 opacity-40" />
              <p>{c.qrEmpty}</p>
            </div>
          )}
        </div>
      </div>

      {/* Customers ready to invite */}
      <section className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white flex items-center gap-2">
              <Users className="h-4 w-4 text-[#16B8A6]" />
              <span>{c.pastTitle}</span>
            </h3>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              {c.pastSub(unreviewedCustomers.length)}
            </p>
          </div>
        </div>
        {unreviewedCustomers.length === 0 ? (
          <p className="text-xs text-[#64748B] dark:text-slate-400 py-2">{c.pastEmpty}</p>
        ) : (
          <div className="divide-y divide-[#E5EAF1] dark:divide-slate-800 max-h-72 overflow-y-auto pr-1">
            {unreviewedCustomers.slice(0, 12).map((cust) => {
              const msg = buildCustomerInviteMessage(cust, templateKind);
              const smsHref = cust.phone
                ? `sms:${cleanPhoneForHref(cust.phone)}?body=${encodeURIComponent(msg)}`
                : '';
              const waDigits = normalizeWhatsAppInput(cust.phone || '');
              const waHref = waDigits
                ? `https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`
                : '';
              const emailHref = cust.email
                ? `mailto:${encodeURIComponent(cust.email)}?subject=${encodeURIComponent(
                    c.emailSubject(company),
                  )}&body=${encodeURIComponent(buildCustomerInviteMessage(cust, 'email'))}`
                : '';

              return (
                <div
                  key={cust.id}
                  className="py-3 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#14213D] dark:text-white truncate">
                      {cust.name}
                    </p>
                    <p className="text-xs text-[#64748B] dark:text-slate-400 truncate">
                      {[cust.phone, cust.email, cust.city].filter(Boolean).join(' · ') || '—'}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {smsHref ? (
                      <a
                        href={smsHref}
                        onClick={() => void quickLogInvite(cust, 'SMS', 'Invitation SMS')}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:border-[#16B8A6]"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>{c.sendSms}</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled={busyId === `${cust.id}-SMS`}
                        onClick={() => void quickLogInvite(cust, 'SMS', 'Invitation SMS')}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#475569] dark:text-slate-300 hover:border-[#16B8A6]"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>{c.sendSms}</span>
                      </button>
                    )}

                    {waHref && (
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => void quickLogInvite(cust, 'SMS', 'Invitation WhatsApp')}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-500"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{c.sendWa}</span>
                        <ExternalLink className="h-3 w-3 opacity-60" />
                      </a>
                    )}

                    {emailHref ? (
                      <a
                        href={emailHref}
                        onClick={() => void quickLogInvite(cust, 'Email', 'Invitation e-mail')}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:border-indigo-500"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{c.sendEmail}</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled={busyId === `${cust.id}-Email`}
                        onClick={() => void quickLogInvite(cust, 'Email', 'Invitation e-mail')}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#475569] dark:text-slate-300 hover:border-[#16B8A6]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{c.sendEmail}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={busyId === `${cust.id}-QR`}
                      onClick={() => void quickLogInvite(cust, 'QR', 'QR Code présenté')}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#475569] dark:text-slate-300 hover:border-[#16B8A6]"
                    >
                      <QrCode className="h-3.5 w-3.5" />
                      <span>{c.logQr}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Request Tracker */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
            {c.historyTitle}
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={c.searchPlaceholder}
                className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] pl-8 pr-3 py-1.5 text-xs text-[#14213D] dark:text-slate-100 focus:outline-none focus:border-[#16B8A6] w-56"
              />
            </div>
            <select
              value={channelFilter}
              onChange={(e) => setChannelFilter(e.target.value as 'all' | ReviewChannel)}
              className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-2.5 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-100"
            >
              <option value="all">{c.allChannels}</option>
              {REVIEW_CHANNELS.map((ch) => (
                <option key={ch} value={ch}>
                  {CHANNEL_META[ch][lang]}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | ReviewStatus)}
              className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-2.5 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-100"
            >
              <option value="all">{c.allStatuses}</option>
              {REVIEW_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {STATUS_META[st][lang]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] divide-y divide-[#E5EAF1] dark:divide-slate-800">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-xs text-[#64748B] dark:text-slate-400">
              {c.emptyList}
            </p>
          ) : (
            filtered.map((r) => {
              const cust = customerById.get(r.customerId);
              const statusMeta = STATUS_META[r.status] || STATUS_META.Requested;
              const channelMeta = CHANNEL_META[r.channel] || CHANNEL_META.SMS;

              return (
                <div
                  key={r.id}
                  className="p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[#14213D] dark:text-white">
                        {r.customerName}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${channelMeta.badge}`}
                      >
                        {channelMeta[lang]}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${statusMeta.badge}`}
                      >
                        {statusMeta[lang]}
                      </span>
                      {r.rating > 0 && (
                        <span className="inline-flex items-center gap-0.5 text-amber-500">
                          {Array.from({ length: r.rating }).map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                          ))}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#64748B] dark:text-slate-400">
                      {r.createdAtIso.slice(0, 10)}
                      {cust?.phone ? ` · ${cust.phone}` : ''}
                      {r.notes ? ` · ${r.notes}` : ''}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {r.status === 'Requested' && (
                      <button
                        type="button"
                        disabled={busyId === r.id}
                        onClick={() => void handleStatusUpdate(r, 'Clicked')}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 hover:border-sky-400"
                      >
                        <MousePointerClick className="h-3.5 w-3.5" />
                        <span>{c.markClicked}</span>
                      </button>
                    )}

                    {r.status !== 'Received' && (
                      ratingPickerId === r.id ? (
                        <div className="inline-flex items-center gap-0.5 rounded-lg border border-[#16B8A6] bg-[#16B8A6]/10 px-2 py-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              disabled={busyId === r.id}
                              onClick={() => void handleStatusUpdate(r, 'Received', star)}
                              className="p-0.5 text-amber-500 hover:scale-110 transition-transform"
                              title={`${star}★`}
                            >
                              <Star className="h-4 w-4 fill-amber-400" />
                            </button>
                          ))}
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setRatingPickerId(r.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-500"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{c.markReceived}</span>
                        </button>
                      )
                    )}

                    {r.rating >= 4 && (
                      <button
                        type="button"
                        onClick={() => void onCreateSocialDraft(r)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#16B8A6]/40 bg-[#16B8A6]/10 px-2.5 py-1.5 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:border-[#16B8A6]"
                      >
                        <Megaphone className="h-3.5 w-3.5" />
                        <span>{c.toSocialPost}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => openEditModal(r)}
                      title={c.edit}
                      className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 p-1.5 text-[#475569] dark:text-slate-300 hover:border-[#16B8A6]"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>

                    {confirmDeleteId === r.id ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={async () => {
                            await onDeleteReview(r.id);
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
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(r.id)}
                        title={c.delete}
                        className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 p-1.5 text-[#64748B] hover:text-rose-600 hover:border-rose-400"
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
      </section>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <CrmModal
          open={modalOpen}
          title={editing ? c.modalEdit : c.modalNew}
          subtitle={c.modalSub}
          onClose={() => setModalOpen(false)}
        >
          {customers.length === 0 ? (
            <p className="text-sm text-[#475569] dark:text-slate-300 py-4">{c.noCustomers}</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className={crmLabelClass}>{c.fCustomer}</label>
                <select
                  value={form.customerId}
                  disabled={Boolean(editing)}
                  onChange={(e) => setForm((p) => ({ ...p, customerId: e.target.value }))}
                  className={crmInputClass}
                  required
                >
                  <option value="">—</option>
                  {customers.map((cust) => (
                    <option key={cust.id} value={cust.id}>
                      {cust.name}
                      {cust.phone ? ` (${cust.phone})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={crmLabelClass}>{c.fChannel}</label>
                  <select
                    value={form.channel}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, channel: e.target.value as ReviewChannel }))
                    }
                    className={crmInputClass}
                  >
                    {REVIEW_CHANNELS.map((ch) => (
                      <option key={ch} value={ch}>
                        {CHANNEL_META[ch][lang]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={crmLabelClass}>{c.fStatus}</label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, status: e.target.value as ReviewStatus }))
                    }
                    className={crmInputClass}
                  >
                    {REVIEW_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {STATUS_META[st][lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className={crmLabelClass}>{c.fRating}</label>
                <div className="flex items-center gap-1 pt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() =>
                        setForm((p) => ({
                          ...p,
                          rating: p.rating === star ? 0 : star,
                        }))
                      }
                      className="p-1"
                    >
                      <Star
                        className={`h-6 w-6 transition-colors ${
                          star <= form.rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                    </button>
                  ))}
                  {form.rating > 0 && (
                    <span className="ml-2 text-xs font-semibold text-[#475569] dark:text-slate-300">
                      {form.rating} / 5
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className={crmLabelClass}>{c.fNotes}</label>
                <textarea
                  rows={3}
                  maxLength={500}
                  value={form.notes}
                  onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                  placeholder={c.notesPlaceholder}
                  className={crmInputClass}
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
          )}
        </CrmModal>
      )}
    </div>
  );
}
