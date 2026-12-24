import { useMemo, useState, type FormEvent } from 'react';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
  Copy,
  Check,
  Pencil,
  Trash2,
  Files,
  Lightbulb,
  List,
  Search,
  Info,
  Loader2,
  Share2,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmCampaign,
  type CrmSection,
  type CampaignChannel,
  type CampaignStatus,
  CAMPAIGN_CHANNELS,
  CAMPAIGN_STATUSES,
  CRM_LIMITS,
  todayIsoDate,
} from '../../types/crm';
import { KpiStat, CrmModal, crmInputClass, crmLabelClass } from './CrmShared';

interface SocialPlannerViewProps {
  lang: Lang;
  campaigns: CrmCampaign[];
  onSaveCampaign: (
    input: Omit<CrmCampaign, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmCampaign>;
  onDeleteCampaign: (id: string) => Promise<void>;
  onNavigate: (view: CrmSection) => void;
}

const CHANNEL_BADGE: Record<CampaignChannel, string> = {
  'Google Post': 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300',
  Instagram: 'bg-pink-100 text-pink-800 dark:bg-pink-950/60 dark:text-pink-300',
  Facebook: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300',
  Email: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  'SMS Promo': 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
};

const CHANNEL_SHORT: Record<CampaignChannel, string> = {
  'Google Post': 'GBP',
  Instagram: 'IG',
  Facebook: 'FB',
  Email: 'Mail',
  'SMS Promo': 'SMS',
};

interface PostIdea {
  id: string;
  channel: CampaignChannel;
  title: Record<Lang, string>;
  caption: Record<Lang, string>;
}

const POST_IDEAS: PostIdea[] = [
  {
    id: 'tip-week',
    channel: 'Google Post',
    title: {
      fr: 'Astuce entretien de la semaine',
      en: 'Weekly maintenance tip',
      es: 'Consejo de mantenimiento semanal',
    },
    caption: {
      fr: '💡 Le conseil de la semaine : pensez à vérifier vos équipements avant le changement de saison pour éviter les pannes imprévues. Une question ? Notre équipe locale est à votre écoute !',
      en: '💡 Tip of the week: a quick seasonal check helps prevent unexpected breakdowns and saves money long-term. Have a question? Our local team is happy to help!',
      es: '💡 Consejo de la semana: una revisión rápida antes del cambio de temporada evita averías imprevistas. ¿Tienes dudas? ¡Nuestro equipo local está aquí para ayudarte!',
    },
  },
  {
    id: 'before-after',
    channel: 'Instagram',
    title: {
      fr: 'Avant / Après intervention',
      en: 'Before & After spotlight',
      es: 'Antes y después del trabajo',
    },
    caption: {
      fr: '✨ Rien de tel qu’un résultat propre et durable ! Voici notre dernière réalisation réalisée avec soin pour un client du quartier.\n\n#TravailSoigné #ArtisanLocal #AvantAprès #Qualité',
      en: '✨ Nothing beats a clean, lasting finish! Here is a look at our latest job completed right in the neighborhood.\n\n#LocalPros #QualityWork #BeforeAndAfter #HomeService',
      es: '✨ ¡Nada como un acabado limpio y duradero! Así quedó nuestro último trabajo realizado para un cliente del barrio.\n\n#ServicioLocal #Calidad #AntesYDespués',
    },
  },
  {
    id: 'seasonal-offer',
    channel: 'Facebook',
    title: {
      fr: 'Offre / créneaux de la semaine',
      en: 'This week’s availability',
      es: 'Disponibilidad de esta semana',
    },
    caption: {
      fr: '📅 Il nous reste quelques créneaux cette semaine ! Besoin d’un devis clair ou d’une intervention rapide ? Envoyez-nous un message ou appelez-nous directement.',
      en: '📅 We still have a few openings left this week! Need a clear quote or quick visit? Send us a message or give us a quick call.',
      es: '📅 ¡Aún nos quedan algunos huecos esta semana! ¿Necesitas un presupuesto claro o una visita rápida? Escríbenos o llámanos directamente.',
    },
  },
  {
    id: 'team-intro',
    channel: 'Instagram',
    title: {
      fr: 'Coulisses & présentation équipe',
      en: 'Meet the local team',
      es: 'Conoce a nuestro equipo',
    },
    caption: {
      fr: '👋 Derrière chaque intervention, il y a une équipe passionnée qui prend soin de votre tranquillité. Merci à nos clients fidèles pour votre confiance au quotidien !\n\n#ÉquipeLocale #SavoirFaire #Confiance',
      en: '👋 Behind every visit is a friendly crew dedicated to getting the job done right the first time. Thank you to our loyal neighbors for your trust!\n\n#LocalTeam #TrustedService #Community',
      es: '👋 Detrás de cada visita hay un equipo cercano comprometido con hacer las cosas bien a la primera. ¡Gracias por vuestra confianza diaria!\n\n#EquipoLocal #Confianza',
    },
  },
  {
    id: 'review-highlight',
    channel: 'Google Post',
    title: {
      fr: 'Merci pour vos avis 5★',
      en: 'Thank you for 5★ reviews',
      es: 'Gracias por vuestras reseñas 5★',
    },
    caption: {
      fr: '⭐⭐⭐⭐⭐ Vos avis Google sont notre plus belle récompense ! Merci à chaque client qui prend 30 secondes pour partager son expérience avec notre équipe.',
      en: '⭐⭐⭐⭐⭐ Your Google reviews mean the world to us! Thank you to everyone who takes 30 seconds to share your experience with our team.',
      es: '⭐⭐⭐⭐⭐ ¡Vuestras reseñas en Google son nuestra mejor recompensa! Gracias a cada cliente que dedica 30 segundos a compartir su experiencia.',
    },
  },
  {
    id: 'sms-reminder',
    channel: 'SMS Promo',
    title: {
      fr: 'Rappel express clients fidèles',
      en: 'Quick VIP client check-in',
      es: 'Recordatorio rápido clientes VIP',
    },
    caption: {
      fr: 'Bonjour ! Des créneaux viennent de s’ouvrir cette semaine chez nous. Répondez OUI ou appelez-nous si vous souhaitez réserver votre visite ou un entretien.',
      en: 'Hi! A few priority slots just opened up this week. Reply YES or give us a call if you’d like to book your next visit or check-up.',
      es: '¡Hola! Acaban de liberarse algunos huecos prioritarios esta semana. Responde SÍ o llámanos si quieres reservar tu próxima visita.',
    },
  },
];

const COPY = {
  fr: {
    eyebrow: 'Service n° 24 · Réseaux sociaux',
    title: 'Planificateur social',
    subtitle:
      'Organisez vos Google Posts, Instagram, Facebook, e-mails et SMS sur un calendrier mensuel clair. Tous les posts créés ici ou depuis « Avis 5★ → Post social » sont synchronisés.',
    transparencyNote:
      'Votre calendrier est sauvegardé en temps réel dans votre CRM. La publication automatique sur Google, Instagram ou Facebook s’activera une fois vos comptes officiels connectés.',
    newPostBtn: 'Planifier un post',
    openReviewSocialBtn: 'Créer depuis un avis 5★',
    kpiMonth: 'Posts ce mois',
    kpiMonthSub: 'Sur le mois affiché',
    kpiDrafts: 'Brouillons',
    kpiDraftsSub: 'À relire / valider',
    kpiScheduled: 'Programmés',
    kpiScheduledSub: 'Prêts à publier',
    kpiPublished: 'Publiés',
    kpiPublishedSub: 'Historique actif',
    tabCalendar: 'Calendrier',
    tabList: 'Liste & filtres',
    tabIdeas: 'Idées rapides',
    todayBtn: 'Aujourd’hui',
    weekdays: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    addOnDayTitle: 'Ajouter un post ce jour',
    searchPlaceholder: 'Rechercher un titre ou une légende…',
    allChannels: 'Tous les canaux',
    allStatuses: 'Tous les statuts',
    statusDraft: 'Brouillon',
    statusScheduled: 'Programmé',
    statusPublished: 'Publié',
    copyBtn: 'Copier',
    copiedBtn: 'Copié !',
    duplicateBtn: 'Dupliquer +7 j',
    editBtn: 'Modifier',
    deleteBtn: 'Supprimer',
    confirmDeleteBtn: 'Confirmer',
    cancelBtn: 'Annuler',
    emptyList: 'Aucune publication trouvée avec ces filtres.',
    ideasIntro: 'Gagnez du temps : choisissez une idée prête à adapter et planifiez-la en un clic.',
    useIdeaBtn: 'Utiliser cette idée',
    modalNewTitle: 'Planifier une publication',
    modalEditTitle: 'Modifier la publication',
    modalSubtitle: 'Choisissez le canal, la date et rédigez votre texte prêt à copier ou publier.',
    titleLabel: 'Titre interne',
    titlePlaceholder: 'ex. Promo printemps Google Post',
    channelLabel: 'Canal',
    dateLabel: 'Date prévue',
    statusLabel: 'Statut',
    captionLabel: 'Légende / message',
    captionPlaceholder: 'Écrivez votre publication…',
    saveBtn: 'Enregistrer',
    savingBtn: 'Enregistrement…',
    errorRequired: 'Veuillez renseigner un titre et une date.',
  },
  en: {
    eyebrow: 'Service #24 · Social Media',
    title: 'Social Planner',
    subtitle:
      'Organize Google Posts, Instagram, Facebook, Email, and SMS updates on a clean monthly calendar. Posts created here or from "5★ Review → Social Post" stay in sync.',
    transparencyNote:
      'Your calendar saves live in your CRM. Automatic publishing to Google, Instagram, or Facebook activates once official accounts are connected.',
    newPostBtn: 'Schedule post',
    openReviewSocialBtn: 'Create from 5★ review',
    kpiMonth: 'Posts this month',
    kpiMonthSub: 'For displayed month',
    kpiDrafts: 'Drafts',
    kpiDraftsSub: 'Waiting for review',
    kpiScheduled: 'Scheduled',
    kpiScheduledSub: 'Ready to post',
    kpiPublished: 'Published',
    kpiPublishedSub: 'Completed posts',
    tabCalendar: 'Calendar',
    tabList: 'List & filters',
    tabIdeas: 'Quick ideas',
    todayBtn: 'Today',
    weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    addOnDayTitle: 'Add post on this day',
    searchPlaceholder: 'Search title or caption…',
    allChannels: 'All channels',
    allStatuses: 'All statuses',
    statusDraft: 'Draft',
    statusScheduled: 'Scheduled',
    statusPublished: 'Published',
    copyBtn: 'Copy',
    copiedBtn: 'Copied!',
    duplicateBtn: 'Duplicate +7d',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    confirmDeleteBtn: 'Confirm',
    cancelBtn: 'Cancel',
    emptyList: 'No posts match these filters.',
    ideasIntro: 'Save time: pick a ready-to-customize idea and schedule it in one click.',
    useIdeaBtn: 'Use this idea',
    modalNewTitle: 'Schedule a post',
    modalEditTitle: 'Edit post',
    modalSubtitle: 'Pick your channel, date, and write your copy ready to publish.',
    titleLabel: 'Post title',
    titlePlaceholder: 'e.g. Spring Google Post special',
    channelLabel: 'Channel',
    dateLabel: 'Scheduled date',
    statusLabel: 'Status',
    captionLabel: 'Caption / message',
    captionPlaceholder: 'Write your post copy…',
    saveBtn: 'Save post',
    savingBtn: 'Saving…',
    errorRequired: 'Please enter a title and date.',
  },
  es: {
    eyebrow: 'Servicio n° 24 · Redes sociales',
    title: 'Planificador social',
    subtitle:
      'Organiza Google Posts, Instagram, Facebook, correo y SMS en un calendario mensual claro. Todo lo creado aquí o desde "Reseña 5★ → Post social" se sincroniza.',
    transparencyNote:
      'Tu calendario se guarda en vivo en tu CRM. La publicación automática en Google, Instagram o Facebook se activará al vincular tus cuentas oficiales.',
    newPostBtn: 'Programar post',
    openReviewSocialBtn: 'Crear desde reseña 5★',
    kpiMonth: 'Posts este mes',
    kpiMonthSub: 'En el mes mostrado',
    kpiDrafts: 'Borradores',
    kpiDraftsSub: 'Por revisar',
    kpiScheduled: 'Programados',
    kpiScheduledSub: 'Listos para publicar',
    kpiPublished: 'Publicados',
    kpiPublishedSub: 'Historial activo',
    tabCalendar: 'Calendario',
    tabList: 'Lista y filtros',
    tabIdeas: 'Ideas rápidas',
    todayBtn: 'Hoy',
    weekdays: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
    addOnDayTitle: 'Añadir post este día',
    searchPlaceholder: 'Buscar título o texto…',
    allChannels: 'Todos los canales',
    allStatuses: 'Todos los estados',
    statusDraft: 'Borrador',
    statusScheduled: 'Programado',
    statusPublished: 'Publicado',
    copyBtn: 'Copiar',
    copiedBtn: '¡Copiado!',
    duplicateBtn: 'Duplicar +7 d',
    editBtn: 'Editar',
    deleteBtn: 'Eliminar',
    confirmDeleteBtn: 'Confirmar',
    cancelBtn: 'Cancelar',
    emptyList: 'No hay publicaciones con estos filtros.',
    ideasIntro: 'Ahorra tiempo: elige una idea lista para adaptar y prográmala en un clic.',
    useIdeaBtn: 'Usar esta idea',
    modalNewTitle: 'Programar publicación',
    modalEditTitle: 'Editar publicación',
    modalSubtitle: 'Elige canal, fecha y redacta tu mensaje listo para publicar.',
    titleLabel: 'Título',
    titlePlaceholder: 'ej. Oferta de temporada',
    channelLabel: 'Canal',
    dateLabel: 'Fecha prevista',
    statusLabel: 'Estado',
    captionLabel: 'Texto / mensaje',
    captionPlaceholder: 'Escribe tu publicación…',
    saveBtn: 'Guardar',
    savingBtn: 'Guardando…',
    errorRequired: 'Indica un título y una fecha.',
  },
};

function addDaysIso(isoDate: string, days: number): string {
  const base = new Date(`${isoDate || todayIsoDate()}T12:00:00`);
  if (Number.isNaN(base.getTime())) return todayIsoDate(days);
  base.setDate(base.getDate() + days);
  return base.toISOString().slice(0, 10);
}

function monthKey(year: number, monthIdx: number): string {
  return `${year}-${String(monthIdx + 1).padStart(2, '0')}`;
}

export function SocialPlannerView({
  lang,
  campaigns,
  onSaveCampaign,
  onDeleteCampaign,
  onNavigate,
}: SocialPlannerViewProps) {
  const c = COPY[lang] || COPY.fr;
  const now = new Date();
  const [tab, setTab] = useState<'calendar' | 'list' | 'ideas'>('calendar');
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());

  // Filters
  const [search, setSearch] = useState('');
  const [channelFilter, setChannelFilter] = useState<'all' | CampaignChannel>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | CampaignStatus>('all');

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [channel, setChannel] = useState<CampaignChannel>('Google Post');
  const [scheduledDate, setScheduledDate] = useState(todayIsoDate(1));
  const [status, setStatus] = useState<CampaignStatus>('Scheduled');
  const [caption, setCaption] = useState('');
  const [saving, setSaving] = useState(false);
  const [formErr, setFormErr] = useState('');

  // Inline feedback
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const todayStr = todayIsoDate();
  const currentMonthPrefix = monthKey(viewYear, viewMonth);

  const monthLabel = useMemo(() => {
    const locale = lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'en-US';
    return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(
      new Date(viewYear, viewMonth, 1),
    );
  }, [lang, viewYear, viewMonth]);

  // Monday-first monthly calendar grid cells
  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Mon=0 ... Sun=6
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ iso: string | null; day: number | null }> = [];
    for (let i = 0; i < startOffset; i += 1) {
      cells.push({ iso: null, day: null });
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      cells.push({
        iso: `${currentMonthPrefix}-${String(d).padStart(2, '0')}`,
        day: d,
      });
    }
    while (cells.length % 7 !== 0) {
      cells.push({ iso: null, day: null });
    }
    return cells;
  }, [viewYear, viewMonth, currentMonthPrefix]);

  const byDate = useMemo(() => {
    const map = new Map<string, CrmCampaign[]>();
    for (const camp of campaigns) {
      const key = (camp.scheduledDate || '').slice(0, 10);
      if (!key) continue;
      const list = map.get(key) || [];
      list.push(camp);
      map.set(key, list);
    }
    return map;
  }, [campaigns]);

  const postsThisMonth = campaigns.filter((x) =>
    (x.scheduledDate || '').startsWith(currentMonthPrefix),
  ).length;
  const draftsCount = campaigns.filter((x) => x.status === 'Draft').length;
  const scheduledCount = campaigns.filter((x) => x.status === 'Scheduled').length;
  const publishedCount = campaigns.filter((x) => x.status === 'Published').length;

  const filteredList = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...campaigns]
      .sort((a, b) => (a.scheduledDate || '').localeCompare(b.scheduledDate || ''))
      .filter((item) => {
        if (channelFilter !== 'all' && item.channel !== channelFilter) return false;
        if (statusFilter !== 'all' && item.status !== statusFilter) return false;
        if (q && !`${item.title} ${item.caption} ${item.channel}`.toLowerCase().includes(q)) {
          return false;
        }
        return true;
      });
  }, [campaigns, search, channelFilter, statusFilter]);

  const statusLabel = (s: CampaignStatus) =>
    s === 'Draft' ? c.statusDraft : s === 'Scheduled' ? c.statusScheduled : c.statusPublished;

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const openNewModal = (presetDate = todayIsoDate(1), preset?: PostIdea) => {
    setEditingId(null);
    setTitle(preset ? preset.title[lang] : '');
    setChannel(preset ? preset.channel : 'Google Post');
    setScheduledDate(presetDate);
    setStatus('Scheduled');
    setCaption(preset ? preset.caption[lang] : '');
    setFormErr('');
    setModalOpen(true);
  };

  const openEditModal = (camp: CrmCampaign) => {
    setEditingId(camp.id);
    setTitle(camp.title);
    setChannel(camp.channel);
    setScheduledDate(camp.scheduledDate || todayIsoDate());
    setStatus(camp.status);
    setCaption(camp.caption);
    setFormErr('');
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !scheduledDate.trim()) {
      setFormErr(c.errorRequired);
      return;
    }
    setSaving(true);
    setFormErr('');
    try {
      await onSaveCampaign(
        {
          title: title.trim().slice(0, 120),
          channel,
          scheduledDate,
          status,
          caption: caption.trim().slice(0, CRM_LIMITS.caption),
        },
        editingId || undefined,
      );
      setModalOpen(false);
    } catch (err) {
      setFormErr(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleDuplicate = async (camp: CrmCampaign) => {
    await onSaveCampaign({
      title: `${camp.title} (${lang === 'fr' ? 'copie' : lang === 'es' ? 'copia' : 'copy'})`.slice(
        0,
        120,
      ),
      channel: camp.channel,
      scheduledDate: addDaysIso(camp.scheduledDate, 7),
      status: 'Draft',
      caption: camp.caption,
    });
  };

  const handleCopy = async (camp: CrmCampaign) => {
    try {
      await navigator.clipboard.writeText(camp.caption || camp.title);
      setCopiedId(camp.id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard blocked
    }
  };

  const handleStatusChange = async (camp: CrmCampaign, nextStatus: CampaignStatus) => {
    await onSaveCampaign(
      {
        title: camp.title,
        channel: camp.channel,
        scheduledDate: camp.scheduledDate,
        status: nextStatus,
        caption: camp.caption,
      },
      camp.id,
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#16B8A6]">
            {c.eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D] dark:text-white mt-1">
            {c.title}
          </h2>
          <p className="text-sm text-[#475569] dark:text-slate-300 mt-1 max-w-2xl">
            {c.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('review-to-social')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-3.5 py-2.5 text-sm font-semibold text-[#14213D] dark:text-white hover:bg-[#F4F7FB] dark:hover:bg-slate-800"
          >
            <Share2 className="h-4 w-4 text-[#16B8A6]" />
            {c.openReviewSocialBtn}
          </button>
          <button
            type="button"
            onClick={() => openNewModal()}
            className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#139E8F]"
          >
            <Plus className="h-4 w-4" />
            {c.newPostBtn}
          </button>
        </div>
      </div>

      {/* Transparency banner */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#16B8A6]/30 bg-[#16B8A6]/5 px-4 py-3 text-sm text-[#14213D] dark:text-slate-200">
        <Info className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
        <p>{c.transparencyNote}</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <KpiStat label={c.kpiMonth} value={postsThisMonth} sub={c.kpiMonthSub} />
        <KpiStat label={c.kpiDrafts} value={draftsCount} sub={c.kpiDraftsSub} />
        <KpiStat label={c.kpiScheduled} value={scheduledCount} sub={c.kpiScheduledSub} />
        <KpiStat label={c.kpiPublished} value={publishedCount} sub={c.kpiPublishedSub} />
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E5EAF1] dark:border-slate-800 pb-3">
        {[
          { id: 'calendar' as const, label: c.tabCalendar, icon: CalendarDays },
          { id: 'list' as const, label: `${c.tabList} (${campaigns.length})`, icon: List },
          { id: 'ideas' as const, label: c.tabIdeas, icon: Lightbulb },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                active
                  ? 'bg-[#14213D] text-white dark:bg-[#16B8A6] dark:text-[#0B1220]'
                  : 'text-[#475569] dark:text-slate-300 hover:bg-[#F4F7FB] dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: MONTHLY CALENDAR */}
      {tab === 'calendar' && (
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#14213D] dark:text-white capitalize">
              {monthLabel}
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrevMonth}
                className="rounded-lg border border-[#E5EAF1] dark:border-slate-700 p-2 text-[#475569] dark:text-slate-300 hover:bg-[#F4F7FB] dark:hover:bg-slate-800"
                aria-label="Previous month"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewYear(now.getFullYear());
                  setViewMonth(now.getMonth());
                }}
                className="rounded-lg border border-[#E5EAF1] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-white hover:bg-[#F4F7FB] dark:hover:bg-slate-800"
              >
                {c.todayBtn}
              </button>
              <button
                type="button"
                onClick={goNextMonth}
                className="rounded-lg border border-[#E5EAF1] dark:border-slate-700 p-2 text-[#475569] dark:text-slate-300 hover:bg-[#F4F7FB] dark:hover:bg-slate-800"
                aria-label="Next month"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[640px] space-y-1.5">
              <div className="grid grid-cols-7 gap-1.5">
                {c.weekdays.map((wd) => (
                  <div
                    key={wd}
                    className="text-center text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 py-1"
                  >
                    {wd}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {calendarCells.map((cell, idx) => {
                  if (!cell.iso || !cell.day) {
                    return (
                      <div
                        key={`empty-${idx}`}
                        className="min-h-[96px] rounded-xl bg-[#F8FAFC] dark:bg-slate-900/40"
                      />
                    );
                  }
                  const dayPosts = byDate.get(cell.iso) || [];
                  const isToday = cell.iso === todayStr;
                  return (
                    <div
                      key={cell.iso}
                      className={`min-h-[96px] rounded-xl border p-2 flex flex-col gap-1 transition-colors ${
                        isToday
                          ? 'border-[#16B8A6] bg-[#16B8A6]/5'
                          : 'border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-bold ${
                            isToday ? 'text-[#0F766E] dark:text-[#2DD4BF]' : 'text-[#334155] dark:text-slate-300'
                          }`}
                        >
                          {cell.day}
                        </span>
                        <button
                          type="button"
                          onClick={() => openNewModal(cell.iso!)}
                          title={c.addOnDayTitle}
                          className="rounded p-0.5 text-slate-400 hover:bg-[#16B8A6]/15 hover:text-[#16B8A6]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="space-y-1">
                        {dayPosts.map((post) => (
                          <button
                            key={post.id}
                            type="button"
                            onClick={() => openEditModal(post)}
                            className={`w-full text-left rounded-md px-1.5 py-1 text-[10px] font-semibold truncate transition-opacity hover:opacity-85 ${CHANNEL_BADGE[post.channel]}`}
                          >
                            {CHANNEL_SHORT[post.channel]} · {post.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: LIST & FILTERS */}
      {tab === 'list' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={c.searchPlaceholder}
                className={`${crmInputClass} pl-9`}
              />
            </div>
            <select
              value={channelFilter}
              onChange={(e) => setChannelFilter(e.target.value as 'all' | CampaignChannel)}
              className={`${crmInputClass} sm:w-44`}
            >
              <option value="all">{c.allChannels}</option>
              {CAMPAIGN_CHANNELS.map((ch) => (
                <option key={ch} value={ch}>
                  {ch}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | CampaignStatus)}
              className={`${crmInputClass} sm:w-44`}
            >
              <option value="all">{c.allStatuses}</option>
              {CAMPAIGN_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {statusLabel(st)}
                </option>
              ))}
            </select>
          </div>

          {filteredList.length === 0 ? (
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-8 text-center text-sm text-[#64748B] dark:text-slate-400">
              {c.emptyList}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredList.map((post) => (
                <div
                  key={post.id}
                  className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="font-display font-bold text-[#14213D] dark:text-white truncate">
                          {post.title}
                        </h4>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${CHANNEL_BADGE[post.channel]}`}>
                            {post.channel}
                          </span>
                          <span className="text-xs text-[#64748B] dark:text-slate-400">
                            {post.scheduledDate}
                          </span>
                        </div>
                      </div>
                      <select
                        value={post.status}
                        onChange={(e) =>
                          void handleStatusChange(post, e.target.value as CampaignStatus)
                        }
                        className="rounded-lg border border-[#E5EAF1] dark:border-slate-700 bg-transparent px-2 py-1 text-xs font-semibold text-[#14213D] dark:text-slate-200 shrink-0"
                      >
                        {CAMPAIGN_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {statusLabel(st)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <p className="text-sm text-[#334155] dark:text-slate-300 whitespace-pre-line">
                      {post.caption}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E5EAF1] dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => void handleCopy(post)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#334155] dark:text-slate-200"
                    >
                      {copiedId === post.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedId === post.id ? c.copiedBtn : c.copyBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDuplicate(post)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#334155] dark:text-slate-200"
                    >
                      <Files className="h-3.5 w-3.5" />
                      {c.duplicateBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditModal(post)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#475569] dark:text-slate-300 ml-auto"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      {c.editBtn}
                    </button>
                    {deleteConfirmId === post.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            void onDeleteCampaign(post.id);
                            setDeleteConfirmId(null);
                          }}
                          className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white"
                        >
                          {c.confirmDeleteBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(null)}
                          className="rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2 py-1.5 text-xs text-[#475569] dark:text-slate-300"
                        >
                          {c.cancelBtn}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmId(post.id)}
                        className="inline-flex items-center rounded-lg border border-rose-200 dark:border-rose-900/60 p-1.5 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                        aria-label={c.deleteBtn}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: QUICK IDEAS */}
      {tab === 'ideas' && (
        <div className="space-y-4">
          <p className="text-sm text-[#475569] dark:text-slate-300">{c.ideasIntro}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {POST_IDEAS.map((idea) => (
              <div
                key={idea.id}
                className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold ${CHANNEL_BADGE[idea.channel]}`}>
                    {idea.channel}
                  </span>
                  <h4 className="font-display font-bold text-[#14213D] dark:text-white">
                    {idea.title[lang]}
                  </h4>
                  <p className="text-sm text-[#475569] dark:text-slate-300 whitespace-pre-line">
                    {idea.caption[lang]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openNewModal(todayIsoDate(2), idea)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-3.5 py-2 text-xs font-semibold text-white dark:text-[#0B1220] hover:opacity-95"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {c.useIdeaBtn}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Composer Modal */}
      <CrmModal
        open={modalOpen}
        title={editingId ? c.modalEditTitle : c.modalNewTitle}
        subtitle={c.modalSubtitle}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
          <div>
            <label className={crmLabelClass}>{c.titleLabel}</label>
            <input
              type="text"
              required
              maxLength={120}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={c.titlePlaceholder}
              className={crmInputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className={crmLabelClass}>{c.channelLabel}</label>
              <select
                value={channel}
                onChange={(e) => setChannel(e.target.value as CampaignChannel)}
                className={crmInputClass}
              >
                {CAMPAIGN_CHANNELS.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>{c.dateLabel}</label>
              <input
                type="date"
                required
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className={crmInputClass}
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.statusLabel}</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as CampaignStatus)}
                className={crmInputClass}
              >
                {CAMPAIGN_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {statusLabel(st)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className={`${crmLabelClass} mb-0`}>{c.captionLabel}</label>
              <span className="text-[11px] text-[#64748B] dark:text-slate-400">
                {caption.length}/{CRM_LIMITS.caption}
              </span>
            </div>
            <textarea
              rows={5}
              maxLength={CRM_LIMITS.caption}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder={c.captionPlaceholder}
              className={crmInputClass}
            />
          </div>

          {formErr && <p className="text-xs text-rose-600 dark:text-rose-400">{formErr}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-4 py-2 text-sm font-semibold text-[#475569] dark:text-slate-300"
            >
              {c.cancelBtn}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#139E8F] disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {saving ? c.savingBtn : c.saveBtn}
            </button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}
