import { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  Sparkles,
  Image as ImageIcon,
  Download,
  Copy,
  Check,
  Plus,
  Trash2,
  Star,
  Info,
  Save,
  Palette,
  CopyPlus,
  X,
  Phone,
  Globe,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmConfig,
  type CrmReviewCard,
  type CrmSettings,
  type ReviewCardTheme,
  REVIEW_CARD_LIMITS,
} from '../../types/crm';
import { normalizeSafeUrl } from './cardOcr';
import { crmInputClass, crmLabelClass } from './CrmShared';

interface ReviewCardStudioViewProps {
  lang: Lang;
  cards: CrmReviewCard[];
  settings: CrmSettings;
  config: CrmConfig;
  onSaveCard: (
    input: Omit<CrmReviewCard, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmReviewCard>;
  onDeleteCard: (id: string) => Promise<void>;
}

const COLOR_SWATCHES = ['#16B8A6', '#0E7A6E', '#14213D', '#2563EB', '#D97706', '#E11D48'];

const THEME_STYLES: Record<
  ReviewCardTheme,
  {
    bg: string;
    cardBg: string;
    textPrimary: string;
    textSecondary: string;
    canvasBg: string;
    canvasText: string;
    canvasMuted: string;
    canvasBorder: string;
  }
> = {
  light: {
    bg: 'bg-white border-[#E5EAF1]',
    cardBg: 'bg-[#F7F9FC]',
    textPrimary: 'text-[#14213D]',
    textSecondary: 'text-[#475569]',
    canvasBg: '#FFFFFF',
    canvasText: '#14213D',
    canvasMuted: '#475569',
    canvasBorder: '#E2E8F0',
  },
  navy: {
    bg: 'bg-[#14213D] border-[#22335A]',
    cardBg: 'bg-white/10',
    textPrimary: 'text-white',
    textSecondary: 'text-slate-300',
    canvasBg: '#14213D',
    canvasText: '#FFFFFF',
    canvasMuted: '#CBD5E1',
    canvasBorder: '#24355C',
  },
  teal: {
    bg: 'bg-[#0E7A6E] border-[#16B8A6]/40',
    cardBg: 'bg-white/12',
    textPrimary: 'text-white',
    textSecondary: 'text-teal-100',
    canvasBg: '#0E7A6E',
    canvasText: '#FFFFFF',
    canvasMuted: '#CCFBF1',
    canvasBorder: '#16B8A6',
  },
};

const COPY = {
  fr: {
    title: 'Carte d’avis personnalisée avec logo',
    subtitle: 'Créez des cartes imprimables à vos couleurs avec votre logo, votre message et un QR code prêt à scanner.',
    newCard: 'Nouvelle carte',
    duplicate: 'Dupliquer',
    notice: 'Votre logo importé depuis l’appareil reste dans le navigateur et est intégré directement dans l’image PNG téléchargée (aucun fichier lourd n’est stocké en base). Tous vos textes, couleurs, thèmes et liens sont sauvegardés en direct.',
    savedCards: 'Vos modèles enregistrés',
    noCards: 'Aucun modèle enregistré. Créez votre première carte ci-dessous.',
    fName: 'Nom du modèle *',
    fHeadline: 'Titre principal *',
    fMessage: 'Message personnalisé',
    fCta: 'Texte d’action (bouton / légende QR)',
    fLogoUpload: 'Importer votre logo (aperçu & PNG local)',
    fLogoReplace: 'Remplacer le logo',
    fLogoRemove: 'Retirer',
    fLogoUrl: 'Ou URL HTTPS du logo (optionnel)',
    fReviewUrl: 'Lien d’avis Google (laisser vide pour utiliser le lien global)',
    fTheme: 'Thème de la carte',
    themeLight: 'Clair',
    themeNavy: 'Bleu nuit',
    themeTeal: 'Turquoise',
    fColor: 'Couleur d’accent',
    fToggles: 'Éléments affichés',
    tStars: '5 étoiles dorées',
    tPhone: 'Numéro de téléphone',
    tWebsite: 'Ville / site web',
    saveBtn: 'Enregistrer la carte',
    savingBtn: 'Enregistrement...',
    savedOk: 'Enregistré',
    deleteBtn: 'Supprimer',
    confirmDelete: 'Confirmer ?',
    cancel: 'Annuler',
    previewTitle: 'Aperçu en direct',
    downloadPng: 'Télécharger la carte PNG (HD)',
    downloading: 'Génération...',
    copyMsg: 'Copier le message + lien',
    copied: 'Copié',
    qrMissing: 'Ajoutez un lien d’avis Google pour activer le QR code.',
    errRequired: 'Le nom du modèle et le titre principal sont obligatoires.',
    errUrl: 'Les liens doivent commencer par https:// ou http://',
    defaultName: 'Nouvelle carte d’avis',
    defaultHeadline: 'Merci pour votre confiance !',
    defaultMessage: 'Scannez ce QR code pour laisser votre avis Google en 30 secondes. Merci pour votre soutien !',
    defaultCta: 'Scannez pour laisser un avis Google',
    copySuffix: 'Nouveau modèle',
  },
  en: {
    title: 'Custom Branded Review Card',
    subtitle: 'Design print-ready Google review cards with your logo, colors, message, and a live scannable QR code.',
    newCard: 'New Card',
    duplicate: 'Duplicate',
    notice: 'Uploaded local logos stay in your browser and are embedded directly into the downloaded HD PNG (no heavy files stored in the database). All text, colors, themes, and links sync live.',
    savedCards: 'Saved Card Designs',
    noCards: 'No saved designs yet. Customize your first card below.',
    fName: 'Design Name *',
    fHeadline: 'Main Headline *',
    fMessage: 'Custom Message',
    fCta: 'Call-to-Action Label',
    fLogoUpload: 'Upload Company Logo (local preview & PNG)',
    fLogoReplace: 'Replace logo',
    fLogoRemove: 'Remove',
    fLogoUrl: 'Or HTTPS Logo URL (optional)',
    fReviewUrl: 'Google Review URL (leave empty to use global link)',
    fTheme: 'Card Theme',
    themeLight: 'Light',
    themeNavy: 'Navy',
    themeTeal: 'Teal',
    fColor: 'Accent Color',
    fToggles: 'Visible Elements',
    tStars: '5 golden stars',
    tPhone: 'Phone number',
    tWebsite: 'City / website',
    saveBtn: 'Save Card',
    savingBtn: 'Saving...',
    savedOk: 'Saved',
    deleteBtn: 'Delete',
    confirmDelete: 'Confirm?',
    cancel: 'Cancel',
    previewTitle: 'Live Preview',
    downloadPng: 'Download HD Card (PNG)',
    downloading: 'Rendering...',
    copyMsg: 'Copy message + link',
    copied: 'Copied',
    qrMissing: 'Add a Google review URL to activate the QR code.',
    errRequired: 'Design name and headline are required.',
    errUrl: 'Links must start with https:// or http://',
    defaultName: 'New Review Card',
    defaultHeadline: 'Thank you for choosing us!',
    defaultMessage: 'Scan this QR code to leave a quick Google review in 30 seconds. Your feedback means a lot!',
    defaultCta: 'Scan to leave a Google Review',
    copySuffix: 'Copy',
  },
  es: {
    title: 'Tarjeta de reseñas con tu logo',
    subtitle: 'Diseña tarjetas listas para imprimir con tu logo, colores, mensaje y un código QR listo para escanear.',
    newCard: 'Nueva tarjeta',
    duplicate: 'Duplicar',
    notice: 'Tu logo subido desde el dispositivo permanece en el navegador y se integra directamente en el PNG descargado (no se guardan archivos pesados en la base de datos). Textos, colores, temas y enlaces se sincronizan al instante.',
    savedCards: 'Diseños guardados',
    noCards: 'Aún no hay diseños guardados. Personaliza tu primera tarjeta abajo.',
    fName: 'Nombre del diseño *',
    fHeadline: 'Título principal *',
    fMessage: 'Mensaje personalizado',
    fCta: 'Texto de acción (botón / QR)',
    fLogoUpload: 'Subir logo de empresa (vista local y PNG)',
    fLogoReplace: 'Cambiar logo',
    fLogoRemove: 'Quitar',
    fLogoUrl: 'O URL HTTPS del logo (opcional)',
    fReviewUrl: 'Enlace de reseña Google (vacío = enlace global)',
    fTheme: 'Tema de la tarjeta',
    themeLight: 'Claro',
    themeNavy: 'Azul marino',
    themeTeal: 'Turquesa',
    fColor: 'Color de acento',
    fToggles: 'Elementos visibles',
    tStars: '5 estrellas doradas',
    tPhone: 'Teléfono',
    tWebsite: 'Ciudad / web',
    saveBtn: 'Guardar tarjeta',
    savingBtn: 'Guardando...',
    savedOk: 'Guardado',
    deleteBtn: 'Eliminar',
    confirmDelete: '¿Confirmar?',
    cancel: 'Cancelar',
    previewTitle: 'Vista previa',
    downloadPng: 'Descargar tarjeta PNG (HD)',
    downloading: 'Generando...',
    copyMsg: 'Copiar mensaje + enlace',
    copied: 'Copiado',
    qrMissing: 'Añade un enlace de Google para activar el código QR.',
    errRequired: 'El nombre y el título son obligatorios.',
    errUrl: 'Los enlaces deben empezar por https:// o http://',
    defaultName: 'Nueva tarjeta',
    defaultHeadline: '¡Gracias por tu confianza!',
    defaultMessage: 'Escanea este código QR para dejarnos tu reseña en Google en 30 segundos. ¡Gracias!',
    defaultCta: 'Escanea para dejar una reseña',
    copySuffix: 'Copia',
  },
} as const;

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

function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, spikes: number, outerR: number, innerR: number) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerR);
  ctx.closePath();
  ctx.fill();
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 4);
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function ReviewCardStudioView({
  lang,
  cards,
  settings,
  config,
  onSaveCard,
  onDeleteCard,
}: ReviewCardStudioViewProps) {
  const c = COPY[lang];
  const company = settings.companyName || 'LocalBoost';
  const fileRef = useRef<HTMLInputElement>(null);

  const [selectedId, setSelectedId] = useState<string>(cards[0]?.id || '');
  const [localLogoUrl, setLocalLogoUrl] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [savedFlag, setSavedFlag] = useState(false);
  const [rendering, setRendering] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [draft, setDraft] = useState<{
    name: string;
    headline: string;
    message: string;
    ctaLabel: string;
    accentColor: string;
    theme: ReviewCardTheme;
    showStars: boolean;
    showPhone: boolean;
    showWebsite: boolean;
    logoUrl: string;
    reviewUrl: string;
  }>(() => {
    const first = cards[0];
    return first
      ? {
          name: first.name,
          headline: first.headline,
          message: first.message,
          ctaLabel: first.ctaLabel,
          accentColor: first.accentColor,
          theme: first.theme,
          showStars: first.showStars,
          showPhone: first.showPhone,
          showWebsite: first.showWebsite,
          logoUrl: first.logoUrl,
          reviewUrl: first.reviewUrl,
        }
      : {
          name: c.defaultName,
          headline: c.defaultHeadline,
          message: c.defaultMessage,
          ctaLabel: c.defaultCta,
          accentColor: '#16B8A6',
          theme: 'light',
          showStars: true,
          showPhone: true,
          showWebsite: true,
          logoUrl: '',
          reviewUrl: '',
        };
  });

  // Sync draft when user picks another card
  const loadCardIntoDraft = (card: CrmReviewCard) => {
    setSelectedId(card.id);
    setDraft({
      name: card.name,
      headline: card.headline,
      message: card.message,
      ctaLabel: card.ctaLabel,
      accentColor: card.accentColor,
      theme: card.theme,
      showStars: card.showStars,
      showPhone: card.showPhone,
      showWebsite: card.showWebsite,
      logoUrl: card.logoUrl,
      reviewUrl: card.reviewUrl,
    });
    setErrorMsg('');
    setConfirmDeleteId('');
  };

  useEffect(() => {
    if (!selectedId && cards.length > 0) {
      loadCardIntoDraft(cards[0]);
    }
  }, [cards.length]);

  useEffect(() => {
    return () => {
      if (localLogoUrl) URL.revokeObjectURL(localLogoUrl);
    };
  }, [localLogoUrl]);

  const effectiveReviewUrl = useMemo(
    () => normalizeSafeUrl(draft.reviewUrl.trim()) || normalizeSafeUrl((config.googleReviewUrl || '').trim()),
    [draft.reviewUrl, config.googleReviewUrl],
  );

  const effectiveLogoSrc = useMemo(
    () => localLogoUrl || normalizeSafeUrl(draft.logoUrl.trim()) || '',
    [localLogoUrl, draft.logoUrl],
  );

  useEffect(() => {
    let cancelled = false;
    if (!effectiveReviewUrl) {
      setQrDataUrl('');
      return;
    }
    QRCode.toDataURL(effectiveReviewUrl, {
      width: 320,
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
  }, [effectiveReviewUrl]);

  const theme = THEME_STYLES[draft.theme] || THEME_STYLES.light;
  const accent = /^#[0-9a-fA-F]{6}$/.test(draft.accentColor) ? draft.accentColor : '#16B8A6';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localLogoUrl) URL.revokeObjectURL(localLogoUrl);
    setLocalLogoUrl(URL.createObjectURL(file));
    e.target.value = '';
  };

  const handleNewCard = () => {
    setSelectedId('');
    setDraft({
      name: c.defaultName,
      headline: c.defaultHeadline,
      message: c.defaultMessage,
      ctaLabel: c.defaultCta,
      accentColor: '#16B8A6',
      theme: 'light',
      showStars: true,
      showPhone: true,
      showWebsite: true,
      logoUrl: '',
      reviewUrl: '',
    });
    setErrorMsg('');
  };

  const handleSave = async () => {
    const cleanName = draft.name.trim();
    const cleanHeadline = draft.headline.trim();
    if (!cleanName || !cleanHeadline) {
      setErrorMsg(c.errRequired);
      return;
    }
    if (draft.logoUrl.trim() && !normalizeSafeUrl(draft.logoUrl.trim())) {
      setErrorMsg(c.errUrl);
      return;
    }
    if (draft.reviewUrl.trim() && !normalizeSafeUrl(draft.reviewUrl.trim())) {
      setErrorMsg(c.errUrl);
      return;
    }
    setErrorMsg('');
    setSaving(true);
    try {
      const saved = await onSaveCard(
        {
          name: cleanName,
          headline: cleanHeadline,
          message: draft.message.trim(),
          ctaLabel: draft.ctaLabel.trim(),
          accentColor: accent,
          theme: draft.theme,
          showStars: draft.showStars,
          showPhone: draft.showPhone,
          showWebsite: draft.showWebsite,
          logoUrl: draft.logoUrl.trim() ? normalizeSafeUrl(draft.logoUrl.trim()) : '',
          reviewUrl: draft.reviewUrl.trim() ? normalizeSafeUrl(draft.reviewUrl.trim()) : '',
        },
        selectedId || undefined,
      );
      setSelectedId(saved.id);
      setSavedFlag(true);
      window.setTimeout(() => setSavedFlag(false), 2000);
    } finally {
      setSaving(false);
    }
  };

  const handleDuplicate = async () => {
    setSaving(true);
    try {
      const saved = await onSaveCard({
        name: `${draft.name.trim() || c.defaultName} (${c.copySuffix})`.slice(0, REVIEW_CARD_LIMITS.name),
        headline: draft.headline.trim() || c.defaultHeadline,
        message: draft.message.trim(),
        ctaLabel: draft.ctaLabel.trim(),
        accentColor: accent,
        theme: draft.theme,
        showStars: draft.showStars,
        showPhone: draft.showPhone,
        showWebsite: draft.showWebsite,
        logoUrl: draft.logoUrl.trim() ? normalizeSafeUrl(draft.logoUrl.trim()) : '',
        reviewUrl: draft.reviewUrl.trim() ? normalizeSafeUrl(draft.reviewUrl.trim()) : '',
      });
      loadCardIntoDraft(saved);
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadPng = async () => {
    setRendering(true);
    try {
      const W = 800;
      const H = 1120;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Background
      ctx.fillStyle = theme.canvasBg;
      ctx.fillRect(0, 0, W, H);

      // Subtle border
      ctx.strokeStyle = theme.canvasBorder;
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, W - 4, H - 4);

      // Top accent stripe
      ctx.fillStyle = accent;
      ctx.fillRect(0, 0, W, 24);

      let y = 104;

      // Logo or initials
      let drewLogo = false;
      if (effectiveLogoSrc) {
        const img = await loadImage(effectiveLogoSrc);
        if (img) {
          const maxW = 240;
          const maxH = 120;
          const ratio = Math.min(maxW / img.width, maxH / img.height, 1.8);
          const drawW = img.width * ratio;
          const drawH = img.height * ratio;
          ctx.drawImage(img, (W - drawW) / 2, y, drawW, drawH);
          y += drawH + 34;
          drewLogo = true;
        }
      }
      if (!drewLogo) {
        ctx.fillStyle = accent;
        drawRoundedRect(ctx, W / 2 - 52, y, 104, 104, 24);
        ctx.fill();
        ctx.fillStyle = '#0B1426';
        ctx.font = 'bold 40px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(company.slice(0, 2).toUpperCase(), W / 2, y + 54);
        y += 136;
      }

      // Company name
      ctx.fillStyle = theme.canvasText;
      ctx.font = 'bold 34px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(company, W / 2, y);
      y += 58;

      // Stars
      if (draft.showStars) {
        ctx.fillStyle = '#FBBF24';
        const starGap = 52;
        const startX = W / 2 - starGap * 2;
        for (let i = 0; i < 5; i++) {
          drawStar(ctx, startX + i * starGap, y + 20, 5, 20, 9);
        }
        y += 66;
      }

      // Headline
      ctx.fillStyle = theme.canvasText;
      ctx.font = 'bold 42px system-ui, -apple-system, sans-serif';
      const headLines = wrapText(ctx, draft.headline || c.defaultHeadline, W - 120);
      for (const hl of headLines.slice(0, 2)) {
        ctx.fillText(hl, W / 2, y);
        y += 52;
      }
      y += 14;

      // Message
      ctx.fillStyle = theme.canvasMuted;
      ctx.font = '26px system-ui, -apple-system, sans-serif';
      const msgLines = wrapText(ctx, draft.message || c.defaultMessage, W - 140);
      for (const ml of msgLines) {
        ctx.fillText(ml, W / 2, y);
        y += 38;
      }
      y += 34;

      // QR box
      const qrSize = 270;
      const boxPad = 24;
      const boxX = (W - (qrSize + boxPad * 2)) / 2;
      ctx.fillStyle = '#FFFFFF';
      drawRoundedRect(ctx, boxX, y, qrSize + boxPad * 2, qrSize + boxPad * 2, 24);
      ctx.fill();
      ctx.strokeStyle = theme.canvasBorder;
      ctx.lineWidth = 2;
      ctx.stroke();

      if (qrDataUrl) {
        const qrImg = await loadImage(qrDataUrl);
        if (qrImg) {
          ctx.drawImage(qrImg, boxX + boxPad, y + boxPad, qrSize, qrSize);
        }
      } else {
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 24px system-ui, -apple-system, sans-serif';
        ctx.textBaseline = 'middle';
        ctx.fillText('QR CODE', W / 2, y + boxPad + qrSize / 2);
        ctx.textBaseline = 'top';
      }
      y += qrSize + boxPad * 2 + 34;

      // CTA Pill
      if (draft.ctaLabel.trim()) {
        ctx.font = 'bold 24px system-ui, -apple-system, sans-serif';
        const pillText = draft.ctaLabel.trim().slice(0, 42);
        const pillW = Math.min(W - 120, Math.max(360, ctx.measureText(pillText).width + 64));
        const pillH = 64;
        ctx.fillStyle = accent;
        drawRoundedRect(ctx, (W - pillW) / 2, y, pillW, pillH, 16);
        ctx.fill();
        ctx.fillStyle = '#0B1426';
        ctx.textBaseline = 'middle';
        ctx.fillText(pillText, W / 2, y + pillH / 2);
      }

      // Footer info
      const footerParts: string[] = [];
      if (draft.showPhone && settings.phone) footerParts.push(settings.phone);
      if (draft.showWebsite && (settings.city || settings.state)) {
        footerParts.push([settings.city, settings.state].filter(Boolean).join(', '));
      }
      if (footerParts.length > 0) {
        ctx.fillStyle = theme.canvasMuted;
        ctx.font = '22px system-ui, -apple-system, sans-serif';
        ctx.textBaseline = 'bottom';
        ctx.fillText(footerParts.join('  •  '), W / 2, H - 36);
      }

      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      const slug = (draft.name || 'carte-avis')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      a.href = dataUrl;
      a.download = `carte-avis-${slug || 'google'}.png`;
      a.click();
    } finally {
      setRendering(false);
    }
  };

  const handleCopyMsg = () => {
    const text = [draft.headline, draft.message, effectiveReviewUrl].filter(Boolean).join('\n\n');
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey('msg');
    window.setTimeout(() => setCopiedKey(''), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white flex items-center gap-2.5">
            <Sparkles className="h-6 w-6 text-[#16B8A6] shrink-0" />
            <span>{c.title}</span>
          </h2>
          <p className="mt-1 text-sm text-[#475569] dark:text-slate-300 max-w-2xl">
            {c.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDuplicate}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3.5 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-100 hover:border-[#16B8A6]"
          >
            <CopyPlus className="h-4 w-4" />
            <span>{c.duplicate}</span>
          </button>
          <button
            type="button"
            onClick={handleNewCard}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-[#0B1426] hover:opacity-95"
          >
            <Plus className="h-4 w-4" />
            <span>{c.newCard}</span>
          </button>
        </div>
      </div>

      {/* Transparency banner */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F7F9FC] dark:bg-slate-900/60 px-4 py-3 text-xs text-[#475569] dark:text-slate-300">
        <Info className="h-4 w-4 shrink-0 text-[#16B8A6] mt-0.5" />
        <span>{c.notice}</span>
      </div>

      {/* Saved Card Switcher */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-[#14213D] dark:text-slate-200">{c.savedCards}</p>
        {cards.length === 0 ? (
          <p className="text-xs text-[#64748B] dark:text-slate-400">{c.noCards}</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {cards.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => loadCardIntoDraft(card)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selectedId === card.id
                    ? 'border-[#16B8A6] bg-[#16B8A6]/12 text-[#0E7A6E] dark:text-[#16B8A6]'
                    : 'border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] text-[#334155] dark:text-slate-300 hover:border-[#16B8A6]'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: card.accentColor || '#16B8A6' }}
                />
                <span>{card.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Studio Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* Editor (3 cols) */}
        <div className="lg:col-span-3 rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={crmLabelClass}>{c.fName}</label>
              <input
                value={draft.name}
                maxLength={REVIEW_CARD_LIMITS.name}
                onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))}
                className={crmInputClass}
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.fHeadline}</label>
              <input
                value={draft.headline}
                maxLength={REVIEW_CARD_LIMITS.headline}
                onChange={(e) => setDraft((p) => ({ ...p, headline: e.target.value }))}
                className={crmInputClass}
              />
            </div>
          </div>

          <div>
            <label className={crmLabelClass}>{c.fMessage}</label>
            <textarea
              rows={3}
              maxLength={REVIEW_CARD_LIMITS.message}
              value={draft.message}
              onChange={(e) => setDraft((p) => ({ ...p, message: e.target.value }))}
              className={crmInputClass}
            />
          </div>

          <div>
            <label className={crmLabelClass}>{c.fCta}</label>
            <input
              value={draft.ctaLabel}
              maxLength={REVIEW_CARD_LIMITS.ctaLabel}
              onChange={(e) => setDraft((p) => ({ ...p, ctaLabel: e.target.value }))}
              className={crmInputClass}
            />
          </div>

          {/* Logo upload + optional HTTPS URL */}
          <div className="space-y-3 pt-2 border-t border-[#E5EAF1] dark:border-slate-800">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#94A3B8] dark:border-slate-600 px-4 py-2.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
              >
                <ImageIcon className="h-4 w-4 text-[#16B8A6]" />
                <span>{localLogoUrl ? c.fLogoReplace : c.fLogoUpload}</span>
              </button>
              {localLogoUrl && (
                <button
                  type="button"
                  onClick={() => {
                    URL.revokeObjectURL(localLogoUrl);
                    setLocalLogoUrl(null);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-rose-600"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>{c.fLogoRemove}</span>
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={crmLabelClass}>{c.fLogoUrl}</label>
                <input
                  type="url"
                  value={draft.logoUrl}
                  maxLength={REVIEW_CARD_LIMITS.logoUrl}
                  placeholder="https://..."
                  onChange={(e) => setDraft((p) => ({ ...p, logoUrl: e.target.value }))}
                  className={crmInputClass}
                />
              </div>
              <div>
                <label className={crmLabelClass}>{c.fReviewUrl}</label>
                <input
                  type="url"
                  value={draft.reviewUrl}
                  maxLength={REVIEW_CARD_LIMITS.reviewUrl}
                  placeholder={config.googleReviewUrl || 'https://g.page/r/...'}
                  onChange={(e) => setDraft((p) => ({ ...p, reviewUrl: e.target.value }))}
                  className={crmInputClass}
                />
              </div>
            </div>
          </div>

          {/* Theme + Accent Color */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E5EAF1] dark:border-slate-800">
            <div className="space-y-2">
              <label className={crmLabelClass}>{c.fTheme}</label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    ['light', c.themeLight],
                    ['navy', c.themeNavy],
                    ['teal', c.themeTeal],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, theme: id }))}
                    className={`rounded-lg border px-2 py-2 text-xs font-semibold transition-colors ${
                      draft.theme === id
                        ? 'border-[#16B8A6] bg-[#16B8A6]/12 text-[#0E7A6E] dark:text-[#16B8A6]'
                        : 'border-[#D8E1EC] dark:border-slate-700 text-[#475569] dark:text-slate-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className={`${crmLabelClass} flex items-center gap-1.5`}>
                <Palette className="h-3.5 w-3.5 text-[#16B8A6]" />
                <span>{c.fColor}</span>
              </label>
              <div className="flex flex-wrap items-center gap-2">
                {COLOR_SWATCHES.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, accentColor: hex }))}
                    className={`h-7 w-7 rounded-full border-2 transition-transform hover:scale-105 ${
                      accent.toLowerCase() === hex.toLowerCase()
                        ? 'border-[#14213D] dark:border-white scale-110'
                        : 'border-transparent'
                    }`}
                    style={{ backgroundColor: hex }}
                    aria-label={hex}
                  />
                ))}
                <input
                  type="color"
                  value={accent}
                  onChange={(e) => setDraft((p) => ({ ...p, accentColor: e.target.value }))}
                  className="h-7 w-10 rounded cursor-pointer border border-[#D8E1EC] dark:border-slate-700 bg-transparent"
                  aria-label="Custom color"
                />
              </div>
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-2 pt-2 border-t border-[#E5EAF1] dark:border-slate-800">
            <label className={crmLabelClass}>{c.fToggles}</label>
            <div className="flex flex-wrap gap-4">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#14213D] dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.showStars}
                  onChange={(e) => setDraft((p) => ({ ...p, showStars: e.target.checked }))}
                  className="h-4 w-4 accent-[#16B8A6]"
                />
                <span>{c.tStars}</span>
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#14213D] dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.showPhone}
                  onChange={(e) => setDraft((p) => ({ ...p, showPhone: e.target.checked }))}
                  className="h-4 w-4 accent-[#16B8A6]"
                />
                <span>{c.tPhone}</span>
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#14213D] dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.showWebsite}
                  onChange={(e) => setDraft((p) => ({ ...p, showWebsite: e.target.checked }))}
                  className="h-4 w-4 accent-[#16B8A6]"
                />
                <span>{c.tWebsite}</span>
              </label>
            </div>
          </div>

          {errorMsg && <p className="text-xs font-medium text-rose-600">{errorMsg}</p>}

          {/* Save / Delete Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E5EAF1] dark:border-slate-800">
            <div>
              {selectedId && (
                confirmDeleteId === selectedId ? (
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={async () => {
                        await onDeleteCard(selectedId);
                        setConfirmDeleteId('');
                        const remaining = cards.filter((x) => x.id !== selectedId);
                        if (remaining[0]) {
                          loadCardIntoDraft(remaining[0]);
                        } else {
                          handleNewCard();
                        }
                      }}
                      className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white"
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
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(selectedId)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#64748B] hover:text-rose-600 hover:border-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{c.deleteBtn}</span>
                  </button>
                )
              )}
            </div>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-5 py-2.5 text-xs font-semibold text-[#0B1426] hover:opacity-95 disabled:opacity-60"
            >
              {savedFlag ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
              <span>{saving ? c.savingBtn : savedFlag ? c.savedOk : c.saveBtn}</span>
            </button>
          </div>
        </div>

        {/* Live Branded Card Preview (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <p className="text-xs font-bold text-[#14213D] dark:text-slate-200">{c.previewTitle}</p>

          <div
            className={`rounded-2xl border overflow-hidden shadow-lg transition-colors ${theme.bg}`}
          >
            <div className="h-3 w-full" style={{ backgroundColor: accent }} />
            <div className="p-7 flex flex-col items-center text-center space-y-4">
              {effectiveLogoSrc ? (
                <img
                  src={effectiveLogoSrc}
                  alt={company}
                  className="max-h-20 max-w-[180px] object-contain rounded-lg"
                />
              ) : (
                <div
                  className="h-16 w-16 rounded-2xl flex items-center justify-center font-display text-xl font-bold text-[#0B1426]"
                  style={{ backgroundColor: accent }}
                >
                  {company.slice(0, 2).toUpperCase()}
                </div>
              )}

              <p className={`font-display text-lg font-bold ${theme.textPrimary}`}>{company}</p>

              {draft.showStars && (
                <div className="flex items-center gap-1 text-amber-400">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="h-5 w-5 fill-amber-400" />
                  ))}
                </div>
              )}

              <div className="space-y-1.5">
                <h3 className={`font-display text-xl font-bold leading-snug ${theme.textPrimary}`}>
                  {draft.headline || c.defaultHeadline}
                </h3>
                <p className={`text-xs leading-relaxed max-w-xs mx-auto ${theme.textSecondary}`}>
                  {draft.message || c.defaultMessage}
                </p>
              </div>

              <div className="rounded-xl bg-white p-3 border border-slate-200">
                {qrDataUrl ? (
                  <img src={qrDataUrl} alt="QR Code" className="h-36 w-36 object-contain" />
                ) : (
                  <div className="h-36 w-36 flex items-center justify-center text-[11px] text-slate-500 px-3 text-center">
                    {c.qrMissing}
                  </div>
                )}
              </div>

              {draft.ctaLabel.trim() && (
                <span
                  className="inline-block rounded-xl px-5 py-2.5 text-xs font-bold text-[#0B1426] max-w-full truncate"
                  style={{ backgroundColor: accent }}
                >
                  {draft.ctaLabel}
                </span>
              )}

              {(draft.showPhone && settings.phone) || (draft.showWebsite && (settings.city || settings.state)) ? (
                <div
                  className={`pt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] ${theme.textSecondary}`}
                >
                  {draft.showPhone && settings.phone && (
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      <span>{settings.phone}</span>
                    </span>
                  )}
                  {draft.showWebsite && (settings.city || settings.state) && (
                    <span className="inline-flex items-center gap-1">
                      <Globe className="h-3 w-3" />
                      <span>{[settings.city, settings.state].filter(Boolean).join(', ')}</span>
                    </span>
                  )}
                </div>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={rendering}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-4 py-3 text-xs font-bold text-white dark:text-[#0B1426] hover:opacity-95 disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              <span>{rendering ? c.downloading : c.downloadPng}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyMsg}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-4 py-2.5 text-xs font-semibold text-[#14213D] dark:text-slate-100 hover:border-[#16B8A6]"
            >
              {copiedKey === 'msg' ? (
                <Check className="h-4 w-4 text-[#16B8A6]" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span>{copiedKey === 'msg' ? c.copied : c.copyMsg}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
