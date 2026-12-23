import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  Share2,
  Star,
  Download,
  Copy,
  Check,
  ImagePlus,
  Trash2,
  Calendar,
  Info,
  Loader2,
  Sparkles,
  FileText,
  Upload,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmCampaign,
  type CrmReputationEntry,
  type CrmReviewRequest,
  type CrmSettings,
  type CampaignChannel,
  type CampaignStatus,
  CRM_LIMITS,
  todayIsoDate,
} from '../../types/crm';
import { KpiStat, crmInputClass, crmLabelClass } from './CrmShared';

interface ReviewToSocialViewProps {
  lang: Lang;
  reputationEntries: CrmReputationEntry[];
  reviewRequests: CrmReviewRequest[];
  campaigns: CrmCampaign[];
  settings: CrmSettings;
  onSaveCampaign: (
    input: Omit<CrmCampaign, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmCampaign>;
  onDeleteCampaign: (id: string) => Promise<void>;
}

type PostFormat = 'square' | 'story';
type PostThemeId = 'navy_teal' | 'clean_light' | 'warm_gold' | 'slate_dark';
type CaptionStyle = 'grateful' | 'proof' | 'cta';

interface ThemePalette {
  id: PostThemeId;
  bgStart: string;
  bgEnd: string;
  text: string;
  muted: string;
  accent: string;
  cardBg: string;
  star: string;
  label: { fr: string; en: string; es: string };
}

const POST_THEMES: ThemePalette[] = [
  {
    id: 'navy_teal',
    bgStart: '#0F1C36',
    bgEnd: '#142E4C',
    text: '#FFFFFF',
    muted: '#94A3B8',
    accent: '#16B8A6',
    cardBg: 'rgba(255,255,255,0.08)',
    star: '#FBBF24',
    label: { fr: 'Marine & Émeraude', en: 'Navy & Teal', es: 'Marino y Turquesa' },
  },
  {
    id: 'clean_light',
    bgStart: '#FFFFFF',
    bgEnd: '#F1F5F9',
    text: '#14213D',
    muted: '#64748B',
    accent: '#16B8A6',
    cardBg: '#FFFFFF',
    star: '#F59E0B',
    label: { fr: 'Blanc Épuré', en: 'Clean Light', es: 'Blanco Limpio' },
  },
  {
    id: 'warm_gold',
    bgStart: '#FFFBEB',
    bgEnd: '#FEF3C7',
    text: '#451A03',
    muted: '#92400E',
    accent: '#D97706',
    cardBg: 'rgba(255,255,255,0.75)',
    star: '#D97706',
    label: { fr: 'Solaire Ambre', en: 'Warm Amber', es: 'Ámbar Cálido' },
  },
  {
    id: 'slate_dark',
    bgStart: '#0B1120',
    bgEnd: '#1E293B',
    text: '#F8FAFC',
    muted: '#CBD5E1',
    accent: '#38BDF8',
    cardBg: 'rgba(255,255,255,0.06)',
    star: '#FBBF24',
    label: { fr: 'Ardoise Moderne', en: 'Modern Slate', es: 'Pizarra Moderna' },
  },
];

const COPY = {
  fr: {
    eyebrow: 'Service n° 22 · Réseaux sociaux',
    title: 'Avis 5★ → Post social',
    subtitle:
      'Transformez vos meilleurs avis clients en visuels élégants prêts à télécharger en PNG HD et en légendes enregistrées dans votre planning Réseaux sociaux.',
    transparencyNote:
      'Votre logo reste uniquement sur votre appareil pour générer le visuel HD (jamais stocké sur le serveur). La publication automatique sur Instagram, Facebook ou Google s’activera lorsque les comptes officiels seront connectés.',
    kpiFiveStar: 'Avis 5★ prêts',
    kpiFiveStarSub: 'Multi-plateformes',
    kpiFourPlus: 'Avis 4–5★',
    kpiFourPlusSub: 'Sélection complète',
    kpiDrafts: 'Brouillons sociaux',
    kpiDraftsSub: 'Dans le planning CRM',
    kpiScheduled: 'Programmés / publiés',
    kpiScheduledSub: 'Campagnes sociales',
    tabStudio: 'Studio visuel',
    tabLibrary: 'Mes posts enregistrés',
    filterFive: '5★ uniquement',
    filterFourPlus: '4–5★',
    sourceLabel: 'Avis à mettre en avant',
    customSource: 'Saisie libre (écrire une citation)',
    noReviewsHint: 'Aucun avis avec ce filtre pour l’instant. Vous pouvez saisir une citation libre.',
    headlineLabel: 'Accroche en haut du visuel',
    defaultHeadline: 'MERCI POUR VOTRE CONFIANCE',
    quoteLabel: 'Citation client',
    quotePlaceholder: 'Intervention rapide, équipe souriante et travail impeccable. Je recommande vivement !',
    authorLabel: 'Nom affiché (ex. Sophie M.)',
    authorPlaceholder: 'Sophie M.',
    sourceBadgeLabel: 'Badge plateforme',
    ctaLabel: 'Pied de carte (téléphone / site)',
    formatLabel: 'Format du visuel',
    formatSquare: 'Carré 1:1 (Feed)',
    formatStory: 'Vertical 9:16 (Story)',
    themeLabel: 'Thème de couleur',
    logoLabel: 'Logo (optionnel, local uniquement)',
    uploadLogoBtn: 'Choisir un logo',
    removeLogoBtn: 'Retirer',
    showStars: 'Afficher les étoiles',
    showBusiness: 'Afficher le nom de l’entreprise',
    downloadPngBtn: 'Télécharger le PNG HD',
    downloadingBtn: 'Génération PNG…',
    captionSection: 'Légende & sauvegarde CRM',
    channelLabel: 'Canal cible',
    captionStyleLabel: 'Style de légende',
    captionStyles: {
      grateful: 'Remerciement chaleureux',
      proof: 'Preuve sociale',
      cta: 'Appel à l’action',
    } as Record<CaptionStyle, string>,
    regenerateCaptionBtn: 'Actualiser la légende',
    postTitleLabel: 'Titre dans le planning',
    scheduleDateLabel: 'Date prévue',
    statusLabel: 'Statut',
    statusDraft: 'Brouillon',
    statusScheduled: 'Programmé',
    statusPublished: 'Publié',
    captionLabel: 'Texte de la légende',
    copyCaptionBtn: 'Copier la légende',
    copiedBtn: 'Copié !',
    savePostBtn: 'Enregistrer dans le planning',
    savingBtn: 'Enregistrement…',
    savedOk: 'Post enregistré dans votre planning Réseaux sociaux !',
    saveError: 'Ajoutez un titre et une légende avant d’enregistrer.',
    emptyLibrary: 'Aucun post social enregistré pour l’instant.',
    filterAll: 'Tous',
    confirmDeleteBtn: 'Confirmer',
    cancelBtn: 'Annuler',
    previewHint: 'Aperçu fidèle · Export PNG 1080×1080 / 1080×1920',
  },
  en: {
    eyebrow: 'Service #22 · Social Media',
    title: '5★ Review → Social Post',
    subtitle:
      'Turn your best customer reviews into crisp, shareable PNG graphics and save ready-to-post captions right into your CRM social planner.',
    transparencyNote:
      'Your logo stays strictly on your device to render the HD PNG (never uploaded to the server). Automatic posting to Instagram, Facebook, or Google activates once official accounts are linked.',
    kpiFiveStar: '5★ Reviews Ready',
    kpiFiveStarSub: 'Multi-platform',
    kpiFourPlus: '4–5★ Reviews',
    kpiFourPlusSub: 'Full selection',
    kpiDrafts: 'Social Drafts',
    kpiDraftsSub: 'In CRM planner',
    kpiScheduled: 'Scheduled / Published',
    kpiScheduledSub: 'Social campaigns',
    tabStudio: 'Visual Studio',
    tabLibrary: 'Saved Posts',
    filterFive: '5★ only',
    filterFourPlus: '4–5★',
    sourceLabel: 'Featured review',
    customSource: 'Custom quote',
    noReviewsHint: 'No reviews match this filter yet. You can type a custom quote below.',
    headlineLabel: 'Top headline',
    defaultHeadline: 'THANK YOU FOR TRUSTING US',
    quoteLabel: 'Customer quote',
    quotePlaceholder: 'Fast service, friendly team, and spotless work. Highly recommended!',
    authorLabel: 'Display name (e.g. Sarah M.)',
    authorPlaceholder: 'Sarah M.',
    sourceBadgeLabel: 'Source badge',
    ctaLabel: 'Footer line (phone / website)',
    formatLabel: 'Visual format',
    formatSquare: 'Square 1:1 (Feed)',
    formatStory: 'Vertical 9:16 (Story)',
    themeLabel: 'Color theme',
    logoLabel: 'Logo (optional, local only)',
    uploadLogoBtn: 'Choose logo',
    removeLogoBtn: 'Remove',
    showStars: 'Show stars',
    showBusiness: 'Show business name',
    downloadPngBtn: 'Download HD PNG',
    downloadingBtn: 'Rendering PNG…',
    captionSection: 'Caption & CRM Save',
    channelLabel: 'Target channel',
    captionStyleLabel: 'Caption style',
    captionStyles: {
      grateful: 'Warm thank-you',
      proof: 'Social proof',
      cta: 'Call to action',
    } as Record<CaptionStyle, string>,
    regenerateCaptionBtn: 'Refresh caption',
    postTitleLabel: 'Planner title',
    scheduleDateLabel: 'Scheduled date',
    statusLabel: 'Status',
    statusDraft: 'Draft',
    statusScheduled: 'Scheduled',
    statusPublished: 'Published',
    captionLabel: 'Caption text',
    copyCaptionBtn: 'Copy caption',
    copiedBtn: 'Copied!',
    savePostBtn: 'Save to social planner',
    savingBtn: 'Saving…',
    savedOk: 'Post saved to your CRM social planner!',
    saveError: 'Please add a title and caption before saving.',
    emptyLibrary: 'No saved social posts yet.',
    filterAll: 'All',
    confirmDeleteBtn: 'Confirm',
    cancelBtn: 'Cancel',
    previewHint: 'Live preview · Exports 1080×1080 / 1080×1920 PNG',
  },
  es: {
    eyebrow: 'Servicio n° 22 · Redes sociales',
    title: 'Reseña 5★ → Post social',
    subtitle:
      'Convierte tus mejores reseñas en imágenes PNG HD listas para compartir y guarda tus textos en tu calendario social del CRM.',
    transparencyNote:
      'Tu logo permanece únicamente en tu dispositivo para generar el PNG HD (nunca se sube al servidor). La publicación automática se activará al conectar tus cuentas oficiales.',
    kpiFiveStar: 'Reseñas 5★',
    kpiFiveStarSub: 'Multiplataforma',
    kpiFourPlus: 'Reseñas 4–5★',
    kpiFourPlusSub: 'Selección completa',
    kpiDrafts: 'Borradores',
    kpiDraftsSub: 'En calendario CRM',
    kpiScheduled: 'Programados / publicados',
    kpiScheduledSub: 'Campañas sociales',
    tabStudio: 'Estudio visual',
    tabLibrary: 'Posts guardados',
    filterFive: 'Solo 5★',
    filterFourPlus: '4–5★',
    sourceLabel: 'Reseña destacada',
    customSource: 'Cita libre',
    noReviewsHint: 'Aún no hay reseñas en este filtro. Puedes escribir una cita libre.',
    headlineLabel: 'Titular superior',
    defaultHeadline: 'GRACIAS POR CONFIAR EN NOSOTROS',
    quoteLabel: 'Cita del cliente',
    quotePlaceholder: 'Servicio rápido, trato excelente y resultado impecable. ¡Muy recomendable!',
    authorLabel: 'Nombre mostrado (ej. Laura G.)',
    authorPlaceholder: 'Laura G.',
    sourceBadgeLabel: 'Etiqueta de origen',
    ctaLabel: 'Pie (teléfono / web)',
    formatLabel: 'Formato visual',
    formatSquare: 'Cuadrado 1:1 (Feed)',
    formatStory: 'Vertical 9:16 (Story)',
    themeLabel: 'Tema de color',
    logoLabel: 'Logo (opcional, solo local)',
    uploadLogoBtn: 'Elegir logo',
    removeLogoBtn: 'Quitar',
    showStars: 'Mostrar estrellas',
    showBusiness: 'Mostrar nombre de empresa',
    downloadPngBtn: 'Descargar PNG HD',
    downloadingBtn: 'Generando PNG…',
    captionSection: 'Texto y guardado CRM',
    channelLabel: 'Canal destino',
    captionStyleLabel: 'Estilo del texto',
    captionStyles: {
      grateful: 'Agradecimiento cálido',
      proof: 'Prueba social',
      cta: 'Llamada a la acción',
    } as Record<CaptionStyle, string>,
    regenerateCaptionBtn: 'Actualizar texto',
    postTitleLabel: 'Título en calendario',
    scheduleDateLabel: 'Fecha prevista',
    statusLabel: 'Estado',
    statusDraft: 'Borrador',
    statusScheduled: 'Programado',
    statusPublished: 'Publicado',
    captionLabel: 'Texto del post',
    copyCaptionBtn: 'Copiar texto',
    copiedBtn: '¡Copiado!',
    savePostBtn: 'Guardar en calendario',
    savingBtn: 'Guardando…',
    savedOk: '¡Post guardado en tu calendario social del CRM!',
    saveError: 'Añade un título y un texto antes de guardar.',
    emptyLibrary: 'Aún no hay posts guardados.',
    filterAll: 'Todos',
    confirmDeleteBtn: 'Confirmar',
    cancelBtn: 'Cancelar',
    previewHint: 'Vista previa · Exporta PNG 1080×1080 / 1080×1920',
  },
};

function shortenAuthor(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return parts[0] || '';
  return `${parts[0]} ${parts[parts.length - 1].charAt(0).toUpperCase()}.`;
}

function buildCaption(params: {
  lang: Lang;
  quote: string;
  author: string;
  rating: number;
  sourceBadge: string;
  companyName: string;
  phone: string;
  channel: CampaignChannel;
  style: CaptionStyle;
}): string {
  const { lang, quote, author, rating, sourceBadge, companyName, phone, channel, style } = params;
  const biz = companyName.trim() || (lang === 'fr' ? 'notre équipe' : 'our team');
  const snippet = quote.trim().slice(0, 260);
  const stars = '★'.repeat(Math.max(1, Math.min(5, rating)));
  const tags =
    channel === 'Instagram' || channel === 'Facebook'
      ? lang === 'fr'
        ? '\n\n#AvisClient #Confiance #ServiceLocal #SatisfactionClient'
        : lang === 'es'
          ? '\n\n#ReseñaCliente #Confianza #ServicioLocal #Calidad'
          : '\n\n#CustomerReview #5Stars #LocalBusiness #TrustedService'
      : '';
  const contactLine = phone.trim()
    ? lang === 'fr'
      ? `\n📞 Besoin d’un coup de main ? Appelez-nous au ${phone}.`
      : lang === 'es'
        ? `\n📞 ¿Necesitas ayuda? Llámanos al ${phone}.`
        : `\n📞 Need a hand? Call us at ${phone}.`
    : '';

  let raw = '';
  if (lang === 'en') {
    if (style === 'proof') {
      raw = `${stars} Rated on ${sourceBadge}!\n\n“${snippet}”\n— ${author}\n\nThank you for trusting ${biz}.${contactLine}${tags}`;
    } else if (style === 'cta') {
      raw = `What our customers say about ${biz} ${stars}\n\n“${snippet}” — ${author}${contactLine}${tags}`;
    } else {
      raw = `Reading reviews like this makes our whole day! ${stars}\n\n“${snippet}”\n— ${author} (${sourceBadge})\n\nThank you so much for your trust in ${biz}!${tags}`;
    }
  } else if (lang === 'es') {
    if (style === 'proof') {
      raw = `${stars} ¡Reseña verificada en ${sourceBadge}!\n\n“${snippet}”\n— ${author}\n\nGracias por confiar en ${biz}.${contactLine}${tags}`;
    } else if (style === 'cta') {
      raw = `Lo que dicen nuestros clientes de ${biz} ${stars}\n\n“${snippet}” — ${author}${contactLine}${tags}`;
    } else {
      raw = `¡Leer comentarios así nos llena de energía! ${stars}\n\n“${snippet}”\n— ${author} (${sourceBadge})\n\n¡Muchas gracias por confiar en ${biz}!${tags}`;
    }
  } else {
    if (style === 'proof') {
      raw = `${stars} Avis publié sur ${sourceBadge} !\n\n« ${snippet} »\n— ${author}\n\nMerci pour votre confiance envers ${biz}.${contactLine}${tags}`;
    } else if (style === 'cta') {
      raw = `Ce que nos clients disent de ${biz} ${stars}\n\n« ${snippet} » — ${author}${contactLine}${tags}`;
    } else {
      raw = `Un immense merci pour ce retour qui fait plaisir à toute l’équipe ! ${stars}\n\n« ${snippet} »\n— ${author} (${sourceBadge})\n\nEncore merci pour votre confiance envers ${biz} !${tags}`;
    }
  }

  return raw.slice(0, CRM_LIMITS.caption);
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    const remainingIdx = words.indexOf(current.split(' ')[0]);
    const rest = current;
    if (lines.length === maxLines - 1 && remainingIdx >= 0) {
      let truncated = rest;
      while (ctx.measureText(`${truncated}…`).width > maxWidth && truncated.length > 10) {
        truncated = truncated.slice(0, -1).trimEnd();
      }
      lines.push(truncated.length < text.length && words.length > 1 ? truncated : rest);
    } else {
      lines.push(rest);
    }
  }
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

interface UnifiedReviewItem {
  id: string;
  author: string;
  rating: number;
  comment: string;
  sourceBadge: string;
}

export function ReviewToSocialView({
  lang,
  reputationEntries,
  reviewRequests,
  campaigns,
  settings,
  onSaveCampaign,
  onDeleteCampaign,
}: ReviewToSocialViewProps) {
  const c = COPY[lang] || COPY.fr;
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [tab, setTab] = useState<'studio' | 'library'>('studio');
  const [minStars, setMinStars] = useState<4 | 5>(5);

  const eligibleReviews = useMemo<UnifiedReviewItem[]>(() => {
    const items: UnifiedReviewItem[] = [];
    for (const entry of reputationEntries) {
      if (entry.rating >= minStars && entry.comment.trim()) {
        items.push({
          id: `rep:${entry.id}`,
          author: shortenAuthor(entry.authorName),
          rating: entry.rating,
          comment: entry.comment.trim(),
          sourceBadge: entry.platform.charAt(0).toUpperCase() + entry.platform.slice(1),
        });
      }
    }
    for (const req of reviewRequests) {
      const r = req.rating || 0;
      const text = (req.notes || '').trim();
      if (r >= minStars && text) {
        items.push({
          id: `rev:${req.id}`,
          author: shortenAuthor(req.customerName || 'Client'),
          rating: r,
          comment: text,
          sourceBadge: 'Google',
        });
      }
    }
    return items;
  }, [reputationEntries, reviewRequests, minStars]);

  const fiveStarCount = useMemo(() => {
    const rep5 = reputationEntries.filter((e) => e.rating === 5 && e.comment.trim()).length;
    const rev5 = reviewRequests.filter((r) => (r.rating || 0) === 5 && (r.notes || '').trim()).length;
    return rep5 + rev5;
  }, [reputationEntries, reviewRequests]);

  const fourPlusCount = useMemo(() => {
    const rep4 = reputationEntries.filter((e) => e.rating >= 4 && e.comment.trim()).length;
    const rev4 = reviewRequests.filter((r) => (r.rating || 0) >= 4 && (r.notes || '').trim()).length;
    return rep4 + rev4;
  }, [reputationEntries, reviewRequests]);

  const initialPick = eligibleReviews[0] || null;
  const [selectedSourceId, setSelectedSourceId] = useState<string>(initialPick?.id || '');
  const [headline, setHeadline] = useState<string>(c.defaultHeadline);
  const [quote, setQuote] = useState<string>(initialPick?.comment || c.quotePlaceholder);
  const [author, setAuthor] = useState<string>(initialPick?.author || c.authorPlaceholder);
  const [rating, setRating] = useState<number>(initialPick?.rating || 5);
  const [sourceBadge, setSourceBadge] = useState<string>(initialPick?.sourceBadge || 'Google');
  const [ctaLine, setCtaLine] = useState<string>(settings.phone || settings.email || '');
  const [format, setFormat] = useState<PostFormat>('square');
  const [themeId, setThemeId] = useState<PostThemeId>('navy_teal');
  const [logoDataUrl, setLogoDataUrl] = useState<string>('');
  const [showStars, setShowStars] = useState<boolean>(true);
  const [showBusiness, setShowBusiness] = useState<boolean>(true);

  const [channel, setChannel] = useState<CampaignChannel>('Instagram');
  const [captionStyle, setCaptionStyle] = useState<CaptionStyle>('grateful');
  const [postTitle, setPostTitle] = useState<string>(
    initialPick ? `Avis ${initialPick.rating}★ — ${initialPick.author}` : 'Avis 5★ client',
  );
  const [scheduledDate, setScheduledDate] = useState<string>(todayIsoDate());
  const [status, setStatus] = useState<CampaignStatus>('Draft');
  const [caption, setCaption] = useState<string>(() =>
    buildCaption({
      lang,
      quote: initialPick?.comment || c.quotePlaceholder,
      author: initialPick?.author || c.authorPlaceholder,
      rating: initialPick?.rating || 5,
      sourceBadge: initialPick?.sourceBadge || 'Google',
      companyName: settings.companyName,
      phone: settings.phone,
      channel: 'Instagram',
      style: 'grateful',
    }),
  );

  const [exporting, setExporting] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [savingPost, setSavingPost] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [feedbackErr, setFeedbackErr] = useState('');

  // Library state
  const [libFilter, setLibFilter] = useState<'all' | CampaignStatus>('all');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [copiedCampId, setCopiedCampId] = useState<string | null>(null);

  const theme = useMemo(
    () => POST_THEMES.find((t) => t.id === themeId) || POST_THEMES[0],
    [themeId],
  );

  const handleSelectReview = (id: string) => {
    setSelectedSourceId(id);
    setFeedbackMsg('');
    if (!id) return;
    const found = eligibleReviews.find((r) => r.id === id);
    if (!found) return;
    setQuote(found.comment);
    setAuthor(found.author);
    setRating(found.rating);
    setSourceBadge(found.sourceBadge);
    setPostTitle(`Avis ${found.rating}★ — ${found.author}`);
    setCaption(
      buildCaption({
        lang,
        quote: found.comment,
        author: found.author,
        rating: found.rating,
        sourceBadge: found.sourceBadge,
        companyName: settings.companyName,
        phone: settings.phone,
        channel,
        style: captionStyle,
      }),
    );
  };

  const handleRegenerateCaption = (nextChannel = channel, nextStyle = captionStyle) => {
    setCaption(
      buildCaption({
        lang,
        quote,
        author,
        rating,
        sourceBadge,
        companyName: settings.companyName,
        phone: settings.phone,
        channel: nextChannel,
        style: nextStyle,
      }),
    );
  };

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLogoDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleDownloadPng = async () => {
    setExporting(true);
    try {
      const width = 1080;
      const height = format === 'story' ? 1920 : 1080;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Background gradient
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, theme.bgStart);
      grad.addColorStop(1, theme.bgEnd);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Subtle decorative accent glow
      ctx.save();
      ctx.globalAlpha = 0.14;
      ctx.fillStyle = theme.accent;
      ctx.beginPath();
      ctx.arc(width - 120, 140, format === 'story' ? 320 : 240, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(100, height - 120, format === 'story' ? 280 : 200, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Inner card container
      const padX = 80;
      const cardY = format === 'story' ? 280 : 120;
      const cardH = format === 'story' ? 1320 : 840;
      const cardW = width - padX * 2;

      ctx.save();
      drawRoundedRect(ctx, padX, cardY, cardW, cardH, 48);
      ctx.fillStyle = theme.cardBg;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = theme.accent;
      ctx.globalAlpha = 0.35;
      ctx.stroke();
      ctx.restore();

      // Top accent bar inside card
      ctx.fillStyle = theme.accent;
      drawRoundedRect(ctx, width / 2 - 70, cardY + 58, 140, 8, 4);
      ctx.fill();

      let cursorY = cardY + 140;

      // Optional logo
      if (logoDataUrl) {
        const img = new Image();
        img.src = logoDataUrl;
        await new Promise<void>((resolve) => {
          img.onload = () => resolve();
          img.onerror = () => resolve();
        });
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          const maxLogoH = 104;
          const maxLogoW = 280;
          const scale = Math.min(maxLogoW / img.naturalWidth, maxLogoH / img.naturalHeight);
          const lw = img.naturalWidth * scale;
          const lh = img.naturalHeight * scale;
          ctx.drawImage(img, (width - lw) / 2, cursorY - 30, lw, lh);
          cursorY += lh + 26;
        }
      }

      // Headline
      ctx.textAlign = 'center';
      ctx.fillStyle = theme.accent;
      ctx.font = '700 28px Inter, system-ui, -apple-system, sans-serif';
      ctx.fillText((headline || c.defaultHeadline).toUpperCase().slice(0, 48), width / 2, cursorY);
      cursorY += format === 'story' ? 92 : 68;

      // Stars
      if (showStars) {
        ctx.fillStyle = theme.star;
        ctx.font = `700 ${format === 'story' ? 68 : 54}px Inter, system-ui, sans-serif`;
        ctx.fillText('★'.repeat(Math.max(1, Math.min(5, rating))), width / 2, cursorY);
        cursorY += format === 'story' ? 110 : 88;
      }

      // Opening quote glyph
      ctx.fillStyle = theme.accent;
      ctx.globalAlpha = 0.35;
      ctx.font = '700 120px Georgia, serif';
      ctx.fillText('“', width / 2, cursorY);
      ctx.globalAlpha = 1;
      cursorY += format === 'story' ? 40 : 28;

      // Main quote text
      const quoteFontSize = format === 'story' ? 52 : 42;
      ctx.fillStyle = theme.text;
      ctx.font = `600 ${quoteFontSize}px Inter, system-ui, -apple-system, sans-serif`;
      const maxLines = format === 'story' ? 9 : 6;
      const lines = wrapCanvasText(ctx, quote || c.quotePlaceholder, cardW - 140, maxLines);
      const lineHeight = quoteFontSize * 1.38;
      for (const line of lines) {
        ctx.fillText(line, width / 2, cursorY);
        cursorY += lineHeight;
      }

      // Author & badge anchored toward bottom of card
      const authorY = cardY + cardH - (format === 'story' ? 230 : 160);
      ctx.fillStyle = theme.text;
      ctx.font = `700 ${format === 'story' ? 38 : 32}px Inter, system-ui, sans-serif`;
      ctx.fillText(`— ${author || 'Client'}`, width / 2, authorY);

      ctx.fillStyle = theme.muted;
      ctx.font = `600 ${format === 'story' ? 28 : 24}px Inter, system-ui, sans-serif`;
      ctx.fillText(`${rating}/5 · ${sourceBadge}`, width / 2, authorY + 48);

      // Footer business name & CTA
      const footerY = cardY + cardH - 54;
      if (showBusiness && settings.companyName.trim()) {
        ctx.fillStyle = theme.text;
        ctx.font = '700 28px Inter, system-ui, sans-serif';
        ctx.fillText(settings.companyName.trim(), width / 2, footerY - (ctaLine.trim() ? 38 : 0));
      }
      if (ctaLine.trim()) {
        ctx.fillStyle = theme.accent;
        ctx.font = '600 24px Inter, system-ui, sans-serif';
        ctx.fillText(ctaLine.trim().slice(0, 60), width / 2, footerY);
      }

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      const safeName = (author || 'client').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      link.download = `avis-${rating}etoiles-${safeName}-${format}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setExporting(false);
    }
  };

  const handleCopyCaption = async () => {
    if (!caption.trim()) return;
    try {
      await navigator.clipboard.writeText(caption.trim());
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSavePost = async () => {
    if (!postTitle.trim() || !caption.trim()) {
      setFeedbackErr(c.saveError);
      return;
    }
    setFeedbackErr('');
    setFeedbackMsg('');
    setSavingPost(true);
    try {
      await onSaveCampaign({
        title: postTitle.trim().slice(0, 120),
        channel,
        scheduledDate: scheduledDate || todayIsoDate(),
        status,
        caption: caption.trim().slice(0, CRM_LIMITS.caption),
      });
      setFeedbackMsg(c.savedOk);
    } catch (err) {
      setFeedbackErr(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSavingPost(false);
    }
  };

  const handleToggleCampStatus = async (camp: CrmCampaign, nextStatus: CampaignStatus) => {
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

  const copyCampaign = async (camp: CrmCampaign) => {
    try {
      await navigator.clipboard.writeText(camp.caption);
      setCopiedCampId(camp.id);
      setTimeout(() => setCopiedCampId(null), 1600);
    } catch {
      // Clipboard blocked
    }
  };

  const draftsCount = campaigns.filter((x) => x.status === 'Draft').length;
  const activeCount = campaigns.filter((x) => x.status === 'Scheduled' || x.status === 'Published').length;
  const filteredCampaigns = campaigns.filter((x) =>
    libFilter === 'all' ? true : x.status === libFilter,
  );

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
        <button
          type="button"
          onClick={() => void handleDownloadPng()}
          disabled={exporting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16B8A6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#139E8F] disabled:opacity-60 transition-colors shrink-0"
        >
          {exporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
          {exporting ? c.downloadingBtn : c.downloadPngBtn}
        </button>
      </div>

      {/* Transparency banner */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#16B8A6]/30 bg-[#16B8A6]/5 px-4 py-3 text-sm text-[#14213D] dark:text-slate-200">
        <Info className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
        <p>{c.transparencyNote}</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <KpiStat label={c.kpiFiveStar} value={fiveStarCount} sub={c.kpiFiveStarSub} />
        <KpiStat label={c.kpiFourPlus} value={fourPlusCount} sub={c.kpiFourPlusSub} />
        <KpiStat label={c.kpiDrafts} value={draftsCount} sub={c.kpiDraftsSub} />
        <KpiStat label={c.kpiScheduled} value={activeCount} sub={c.kpiScheduledSub} />
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E5EAF1] dark:border-slate-800 pb-3">
        <button
          type="button"
          onClick={() => setTab('studio')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            tab === 'studio'
              ? 'bg-[#14213D] text-white dark:bg-[#16B8A6] dark:text-[#0B1220]'
              : 'text-[#475569] dark:text-slate-300 hover:bg-[#F4F7FB] dark:hover:bg-slate-800'
          }`}
        >
          <ImagePlus className="h-4 w-4" />
          {c.tabStudio}
        </button>
        <button
          type="button"
          onClick={() => setTab('library')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            tab === 'library'
              ? 'bg-[#14213D] text-white dark:bg-[#16B8A6] dark:text-[#0B1220]'
              : 'text-[#475569] dark:text-slate-300 hover:bg-[#F4F7FB] dark:hover:bg-slate-800'
          }`}
        >
          <FileText className="h-4 w-4" />
          {`${c.tabLibrary} (${campaigns.length})`}
        </button>
      </div>

      {/* STUDIO TAB */}
      {tab === 'studio' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left column: Review & Visual Options */}
          <div className="xl:col-span-5 space-y-5">
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-4">
              <div className="flex items-center gap-2">
                {([5, 4] as const).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setMinStars(n)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      minStars === n
                        ? 'border-[#16B8A6] bg-[#16B8A6]/10 text-[#0F766E] dark:text-[#2DD4BF]'
                        : 'border-[#E5EAF1] dark:border-slate-700 text-[#475569] dark:text-slate-300'
                    }`}
                  >
                    {n === 5 ? c.filterFive : c.filterFourPlus}
                  </button>
                ))}
              </div>

              <div>
                <label className={crmLabelClass}>{c.sourceLabel}</label>
                <select
                  value={selectedSourceId}
                  onChange={(e) => handleSelectReview(e.target.value)}
                  className={crmInputClass}
                >
                  <option value="">{c.customSource}</option>
                  {eligibleReviews.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.rating}★ · {item.author} ({item.sourceBadge})
                    </option>
                  ))}
                </select>
                {eligibleReviews.length === 0 && (
                  <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1">
                    {c.noReviewsHint}
                  </p>
                )}
              </div>

              <div>
                <label className={crmLabelClass}>{c.headlineLabel}</label>
                <input
                  type="text"
                  maxLength={48}
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className={crmInputClass}
                />
              </div>

              <div>
                <label className={crmLabelClass}>{c.quoteLabel}</label>
                <textarea
                  rows={3}
                  maxLength={320}
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder={c.quotePlaceholder}
                  className={crmInputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={crmLabelClass}>{c.authorLabel}</label>
                  <input
                    type="text"
                    maxLength={40}
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder={c.authorPlaceholder}
                    className={crmInputClass}
                  />
                </div>
                <div>
                  <label className={crmLabelClass}>{c.sourceBadgeLabel}</label>
                  <input
                    type="text"
                    maxLength={24}
                    value={sourceBadge}
                    onChange={(e) => setSourceBadge(e.target.value)}
                    className={crmInputClass}
                  />
                </div>
              </div>

              <div>
                <label className={crmLabelClass}>{c.ctaLabel}</label>
                <input
                  type="text"
                  maxLength={60}
                  value={ctaLine}
                  onChange={(e) => setCtaLine(e.target.value)}
                  className={crmInputClass}
                />
              </div>

              {/* Format */}
              <div>
                <label className={crmLabelClass}>{c.formatLabel}</label>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'square', label: c.formatSquare },
                      { id: 'story', label: c.formatStory },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFormat(f.id)}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                        format === f.id
                          ? 'border-[#16B8A6] bg-[#16B8A6]/10 text-[#0F766E] dark:text-[#2DD4BF]'
                          : 'border-[#E5EAF1] dark:border-slate-700 text-[#475569] dark:text-slate-300'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme */}
              <div>
                <label className={crmLabelClass}>{c.themeLabel}</label>
                <div className="grid grid-cols-2 gap-2">
                  {POST_THEMES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setThemeId(t.id)}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                        themeId === t.id
                          ? 'border-[#16B8A6] bg-[#16B8A6]/10 text-[#14213D] dark:text-white'
                          : 'border-[#E5EAF1] dark:border-slate-700 text-[#475569] dark:text-slate-300'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-slate-300 shrink-0"
                        style={{ background: `linear-gradient(135deg, ${t.bgStart}, ${t.accent})` }}
                      />
                      <span className="truncate">{t.label[lang]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Logo upload (local only) */}
              <div>
                <label className={crmLabelClass}>{c.logoLabel}</label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-white hover:bg-[#F4F7FB] dark:hover:bg-slate-800"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    {c.uploadLogoBtn}
                  </button>
                  {logoDataUrl && (
                    <button
                      type="button"
                      onClick={() => setLogoDataUrl('')}
                      className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline"
                    >
                      {c.removeLogoBtn}
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                <label className="flex items-center gap-2 text-xs font-medium text-[#334155] dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showStars}
                    onChange={(e) => setShowStars(e.target.checked)}
                    className="h-4 w-4 rounded text-[#16B8A6]"
                  />
                  {c.showStars}
                </label>
                <label className="flex items-center gap-2 text-xs font-medium text-[#334155] dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showBusiness}
                    onChange={(e) => setShowBusiness(e.target.checked)}
                    className="h-4 w-4 rounded text-[#16B8A6]"
                  />
                  {c.showBusiness}
                </label>
              </div>
            </div>
          </div>

          {/* Right column: Live Visual Preview + Caption Builder */}
          <div className="xl:col-span-7 space-y-5">
            {/* Live Preview Card */}
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-col items-center gap-3">
              <div
                className={`w-full rounded-2xl overflow-hidden shadow-lg relative flex items-center justify-center p-6 sm:p-8 transition-all ${
                  format === 'story' ? 'max-w-[320px] aspect-[9/16]' : 'max-w-[440px] aspect-square'
                }`}
                style={{
                  background: `linear-gradient(145deg, ${theme.bgStart}, ${theme.bgEnd})`,
                }}
              >
                <div
                  className="w-full h-full rounded-2xl border px-5 py-6 flex flex-col items-center justify-between text-center"
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: `${theme.accent}55`,
                  }}
                >
                  <div className="space-y-3 flex flex-col items-center">
                    <div
                      className="h-1 w-14 rounded-full"
                      style={{ backgroundColor: theme.accent }}
                    />
                    {logoDataUrl && (
                      <img
                        src={logoDataUrl}
                        alt=""
                        className="max-h-10 max-w-[140px] object-contain"
                      />
                    )}
                    <p
                      className="text-[11px] font-bold tracking-[0.14em] uppercase"
                      style={{ color: theme.accent }}
                    >
                      {(headline || c.defaultHeadline).toUpperCase()}
                    </p>
                    {showStars && (
                      <div className="flex items-center gap-1">
                        {Array.from({ length: Math.max(1, Math.min(5, rating)) }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-5 w-5"
                            style={{ color: theme.star, fill: theme.star }}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <p
                    className={`font-semibold leading-snug px-1 ${
                      format === 'story' ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
                    }`}
                    style={{ color: theme.text }}
                  >
                    « {quote || c.quotePlaceholder} »
                  </p>

                  <div className="space-y-1">
                    <p className="text-sm font-bold" style={{ color: theme.text }}>
                      — {author || 'Client'}
                    </p>
                    <p className="text-[11px] font-semibold" style={{ color: theme.muted }}>
                      {rating}/5 · {sourceBadge}
                    </p>
                    {showBusiness && settings.companyName.trim() && (
                      <p className="text-xs font-bold pt-2" style={{ color: theme.text }}>
                        {settings.companyName}
                      </p>
                    )}
                    {ctaLine.trim() && (
                      <p className="text-[11px] font-semibold" style={{ color: theme.accent }}>
                        {ctaLine}
                      </p>
                    )}
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#64748B] dark:text-slate-400">{c.previewHint}</p>
            </div>

            {/* Caption & Save to Planner */}
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white flex items-center gap-2">
                  <Share2 className="h-4 w-4 text-[#16B8A6]" />
                  {c.captionSection}
                </h3>
                <button
                  type="button"
                  onClick={() => handleRegenerateCaption()}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16B8A6] hover:underline"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {c.regenerateCaptionBtn}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={crmLabelClass}>{c.channelLabel}</label>
                  <select
                    value={channel}
                    onChange={(e) => {
                      const nextCh = e.target.value as CampaignChannel;
                      setChannel(nextCh);
                      handleRegenerateCaption(nextCh, captionStyle);
                    }}
                    className={crmInputClass}
                  >
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Google Post">Google Post</option>
                    <option value="Email">Email</option>
                    <option value="SMS Promo">SMS Promo</option>
                  </select>
                </div>
                <div>
                  <label className={crmLabelClass}>{c.captionStyleLabel}</label>
                  <select
                    value={captionStyle}
                    onChange={(e) => {
                      const nextSt = e.target.value as CaptionStyle;
                      setCaptionStyle(nextSt);
                      handleRegenerateCaption(channel, nextSt);
                    }}
                    className={crmInputClass}
                  >
                    <option value="grateful">{c.captionStyles.grateful}</option>
                    <option value="proof">{c.captionStyles.proof}</option>
                    <option value="cta">{c.captionStyles.cta}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-1">
                  <label className={crmLabelClass}>{c.postTitleLabel}</label>
                  <input
                    type="text"
                    maxLength={120}
                    value={postTitle}
                    onChange={(e) => setPostTitle(e.target.value)}
                    className={crmInputClass}
                  />
                </div>
                <div>
                  <label className={crmLabelClass}>{c.scheduleDateLabel}</label>
                  <input
                    type="date"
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
                    <option value="Draft">{c.statusDraft}</option>
                    <option value="Scheduled">{c.statusScheduled}</option>
                    <option value="Published">{c.statusPublished}</option>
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
                  className={crmInputClass}
                />
              </div>

              {feedbackErr && (
                <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                  {feedbackErr}
                </p>
              )}
              {feedbackMsg && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 dark:border-emerald-900/50 dark:bg-emerald-950/30 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <Check className="h-4 w-4 shrink-0" />
                  {feedbackMsg}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopyCaption()}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-[#14213D] dark:text-white hover:bg-[#F4F7FB] dark:hover:bg-slate-800"
                >
                  {copiedCaption ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  {copiedCaption ? c.copiedBtn : c.copyCaptionBtn}
                </button>
                <button
                  type="button"
                  onClick={() => void handleSavePost()}
                  disabled={savingPost}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2.5 text-sm font-semibold text-white dark:text-[#0B1220] hover:opacity-95 disabled:opacity-60"
                >
                  {savingPost ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Calendar className="h-4 w-4" />
                  )}
                  {savingPost ? c.savingBtn : c.savePostBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LIBRARY TAB */}
      {tab === 'library' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: c.filterAll },
                { id: 'Draft', label: c.statusDraft },
                { id: 'Scheduled', label: c.statusScheduled },
                { id: 'Published', label: c.statusPublished },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setLibFilter(f.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  libFilter === f.id
                    ? 'border-[#16B8A6] bg-[#16B8A6]/10 text-[#0F766E] dark:text-[#2DD4BF]'
                    : 'border-[#E5EAF1] dark:border-slate-700 text-[#475569] dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {filteredCampaigns.length === 0 ? (
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-8 text-center text-sm text-[#64748B] dark:text-slate-400">
              {c.emptyLibrary}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredCampaigns.map((camp) => (
                <div
                  key={camp.id}
                  className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display font-bold text-[#14213D] dark:text-white">
                          {camp.title}
                        </h4>
                        <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                          {camp.channel} · {camp.scheduledDate}
                        </p>
                      </div>
                      <select
                        value={camp.status}
                        onChange={(e) =>
                          void handleToggleCampStatus(camp, e.target.value as CampaignStatus)
                        }
                        className="rounded-lg border border-[#E5EAF1] dark:border-slate-700 bg-transparent px-2 py-1 text-xs font-semibold text-[#14213D] dark:text-slate-200"
                      >
                        <option value="Draft">{c.statusDraft}</option>
                        <option value="Scheduled">{c.statusScheduled}</option>
                        <option value="Published">{c.statusPublished}</option>
                      </select>
                    </div>
                    <p className="text-sm text-[#334155] dark:text-slate-300 whitespace-pre-line">
                      {camp.caption}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-[#E5EAF1] dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => void copyCampaign(camp)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#334155] dark:text-slate-200"
                    >
                      {copiedCampId === camp.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedCampId === camp.id ? c.copiedBtn : c.copyCaptionBtn}
                    </button>

                    {deleteConfirmId === camp.id ? (
                      <div className="flex items-center gap-1 ml-auto">
                        <button
                          type="button"
                          onClick={() => {
                            void onDeleteCampaign(camp.id);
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
                        onClick={() => setDeleteConfirmId(camp.id)}
                        className="inline-flex items-center rounded-lg border border-rose-200 dark:border-rose-900/60 p-1.5 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 ml-auto"
                        aria-label="Delete"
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
    </div>
  );
}
