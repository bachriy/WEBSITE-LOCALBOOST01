import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  Instagram,
  Facebook,
  MessageCircle,
  MapPin,
  Plus,
  Search,
  Send,
  Download,
  Edit3,
  Trash2,
  UserPlus,
  Check,
  CheckCircle2,
  Phone,
  Info,
  Tag,
  Sparkles,
  Inbox,
  ExternalLink,
  User,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmConfig,
  type CrmCustomer,
  type CrmSocialThread,
  type CrmSocialMessage,
  type SocialDmChannel,
  type SocialDmStatus,
  type SocialDmSender,
  SOCIAL_DM_CHANNELS,
  SOCIAL_DM_LIMITS,
  SOCIAL_DM_STATUSES,
} from '../../types/crm';
import { CrmModal, KpiStat, crmInputClass, crmLabelClass, exportCsv } from './CrmShared';

interface SocialDmsViewProps {
  lang: Lang;
  threads: CrmSocialThread[];
  messagesByThread: Record<string, CrmSocialMessage[]>;
  customers: CrmCustomer[];
  config: CrmConfig;
  subscribeMessages: (threadId: string) => () => void;
  onSaveThread: (
    input: Omit<CrmSocialThread, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmSocialThread>;
  onSendMessage: (
    threadId: string,
    sender: SocialDmSender,
    body: string,
  ) => Promise<CrmSocialMessage>;
  onDeleteThread: (threadId: string) => Promise<void>;
  onConvertToCustomer: (thread: CrmSocialThread) => Promise<void>;
}

const CHANNEL_META: Record<
  SocialDmChannel,
  { fr: string; en: string; es: string; badge: string; dot: string }
> = {
  instagram: {
    fr: 'Instagram',
    en: 'Instagram',
    es: 'Instagram',
    badge: 'bg-pink-50 text-pink-700 dark:bg-pink-950/40 dark:text-pink-300',
    dot: 'text-pink-600 dark:text-pink-400',
  },
  facebook: {
    fr: 'Facebook',
    en: 'Facebook',
    es: 'Facebook',
    badge: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300',
    dot: 'text-blue-600 dark:text-blue-400',
  },
  whatsapp: {
    fr: 'WhatsApp',
    en: 'WhatsApp',
    es: 'WhatsApp',
    badge: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300',
    dot: 'text-emerald-600 dark:text-emerald-400',
  },
  google: {
    fr: 'Google',
    en: 'Google',
    es: 'Google',
    badge: 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
    dot: 'text-amber-600 dark:text-amber-400',
  },
};

const STATUS_META: Record<
  SocialDmStatus,
  { fr: string; en: string; es: string; badge: string }
> = {
  open: {
    fr: 'À traiter',
    en: 'Open',
    es: 'Abierta',
    badge: 'bg-[#16B8A6]/12 text-[#0E7A6E] dark:text-[#16B8A6]',
  },
  waiting: {
    fr: 'En attente',
    en: 'Waiting',
    es: 'En espera',
    badge: 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
  },
  booked: {
    fr: 'RDV pris',
    en: 'Booked',
    es: 'Cita confirmada',
    badge: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300',
  },
  archived: {
    fr: 'Archivée',
    en: 'Archived',
    es: 'Archivada',
    badge: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
  },
};

function ChannelIcon({ channel, className = 'h-4 w-4' }: { channel: SocialDmChannel; className?: string }) {
  switch (channel) {
    case 'instagram':
      return <Instagram className={className} />;
    case 'facebook':
      return <Facebook className={className} />;
    case 'whatsapp':
      return <MessageCircle className={className} />;
    default:
      return <MapPin className={className} />;
  }
}

const QUICK_REPLIES: Record<Lang, Array<{ id: string; label: string; text: string }>> = {
  fr: [
    {
      id: 'slot',
      label: 'Proposer un créneau',
      text: 'Bonjour ! Nous avons une disponibilité demain entre 9h et 11h ou jeudi après-midi. Quel créneau vous arrange le mieux ?',
    },
    {
      id: 'photo',
      label: 'Demander une photo',
      text: 'Merci pour votre message ! Pour vous donner un tarif précis rapidement, pourriez-vous nous envoyer une photo et votre ville ?',
    },
    {
      id: 'quote',
      label: 'Devis en cours',
      text: 'C’est bien noté ! Nous préparons votre devis détaillé et nous vous le transmettons très rapidement.',
    },
    {
      id: 'review',
      label: 'Demander un avis',
      text: 'Merci encore pour votre confiance ! Un petit avis sur Google nous aide énormément : ',
    },
  ],
  en: [
    {
      id: 'slot',
      label: 'Offer a slot',
      text: 'Hi! We have an opening tomorrow between 9am and 11am or Thursday afternoon. Which works best for you?',
    },
    {
      id: 'photo',
      label: 'Ask for a photo',
      text: 'Thanks for reaching out! To give you a quick accurate quote, could you share a photo and your city?',
    },
    {
      id: 'quote',
      label: 'Quote on the way',
      text: 'Got it! We are preparing your detailed estimate and will send it over shortly.',
    },
    {
      id: 'review',
      label: 'Request a review',
      text: 'Thanks again for trusting us! A quick Google review really helps our local team: ',
    },
  ],
  es: [
    {
      id: 'slot',
      label: 'Proponer horario',
      text: '¡Hola! Tenemos disponibilidad mañana entre las 9:00 y 11:00 o el jueves por la tarde. ¿Qué horario te va mejor?',
    },
    {
      id: 'photo',
      label: 'Pedir una foto',
      text: '¡Gracias por escribirnos! Para darte un presupuesto exacto, ¿puedes enviarnos una foto y tu localidad?',
    },
    {
      id: 'quote',
      label: 'Presupuesto listo',
      text: '¡Anotado! Estamos preparando tu presupuesto detallado y te lo enviamos en breve.',
    },
    {
      id: 'review',
      label: 'Pedir reseña',
      text: '¡Gracias de nuevo por tu confianza! Una breve reseña en Google nos ayuda muchísimo: ',
    },
  ],
};

const COPY = {
  fr: {
    title: 'Messagerie sociale unifiée',
    subtitle: 'Regroupez tous vos messages Instagram, Facebook, WhatsApp et Google dans une seule boîte simple pour répondre plus vite et ne perdre aucun client.',
    exportCsv: 'Exporter CSV',
    newThread: 'Nouvelle conversation',
    notice: 'La réception et l’envoi directs via les comptes Meta (Instagram, Facebook), WhatsApp Business et Google se connecteront lors du branchement de vos pages. Toutes vos conversations, réponses, statuts et conversions clients sont déjà sauvegardés en direct.',
    kpiActive: 'Conversations actives',
    kpiActiveSub: (n: number) => `${n} au total`,
    kpiUnread: 'Messages non lus',
    kpiUnreadSub: 'En attente de réponse',
    kpiBooked: 'RDV / clients gagnés',
    kpiBookedSub: (pct: number) => `${pct}% convertis`,
    kpiChannels: 'Canaux utilisés',
    kpiChannelsSub: 'Instagram, Facebook, WhatsApp, Google',
    searchPlaceholder: 'Rechercher un contact, pseudo, message ou tag...',
    allChannels: 'Tous canaux',
    allStatuses: 'Tous statuts',
    emptyList: 'Aucune conversation ne correspond à vos filtres.',
    selectHint: 'Sélectionnez une conversation à gauche pour lire l’historique et répondre.',
    markRead: 'Marquer lu',
    linkedCustomer: 'Fiche client liée',
    createCustomer: 'Créer fiche client',
    converting: 'Création...',
    openWhatsApp: 'WhatsApp',
    edit: 'Modifier',
    delete: 'Supprimer',
    confirmDelete: 'Confirmer ?',
    cancel: 'Annuler',
    assignedPrefix: 'Suivi par',
    noMessages: 'Aucun message dans cette conversation pour le moment.',
    quickTitle: 'Réponses rapides',
    composerPlaceholder: 'Écrivez votre réponse… (Entrée pour envoyer)',
    sendAsTeam: 'Envoyer',
    simulateClient: 'Simuler client',
    sending: 'Envoi...',
    modalNew: 'Nouvelle conversation sociale',
    modalEdit: 'Modifier la conversation',
    modalSub: 'Centralisez un message reçu sur vos réseaux ou messageries.',
    fChannel: 'Canal',
    fStatus: 'Statut',
    fName: 'Nom du contact *',
    fHandle: 'Pseudo / identifiant',
    fPhone: 'Téléphone (optionnel)',
    fAssigned: 'Assigné à (optionnel)',
    fTags: 'Tags (séparés par des virgules, max 6)',
    fFirstMsg: 'Premier message reçu (optionnel)',
    save: 'Enregistrer',
    saving: 'Enregistrement...',
    errName: 'Veuillez saisir le nom du contact.',
  },
  en: {
    title: 'Unified Social DMs',
    subtitle: 'Bring Instagram, Facebook, WhatsApp, and Google messages into one calm inbox so you reply faster and never miss a lead.',
    exportCsv: 'Export CSV',
    newThread: 'New conversation',
    notice: 'Live Meta (Instagram, Facebook), WhatsApp Business, and Google webhooks connect when your pages are linked. Conversations, replies, statuses, and customer conversions already persist live.',
    kpiActive: 'Active conversations',
    kpiActiveSub: (n: number) => `${n} total`,
    kpiUnread: 'Unread messages',
    kpiUnreadSub: 'Waiting for reply',
    kpiBooked: 'Booked / converted',
    kpiBookedSub: (pct: number) => `${pct}% conversion`,
    kpiChannels: 'Active channels',
    kpiChannelsSub: 'Instagram, Facebook, WhatsApp, Google',
    searchPlaceholder: 'Search contact, handle, message, or tag...',
    allChannels: 'All channels',
    allStatuses: 'All statuses',
    emptyList: 'No conversations match your filters.',
    selectHint: 'Select a conversation on the left to read history and reply.',
    markRead: 'Mark read',
    linkedCustomer: 'Customer linked',
    createCustomer: 'Create customer',
    converting: 'Creating...',
    openWhatsApp: 'WhatsApp',
    edit: 'Edit',
    delete: 'Delete',
    confirmDelete: 'Confirm?',
    cancel: 'Cancel',
    assignedPrefix: 'Assigned to',
    noMessages: 'No messages in this conversation yet.',
    quickTitle: 'Quick replies',
    composerPlaceholder: 'Write your reply… (Enter to send)',
    sendAsTeam: 'Send',
    simulateClient: 'Simulate client',
    sending: 'Sending...',
    modalNew: 'New social conversation',
    modalEdit: 'Edit conversation',
    modalSub: 'Track a message received from your social pages or messaging apps.',
    fChannel: 'Channel',
    fStatus: 'Status',
    fName: 'Contact name *',
    fHandle: 'Handle / username',
    fPhone: 'Phone (optional)',
    fAssigned: 'Assigned to (optional)',
    fTags: 'Tags (comma-separated, max 6)',
    fFirstMsg: 'First incoming message (optional)',
    save: 'Save',
    saving: 'Saving...',
    errName: 'Please enter the contact name.',
  },
  es: {
    title: 'Mensajería social unificada',
    subtitle: 'Reúne Instagram, Facebook, WhatsApp y Google en una sola bandeja sencilla para responder más rápido y no perder ningún cliente.',
    exportCsv: 'Exportar CSV',
    newThread: 'Nueva conversación',
    notice: 'La recepción y el envío directos con Meta (Instagram, Facebook), WhatsApp Business y Google se conectarán al vincular tus páginas. Las conversaciones, respuestas, estados y clientes ya se guardan en vivo.',
    kpiActive: 'Conversaciones activas',
    kpiActiveSub: (n: number) => `${n} en total`,
    kpiUnread: 'Mensajes sin leer',
    kpiUnreadSub: 'Esperando respuesta',
    kpiBooked: 'Citas / clientes ganados',
    kpiBookedSub: (pct: number) => `${pct}% convertidos`,
    kpiChannels: 'Canales activos',
    kpiChannelsSub: 'Instagram, Facebook, WhatsApp, Google',
    searchPlaceholder: 'Buscar contacto, usuario, mensaje o etiqueta...',
    allChannels: 'Todos los canales',
    allStatuses: 'Todos los estados',
    emptyList: 'Ninguna conversación coincide con los filtros.',
    selectHint: 'Selecciona una conversación a la izquierda para leer y responder.',
    markRead: 'Marcar leído',
    linkedCustomer: 'Cliente vinculado',
    createCustomer: 'Crear cliente',
    converting: 'Creando...',
    openWhatsApp: 'WhatsApp',
    edit: 'Editar',
    delete: 'Eliminar',
    confirmDelete: '¿Confirmar?',
    cancel: 'Cancelar',
    assignedPrefix: 'Asignado a',
    noMessages: 'Sin mensajes en esta conversación todavía.',
    quickTitle: 'Respuestas rápidas',
    composerPlaceholder: 'Escribe tu respuesta… (Enter para enviar)',
    sendAsTeam: 'Enviar',
    simulateClient: 'Simular cliente',
    sending: 'Enviando...',
    modalNew: 'Nueva conversación social',
    modalEdit: 'Editar conversación',
    modalSub: 'Centraliza un mensaje recibido desde tus redes sociales.',
    fChannel: 'Canal',
    fStatus: 'Estado',
    fName: 'Nombre del contacto *',
    fHandle: 'Usuario / identificador',
    fPhone: 'Teléfono (opcional)',
    fAssigned: 'Asignado a (opcional)',
    fTags: 'Etiquetas (separadas por comas, máx. 6)',
    fFirstMsg: 'Primer mensaje recibido (opcional)',
    save: 'Guardar',
    saving: 'Guardando...',
    errName: 'Introduce el nombre del contacto.',
  },
} as const;

function formatShortTime(iso: string, lang: Lang): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const locale = lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'en-US';
  return d.toLocaleString(locale, {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function buildWhatsAppHref(phone?: string): string | null {
  if (!phone) return null;
  const digits = phone.replace(/[^0-9]/g, '');
  if (digits.length < 7) return null;
  return `https://wa.me/${digits}`;
}

interface ThreadForm {
  channel: SocialDmChannel;
  status: SocialDmStatus;
  contactName: string;
  contactHandle: string;
  contactPhone: string;
  assignedTo: string;
  tagsText: string;
  firstMessage: string;
}

function emptyThreadForm(): ThreadForm {
  return {
    channel: 'instagram',
    status: 'open',
    contactName: '',
    contactHandle: '',
    contactPhone: '',
    assignedTo: '',
    tagsText: '',
    firstMessage: '',
  };
}

export function SocialDmsView({
  lang,
  threads,
  messagesByThread,
  customers,
  config,
  subscribeMessages,
  onSaveThread,
  onSendMessage,
  onDeleteThread,
  onConvertToCustomer,
}: SocialDmsViewProps) {
  const c = COPY[lang] || COPY.fr;

  const [search, setSearch] = useState('');
  const [channelFilter, setChannelFilter] = useState<'all' | SocialDmChannel>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | SocialDmStatus>('all');
  const [selectedId, setSelectedId] = useState<string>(threads[0]?.id || '');

  const [composer, setComposer] = useState('');
  const [sending, setSending] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState('');
  const [convertingId, setConvertingId] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [form, setForm] = useState<ThreadForm>(() => emptyThreadForm());
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return threads.filter((t) => {
      if (channelFilter !== 'all' && t.channel !== channelFilter) return false;
      if (statusFilter !== 'all' && t.status !== statusFilter) return false;
      if (!q) return true;
      const haystack = [
        t.contactName,
        t.contactHandle,
        t.contactPhone || '',
        t.lastMessagePreview,
        t.assignedTo || '',
        ...t.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [threads, search, channelFilter, statusFilter]);

  const selected = useMemo(
    () => filtered.find((t) => t.id === selectedId) || filtered[0] || null,
    [filtered, selectedId],
  );

  useEffect(() => {
    if (!selected?.id) return;
    const unsub = subscribeMessages(selected.id);
    return () => unsub();
  }, [selected?.id, subscribeMessages]);

  const activeMessages = useMemo(
    () => (selected ? messagesByThread[selected.id] || [] : []),
    [selected, messagesByThread],
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [activeMessages.length, selected?.id]);

  useEffect(() => {
    setConfirmDeleteId('');
  }, [selected?.id]);

  const stats = useMemo(() => {
    const total = threads.length;
    const active = threads.filter((t) => t.status === 'open' || t.status === 'waiting').length;
    const unread = threads.reduce((acc, t) => acc + (t.unreadCount || 0), 0);
    const booked = threads.filter((t) => t.status === 'booked').length;
    const pct = total ? Math.round((booked / total) * 100) : 0;
    const channels = new Set(threads.map((t) => t.channel)).size;
    return { total, active, unread, booked, pct, channels };
  }, [threads]);

  const customerMap = useMemo(() => {
    const map = new Map<string, CrmCustomer>();
    customers.forEach((cust) => map.set(cust.id, cust));
    return map;
  }, [customers]);

  const openCreateModal = () => {
    setEditingId(undefined);
    setForm(emptyThreadForm());
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (t: CrmSocialThread) => {
    setEditingId(t.id);
    setForm({
      channel: t.channel,
      status: t.status,
      contactName: t.contactName,
      contactHandle: t.contactHandle,
      contactPhone: t.contactPhone || '',
      assignedTo: t.assignedTo || '',
      tagsText: t.tags.join(', '),
      firstMessage: '',
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleThreadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = form.contactName.trim();
    if (!cleanName) {
      setFormError(c.errName);
      return;
    }
    setSaving(true);
    setFormError('');
    try {
      const tags = form.tagsText
        .split(',')
        .map((s) => s.trim().slice(0, SOCIAL_DM_LIMITS.tagLen))
        .filter(Boolean)
        .slice(0, SOCIAL_DM_LIMITS.maxTags);
      const existing = editingId ? threads.find((t) => t.id === editingId) : undefined;
      const firstMsg = form.firstMessage.trim();
      const now = new Date().toISOString();

      const saved = await onSaveThread(
        {
          channel: form.channel,
          contactName: cleanName,
          contactHandle: form.contactHandle.trim(),
          ...(form.contactPhone.trim() ? { contactPhone: form.contactPhone.trim() } : {}),
          status: form.status,
          unreadCount: existing ? existing.unreadCount : firstMsg ? 1 : 0,
          lastMessagePreview: existing
            ? existing.lastMessagePreview
            : firstMsg.slice(0, SOCIAL_DM_LIMITS.lastMessagePreview),
          lastMessageAtIso: existing ? existing.lastMessageAtIso : now,
          tags,
          ...(existing?.customerId ? { customerId: existing.customerId } : {}),
          ...(form.assignedTo.trim() ? { assignedTo: form.assignedTo.trim() } : {}),
        },
        editingId,
      );

      if (!editingId && firstMsg) {
        await onSendMessage(saved.id, 'contact', firstMsg);
      }

      setSelectedId(saved.id);
      setModalOpen(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : c.errName);
    } finally {
      setSaving(false);
    }
  };

  const handleSend = async (sender: SocialDmSender) => {
    if (!selected) return;
    const text = composer.trim();
    if (!text) return;
    setSending(true);
    try {
      await onSendMessage(selected.id, sender, text);
      setComposer('');
    } finally {
      setSending(false);
    }
  };

  const handleStatusChange = async (thread: CrmSocialThread, nextStatus: SocialDmStatus) => {
    await onSaveThread(
      {
        channel: thread.channel,
        contactName: thread.contactName,
        contactHandle: thread.contactHandle,
        ...(thread.contactPhone ? { contactPhone: thread.contactPhone } : {}),
        status: nextStatus,
        unreadCount: thread.unreadCount,
        lastMessagePreview: thread.lastMessagePreview,
        lastMessageAtIso: thread.lastMessageAtIso,
        tags: thread.tags,
        ...(thread.customerId ? { customerId: thread.customerId } : {}),
        ...(thread.assignedTo ? { assignedTo: thread.assignedTo } : {}),
      },
      thread.id,
    );
  };

  const handleMarkRead = async (thread: CrmSocialThread) => {
    if (thread.unreadCount === 0) return;
    await onSaveThread(
      {
        channel: thread.channel,
        contactName: thread.contactName,
        contactHandle: thread.contactHandle,
        ...(thread.contactPhone ? { contactPhone: thread.contactPhone } : {}),
        status: thread.status,
        unreadCount: 0,
        lastMessagePreview: thread.lastMessagePreview,
        lastMessageAtIso: thread.lastMessageAtIso,
        tags: thread.tags,
        ...(thread.customerId ? { customerId: thread.customerId } : {}),
        ...(thread.assignedTo ? { assignedTo: thread.assignedTo } : {}),
      },
      thread.id,
    );
  };

  const handleConvert = async (thread: CrmSocialThread) => {
    setConvertingId(thread.id);
    try {
      await onConvertToCustomer(thread);
    } finally {
      setConvertingId('');
    }
  };

  const handleDelete = async (id: string) => {
    await onDeleteThread(id);
    setConfirmDeleteId('');
    if (selectedId === id) {
      const next = threads.find((t) => t.id !== id);
      setSelectedId(next?.id || '');
    }
  };

  const handleExportCsv = () => {
    exportCsv(
      'messagerie_sociale.csv',
      ['Channel', 'Contact', 'Handle', 'Phone', 'Status', 'Unread', 'AssignedTo', 'LastMessage', 'LastAt', 'Tags'],
      threads.map((t) => [
        t.channel,
        t.contactName,
        t.contactHandle,
        t.contactPhone || '',
        t.status,
        t.unreadCount,
        t.assignedTo || '',
        t.lastMessagePreview,
        t.lastMessageAtIso,
        t.tags.join(', '),
      ]),
    );
  };

  const insertQuickReply = (id: string, base: string) => {
    const suffix = id === 'review' && config.googleReviewUrl ? config.googleReviewUrl : '';
    setComposer(`${base}${suffix}`);
  };

  const linkedCustomer = selected?.customerId ? customerMap.get(selected.customerId) : undefined;
  const waHref = selected ? buildWhatsAppHref(selected.contactPhone) : null;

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
            disabled={threads.length === 0}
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
            {c.newThread}
          </button>
        </div>
      </div>

      {/* Transparency banner */}
      <div className="flex items-start gap-3 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50 px-4 py-3 text-xs text-[#475569] dark:text-slate-300">
        <Info className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
        <p>{c.notice}</p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <KpiStat label={c.kpiActive} value={stats.active} sub={c.kpiActiveSub(stats.total)} />
        <KpiStat label={c.kpiUnread} value={stats.unread} sub={c.kpiUnreadSub} />
        <KpiStat label={c.kpiBooked} value={stats.booked} sub={c.kpiBookedSub(stats.pct)} />
        <KpiStat label={c.kpiChannels} value={stats.channels} sub={c.kpiChannelsSub} />
      </div>

      {/* Filters */}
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

        <div className="inline-flex flex-wrap rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-1 gap-1">
          <button
            type="button"
            onClick={() => setChannelFilter('all')}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              channelFilter === 'all'
                ? 'bg-[#14213D] text-white dark:bg-[#16B8A6]'
                : 'text-[#475569] dark:text-slate-300 hover:text-[#14213D]'
            }`}
          >
            {c.allChannels}
          </button>
          {SOCIAL_DM_CHANNELS.map((ch) => {
            const active = channelFilter === ch;
            return (
              <button
                key={ch}
                type="button"
                onClick={() => setChannelFilter(ch)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#14213D] text-white dark:bg-[#16B8A6]'
                    : 'text-[#475569] dark:text-slate-300 hover:text-[#14213D]'
                }`}
              >
                <ChannelIcon channel={ch} className="h-3.5 w-3.5" />
                {CHANNEL_META[ch][lang]}
              </button>
            );
          })}
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | SocialDmStatus)}
          className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3 py-2.5 text-sm text-[#14213D] dark:text-slate-200 focus:outline-none focus:border-[#16B8A6]"
        >
          <option value="all">{c.allStatuses}</option>
          {SOCIAL_DM_STATUSES.map((st) => (
            <option key={st} value={st}>
              {STATUS_META[st][lang]}
            </option>
          ))}
        </select>
      </div>

      {/* Master-Detail Inbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Conversation List */}
        <div className="lg:col-span-5 rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] divide-y divide-[#E5EAF1] dark:divide-slate-800 overflow-hidden max-h-[680px] overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#64748B] dark:text-slate-400">
              {c.emptyList}
            </div>
          ) : (
            filtered.map((thread) => {
              const active = selected?.id === thread.id;
              const chMeta = CHANNEL_META[thread.channel];
              const stMeta = STATUS_META[thread.status];
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => setSelectedId(thread.id)}
                  className={`w-full text-left p-4 transition-colors ${
                    active
                      ? 'bg-[#16B8A6]/8 dark:bg-[#16B8A6]/12 border-l-4 border-l-[#16B8A6]'
                      : 'hover:bg-[#F8FAFC] dark:hover:bg-slate-900/50 border-l-4 border-l-transparent'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex items-center gap-2">
                      <span className={`shrink-0 ${chMeta.dot}`}>
                        <ChannelIcon channel={thread.channel} className="h-4 w-4" />
                      </span>
                      <span className="font-semibold text-sm text-[#14213D] dark:text-white truncate">
                        {thread.contactName}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {thread.unreadCount > 0 && (
                        <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#16B8A6] px-1.5 text-[10px] font-bold text-white tabular-nums">
                          {thread.unreadCount}
                        </span>
                      )}
                      <span className="text-[11px] text-[#64748B] dark:text-slate-400">
                        {formatShortTime(thread.lastMessageAtIso, lang)}
                      </span>
                    </div>
                  </div>

                  {thread.contactHandle && (
                    <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400 truncate">
                      {thread.contactHandle}
                    </p>
                  )}

                  {thread.lastMessagePreview && (
                    <p
                      className={`mt-2 text-xs line-clamp-2 leading-relaxed ${
                        thread.unreadCount > 0
                          ? 'font-medium text-[#14213D] dark:text-slate-100'
                          : 'text-[#475569] dark:text-slate-300'
                      }`}
                    >
                      {thread.lastMessagePreview}
                    </p>
                  )}

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${chMeta.badge}`}>
                      {chMeta[lang]}
                    </span>
                    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${stMeta.badge}`}>
                      {stMeta[lang]}
                    </span>
                    {thread.assignedTo && (
                      <span className="text-[11px] text-[#64748B] dark:text-slate-400 ml-auto inline-flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {thread.assignedTo}
                      </span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right: Active Chat Panel */}
        <div className="lg:col-span-7 rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] flex flex-col min-h-[540px] max-h-[680px]">
          {!selected ? (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-2">
              <Inbox className="h-9 w-9 text-[#94A3B8]" />
              <p className="text-sm text-[#64748B] dark:text-slate-400">{c.selectHint}</p>
            </div>
          ) : (
            <>
              {/* Thread Header */}
              <div className="p-4 border-b border-[#E5EAF1] dark:border-slate-800 flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white truncate">
                      {selected.contactName}
                    </h3>
                    <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${CHANNEL_META[selected.channel].badge}`}>
                      <ChannelIcon channel={selected.channel} className="h-3 w-3" />
                      {CHANNEL_META[selected.channel][lang]}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64748B] dark:text-slate-400">
                    {selected.contactHandle && <span>{selected.contactHandle}</span>}
                    {selected.contactPhone && (
                      <a
                        href={`tel:${selected.contactPhone}`}
                        className="inline-flex items-center gap-1 font-semibold text-[#16B8A6] hover:underline"
                      >
                        <Phone className="h-3 w-3" />
                        {selected.contactPhone}
                      </a>
                    )}
                    {waHref && (
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        {c.openWhatsApp}
                      </a>
                    )}
                    {selected.assignedTo && (
                      <span>· {c.assignedPrefix} {selected.assignedTo}</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={selected.status}
                    onChange={(e) => handleStatusChange(selected, e.target.value as SocialDmStatus)}
                    className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-2.5 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 focus:outline-none focus:border-[#16B8A6]"
                  >
                    {SOCIAL_DM_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {STATUS_META[st][lang]}
                      </option>
                    ))}
                  </select>

                  {selected.unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={() => handleMarkRead(selected)}
                      className="inline-flex items-center gap-1 rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#16B8A6]" />
                      {c.markRead}
                    </button>
                  )}

                  {linkedCustomer ? (
                    <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                      <Check className="h-3.5 w-3.5" />
                      {linkedCustomer.name || c.linkedCustomer}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleConvert(selected)}
                      disabled={convertingId === selected.id}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#14213D] hover:bg-[#1E2F54] dark:bg-[#16B8A6] dark:hover:bg-[#119C8C] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors"
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      {convertingId === selected.id ? c.converting : c.createCustomer}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => openEditModal(selected)}
                    className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 p-1.5 text-[#475569] dark:text-slate-300 hover:border-[#16B8A6]"
                    title={c.edit}
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>

                  {confirmDeleteId === selected.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleDelete(selected.id)}
                        className="rounded-xl bg-rose-600 hover:bg-rose-700 px-2.5 py-1.5 text-xs font-semibold text-white"
                      >
                        {c.confirmDelete}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId('')}
                        className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-2 py-1.5 text-xs text-[#475569] dark:text-slate-300"
                      >
                        {c.cancel}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(selected.id)}
                      className="rounded-xl border border-rose-200 dark:border-rose-900/50 p-1.5 text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                      title={c.delete}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Tags */}
              {selected.tags.length > 0 && (
                <div className="px-4 py-2 border-b border-[#E5EAF1] dark:border-slate-800 flex flex-wrap items-center gap-1.5 bg-[#F8FAFC]/60 dark:bg-slate-900/30">
                  <Tag className="h-3 w-3 text-[#64748B]" />
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white dark:bg-slate-800 border border-[#E5EAF1] dark:border-slate-700 px-2 py-0.5 text-[11px] font-medium text-[#334155] dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Messages List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8FAFC]/50 dark:bg-[#0B0F14]/60">
                {activeMessages.length === 0 ? (
                  <p className="text-center text-xs text-[#64748B] dark:text-slate-400 py-10">
                    {c.noMessages}
                  </p>
                ) : (
                  activeMessages.map((msg) => {
                    const isTeam = msg.sender === 'team';
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isTeam ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                            isTeam
                              ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white rounded-br-sm'
                              : 'bg-white dark:bg-slate-900 border border-[#E5EAF1] dark:border-slate-800 text-[#14213D] dark:text-slate-100 rounded-bl-sm'
                          }`}
                        >
                          {msg.body}
                        </div>
                        <span className="mt-1 text-[10px] text-[#64748B] dark:text-slate-400 px-1">
                          {formatShortTime(msg.sentAtIso, lang)}
                        </span>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Replies + Composer */}
              <div className="p-3.5 border-t border-[#E5EAF1] dark:border-slate-800 space-y-2.5 bg-white dark:bg-[#0D1117]">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B] dark:text-slate-400 mr-1">
                    <Sparkles className="h-3 w-3 text-[#16B8A6]" />
                    {c.quickTitle}
                  </span>
                  {QUICK_REPLIES[lang].map((qr) => (
                    <button
                      key={qr.id}
                      type="button"
                      onClick={() => insertQuickReply(qr.id, qr.text)}
                      className="rounded-lg border border-[#E5EAF1] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-[#334155] dark:text-slate-200 hover:border-[#16B8A6] transition-colors"
                    >
                      {qr.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <textarea
                    rows={2}
                    maxLength={SOCIAL_DM_LIMITS.messageBody}
                    value={composer}
                    onChange={(e) => setComposer(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        void handleSend('team');
                      }
                    }}
                    placeholder={c.composerPlaceholder}
                    className={`${crmInputClass} flex-1 resize-none`}
                  />
                  <div className="flex sm:flex-col gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={sending || !composer.trim()}
                      onClick={() => handleSend('team')}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16B8A6] hover:bg-[#119C8C] disabled:opacity-50 px-4 py-2 text-xs font-semibold text-white flex-1"
                    >
                      <Send className="h-3.5 w-3.5" />
                      {sending ? c.sending : c.sendAsTeam}
                    </button>
                    <button
                      type="button"
                      disabled={sending || !composer.trim()}
                      onClick={() => handleSend('contact')}
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-3 py-1.5 text-[11px] font-semibold text-[#475569] dark:text-slate-300 hover:border-[#16B8A6] disabled:opacity-50"
                    >
                      {c.simulateClient}
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Create / Edit Thread Modal */}
      <CrmModal
        open={modalOpen}
        title={editingId ? c.modalEdit : c.modalNew}
        subtitle={c.modalSub}
        onClose={() => setModalOpen(false)}
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleThreadSubmit} className="space-y-4">
          {formError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 dark:bg-rose-950/40 dark:border-rose-900 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={crmLabelClass}>{c.fChannel}</label>
              <select
                value={form.channel}
                onChange={(e) =>
                  setForm((p) => ({ ...p, channel: e.target.value as SocialDmChannel }))
                }
                className={crmInputClass}
              >
                {SOCIAL_DM_CHANNELS.map((ch) => (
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
                  setForm((p) => ({ ...p, status: e.target.value as SocialDmStatus }))
                }
                className={crmInputClass}
              >
                {SOCIAL_DM_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {STATUS_META[st][lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={crmLabelClass}>{c.fName}</label>
              <input
                type="text"
                required
                maxLength={SOCIAL_DM_LIMITS.contactName}
                value={form.contactName}
                onChange={(e) => setForm((p) => ({ ...p, contactName: e.target.value }))}
                className={crmInputClass}
                placeholder="Léa Fontaine"
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.fHandle}</label>
              <input
                type="text"
                maxLength={SOCIAL_DM_LIMITS.contactHandle}
                value={form.contactHandle}
                onChange={(e) => setForm((p) => ({ ...p, contactHandle: e.target.value }))}
                className={crmInputClass}
                placeholder="@lea.fontaine"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={crmLabelClass}>{c.fPhone}</label>
              <input
                type="tel"
                maxLength={SOCIAL_DM_LIMITS.contactPhone}
                value={form.contactPhone}
                onChange={(e) => setForm((p) => ({ ...p, contactPhone: e.target.value }))}
                className={crmInputClass}
                placeholder="+33 6 44 19 88 12"
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.fAssigned}</label>
              <input
                type="text"
                maxLength={SOCIAL_DM_LIMITS.assignedTo}
                value={form.assignedTo}
                onChange={(e) => setForm((p) => ({ ...p, assignedTo: e.target.value }))}
                className={crmInputClass}
                placeholder="Marc"
              />
            </div>
          </div>

          <div>
            <label className={crmLabelClass}>{c.fTags}</label>
            <input
              type="text"
              value={form.tagsText}
              onChange={(e) => setForm((p) => ({ ...p, tagsText: e.target.value }))}
              className={crmInputClass}
              placeholder="Devis, Urgence, Cuisine"
            />
          </div>

          {!editingId && (
            <div>
              <label className={crmLabelClass}>{c.fFirstMsg}</label>
              <textarea
                rows={3}
                maxLength={SOCIAL_DM_LIMITS.messageBody}
                value={form.firstMessage}
                onChange={(e) => setForm((p) => ({ ...p, firstMessage: e.target.value }))}
                className={crmInputClass}
                placeholder="Bonjour, est-ce que vous êtes disponible cette semaine ?"
              />
            </div>
          )}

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
