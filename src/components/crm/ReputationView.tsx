import { useMemo, useState, type FormEvent } from 'react';
import {
  ShieldCheck,
  Star,
  Plus,
  Search,
  Download,
  Edit3,
  Trash2,
  Copy,
  Check,
  CheckCircle2,
  AlertTriangle,
  MessageSquareReply,
  Info,
  BadgeCheck,
  UserPlus,
  Sparkles,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmCustomer,
  type CrmSettings,
  type CrmReputationEntry,
  type ReputationPlatform,
  type ReputationStatus,
  REPUTATION_LIMITS,
  REPUTATION_PLATFORMS,
  REPUTATION_STATUSES,
  inferReputationSentiment,
} from '../../types/crm';
import { CrmModal, KpiStat, crmInputClass, crmLabelClass, exportCsv } from './CrmShared';

interface ReputationViewProps {
  lang: Lang;
  entries: CrmReputationEntry[];
  customers: CrmCustomer[];
  settings: CrmSettings;
  onSaveEntry: (
    input: Omit<CrmReputationEntry, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmReputationEntry>;
  onDeleteEntry: (id: string) => Promise<void>;
  onConvertAuthorToCustomer: (entry: CrmReputationEntry) => Promise<void>;
}

const PLATFORM_META: Record<
  ReputationPlatform,
  { label: string; badge: string; bar: string }
> = {
  google: {
    label: 'Google',
    badge: 'bg-[#16B8A6]/12 text-[#0E7A6E] dark:text-[#16B8A6]',
    bar: 'bg-[#16B8A6]',
  },
  facebook: {
    label: 'Facebook',
    badge: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300',
    bar: 'bg-blue-600',
  },
  trustpilot: {
    label: 'Trustpilot',
    badge: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300',
    bar: 'bg-emerald-600',
  },
  yelp: {
    label: 'Yelp',
    badge: 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300',
    bar: 'bg-rose-500',
  },
  pagesjaunes: {
    label: 'PagesJaunes',
    badge: 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
    bar: 'bg-amber-500',
  },
};

const STATUS_META: Record<
  ReputationStatus,
  { fr: string; en: string; es: string; badge: string }
> = {
  pending: {
    fr: 'À répondre',
    en: 'Needs reply',
    es: 'Pendiente',
    badge: 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
  },
  replied: {
    fr: 'Répondu',
    en: 'Replied',
    es: 'Respondida',
    badge: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300',
  },
  escalated: {
    fr: 'Sensible / à rappeler',
    en: 'Escalated',
    es: 'Prioritaria',
    badge: 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300',
  },
  resolved: {
    fr: 'Résolu',
    en: 'Resolved',
    es: 'Resuelta',
    badge: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  },
};

const COPY = {
  fr: {
    title: 'Gestion de la réputation',
    subtitle: 'Centralisez vos avis Google, Facebook, Trustpilot, Yelp et PagesJaunes pour protéger votre image et répondre vite aux clients.',
    exportCsv: 'Exporter CSV',
    newEntry: 'Ajouter un avis',
    notice: 'La synchronisation automatique depuis vos pages Google, Facebook, Trustpilot, Yelp et PagesJaunes s’activera lors du branchement de vos comptes officiels. Tous vos avis, réponses, priorités et conversions clients sont déjà sauvegardés en direct.',
    kpiAvg: 'Note moyenne globale',
    kpiAvgSub: (n: number) => `Sur ${n} avis suivis`,
    kpiReplyRate: 'Taux de réponse',
    kpiReplyRateSub: (r: number) => `${r} avis traités`,
    kpiPending: 'À traiter / sensibles',
    kpiPendingSub: (e: number) => `${e} à rappeler en priorité`,
    kpiScore: 'Score de réputation',
    kpiScoreSub: 'Note + réactivité + suivi',
    distTitle: 'Répartition des notes',
    platTitle: 'Performance par plateforme',
    noPlatData: 'Aucun avis',
    searchPlaceholder: 'Rechercher un client, commentaire ou réponse...',
    allPlatforms: 'Toutes plateformes',
    allStatuses: 'Tous statuts',
    allRatings: 'Toutes notes',
    lowRatings: '1–3★ (à surveiller)',
    emptyList: 'Aucun avis ne correspond à vos filtres.',
    verified: 'Vérifié',
    yourReply: 'Votre réponse publique',
    replyPlaceholder: 'Rédigez une réponse professionnelle et chaleureuse...',
    insertDraft: 'Modèle recommandé',
    saveReply: 'Enregistrer la réponse',
    copyReply: 'Copier',
    copied: 'Copié',
    escalate: 'Marquer sensible',
    resolve: 'Marquer résolu',
    linkedCustomer: 'Fiche client liée',
    createCustomer: 'Créer client',
    converting: 'Création...',
    edit: 'Modifier',
    delete: 'Supprimer',
    confirmDelete: 'Confirmer ?',
    cancel: 'Annuler',
    modalNew: 'Ajouter un avis client',
    modalEdit: 'Modifier l’avis',
    modalSub: 'Suivez les retours clients de toutes vos plateformes au même endroit.',
    fPlatform: 'Plateforme',
    fStatus: 'Statut',
    fAuthor: 'Nom de l’auteur *',
    fRating: 'Note',
    fComment: 'Commentaire client',
    fReply: 'Réponse publiée / brouillon',
    fVerified: 'Avis vérifié',
    save: 'Enregistrer',
    saving: 'Enregistrement...',
    errAuthor: 'Veuillez saisir le nom de l’auteur.',
    replyPos: (name: string, company: string, stars: number) =>
      `Un grand merci ${name} pour votre avis ${stars} étoiles ! Toute l’équipe ${company} est ravie de votre satisfaction. À très bientôt.`,
    replyNeu: (name: string, company: string, phone: string) =>
      `Merci ${name} pour votre retour constructif. Chez ${company}, nous cherchons toujours à nous améliorer${phone ? ` — n’hésitez pas à nous appeler au ${phone}` : ''}.`,
    replyNeg: (name: string, company: string, phone: string) =>
      `Bonjour ${name}, merci d’avoir partagé votre expérience. Nous sommes désolés que tout n’ait pas été parfait : toute satisfaction compte chez ${company}.${phone ? ` Pouvez-vous nous contacter au ${phone} pour trouver rapidement une solution ?` : ''}`,
  },
  en: {
    title: 'Reputation Management',
    subtitle: 'Monitor Google, Facebook, Trustpilot, Yelp, and directory reviews in one place to protect your brand and reply faster.',
    exportCsv: 'Export CSV',
    newEntry: 'Add review',
    notice: 'Automatic syncing from Google, Facebook, Trustpilot, Yelp, and directory pages activates when official accounts are linked. All reviews, replies, escalations, and customer conversions already persist live.',
    kpiAvg: 'Overall average rating',
    kpiAvgSub: (n: number) => `Across ${n} tracked reviews`,
    kpiReplyRate: 'Reply rate',
    kpiReplyRateSub: (r: number) => `${r} reviews answered`,
    kpiPending: 'Pending / sensitive',
    kpiPendingSub: (e: number) => `${e} escalated for callback`,
    kpiScore: 'Reputation score',
    kpiScoreSub: 'Rating + reply speed + care',
    distTitle: 'Star distribution',
    platTitle: 'Performance by platform',
    noPlatData: 'No reviews',
    searchPlaceholder: 'Search author, comment, or reply...',
    allPlatforms: 'All platforms',
    allStatuses: 'All statuses',
    allRatings: 'All ratings',
    lowRatings: '1–3★ (needs care)',
    emptyList: 'No reviews match your filters.',
    verified: 'Verified',
    yourReply: 'Your public reply',
    replyPlaceholder: 'Write a warm, professional reply...',
    insertDraft: 'Recommended draft',
    saveReply: 'Save reply',
    copyReply: 'Copy',
    copied: 'Copied',
    escalate: 'Escalate',
    resolve: 'Mark resolved',
    linkedCustomer: 'Customer linked',
    createCustomer: 'Create customer',
    converting: 'Creating...',
    edit: 'Edit',
    delete: 'Delete',
    confirmDelete: 'Confirm?',
    cancel: 'Cancel',
    modalNew: 'Add customer review',
    modalEdit: 'Edit review',
    modalSub: 'Track customer feedback across every public platform.',
    fPlatform: 'Platform',
    fStatus: 'Status',
    fAuthor: 'Author name *',
    fRating: 'Rating',
    fComment: 'Customer comment',
    fReply: 'Published / draft reply',
    fVerified: 'Verified review',
    save: 'Save',
    saving: 'Saving...',
    errAuthor: 'Please enter the author name.',
    replyPos: (name: string, company: string, stars: number) =>
      `Thank you so much ${name} for your ${stars}-star review! Everyone at ${company} is delighted to have helped you.`,
    replyNeu: (name: string, company: string, phone: string) =>
      `Thanks for your honest feedback, ${name}. At ${company} we are always working to improve${phone ? ` — feel free to reach us at ${phone}` : ''}.`,
    replyNeg: (name: string, company: string, phone: string) =>
      `Hi ${name}, thank you for sharing this feedback. We are sorry your experience fell short at ${company}.${phone ? ` Please call us at ${phone} so we can make this right right away.` : ''}`,
  },
  es: {
    title: 'Gestión de la reputación',
    subtitle: 'Centraliza tus reseñas de Google, Facebook, Trustpilot, Yelp y directorios para proteger tu imagen y responder más rápido.',
    exportCsv: 'Exportar CSV',
    newEntry: 'Añadir reseña',
    notice: 'La sincronización automática desde Google, Facebook, Trustpilot, Yelp y directorios se activará al vincular tus cuentas oficiales. Todas tus reseñas, respuestas, prioridades y clientes ya se guardan en vivo.',
    kpiAvg: 'Nota media global',
    kpiAvgSub: (n: number) => `En ${n} reseñas`,
    kpiReplyRate: 'Tasa de respuesta',
    kpiReplyRateSub: (r: number) => `${r} reseñas respondidas`,
    kpiPending: 'Pendientes / prioritarias',
    kpiPendingSub: (e: number) => `${e} para llamar de inmediato`,
    kpiScore: 'Puntuación de reputación',
    kpiScoreSub: 'Nota + respuesta + seguimiento',
    distTitle: 'Distribución por estrellas',
    platTitle: 'Rendimiento por plataforma',
    noPlatData: 'Sin reseñas',
    searchPlaceholder: 'Buscar autor, comentario o respuesta...',
    allPlatforms: 'Todas las plataformas',
    allStatuses: 'Todos los estados',
    allRatings: 'Todas las notas',
    lowRatings: '1–3★ (atención)',
    emptyList: 'Ninguna reseña coincide con tus filtros.',
    verified: 'Verificada',
    yourReply: 'Tu respuesta pública',
    replyPlaceholder: 'Escribe una respuesta amable y profesional...',
    insertDraft: 'Borrador sugerido',
    saveReply: 'Guardar respuesta',
    copyReply: 'Copiar',
    copied: 'Copiado',
    escalate: 'Marcar prioritaria',
    resolve: 'Marcar resuelta',
    linkedCustomer: 'Cliente vinculado',
    createCustomer: 'Crear cliente',
    converting: 'Creando...',
    edit: 'Editar',
    delete: 'Eliminar',
    confirmDelete: '¿Confirmar?',
    cancel: 'Cancelar',
    modalNew: 'Añadir reseña',
    modalEdit: 'Editar reseña',
    modalSub: 'Gestiona opiniones de todas tus plataformas públicas.',
    fPlatform: 'Plataforma',
    fStatus: 'Estado',
    fAuthor: 'Nombre del autor *',
    fRating: 'Puntuación',
    fComment: 'Comentario',
    fReply: 'Respuesta / borrador',
    fVerified: 'Reseña verificada',
    save: 'Guardar',
    saving: 'Guardando...',
    errAuthor: 'Introduce el nombre del autor.',
    replyPos: (name: string, company: string, stars: number) =>
      `¡Muchas gracias ${name} por tu reseña de ${stars} estrellas! Todo el equipo de ${company} agradece tu confianza.`,
    replyNeu: (name: string, company: string, phone: string) =>
      `Gracias ${name} por tu comentario. En ${company} siempre buscamos mejorar${phone ? ` — puedes llamarnos al ${phone}` : ''}.`,
    replyNeg: (name: string, company: string, phone: string) =>
      `Hola ${name}, lamentamos que tu experiencia no fuera perfecta en ${company}.${phone ? ` Contáctanos en el ${phone} para solucionarlo enseguida.` : ''}`,
  },
} as const;

function StarsRow({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const cls = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating}/5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${cls} ${
            n <= rating
              ? 'fill-amber-400 text-amber-400'
              : 'text-[#CBD5E1] dark:text-slate-700'
          }`}
        />
      ))}
    </span>
  );
}

function formatDate(iso: string, lang: Lang): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const locale = lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'en-US';
  return d.toLocaleDateString(locale, { day: '2-digit', month: 'short', year: 'numeric' });
}

interface EntryForm {
  platform: ReputationPlatform;
  status: ReputationStatus;
  authorName: string;
  rating: number;
  comment: string;
  replyText: string;
  verified: boolean;
}

function emptyForm(): EntryForm {
  return {
    platform: 'google',
    status: 'pending',
    authorName: '',
    rating: 5,
    comment: '',
    replyText: '',
    verified: true,
  };
}

export function ReputationView({
  lang,
  entries,
  customers,
  settings,
  onSaveEntry,
  onDeleteEntry,
  onConvertAuthorToCustomer,
}: ReputationViewProps) {
  const c = COPY[lang] || COPY.fr;

  const [search, setSearch] = useState('');
  const [platformFilter, setPlatformFilter] = useState<'all' | ReputationPlatform>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ReputationStatus>('all');
  const [ratingFilter, setRatingFilter] = useState<'all' | '5' | '4' | 'low'>('all');

  const [inlineDrafts, setInlineDrafts] = useState<Record<string, string>>({});
  const [savingReplyId, setSavingReplyId] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState('');
  const [convertingId, setConvertingId] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [form, setForm] = useState<EntryForm>(() => emptyForm());
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const stats = useMemo(() => {
    const total = entries.length;
    const avg = total ? entries.reduce((acc, e) => acc + e.rating, 0) / total : 0;
    const answered = entries.filter((e) => e.status === 'replied' || e.status === 'resolved').length;
    const replyRate = total ? Math.round((answered / total) * 100) : 0;
    const pending = entries.filter((e) => e.status === 'pending' || e.status === 'escalated').length;
    const escalated = entries.filter((e) => e.status === 'escalated').length;
    // Reputation health score (0-100): 60% rating, 35% reply rate, minus 5 per unresolved escalated
    const rawScore = total
      ? Math.round((avg / 5) * 65 + (replyRate / 100) * 35 - escalated * 5)
      : 0;
    const score = Math.max(0, Math.min(100, rawScore));

    const distribution = [5, 4, 3, 2, 1].map((stars) => {
      const count = entries.filter((e) => e.rating === stars).length;
      const pct = total ? Math.round((count / total) * 100) : 0;
      return { stars, count, pct };
    });

    const byPlatform = REPUTATION_PLATFORMS.map((p) => {
      const list = entries.filter((e) => e.platform === p);
      const pAvg = list.length ? list.reduce((a, e) => a + e.rating, 0) / list.length : 0;
      const pPending = list.filter((e) => e.status === 'pending' || e.status === 'escalated').length;
      return { platform: p, count: list.length, avg: pAvg, pending: pPending };
    });

    return { total, avg, answered, replyRate, pending, escalated, score, distribution, byPlatform };
  }, [entries]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter((e) => {
      if (platformFilter !== 'all' && e.platform !== platformFilter) return false;
      if (statusFilter !== 'all' && e.status !== statusFilter) return false;
      if (ratingFilter === '5' && e.rating !== 5) return false;
      if (ratingFilter === '4' && e.rating !== 4) return false;
      if (ratingFilter === 'low' && e.rating > 3) return false;
      if (!q) return true;
      return [e.authorName, e.comment, e.replyText, e.platform].join(' ').toLowerCase().includes(q);
    });
  }, [entries, search, platformFilter, statusFilter, ratingFilter]);

  const customerMap = useMemo(() => {
    const m = new Map<string, CrmCustomer>();
    customers.forEach((cust) => m.set(cust.id, cust));
    return m;
  }, [customers]);

  const buildDraft = (entry: CrmReputationEntry): string => {
    const first = entry.authorName.split(' ')[0] || entry.authorName;
    if (entry.rating >= 4) return c.replyPos(first, settings.companyName, entry.rating);
    if (entry.rating === 3) return c.replyNeu(first, settings.companyName, settings.phone);
    return c.replyNeg(first, settings.companyName, settings.phone);
  };

  const handleSaveInlineReply = async (entry: CrmReputationEntry) => {
    const text = (inlineDrafts[entry.id] ?? entry.replyText).trim();
    if (!text) return;
    setSavingReplyId(entry.id);
    try {
      await onSaveEntry(
        {
          platform: entry.platform,
          authorName: entry.authorName,
          rating: entry.rating,
          comment: entry.comment,
          replyText: text,
          status: entry.status === 'escalated' ? 'resolved' : 'replied',
          sentiment: entry.sentiment,
          verified: entry.verified,
          ...(entry.customerId ? { customerId: entry.customerId } : {}),
          reviewedAtIso: entry.reviewedAtIso,
        },
        entry.id,
      );
      setInlineDrafts((prev) => {
        const next = { ...prev };
        delete next[entry.id];
        return next;
      });
    } finally {
      setSavingReplyId('');
    }
  };

  const handleStatusChange = async (entry: CrmReputationEntry, status: ReputationStatus) => {
    await onSaveEntry(
      {
        platform: entry.platform,
        authorName: entry.authorName,
        rating: entry.rating,
        comment: entry.comment,
        replyText: entry.replyText,
        status,
        sentiment: entry.sentiment,
        verified: entry.verified,
        ...(entry.customerId ? { customerId: entry.customerId } : {}),
        reviewedAtIso: entry.reviewedAtIso,
      },
      entry.id,
    );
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

  const handleConvert = async (entry: CrmReputationEntry) => {
    setConvertingId(entry.id);
    try {
      await onConvertAuthorToCustomer(entry);
    } finally {
      setConvertingId('');
    }
  };

  const openCreateModal = () => {
    setEditingId(undefined);
    setForm(emptyForm());
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (entry: CrmReputationEntry) => {
    setEditingId(entry.id);
    setForm({
      platform: entry.platform,
      status: entry.status,
      authorName: entry.authorName,
      rating: entry.rating,
      comment: entry.comment,
      replyText: entry.replyText,
      verified: entry.verified,
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.authorName.trim()) {
      setFormError(c.errAuthor);
      return;
    }
    setSaving(true);
    setFormError('');
    try {
      const existing = editingId ? entries.find((r) => r.id === editingId) : undefined;
      await onSaveEntry(
        {
          platform: form.platform,
          authorName: form.authorName.trim(),
          rating: form.rating,
          comment: form.comment.trim(),
          replyText: form.replyText.trim(),
          status: form.replyText.trim() && form.status === 'pending' ? 'replied' : form.status,
          sentiment: inferReputationSentiment(form.rating),
          verified: form.verified,
          ...(existing?.customerId ? { customerId: existing.customerId } : {}),
          reviewedAtIso: existing?.reviewedAtIso || new Date().toISOString(),
        },
        editingId,
      );
      setModalOpen(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : c.errAuthor);
    } finally {
      setSaving(false);
    }
  };

  const handleExportCsv = () => {
    exportCsv(
      'reputation_avis.csv',
      ['Date', 'Platform', 'Author', 'Rating', 'Sentiment', 'Status', 'Verified', 'Comment', 'Reply'],
      entries.map((e) => [
        e.reviewedAtIso,
        e.platform,
        e.authorName,
        e.rating,
        e.sentiment,
        e.status,
        e.verified ? 'yes' : 'no',
        e.comment,
        e.replyText,
      ]),
    );
  };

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
            disabled={entries.length === 0}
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
            {c.newEntry}
          </button>
        </div>
      </div>

      {/* Transparency banner */}
      <div className="flex items-start gap-3 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50 px-4 py-3 text-xs text-[#475569] dark:text-slate-300">
        <Info className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
        <p>{c.notice}</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <KpiStat
          label={c.kpiAvg}
          value={stats.total ? `${stats.avg.toFixed(1)} ★` : '—'}
          sub={c.kpiAvgSub(stats.total)}
        />
        <KpiStat
          label={c.kpiReplyRate}
          value={`${stats.replyRate}%`}
          sub={c.kpiReplyRateSub(stats.answered)}
        />
        <KpiStat
          label={c.kpiPending}
          value={stats.pending}
          sub={c.kpiPendingSub(stats.escalated)}
        />
        <KpiStat
          label={c.kpiScore}
          value={`${stats.score}/100`}
          sub={c.kpiScoreSub}
        />
      </div>

      {/* Distribution + Platforms Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#16B8A6]" />
            {c.distTitle}
          </h3>
          <div className="space-y-2.5">
            {stats.distribution.map((row) => (
              <div key={row.stars} className="flex items-center gap-3 text-xs">
                <span className="w-9 font-semibold text-[#14213D] dark:text-slate-200 tabular-nums">
                  {row.stars} ★
                </span>
                <div className="flex-1 h-2.5 rounded-full bg-[#F1F5F9] dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      row.stars >= 4
                        ? 'bg-[#16B8A6]'
                        : row.stars === 3
                          ? 'bg-amber-400'
                          : 'bg-rose-500'
                    }`}
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
                <span className="w-14 text-right font-mono-data text-[#64748B] dark:text-slate-400 tabular-nums">
                  {row.count} ({row.pct}%)
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
            {c.platTitle}
          </h3>
          <div className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
            {stats.byPlatform.map((p) => {
              const meta = PLATFORM_META[p.platform];
              return (
                <div key={p.platform} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                  <span className={`inline-flex items-center rounded-md px-2 py-0.5 font-semibold ${meta.badge}`}>
                    {meta.label}
                  </span>
                  {p.count === 0 ? (
                    <span className="text-[#94A3B8]">{c.noPlatData}</span>
                  ) : (
                    <div className="flex items-center gap-3 tabular-nums">
                      <span className="font-semibold text-[#14213D] dark:text-white">
                        {p.avg.toFixed(1)} ★
                      </span>
                      <span className="text-[#64748B] dark:text-slate-400">
                        {p.count} avis
                      </span>
                      {p.pending > 0 && (
                        <span className="font-semibold text-amber-700 dark:text-amber-400">
                          {p.pending} à traiter
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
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

        <select
          value={platformFilter}
          onChange={(e) => setPlatformFilter(e.target.value as 'all' | ReputationPlatform)}
          className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3 py-2.5 text-sm text-[#14213D] dark:text-slate-200 focus:outline-none focus:border-[#16B8A6]"
        >
          <option value="all">{c.allPlatforms}</option>
          {REPUTATION_PLATFORMS.map((p) => (
            <option key={p} value={p}>
              {PLATFORM_META[p].label}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | ReputationStatus)}
          className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3 py-2.5 text-sm text-[#14213D] dark:text-slate-200 focus:outline-none focus:border-[#16B8A6]"
        >
          <option value="all">{c.allStatuses}</option>
          {REPUTATION_STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_META[s][lang]}
            </option>
          ))}
        </select>

        <select
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value as 'all' | '5' | '4' | 'low')}
          className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3 py-2.5 text-sm text-[#14213D] dark:text-slate-200 focus:outline-none focus:border-[#16B8A6]"
        >
          <option value="all">{c.allRatings}</option>
          <option value="5">5 ★</option>
          <option value="4">4 ★</option>
          <option value="low">{c.lowRatings}</option>
        </select>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-10 text-center text-sm text-[#64748B] dark:text-slate-400">
            {c.emptyList}
          </div>
        ) : (
          filtered.map((entry) => {
            const pMeta = PLATFORM_META[entry.platform];
            const sMeta = STATUS_META[entry.status];
            const linked = entry.customerId ? customerMap.get(entry.customerId) : undefined;
            const draftVal = inlineDrafts[entry.id] ?? entry.replyText;
            const isUrgent = entry.status === 'escalated' || entry.rating <= 2;

            return (
              <div
                key={entry.id}
                className={`rounded-2xl border bg-white dark:bg-[#0D1117] p-5 space-y-4 ${
                  isUrgent
                    ? 'border-rose-200 dark:border-rose-900/60'
                    : 'border-[#E5EAF1] dark:border-slate-800'
                }`}
              >
                {/* Header Row */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-base font-bold text-[#14213D] dark:text-white">
                        {entry.authorName}
                      </span>
                      <StarsRow rating={entry.rating} />
                      {entry.verified && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0E7A6E] dark:text-[#16B8A6]">
                          <BadgeCheck className="h-3.5 w-3.5" />
                          {c.verified}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className={`inline-flex items-center rounded-md px-2 py-0.5 font-semibold ${pMeta.badge}`}>
                        {pMeta.label}
                      </span>
                      <span className={`inline-flex items-center rounded-md px-2 py-0.5 font-semibold ${sMeta.badge}`}>
                        {sMeta[lang]}
                      </span>
                      <span className="text-[#64748B] dark:text-slate-400">
                        {formatDate(entry.reviewedAtIso, lang)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {entry.status !== 'escalated' && entry.rating <= 3 && (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(entry, 'escalated')}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 dark:border-rose-900/50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                      >
                        <AlertTriangle className="h-3 w-3" />
                        {c.escalate}
                      </button>
                    )}
                    {entry.status !== 'resolved' && (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(entry, 'resolved')}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                      >
                        <CheckCircle2 className="h-3 w-3 text-[#16B8A6]" />
                        {c.resolve}
                      </button>
                    )}
                    {linked ? (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                        <Check className="h-3 w-3" />
                        {linked.name || c.linkedCustomer}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleConvert(entry)}
                        disabled={convertingId === entry.id}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#14213D] hover:bg-[#1E2F54] dark:bg-[#16B8A6] px-2.5 py-1 text-[11px] font-semibold text-white"
                      >
                        <UserPlus className="h-3 w-3" />
                        {convertingId === entry.id ? c.converting : c.createCustomer}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => openEditModal(entry)}
                      className="rounded-lg border border-[#CBD5E1] dark:border-slate-700 p-1.5 text-[#475569] dark:text-slate-300 hover:border-[#16B8A6]"
                      title={c.edit}
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    {confirmDeleteId === entry.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={async () => {
                            await onDeleteEntry(entry.id);
                            setConfirmDeleteId('');
                          }}
                          className="rounded-lg bg-rose-600 px-2 py-1 text-[11px] font-semibold text-white"
                        >
                          {c.confirmDelete}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId('')}
                          className="rounded-lg border border-[#CBD5E1] px-2 py-1 text-[11px]"
                        >
                          {c.cancel}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(entry.id)}
                        className="rounded-lg border border-rose-200 dark:border-rose-900/50 p-1.5 text-rose-700 dark:text-rose-400 hover:bg-rose-50"
                        title={c.delete}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Comment */}
                {entry.comment && (
                  <p className="text-sm text-[#1E293B] dark:text-slate-200 leading-relaxed">
                    {entry.comment}
                  </p>
                )}

                {/* Inline Reply Composer */}
                <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50 p-3.5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200">
                      <MessageSquareReply className="h-3.5 w-3.5 text-[#16B8A6]" />
                      {c.yourReply}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setInlineDrafts((prev) => ({
                          ...prev,
                          [entry.id]: buildDraft(entry),
                        }))
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-2.5 py-1 text-[11px] font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                    >
                      <Sparkles className="h-3 w-3 text-[#16B8A6]" />
                      {c.insertDraft}
                    </button>
                  </div>

                  <textarea
                    rows={2}
                    maxLength={REPUTATION_LIMITS.replyText}
                    value={draftVal}
                    onChange={(e) =>
                      setInlineDrafts((prev) => ({ ...prev, [entry.id]: e.target.value }))
                    }
                    placeholder={c.replyPlaceholder}
                    className={crmInputClass}
                  />

                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <button
                      type="button"
                      disabled={!draftVal.trim()}
                      onClick={() => handleCopy(entry.id, draftVal)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-2.5 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] disabled:opacity-50"
                    >
                      {copiedId === entry.id ? (
                        <Check className="h-3.5 w-3.5 text-[#16B8A6]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedId === entry.id ? c.copied : c.copyReply}
                    </button>
                    <button
                      type="button"
                      disabled={!draftVal.trim() || savingReplyId === entry.id}
                      onClick={() => handleSaveInlineReply(entry)}
                      className="rounded-lg bg-[#16B8A6] hover:bg-[#119C8C] disabled:opacity-50 px-3.5 py-1.5 text-xs font-semibold text-white"
                    >
                      {savingReplyId === entry.id ? c.saving : c.saveReply}
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Create / Edit Modal */}
      <CrmModal
        open={modalOpen}
        title={editingId ? c.modalEdit : c.modalNew}
        subtitle={c.modalSub}
        onClose={() => setModalOpen(false)}
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {formError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 dark:bg-rose-950/40 dark:border-rose-900 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={crmLabelClass}>{c.fPlatform}</label>
              <select
                value={form.platform}
                onChange={(e) =>
                  setForm((p) => ({ ...p, platform: e.target.value as ReputationPlatform }))
                }
                className={crmInputClass}
              >
                {REPUTATION_PLATFORMS.map((p) => (
                  <option key={p} value={p}>
                    {PLATFORM_META[p].label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>{c.fStatus}</label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm((p) => ({ ...p, status: e.target.value as ReputationStatus }))
                }
                className={crmInputClass}
              >
                {REPUTATION_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_META[s][lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
            <div>
              <label className={crmLabelClass}>{c.fAuthor}</label>
              <input
                type="text"
                required
                maxLength={REPUTATION_LIMITS.authorName}
                value={form.authorName}
                onChange={(e) => setForm((p) => ({ ...p, authorName: e.target.value }))}
                className={crmInputClass}
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.fRating}</label>
              <div className="flex items-center gap-1.5 h-[42px]">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, rating: n }))}
                    className="p-1"
                    aria-label={`${n} stars`}
                  >
                    <Star
                      className={`h-6 w-6 transition-colors ${
                        n <= form.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-[#CBD5E1] dark:text-slate-700'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className={crmLabelClass}>{c.fComment}</label>
            <textarea
              rows={3}
              maxLength={REPUTATION_LIMITS.comment}
              value={form.comment}
              onChange={(e) => setForm((p) => ({ ...p, comment: e.target.value }))}
              className={crmInputClass}
            />
          </div>

          <div>
            <label className={crmLabelClass}>{c.fReply}</label>
            <textarea
              rows={3}
              maxLength={REPUTATION_LIMITS.replyText}
              value={form.replyText}
              onChange={(e) => setForm((p) => ({ ...p, replyText: e.target.value }))}
              className={crmInputClass}
            />
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-[#14213D] dark:text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={form.verified}
              onChange={(e) => setForm((p) => ({ ...p, verified: e.target.checked }))}
              className="h-4 w-4 rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
            />
            {c.fVerified}
          </label>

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
