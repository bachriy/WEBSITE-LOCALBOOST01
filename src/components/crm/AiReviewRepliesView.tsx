import { useMemo, useState, type FormEvent } from 'react';
import {
  Wand2,
  Copy,
  Check,
  Star,
  Plus,
  Pencil,
  Trash2,
  Save,
  RotateCcw,
  Bookmark,
  MessageSquare,
  Info,
  Loader2,
  Send,
  AlertCircle,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmReputationEntry,
  type CrmReplyTemplate,
  type CrmSettings,
  type ReputationPlatform,
  type ReplyDraftTone,
  type ReplyRatingBand,
  type ReplyTemplateLang,
  REPLY_DRAFT_TONES,
  REPLY_RATING_BANDS,
  REPLY_TEMPLATE_LANGS,
  REPLY_TEMPLATE_LIMITS,
  REPUTATION_PLATFORMS,
} from '../../types/crm';
import { KpiStat, CrmModal, crmInputClass, crmLabelClass } from './CrmShared';

interface AiReviewRepliesViewProps {
  lang: Lang;
  reputationEntries: CrmReputationEntry[];
  templates: CrmReplyTemplate[];
  settings: CrmSettings;
  onSaveEntry: (
    input: Omit<CrmReputationEntry, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmReputationEntry>;
  onSaveTemplate: (
    input: Omit<CrmReplyTemplate, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmReplyTemplate>;
  onDeleteTemplate: (id: string) => Promise<void>;
}

const COPY = {
  fr: {
    eyebrow: 'Service n° 21 · IA',
    title: 'Brouillons de réponses IA aux avis',
    subtitle:
      'Générez en un clic des réponses humaines, empathiques et adaptées à chaque note, puis enregistrez-les directement sur vos avis ou gardez vos meilleurs modèles.',
    transparencyNote:
      'Les brouillons sont générés côté serveur par l’IA et doivent toujours être relus avant publication. La publication automatique sur Google ou Facebook s’activera une fois les comptes officiels connectés.',
    kpiPending: 'Avis à répondre',
    kpiPendingSub: 'En attente ou à suivre',
    kpiRate: 'Taux de réponse',
    kpiRateSub: 'Sur tous vos avis suivis',
    kpiTemplates: 'Modèles favoris',
    kpiTemplatesSub: 'Prêts à insérer',
    kpiAvg: 'Note moyenne',
    kpiAvgSub: 'Avis multi-plateformes',
    tabGenerator: 'Générateur IA',
    tabQueue: 'File d’attente',
    tabTemplates: 'Modèles favoris',
    sourceLabel: 'Avis source',
    customSource: 'Saisie libre (coller un avis)',
    authorLabel: 'Nom du client',
    authorPlaceholder: 'ex. Sophie Martin',
    platformLabel: 'Plateforme',
    ratingLabel: 'Note',
    reviewLabel: 'Texte de l’avis client',
    reviewPlaceholder: 'Collez ici le commentaire laissé par le client…',
    toneLabel: 'Ton souhaité',
    langLabel: 'Langue de la réponse',
    includePhone: 'Inclure notre téléphone',
    noPhoneHint: 'Ajoutez un numéro dans Réglages pour l’inclure automatiquement.',
    generateBtn: 'Générer avec l’IA',
    generatingBtn: 'Rédaction en cours…',
    draftHeader: 'Réponse proposée (modifiable)',
    engineAi: 'IA Gemini (serveur)',
    engineLocal: 'Modèle intelligent local',
    localFallbackHint:
      'Le moteur IA serveur est momentanément indisponible. Nous avons préparé un brouillon local de qualité que vous pouvez ajuster librement.',
    useAltBtn: 'Essayer la variante',
    usePrimaryBtn: 'Revenir à la version 1',
    copyBtn: 'Copier la réponse',
    copiedBtn: 'Copié !',
    saveToReviewBtn: 'Enregistrer sur l’avis',
    savingBtn: 'Enregistrement…',
    savedOnReview: 'Réponse enregistrée sur l’avis dans votre suivi Réputation !',
    saveDraftAsTpl: 'Enregistrer comme modèle',
    emptyDraftHint: 'Choisissez un avis ou collez un texte à gauche, puis cliquez sur « Générer avec l’IA ».',
    errorNeedComment: 'Ajoutez d’abord le texte de l’avis client.',
    filterAll: 'Tous',
    filterPending: 'À répondre',
    filterReplied: 'Déjà répondus',
    queueEmpty: 'Aucun avis dans ce filtre.',
    draftReplyBtn: 'Préparer une réponse IA',
    repliedBadge: 'Répondu',
    pendingBadge: 'À répondre',
    escalatedBadge: 'Urgent',
    resolvedBadge: 'Résolu',
    addTemplateBtn: 'Nouveau modèle',
    bandAll: 'Toutes notes',
    bandHigh: '4–5★ Positifs',
    bandNeutral: '3★ Mitigés',
    bandLow: '1–2★ Sensibles',
    insertBtn: 'Insérer',
    editBtn: 'Modifier',
    deleteBtn: 'Supprimer',
    confirmDeleteBtn: 'Confirmer',
    cancelBtn: 'Annuler',
    templatesEmpty: 'Aucun modèle pour ce filtre.',
    modalNewTitle: 'Nouveau modèle de réponse',
    modalEditTitle: 'Modifier le modèle',
    modalSubtitle:
      'Utilisez {client}, {entreprise} et {telephone} : ils seront remplacés automatiquement.',
    tplNameLabel: 'Nom du modèle',
    tplNamePlaceholder: 'ex. Remerciement chaleureux 5★',
    tplBandLabel: 'Tranche de note',
    tplBodyLabel: 'Texte du modèle',
    tplBodyPlaceholder: 'Merci beaucoup {client} pour votre confiance…',
    tplSigLabel: 'Signature (optionnelle)',
    tplSigPlaceholder: '— L’équipe {entreprise}',
    saveTplBtn: 'Enregistrer le modèle',
    tones: {
      warm: 'Chaleureux',
      professional: 'Professionnel',
      apologetic: 'Empathique / Excuses',
      concise: 'Concis',
    } as Record<ReplyDraftTone, string>,
  },
  en: {
    eyebrow: 'Service #21 · AI',
    title: 'AI Review Reply Drafts',
    subtitle:
      'Generate natural, empathetic owner replies tailored to each star rating, save them directly to your monitored reviews, or keep reusable templates.',
    transparencyNote:
      'Drafts are generated server-side by AI and should always be reviewed before publishing. Automatic posting to Google or Facebook activates once official accounts are linked.',
    kpiPending: 'Awaiting Reply',
    kpiPendingSub: 'Pending or escalated',
    kpiRate: 'Reply Rate',
    kpiRateSub: 'Across tracked reviews',
    kpiTemplates: 'Saved Templates',
    kpiTemplatesSub: 'Ready to insert',
    kpiAvg: 'Avg Rating',
    kpiAvgSub: 'Multi-platform reviews',
    tabGenerator: 'AI Generator',
    tabQueue: 'Reply Queue',
    tabTemplates: 'Saved Templates',
    sourceLabel: 'Source review',
    customSource: 'Custom text (paste a review)',
    authorLabel: 'Customer name',
    authorPlaceholder: 'e.g. Sarah Miller',
    platformLabel: 'Platform',
    ratingLabel: 'Rating',
    reviewLabel: 'Customer review text',
    reviewPlaceholder: 'Paste the customer review here…',
    toneLabel: 'Desired tone',
    langLabel: 'Reply language',
    includePhone: 'Include our phone number',
    noPhoneHint: 'Add a phone number in Settings to include it automatically.',
    generateBtn: 'Generate with AI',
    generatingBtn: 'Drafting…',
    draftHeader: 'Suggested reply (editable)',
    engineAi: 'Gemini AI (server)',
    engineLocal: 'Smart local template',
    localFallbackHint:
      'The server AI engine is unavailable right now. We created a tailored local draft you can edit freely.',
    useAltBtn: 'Try variation',
    usePrimaryBtn: 'Back to version 1',
    copyBtn: 'Copy reply',
    copiedBtn: 'Copied!',
    saveToReviewBtn: 'Save to review',
    savingBtn: 'Saving…',
    savedOnReview: 'Reply saved to this review in Reputation!',
    saveDraftAsTpl: 'Save as template',
    emptyDraftHint: 'Pick a review or paste text on the left, then click "Generate with AI".',
    errorNeedComment: 'Please enter the customer review text first.',
    filterAll: 'All',
    filterPending: 'Awaiting reply',
    filterReplied: 'Replied',
    queueEmpty: 'No reviews match this filter.',
    draftReplyBtn: 'Draft AI reply',
    repliedBadge: 'Replied',
    pendingBadge: 'Pending',
    escalatedBadge: 'Urgent',
    resolvedBadge: 'Resolved',
    addTemplateBtn: 'New template',
    bandAll: 'All ratings',
    bandHigh: '4–5★ Positive',
    bandNeutral: '3★ Mixed',
    bandLow: '1–2★ Sensitive',
    insertBtn: 'Insert',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    confirmDeleteBtn: 'Confirm',
    cancelBtn: 'Cancel',
    templatesEmpty: 'No templates in this rating band.',
    modalNewTitle: 'New reply template',
    modalEditTitle: 'Edit template',
    modalSubtitle: 'Use {client}, {entreprise}, and {telephone} for automatic fill-in.',
    tplNameLabel: 'Template name',
    tplNamePlaceholder: 'e.g. Warm 5★ thank-you',
    tplBandLabel: 'Rating band',
    tplBodyLabel: 'Template text',
    tplBodyPlaceholder: 'Thank you so much {client} for trusting us…',
    tplSigLabel: 'Signature (optional)',
    tplSigPlaceholder: '— The {entreprise} team',
    saveTplBtn: 'Save template',
    tones: {
      warm: 'Warm',
      professional: 'Professional',
      apologetic: 'Empathetic / Apology',
      concise: 'Concise',
    } as Record<ReplyDraftTone, string>,
  },
  es: {
    eyebrow: 'Servicio n° 21 · IA',
    title: 'Borradores IA para reseñas',
    subtitle:
      'Genera respuestas humanas y empáticas adaptadas a cada puntuación, guárdalas en tus reseñas o reutiliza tus plantillas favoritas.',
    transparencyNote:
      'Los borradores se generan con IA en el servidor y deben revisarse antes de publicar. La publicación automática se activará al vincular las cuentas oficiales.',
    kpiPending: 'Pendientes',
    kpiPendingSub: 'Por responder o urgentes',
    kpiRate: 'Tasa de respuesta',
    kpiRateSub: 'En reseñas seguidas',
    kpiTemplates: 'Plantillas',
    kpiTemplatesSub: 'Listas para insertar',
    kpiAvg: 'Nota media',
    kpiAvgSub: 'Multiplataforma',
    tabGenerator: 'Generador IA',
    tabQueue: 'Cola de reseñas',
    tabTemplates: 'Plantillas',
    sourceLabel: 'Reseña origen',
    customSource: 'Texto libre (pegar reseña)',
    authorLabel: 'Nombre del cliente',
    authorPlaceholder: 'ej. Carlos Ruiz',
    platformLabel: 'Plataforma',
    ratingLabel: 'Puntuación',
    reviewLabel: 'Texto de la reseña',
    reviewPlaceholder: 'Pega aquí el comentario del cliente…',
    toneLabel: 'Tono deseado',
    langLabel: 'Idioma de respuesta',
    includePhone: 'Incluir nuestro teléfono',
    noPhoneHint: 'Añade un teléfono en Ajustes para incluirlo automáticamente.',
    generateBtn: 'Generar con IA',
    generatingBtn: 'Redactando…',
    draftHeader: 'Respuesta sugerida (editable)',
    engineAi: 'Gemini IA (servidor)',
    engineLocal: 'Plantilla local inteligente',
    localFallbackHint:
      'El motor IA del servidor no está disponible ahora. Preparamos un borrador local que puedes editar libremente.',
    useAltBtn: 'Ver alternativa',
    usePrimaryBtn: 'Volver a versión 1',
    copyBtn: 'Copiar respuesta',
    copiedBtn: '¡Copiado!',
    saveToReviewBtn: 'Guardar en reseña',
    savingBtn: 'Guardando…',
    savedOnReview: '¡Respuesta guardada en esta reseña de Reputación!',
    saveDraftAsTpl: 'Guardar como plantilla',
    emptyDraftHint: 'Elige una reseña o pega un texto a la izquierda y pulsa "Generar con IA".',
    errorNeedComment: 'Primero escribe el texto de la reseña.',
    filterAll: 'Todas',
    filterPending: 'Pendientes',
    filterReplied: 'Respondidas',
    queueEmpty: 'No hay reseñas en este filtro.',
    draftReplyBtn: 'Preparar respuesta IA',
    repliedBadge: 'Respondida',
    pendingBadge: 'Pendiente',
    escalatedBadge: 'Urgente',
    resolvedBadge: 'Resuelta',
    addTemplateBtn: 'Nueva plantilla',
    bandAll: 'Todas',
    bandHigh: '4–5★ Positivas',
    bandNeutral: '3★ Mixtas',
    bandLow: '1–2★ Sensibles',
    insertBtn: 'Insertar',
    editBtn: 'Editar',
    deleteBtn: 'Eliminar',
    confirmDeleteBtn: 'Confirmar',
    cancelBtn: 'Cancelar',
    templatesEmpty: 'No hay plantillas para este filtro.',
    modalNewTitle: 'Nueva plantilla de respuesta',
    modalEditTitle: 'Editar plantilla',
    modalSubtitle: 'Usa {client}, {entreprise} y {telephone} para rellenar automáticamente.',
    tplNameLabel: 'Nombre',
    tplNamePlaceholder: 'ej. Agradecimiento 5★',
    tplBandLabel: 'Rango de estrellas',
    tplBodyLabel: 'Texto',
    tplBodyPlaceholder: 'Muchas gracias {client} por confiar en nosotros…',
    tplSigLabel: 'Firma (opcional)',
    tplSigPlaceholder: '— El equipo de {entreprise}',
    saveTplBtn: 'Guardar plantilla',
    tones: {
      warm: 'Cercano',
      professional: 'Profesional',
      apologetic: 'Empático / Disculpas',
      concise: 'Conciso',
    } as Record<ReplyDraftTone, string>,
  },
};

function interpolateVars(
  raw: string,
  author: string,
  company: string,
  phone: string,
): string {
  return raw
    .replaceAll('{client}', author || 'Client')
    .replaceAll('{entreprise}', company || 'notre équipe')
    .replaceAll('{telephone}', phone || '');
}

function buildLocalFallback(params: {
  authorName: string;
  rating: number;
  tone: ReplyDraftTone;
  replyLang: ReplyTemplateLang;
  companyName: string;
  phone: string;
  includePhone: boolean;
}): { draft: string; altDraft: string; toneNote: string } {
  const { authorName, rating, tone, replyLang, companyName, phone, includePhone } = params;
  const name = authorName.trim() || (replyLang === 'es' ? 'cliente' : replyLang === 'en' ? 'there' : 'client');
  const biz = companyName.trim() || (replyLang === 'fr' ? 'notre équipe' : 'our team');
  const phoneLineFr = includePhone && phone ? ` N’hésitez pas à nous appeler au ${phone}.` : '';
  const phoneLineEn = includePhone && phone ? ` Feel free to call us at ${phone}.` : '';
  const phoneLineEs = includePhone && phone ? ` Puedes llamarnos al ${phone}.` : '';

  if (replyLang === 'en') {
    if (rating <= 2 || tone === 'apologetic') {
      return {
        draft: `Hello ${name}, thank you for sharing your feedback. We are truly sorry your experience fell short of expectations. Please reach out to us directly so we can make this right quickly.${phoneLineEn} — ${biz}`,
        altDraft: `Hi ${name}, we appreciate your honesty and apologize for the inconvenience. Your satisfaction matters deeply to us and we would love to resolve this with you.${phoneLineEn} — ${biz}`,
        toneNote: 'Calm and empathetic tone that moves sensitive feedback offline.',
      };
    }
    if (rating === 3) {
      return {
        draft: `Thank you ${name} for your review. We appreciate your feedback and are always working to improve our service.${phoneLineEn} — ${biz}`,
        altDraft: `Hi ${name}, thanks for taking a moment to rate ${biz}. Please let us know how we can make your next experience a 5-star one.${phoneLineEn}`,
        toneNote: 'Balanced response that acknowledges mixed feedback constructively.',
      };
    }
    if (tone === 'concise') {
      return {
        draft: `Thank you so much, ${name}! We’re thrilled you had a great experience with ${biz}. See you again soon!`,
        altDraft: `Thanks a lot for your ${rating}-star review, ${name}! Always a pleasure serving you.`,
        toneNote: 'Short, warm reply ideal for busy mobile readers.',
      };
    }
    return {
      draft: `Thank you so much for your kind review, ${name}! The entire team at ${biz} is delighted to know you were happy with our work. We truly appreciate your trust and look forward to helping you again!${phoneLineEn}`,
      altDraft: `Hi ${name}, thank you for this wonderful feedback! Knowing you had a smooth experience means the world to everyone at ${biz}.`,
      toneNote: 'Warm appreciation reinforces customer loyalty and public trust.',
    };
  }

  if (replyLang === 'es') {
    if (rating <= 2 || tone === 'apologetic') {
      return {
        draft: `Hola ${name}, gracias por tu opinión. Lamentamos sinceramente que tu experiencia no haya sido la esperada. Contáctanos directamente para poder solucionarlo cuanto antes.${phoneLineEs} — ${biz}`,
        altDraft: `Hola ${name}, sentimos mucho lo ocurrido y valoramos que nos lo hayas comunicado. Queremos corregirlo lo antes posible.${phoneLineEs} — ${biz}`,
        toneNote: 'Tono sereno y empático que invita a resolverlo en privado.',
      };
    }
    if (rating === 3) {
      return {
        draft: `Gracias ${name} por compartir tu experiencia. Tus comentarios nos ayudan a seguir mejorando cada día.${phoneLineEs} — ${biz}`,
        altDraft: `Hola ${name}, agradecemos tu reseña sobre ${biz}. Si deseas comentarnos algún detalle para mejorar, estamos a tu disposición.${phoneLineEs}`,
        toneNote: 'Respuesta equilibrada y abierta a la mejora continua.',
      };
    }
    if (tone === 'concise') {
      return {
        draft: `¡Muchas gracias ${name}! Nos alegra muchísimo que hayas quedado satisfecho con ${biz}. ¡Hasta pronto!`,
        altDraft: `¡Gracias por tus ${rating} estrellas, ${name}! Un placer atenderte.`,
        toneNote: 'Mensaje breve y cercano, perfecto para lectura rápida.',
      };
    }
    return {
      draft: `¡Muchas gracias por tu valoración y tus palabras, ${name}! Todo el equipo de ${biz} se alegra de haberte ofrecido un gran servicio. ¡Será un placer volver a ayudarte!${phoneLineEs}`,
      altDraft: `Hola ${name}, gracias de corazón por confiar en ${biz}. Nos encanta saber que quedaste contento con nuestro trabajo.`,
      toneNote: 'Agradecimiento cálido que refuerza la confianza de futuros clientes.',
    };
  }

  // French (default)
  if (rating <= 2 || tone === 'apologetic') {
    return {
      draft: `Bonjour ${name}, merci d’avoir pris le temps de partager votre retour. Nous sommes sincèrement désolés que votre expérience n’ait pas été à la hauteur de vos attentes. Nous souhaitons régler cela rapidement avec vous.${phoneLineFr} — ${biz}`,
      altDraft: `Bonjour ${name}, toutes nos excuses pour ce désagrément. Votre satisfaction est essentielle pour ${biz} et nous aimerions reprendre contact avec vous pour trouver une solution.${phoneLineFr}`,
      toneNote: 'Ton calme et empathique qui rassure les futurs lecteurs et invite au dialogue en direct.',
    };
  }
  if (rating === 3) {
    return {
      draft: `Merci ${name} pour votre avis. Nous sommes ravis d’avoir pu intervenir et restons à votre écoute pour améliorer encore la qualité de notre service.${phoneLineFr} — ${biz}`,
      altDraft: `Bonjour ${name}, merci d’avoir partagé votre retour sur ${biz}. N’hésitez pas à nous dire ce qui nous aurait permis d’atteindre les 5 étoiles.${phoneLineFr}`,
      toneNote: 'Réponse équilibrée et professionnelle qui valorise le retour client.',
    };
  }
  if (tone === 'concise') {
    return {
      draft: `Merci beaucoup ${name} ! Toute l’équipe de ${biz} est ravie de votre satisfaction. À très bientôt !`,
      altDraft: `Un grand merci pour ces ${rating} étoiles, ${name} ! Ce fut un plaisir de vous accompagner.`,
      toneNote: 'Réponse courte et naturelle, facile à lire sur mobile.',
    };
  }
  if (tone === 'professional') {
    return {
      draft: `Bonjour ${name}, nous vous remercions sincèrement pour ce retour positif et votre confiance envers ${biz}. Nous restons à votre disposition pour vos prochains besoins.${phoneLineFr}`,
      altDraft: `Merci pour votre évaluation, ${name}. Toute l’équipe de ${biz} est fière d’avoir répondu à vos attentes.`,
      toneNote: 'Ton soigné et rassurant adapté à une image de marque exigeante.',
    };
  }
  return {
    draft: `Merci infiniment ${name} pour votre superbe avis ! Toute l’équipe de ${biz} est ravie que notre travail vous ait pleinement satisfait. Au plaisir de vous revoir très bientôt !${phoneLineFr}`,
    altDraft: `Bonjour ${name}, un grand merci pour votre confiance et ces gentils mots ! Votre satisfaction est la plus belle récompense pour ${biz}.`,
    toneNote: 'Ton chaleureux qui fidélise le client et donne envie aux visiteurs de vous contacter.',
  };
}

export function AiReviewRepliesView({
  lang,
  reputationEntries,
  templates,
  settings,
  onSaveEntry,
  onSaveTemplate,
  onDeleteTemplate,
}: AiReviewRepliesViewProps) {
  const c = COPY[lang] || COPY.fr;
  const [tab, setTab] = useState<'generator' | 'queue' | 'templates'>('generator');

  // Generator state
  const [selectedEntryId, setSelectedEntryId] = useState<string>(() => {
    const firstPending = reputationEntries.find(
      (e) => e.status === 'pending' || e.status === 'escalated',
    );
    return firstPending?.id || '';
  });
  const selectedEntry = useMemo(
    () => reputationEntries.find((e) => e.id === selectedEntryId) || null,
    [reputationEntries, selectedEntryId],
  );

  const [authorName, setAuthorName] = useState<string>(selectedEntry?.authorName || '');
  const [platform, setPlatform] = useState<ReputationPlatform>(selectedEntry?.platform || 'google');
  const [rating, setRating] = useState<number>(selectedEntry?.rating || 5);
  const [comment, setComment] = useState<string>(selectedEntry?.comment || '');
  const [tone, setTone] = useState<ReplyDraftTone>(
    selectedEntry && selectedEntry.rating <= 2 ? 'apologetic' : 'warm',
  );
  const [replyLang, setReplyLang] = useState<ReplyTemplateLang>(lang);
  const [includePhone, setIncludePhone] = useState<boolean>(Boolean(settings.phone?.trim()));

  const [generating, setGenerating] = useState(false);
  const [draftText, setDraftText] = useState('');
  const [primaryDraft, setPrimaryDraft] = useState('');
  const [altDraft, setAltDraft] = useState('');
  const [showingAlt, setShowingAlt] = useState(false);
  const [toneNote, setToneNote] = useState('');
  const [draftEngine, setDraftEngine] = useState<'gemini-helium' | 'local' | null>(null);
  const [genError, setGenError] = useState('');
  const [copied, setCopied] = useState(false);
  const [savingReply, setSavingReply] = useState(false);
  const [savedBanner, setSavedBanner] = useState('');

  // Queue state
  const [queueFilter, setQueueFilter] = useState<'pending' | 'replied' | 'all'>('pending');

  // Templates state
  const [bandFilter, setBandFilter] = useState<'all' | ReplyRatingBand>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTplId, setEditingTplId] = useState<string | null>(null);
  const [tplName, setTplName] = useState('');
  const [tplTone, setTplTone] = useState<ReplyDraftTone>('warm');
  const [tplLang, setTplLang] = useState<ReplyTemplateLang>(lang);
  const [tplBand, setTplBand] = useState<ReplyRatingBand>('high');
  const [tplBody, setTplBody] = useState('');
  const [tplSignature, setTplSignature] = useState('');
  const [tplError, setTplError] = useState('');
  const [savingTpl, setSavingTpl] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [copiedTplId, setCopiedTplId] = useState<string | null>(null);

  // KPI metrics
  const pendingCount = useMemo(
    () =>
      reputationEntries.filter((e) => e.status === 'pending' || e.status === 'escalated').length,
    [reputationEntries],
  );
  const repliedCount = useMemo(
    () =>
      reputationEntries.filter((e) => e.status === 'replied' || e.status === 'resolved').length,
    [reputationEntries],
  );
  const replyRate = reputationEntries.length
    ? Math.round((repliedCount / reputationEntries.length) * 100)
    : 0;
  const avgRating = reputationEntries.length
    ? (
        reputationEntries.reduce((sum, e) => sum + e.rating, 0) / reputationEntries.length
      ).toFixed(1)
    : '—';

  const loadEntryIntoGenerator = (entry: CrmReputationEntry | null) => {
    setSavedBanner('');
    setGenError('');
    if (!entry) {
      setSelectedEntryId('');
      setAuthorName('');
      setPlatform('google');
      setRating(5);
      setComment('');
      setDraftText('');
      setDraftEngine(null);
      return;
    }
    setSelectedEntryId(entry.id);
    setAuthorName(entry.authorName);
    setPlatform(entry.platform);
    setRating(entry.rating);
    setComment(entry.comment);
    setTone(entry.rating <= 2 ? 'apologetic' : entry.rating === 3 ? 'professional' : 'warm');
    setDraftText(entry.replyText || '');
    setPrimaryDraft('');
    setAltDraft('');
    setShowingAlt(false);
    setToneNote('');
    setDraftEngine(null);
    setTab('generator');
  };

  const handleGenerate = async () => {
    const cleanComment = comment.trim();
    if (!cleanComment) {
      setGenError(c.errorNeedComment);
      return;
    }
    setGenError('');
    setSavedBanner('');
    setGenerating(true);
    try {
      const resp = await fetch('/api/review-reply-draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          comment: cleanComment,
          authorName: authorName.trim(),
          rating,
          platform,
          tone,
          lang: replyLang,
          companyName: settings.companyName,
          phone: settings.phone,
          includePhone: includePhone && Boolean(settings.phone?.trim()),
        }),
      });
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const data = (await resp.json()) as {
        draft?: string;
        altDraft?: string;
        toneNote?: string;
      };
      const main = (data.draft || '').trim();
      if (!main) throw new Error('Empty draft');
      const alt = (data.altDraft || main).trim();
      setPrimaryDraft(main);
      setAltDraft(alt);
      setDraftText(main);
      setShowingAlt(false);
      setToneNote((data.toneNote || '').trim());
      setDraftEngine('gemini-helium');
    } catch {
      const fallback = buildLocalFallback({
        authorName,
        rating,
        tone,
        replyLang,
        companyName: settings.companyName,
        phone: settings.phone,
        includePhone: includePhone && Boolean(settings.phone?.trim()),
      });
      setPrimaryDraft(fallback.draft);
      setAltDraft(fallback.altDraft);
      setDraftText(fallback.draft);
      setShowingAlt(false);
      setToneNote(fallback.toneNote);
      setDraftEngine('local');
    } finally {
      setGenerating(false);
    }
  };

  const handleCopyDraft = async () => {
    if (!draftText.trim()) return;
    try {
      await navigator.clipboard.writeText(draftText.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted frames
    }
  };

  const handleSaveToReview = async () => {
    if (!selectedEntry || !draftText.trim()) return;
    setSavingReply(true);
    setSavedBanner('');
    setGenError('');
    try {
      await onSaveEntry(
        {
          platform: selectedEntry.platform,
          authorName: selectedEntry.authorName,
          rating: selectedEntry.rating,
          comment: selectedEntry.comment,
          replyText: draftText.trim(),
          status: selectedEntry.status === 'escalated' ? 'resolved' : 'replied',
          sentiment: selectedEntry.sentiment,
          verified: selectedEntry.verified,
          customerId: selectedEntry.customerId,
          reviewedAtIso: selectedEntry.reviewedAtIso,
        },
        selectedEntry.id,
      );
      setSavedBanner(c.savedOnReview);
    } catch (err) {
      setGenError(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSavingReply(false);
    }
  };

  const openNewTemplateModal = (prefillBody = '') => {
    setEditingTplId(null);
    setTplName('');
    setTplTone(tone);
    setTplLang(replyLang);
    setTplBand(rating <= 2 ? 'low' : rating === 3 ? 'neutral' : 'high');
    setTplBody(prefillBody);
    setTplSignature(`— ${settings.companyName || '{entreprise}'}`);
    setTplError('');
    setModalOpen(true);
  };

  const openEditTemplateModal = (tpl: CrmReplyTemplate) => {
    setEditingTplId(tpl.id);
    setTplName(tpl.name);
    setTplTone(tpl.tone);
    setTplLang(tpl.language);
    setTplBand(tpl.ratingBand);
    setTplBody(tpl.body);
    setTplSignature(tpl.signature || '');
    setTplError('');
    setModalOpen(true);
  };

  const handleSubmitTemplate = async (e: FormEvent) => {
    e.preventDefault();
    if (!tplName.trim() || !tplBody.trim()) {
      setTplError(lang === 'fr' ? 'Nom et texte requis.' : 'Name and body are required.');
      return;
    }
    setSavingTpl(true);
    setTplError('');
    try {
      await onSaveTemplate(
        {
          name: tplName.trim(),
          tone: tplTone,
          language: tplLang,
          ratingBand: tplBand,
          body: tplBody.trim(),
          signature: tplSignature.trim(),
        },
        editingTplId || undefined,
      );
      setModalOpen(false);
    } catch (err) {
      setTplError(err instanceof Error ? err.message : 'Could not save template.');
    } finally {
      setSavingTpl(false);
    }
  };

  const filteredQueue = useMemo(() => {
    return reputationEntries.filter((entry) => {
      if (queueFilter === 'pending') {
        return entry.status === 'pending' || entry.status === 'escalated';
      }
      if (queueFilter === 'replied') {
        return entry.status === 'replied' || entry.status === 'resolved';
      }
      return true;
    });
  }, [reputationEntries, queueFilter]);

  const filteredTemplates = useMemo(() => {
    if (bandFilter === 'all') return templates;
    return templates.filter((t) => t.ratingBand === bandFilter);
  }, [templates, bandFilter]);

  const insertTemplate = (tpl: CrmReplyTemplate) => {
    const filledBody = interpolateVars(tpl.body, authorName, settings.companyName, settings.phone);
    const filledSig = tpl.signature
      ? `\n${interpolateVars(tpl.signature, authorName, settings.companyName, settings.phone)}`
      : '';
    setDraftText(`${filledBody}${filledSig}`.trim());
    setDraftEngine('local');
    setPrimaryDraft(`${filledBody}${filledSig}`.trim());
    setAltDraft('');
    setShowingAlt(false);
    setToneNote('');
    setSavedBanner('');
    setTab('generator');
  };

  const copyTemplate = async (tpl: CrmReplyTemplate) => {
    const filledBody = interpolateVars(tpl.body, authorName, settings.companyName, settings.phone);
    const filledSig = tpl.signature
      ? `\n${interpolateVars(tpl.signature, authorName, settings.companyName, settings.phone)}`
      : '';
    try {
      await navigator.clipboard.writeText(`${filledBody}${filledSig}`.trim());
      setCopiedTplId(tpl.id);
      setTimeout(() => setCopiedTplId(null), 1600);
    } catch {
      // Clipboard unavailable
    }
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
        <button
          type="button"
          onClick={() => openNewTemplateModal()}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16B8A6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#139E8F] transition-colors shrink-0"
        >
          <Plus className="h-4 w-4" />
          {c.addTemplateBtn}
        </button>
      </div>

      {/* Transparency Banner */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#16B8A6]/30 bg-[#16B8A6]/5 px-4 py-3 text-sm text-[#14213D] dark:text-slate-200">
        <Info className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
        <p>{c.transparencyNote}</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <KpiStat label={c.kpiPending} value={pendingCount} sub={c.kpiPendingSub} />
        <KpiStat label={c.kpiRate} value={`${replyRate}%`} sub={c.kpiRateSub} />
        <KpiStat label={c.kpiTemplates} value={templates.length} sub={c.kpiTemplatesSub} />
        <KpiStat
          label={c.kpiAvg}
          value={avgRating === '—' ? '—' : `${avgRating} ★`}
          sub={c.kpiAvgSub}
        />
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E5EAF1] dark:border-slate-800 pb-3">
        {[
          { id: 'generator' as const, label: c.tabGenerator, icon: Wand2 },
          { id: 'queue' as const, label: `${c.tabQueue} (${pendingCount})`, icon: MessageSquare },
          { id: 'templates' as const, label: `${c.tabTemplates} (${templates.length})`, icon: Bookmark },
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

      {/* TAB 1: GENERATOR */}
      {tab === 'generator' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Review Input */}
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-4">
            <div>
              <label className={crmLabelClass}>{c.sourceLabel}</label>
              <select
                value={selectedEntryId}
                onChange={(e) => {
                  const found = reputationEntries.find((x) => x.id === e.target.value) || null;
                  loadEntryIntoGenerator(found);
                }}
                className={crmInputClass}
              >
                <option value="">{c.customSource}</option>
                {reputationEntries.map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.rating}★ · {entry.authorName} ({entry.platform}) —{' '}
                    {entry.status === 'replied' || entry.status === 'resolved'
                      ? c.repliedBadge
                      : c.pendingBadge}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={crmLabelClass}>{c.authorLabel}</label>
                <input
                  type="text"
                  maxLength={120}
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder={c.authorPlaceholder}
                  className={crmInputClass}
                />
              </div>
              <div>
                <label className={crmLabelClass}>{c.platformLabel}</label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value as ReputationPlatform)}
                  className={crmInputClass}
                >
                  {REPUTATION_PLATFORMS.map((p) => (
                    <option key={p} value={p}>
                      {p.charAt(0).toUpperCase() + p.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className={crmLabelClass}>{c.ratingLabel}</label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      setRating(n);
                      if (n <= 2) setTone('apologetic');
                      else if (n === 3) setTone('professional');
                      else if (tone === 'apologetic') setTone('warm');
                    }}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-sm font-semibold transition-colors ${
                      n <= rating
                        ? 'border-amber-400 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                        : 'border-[#E5EAF1] dark:border-slate-700 text-slate-400'
                    }`}
                  >
                    <Star className={`h-3.5 w-3.5 ${n <= rating ? 'fill-amber-400 text-amber-400' : ''}`} />
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={crmLabelClass}>{c.reviewLabel}</label>
              <textarea
                rows={4}
                maxLength={1500}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={c.reviewPlaceholder}
                className={crmInputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={crmLabelClass}>{c.toneLabel}</label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value as ReplyDraftTone)}
                  className={crmInputClass}
                >
                  {REPLY_DRAFT_TONES.map((tKey) => (
                    <option key={tKey} value={tKey}>
                      {c.tones[tKey]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={crmLabelClass}>{c.langLabel}</label>
                <select
                  value={replyLang}
                  onChange={(e) => setReplyLang(e.target.value as ReplyTemplateLang)}
                  className={crmInputClass}
                >
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </select>
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-sm text-[#334155] dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={includePhone && Boolean(settings.phone?.trim())}
                disabled={!settings.phone?.trim()}
                onChange={(e) => setIncludePhone(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-[#16B8A6] focus:ring-[#16B8A6]"
              />
              <span>
                {c.includePhone}{' '}
                {settings.phone?.trim() ? (
                  <span className="text-[#64748B] dark:text-slate-400">({settings.phone})</span>
                ) : null}
              </span>
            </label>
            {!settings.phone?.trim() && (
              <p className="text-xs text-[#64748B] dark:text-slate-400 -mt-2">{c.noPhoneHint}</p>
            )}

            {genError && (
              <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 dark:border-rose-900/50 dark:bg-rose-950/30 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {genError}
              </div>
            )}

            <button
              type="button"
              onClick={() => void handleGenerate()}
              disabled={generating}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-4 py-3 text-sm font-semibold text-white dark:text-[#0B1220] hover:opacity-95 disabled:opacity-60 transition-opacity"
            >
              {generating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {c.generatingBtn}
                </>
              ) : (
                <>
                  <Wand2 className="h-4 w-4" />
                  {c.generateBtn}
                </>
              )}
            </button>
          </div>

          {/* Right: Output Draft */}
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.draftHeader}
                </h3>
                {draftEngine && (
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                      draftEngine === 'gemini-helium'
                        ? 'bg-[#16B8A6]/15 text-[#0F766E] dark:text-[#2DD4BF]'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {draftEngine === 'gemini-helium' ? c.engineAi : c.engineLocal}
                  </span>
                )}
              </div>

              {draftEngine === 'local' && primaryDraft && (
                <p className="text-xs text-[#64748B] dark:text-slate-400 bg-[#F4F7FB] dark:bg-slate-900 rounded-xl px-3 py-2">
                  {c.localFallbackHint}
                </p>
              )}

              <textarea
                rows={8}
                maxLength={1200}
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                placeholder={c.emptyDraftHint}
                className={crmInputClass}
              />

              {toneNote && (
                <p className="text-xs text-[#475569] dark:text-slate-400 italic">{toneNote}</p>
              )}

              {altDraft && altDraft !== primaryDraft && (
                <button
                  type="button"
                  onClick={() => {
                    const nextShowAlt = !showingAlt;
                    setShowingAlt(nextShowAlt);
                    setDraftText(nextShowAlt ? altDraft : primaryDraft);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16B8A6] hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {showingAlt ? c.usePrimaryBtn : c.useAltBtn}
                </button>
              )}

              {savedBanner && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 dark:border-emerald-900/50 dark:bg-emerald-950/30 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <Check className="h-4 w-4 shrink-0" />
                  {savedBanner}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E5EAF1] dark:border-slate-800">
              <button
                type="button"
                onClick={() => void handleCopyDraft()}
                disabled={!draftText.trim()}
                className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-3.5 py-2 text-sm font-semibold text-[#14213D] dark:text-white hover:bg-[#F4F7FB] dark:hover:bg-slate-800 disabled:opacity-40 transition-colors"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                {copied ? c.copiedBtn : c.copyBtn}
              </button>

              {selectedEntry && (
                <button
                  type="button"
                  onClick={() => void handleSaveToReview()}
                  disabled={!draftText.trim() || savingReply}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-3.5 py-2 text-sm font-semibold text-white hover:bg-[#139E8F] disabled:opacity-40 transition-colors"
                >
                  {savingReply ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {savingReply ? c.savingBtn : c.saveToReviewBtn}
                </button>
              )}

              <button
                type="button"
                onClick={() => openNewTemplateModal(draftText.trim())}
                disabled={!draftText.trim()}
                className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-3.5 py-2 text-sm font-semibold text-[#475569] dark:text-slate-300 hover:bg-[#F4F7FB] dark:hover:bg-slate-800 disabled:opacity-40 transition-colors ml-auto"
              >
                <Save className="h-4 w-4" />
                {c.saveDraftAsTpl}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: QUEUE */}
      {tab === 'queue' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'pending', label: c.filterPending },
                { id: 'replied', label: c.filterReplied },
                { id: 'all', label: c.filterAll },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setQueueFilter(f.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  queueFilter === f.id
                    ? 'border-[#16B8A6] bg-[#16B8A6]/10 text-[#0F766E] dark:text-[#2DD4BF]'
                    : 'border-[#E5EAF1] dark:border-slate-700 text-[#475569] dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {filteredQueue.length === 0 ? (
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-8 text-center text-sm text-[#64748B] dark:text-slate-400">
              {c.queueEmpty}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredQueue.map((entry) => {
                const statusBadge =
                  entry.status === 'escalated'
                    ? c.escalatedBadge
                    : entry.status === 'pending'
                      ? c.pendingBadge
                      : entry.status === 'resolved'
                        ? c.resolvedBadge
                        : c.repliedBadge;
                const badgeCls =
                  entry.status === 'escalated'
                    ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
                    : entry.status === 'pending'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                      : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300';
                return (
                  <div
                    key={entry.id}
                    className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-display font-bold text-[#14213D] dark:text-white truncate">
                            {entry.authorName}
                          </span>
                          <span className="text-xs uppercase font-semibold text-[#64748B] dark:text-slate-400">
                            {entry.platform}
                          </span>
                        </div>
                        <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold shrink-0 ${badgeCls}`}>
                          {statusBadge}
                        </span>
                      </div>

                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`h-3.5 w-3.5 ${
                              n <= entry.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-700'
                            }`}
                          />
                        ))}
                      </div>

                      <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                        {entry.comment}
                      </p>

                      {entry.replyText && (
                        <div className="rounded-xl bg-[#F4F7FB] dark:bg-slate-900 p-3 text-xs text-[#475569] dark:text-slate-300">
                          {entry.replyText}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => loadEntryIntoGenerator(entry)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-3.5 py-2 text-xs font-semibold text-white dark:text-[#0B1220] hover:opacity-95 transition-opacity"
                    >
                      <Wand2 className="h-3.5 w-3.5" />
                      {c.draftReplyBtn}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: SAVED TEMPLATES */}
      {tab === 'templates' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: c.bandAll },
                { id: 'high', label: c.bandHigh },
                { id: 'neutral', label: c.bandNeutral },
                { id: 'low', label: c.bandLow },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setBandFilter(f.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  bandFilter === f.id
                    ? 'border-[#16B8A6] bg-[#16B8A6]/10 text-[#0F766E] dark:text-[#2DD4BF]'
                    : 'border-[#E5EAF1] dark:border-slate-700 text-[#475569] dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {filteredTemplates.length === 0 ? (
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-8 text-center text-sm text-[#64748B] dark:text-slate-400">
              {c.templatesEmpty}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTemplates.map((tpl) => (
                <div
                  key={tpl.id}
                  className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display font-bold text-[#14213D] dark:text-white">
                          {tpl.name}
                        </h4>
                        <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                          {tpl.ratingBand === 'high'
                            ? c.bandHigh
                            : tpl.ratingBand === 'neutral'
                              ? c.bandNeutral
                              : c.bandLow}{' '}
                          · {c.tones[tpl.tone]} · {tpl.language.toUpperCase()}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-[#334155] dark:text-slate-300 whitespace-pre-line">
                      {tpl.body}
                    </p>
                    {tpl.signature && (
                      <p className="text-xs text-[#64748B] dark:text-slate-400 italic">
                        {tpl.signature}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E5EAF1] dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => insertTemplate(tpl)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#139E8F]"
                    >
                      <Wand2 className="h-3.5 w-3.5" />
                      {c.insertBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => void copyTemplate(tpl)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#334155] dark:text-slate-200"
                    >
                      {copiedTplId === tpl.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedTplId === tpl.id ? c.copiedBtn : c.copyBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditTemplateModal(tpl)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#475569] dark:text-slate-300 ml-auto"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      {c.editBtn}
                    </button>
                    {deleteConfirmId === tpl.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            void onDeleteTemplate(tpl.id);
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
                        onClick={() => setDeleteConfirmId(tpl.id)}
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

      {/* Template Modal */}
      <CrmModal
        open={modalOpen}
        title={editingTplId ? c.modalEditTitle : c.modalNewTitle}
        subtitle={c.modalSubtitle}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={(e) => void handleSubmitTemplate(e)} className="space-y-4">
          <div>
            <label className={crmLabelClass}>{c.tplNameLabel}</label>
            <input
              type="text"
              required
              maxLength={REPLY_TEMPLATE_LIMITS.name}
              value={tplName}
              onChange={(e) => setTplName(e.target.value)}
              placeholder={c.tplNamePlaceholder}
              className={crmInputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className={crmLabelClass}>{c.tplBandLabel}</label>
              <select
                value={tplBand}
                onChange={(e) => setTplBand(e.target.value as ReplyRatingBand)}
                className={crmInputClass}
              >
                {REPLY_RATING_BANDS.map((b) => (
                  <option key={b} value={b}>
                    {b === 'high' ? c.bandHigh : b === 'neutral' ? c.bandNeutral : c.bandLow}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>{c.toneLabel}</label>
              <select
                value={tplTone}
                onChange={(e) => setTplTone(e.target.value as ReplyDraftTone)}
                className={crmInputClass}
              >
                {REPLY_DRAFT_TONES.map((tKey) => (
                  <option key={tKey} value={tKey}>
                    {c.tones[tKey]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>{c.langLabel}</label>
              <select
                value={tplLang}
                onChange={(e) => setTplLang(e.target.value as ReplyTemplateLang)}
                className={crmInputClass}
              >
                {REPLY_TEMPLATE_LANGS.map((l) => (
                  <option key={l} value={l}>
                    {l.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className={crmLabelClass}>{c.tplBodyLabel}</label>
            <textarea
              required
              rows={5}
              maxLength={REPLY_TEMPLATE_LIMITS.body}
              value={tplBody}
              onChange={(e) => setTplBody(e.target.value)}
              placeholder={c.tplBodyPlaceholder}
              className={crmInputClass}
            />
          </div>

          <div>
            <label className={crmLabelClass}>{c.tplSigLabel}</label>
            <input
              type="text"
              maxLength={REPLY_TEMPLATE_LIMITS.signature}
              value={tplSignature}
              onChange={(e) => setTplSignature(e.target.value)}
              placeholder={c.tplSigPlaceholder}
              className={crmInputClass}
            />
          </div>

          {tplError && <p className="text-xs text-rose-600 dark:text-rose-400">{tplError}</p>}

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
              disabled={savingTpl}
              className="rounded-xl bg-[#16B8A6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#139E8F] disabled:opacity-60"
            >
              {c.saveTplBtn}
            </button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}
