import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bold,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Download,
  Eye,
  EyeOff,
  Italic,
  LayoutGrid,
  Mail,
  Minus,
  Moon,
  MoreHorizontal,
  Pencil,
  Plus,
  Redo2,
  RotateCcw,
  Share2,
  Smartphone,
  Star,
  Sun,
  Underline,
  Undo2,
  Upload,
  Wand2,
  X,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  SIGNATURE_TEMPLATE_OPTIONS,
  SignatureTemplateThumb,
  TEMPLATE_VARIANTS,
  type SignatureTemplateId,
} from './SignatureTemplateThumb';
import {
  ACCENT_PRESETS,
  EMAIL_FONT_OPTIONS,
  buildEmailSignatureHtml,
  buildPlainTextSignature,
  escapeHtml,
  parseRawSignature,
  sanitizeHexColor,
  type SignatureFontId,
  type SignatureFormData,
  type SignatureLayerKey,
} from './emailSignatureHtmlBuilder';
import {
  DEMO_BANNERS,
  DEMO_LOGOS,
  DEMO_PORTRAITS,
  TEMPLATE_SAMPLE_VISUALS,
  resolveAssetUrlForIframe,
} from './signatureDemoAssets';

interface EmailSignatureStudioViewProps {
  lang: Lang;
  businessName: string;
  address: string;
  city: string;
  onAction?: (label: string, cat?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

type StudioViewMode = 'edit' | 'preview';
type PreviewMode = 'light' | 'dark' | 'mobile';
type GuideClient = 'gmail' | 'outlook' | 'apple';
type InspectorTab = 'content' | 'layers';

const STORAGE_KEY = 'localboost_email_signature_v1';
const REVIEW_LINK_KEY = 'localboost_google_review_link_v1';
const MAX_HISTORY = 30;

function makeFallbackData(businessName: string, address: string, city: string, savedReviewLink = ''): SignatureFormData {
  return {
    fullName: 'Marc Laurent',
    jobTitle: 'Fondateur & Gérant',
    company: businessName || 'Mon Entreprise',
    phone: '+33 6 12 34 56 78',
    email: 'contact@monentreprise.fr',
    website: 'https://monentreprise.fr',
    address: [address, city].filter(Boolean).join(', '),
    tagline: '',
    logoOrPhotoUrl: '',
    companyLogoUrl: '',
    bannerImageUrl: '',
    accentColor: '#A04D36',
    fontFamily: 'arial',
    fontSize: 14,
    fontBold: false,
    fontItalic: false,
    fontUnderline: false,
    reviewLink: savedReviewLink,
    reviewCtaLabel: 'Laisser un avis Google',
    bookingLink: '',
    bookingCtaLabel: 'Prendre rendez-vous',
    linkedinUrl: '',
    instagramUrl: '',
    xUrl: '',
    facebookUrl: '',
    template: 'duo_split',
    templateVariant: '',
    hiddenLayers: {},
  };
}

function readInitialData(businessName: string, address: string, city: string): SignatureFormData {
  let savedReviewLink = '';
  try {
    savedReviewLink = window.localStorage.getItem(REVIEW_LINK_KEY) || '';
  } catch {
    // ignore
  }
  const fallback = makeFallbackData(businessName, address, city, savedReviewLink);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SignatureFormData>;
    return {
      ...fallback,
      ...parsed,
      fontFamily: parsed.fontFamily || 'arial',
      fontSize: typeof parsed.fontSize === 'number' ? Math.min(20, Math.max(11, Math.round(parsed.fontSize))) : 14,
      fontBold: Boolean(parsed.fontBold),
      fontItalic: Boolean(parsed.fontItalic),
      fontUnderline: Boolean(parsed.fontUnderline),
      hiddenLayers: parsed.hiddenLayers || {},
      reviewLink: parsed.reviewLink || savedReviewLink,
    };
  } catch {
    return fallback;
  }
}

export function EmailSignatureStudioView({
  lang,
  businessName,
  address,
  city,
  onAction,
}: EmailSignatureStudioViewProps) {
  const isFr = lang === 'fr';
  const isEs = lang === 'es';
  const tr = (fr: string, en: string, es: string) => (isFr ? fr : isEs ? es : en);

  const [data, setData] = useState<SignatureFormData>(() =>
    typeof window === 'undefined'
      ? makeFallbackData(businessName, address, city)
      : readInitialData(businessName, address, city),
  );

  // Real undo / redo stacks
  const [past, setPast] = useState<SignatureFormData[]>([]);
  const [future, setFuture] = useState<SignatureFormData[]>([]);

  // Studio UI states
  const [studioMode, setStudioMode] = useState<StudioViewMode>('edit');
  const [previewMode, setPreviewMode] = useState<PreviewMode>('light');
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('content');
  const [guideClient, setGuideClient] = useState<GuideClient>('gmail');
  const [templateScrollPct, setTemplateScrollPct] = useState(0);
  const [addMenuOpen, setAddMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [shareMenuOpen, setShareMenuOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [rawImport, setRawImport] = useState('');
  const [copiedRich, setCopiedRich] = useState(false);
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [copiedPlain, setCopiedPlain] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const templatesScrollRef = useRef<HTMLDivElement>(null);
  const rightScrollRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Partial<Record<'identity' | 'contact' | 'visuals' | 'cta' | 'socials', HTMLDivElement | null>>>({});
  const addMenuRef = useRef<HTMLDivElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const shareMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      if (data.reviewLink.trim()) {
        window.localStorage.setItem(REVIEW_LINK_KEY, data.reviewLink.trim());
      }
    } catch {
      // ignore storage quota errors
    }
  }, [data]);

  // Close popovers on outside click
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (addMenuRef.current && !addMenuRef.current.contains(target)) setAddMenuOpen(false);
      if (moreMenuRef.current && !moreMenuRef.current.contains(target)) setMoreMenuOpen(false);
      if (shareMenuRef.current && !shareMenuRef.current.contains(target)) setShareMenuOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const commitChange = (updater: (prev: SignatureFormData) => SignatureFormData) => {
    setData((prev) => {
      const next = updater(prev);
      setPast((h) => [...h.slice(-(MAX_HISTORY - 1)), prev]);
      setFuture([]);
      return next;
    });
  };

  const updateField = <K extends keyof SignatureFormData>(key: K, value: SignatureFormData[K]) => {
    commitChange((prev) => ({ ...prev, [key]: value }));
  };

  const handleUndo = () => {
    setPast((h) => {
      if (!h.length) return h;
      const previous = h[h.length - 1];
      setFuture((f) => [data, ...f.slice(0, MAX_HISTORY - 1)]);
      setData(previous);
      return h.slice(0, -1);
    });
  };

  const handleRedo = () => {
    setFuture((f) => {
      if (!f.length) return f;
      const next = f[0];
      setPast((h) => [...h.slice(-(MAX_HISTORY - 1)), data]);
      setData(next);
      return f.slice(1);
    });
  };

  const toggleLayerVisibility = (key: SignatureLayerKey) => {
    commitChange((prev) => ({
      ...prev,
      hiddenLayers: {
        ...(prev.hiddenLayers || {}),
        [key]: !prev.hiddenLayers?.[key],
      },
    }));
  };

  const ensureLayerVisibleAndFocus = (
    key: SignatureLayerKey | null,
    section: 'identity' | 'contact' | 'visuals' | 'cta' | 'socials',
  ) => {
    if (key && data.hiddenLayers?.[key]) {
      commitChange((prev) => ({
        ...prev,
        hiddenLayers: { ...(prev.hiddenLayers || {}), [key]: false },
      }));
    }
    setAddMenuOpen(false);
    setInspectorTab('content');
    window.setTimeout(() => {
      sectionRefs.current[section]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const effectiveData = useMemo<SignatureFormData>(() => {
    const sample = TEMPLATE_SAMPLE_VISUALS[data.template] || {};
    return {
      ...data,
      logoOrPhotoUrl: resolveAssetUrlForIframe(data.logoOrPhotoUrl || sample.avatar || ''),
      companyLogoUrl: resolveAssetUrlForIframe(data.companyLogoUrl || sample.companyLogo || ''),
      bannerImageUrl: resolveAssetUrlForIframe(data.bannerImageUrl || sample.banner || ''),
    };
  }, [data]);

  const exportHtml = useMemo(() => buildEmailSignatureHtml(effectiveData, false), [effectiveData]);
  const previewInnerHtml = useMemo(
    () => buildEmailSignatureHtml(effectiveData, previewMode === 'dark'),
    [effectiveData, previewMode],
  );

  const activeTemplateMeta = useMemo(
    () => SIGNATURE_TEMPLATE_OPTIONS.find((t) => t.id === data.template) || SIGNATURE_TEMPLATE_OPTIONS[0],
    [data.template],
  );

  const handleTemplatesScroll = () => {
    const el = templatesScrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setTemplateScrollPct(max > 0 ? Math.round((el.scrollTop / max) * 100) : 0);
  };

  const handleTemplateSliderChange = (pct: number) => {
    const el = templatesScrollRef.current;
    setTemplateScrollPct(pct);
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    el.scrollTop = max > 0 ? (pct / 100) * max : 0;
  };

  const currentFontSize = Math.min(20, Math.max(11, Math.round(data.fontSize || 14)));

  const firstName = useMemo(() => {
    const cleaned = (data.fullName || '').trim().split(/\s+/)[0];
    return cleaned || tr('LocalBoost', 'LocalBoost', 'LocalBoost');
  }, [data.fullName, isFr, isEs]);

  const activeVariants = TEMPLATE_VARIANTS[data.template] || [];
  const activeVariantId =
    activeVariants.find((v) => v.id === data.templateVariant)?.id || activeVariants[0]?.id || '';

  const previewFontLinks = `<link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/><link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Instrument+Serif:ital@0;1&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&display=swap" rel="stylesheet"/>`;

  const previewSrcDoc = useMemo(() => {
    const bg = previewMode === 'dark' ? '#0F172A' : '#FFFFFF';
    return `<!doctype html><html><head><meta charset="utf-8"/>${previewFontLinks}</head><body style="margin:0;padding:24px;background:${bg};display:flex;align-items:center;min-height:100vh;box-sizing:border-box;">${previewInnerHtml}</body></html>`;
  }, [previewInnerHtml, previewMode]);

  const inboxSrcDoc = useMemo(() => {
    const bg = previewMode === 'dark' ? '#0F172A' : '#FFFFFF';
    const text = previewMode === 'dark' ? '#CBD5E1' : '#334155';
    const rule = previewMode === 'dark' ? '#1E293B' : '#E2E8F0';
    return `<!doctype html><html><head><meta charset="utf-8"/>${previewFontLinks}</head><body style="margin:0;padding:22px 24px;background:${bg};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:${text};font-size:13px;line-height:1.55;">
      <p style="margin:0 0 10px 0;">${escapeHtml(tr('Bonjour,', 'Hello,', 'Hola,'))}</p>
      <p style="margin:0 0 16px 0;">${escapeHtml(tr('Comme convenu, vous trouverez ci-joint le récapitulatif de notre échange. N’hésitez pas à me répondre si vous avez la moindre question.', 'As discussed, please find attached the summary of our conversation. Feel free to reply if you have any questions.', 'Como acordamos, aquí tienes el resumen de nuestra conversación. No dudes en responder si tienes dudas.'))}</p>
      <p style="margin:0 0 18px 0;">${escapeHtml(tr('Excellente journée,', 'Best regards,', 'Un saludo cordial,'))}</p>
      <div style="border-top:1px solid ${rule};padding-top:18px;">${previewInnerHtml}</div>
    </body></html>`;
  }, [previewInnerHtml, previewMode, isFr, isEs]);

  const handleCopyRich = async () => {
    const plain = buildPlainTextSignature(data);
    try {
      if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
        const htmlBlob = new Blob([exportHtml], { type: 'text/html' });
        const textBlob = new Blob([plain], { type: 'text/plain' });
        await navigator.clipboard.write([
          new ClipboardItem({ 'text/html': htmlBlob, 'text/plain': textBlob }),
        ]);
      } else {
        await navigator.clipboard.writeText(exportHtml);
      }
    } catch {
      await navigator.clipboard?.writeText(exportHtml).catch(() => {});
    }
    setCopiedRich(true);
    onAction?.(tr('Signature e-mail copiée (Gmail / Outlook / Apple Mail)', 'Email signature copied', 'Firma de correo copiada'), 'Plateforme');
    window.setTimeout(() => setCopiedRich(false), 2200);
  };

  const handleCopyHtml = async () => {
    await navigator.clipboard?.writeText(exportHtml).catch(() => {});
    setCopiedHtml(true);
    setShareMenuOpen(false);
    setMoreMenuOpen(false);
    window.setTimeout(() => setCopiedHtml(false), 1800);
  };

  const handleCopyPlain = async () => {
    await navigator.clipboard?.writeText(buildPlainTextSignature(data)).catch(() => {});
    setCopiedPlain(true);
    setShareMenuOpen(false);
    window.setTimeout(() => setCopiedPlain(false), 1800);
  };

  const handleDownloadHtml = () => {
    const doc = `<!doctype html><html><head><meta charset="utf-8"/><title>${escapeHtml(data.company)} - Signature</title></head><body>${exportHtml}</body></html>`;
    const blob = new Blob([doc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `signature-${(data.fullName || 'localboost').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setShareMenuOpen(false);
    setMoreMenuOpen(false);
  };

  const handleReset = () => {
    let savedReviewLink = '';
    try {
      savedReviewLink = window.localStorage.getItem(REVIEW_LINK_KEY) || '';
    } catch {
      // ignore
    }
    commitChange(() => makeFallbackData(businessName, address, city, savedReviewLink));
    setMoreMenuOpen(false);
  };

  const handleUploadFor = (
    field: 'logoOrPhotoUrl' | 'companyLogoUrl' | 'bannerImageUrl',
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!/^image\/(png|jpeg|jpg|webp|gif)$/i.test(file.type)) {
      setUploadError(tr('Format non supporté (PNG, JPG, WebP ou GIF).', 'Unsupported format.', 'Formato no compatible.'));
      return;
    }
    if (file.size > 300 * 1024) {
      setUploadError(tr('Image trop lourde (max 300 Ko recommandé).', 'Image too large (max 300 KB).', 'Imagen demasiado grande (máx. 300 KB).'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField(field, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApplyImport = () => {
    if (!rawImport.trim()) return;
    const patch = parseRawSignature(rawImport);
    commitChange((prev) => ({ ...prev, ...patch }));
    setImportOpen(false);
    setRawImport('');
  };

  const layerItems: Array<{
    key: SignatureLayerKey;
    label: string;
    section: 'identity' | 'contact' | 'visuals' | 'cta' | 'socials';
    meta: string;
  }> = [
    {
      key: 'avatar',
      label: tr('Photo / Logo principal', 'Main photo / logo', 'Foto / Logo principal'),
      section: 'visuals',
      meta: data.logoOrPhotoUrl
        ? tr('Personnalisé', 'Custom', 'Personalizado')
        : TEMPLATE_SAMPLE_VISUALS[data.template]?.avatar
          ? tr('Exemple inclus', 'Sample included', 'Ejemplo incluido')
          : tr('Initiales', 'Initials', 'Iniciales'),
    },
    {
      key: 'tagline',
      label: tr('Accroche / statut', 'Tagline / status', 'Eslogan / estado'),
      section: 'identity',
      meta: data.tagline ? data.tagline : tr('Vide', 'Empty', 'Vacío'),
    },
    {
      key: 'address',
      label: tr('Adresse postale', 'Street address', 'Dirección'),
      section: 'contact',
      meta: data.address ? data.address : tr('Vide', 'Empty', 'Vacío'),
    },
    {
      key: 'socials',
      label: tr('Réseaux sociaux', 'Social links', 'Redes sociales'),
      section: 'socials',
      meta: `${[data.linkedinUrl, data.instagramUrl, data.xUrl, data.facebookUrl].filter(Boolean).length} / 4`,
    },
    {
      key: 'reviewCta',
      label: tr('Bouton Avis Google ★', 'Google Review button ★', 'Botón Reseña Google ★'),
      section: 'cta',
      meta: data.reviewLink ? tr('Actif', 'Active', 'Activo') : tr('Aucun lien', 'No link', 'Sin enlace'),
    },
    {
      key: 'bookingCta',
      label: tr('Bouton Rendez-vous / devis', 'Booking / quote CTA', 'Botón Cita / presupuesto'),
      section: 'cta',
      meta: data.bookingLink ? tr('Actif', 'Active', 'Activo') : tr('Aucun lien', 'No link', 'Sin enlace'),
    },
    {
      key: 'companyLogo',
      label: tr('Second logo entreprise', 'Secondary company logo', 'Logo secundario'),
      section: 'visuals',
      meta: tr('Duo Photo + Logo', 'Duo Photo + Logo', 'Dúo Foto + Logo'),
    },
    {
      key: 'banner',
      label: tr('Bannière 460 × 64', 'Banner 460 × 64', 'Banner 460 × 64'),
      section: 'visuals',
      meta: tr('Bandeau Studio', 'Studio Banner', 'Banner Estudio'),
    },
  ];

  const inputCls =
    'w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white dark:focus:bg-slate-900 focus:outline-none transition-colors';

  const labelCls = 'block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1';

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm overflow-hidden flex flex-col">
      {/* ── Top Studio Header Bar ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        {/* Left: Brand & Title + unboxed save hint */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-8 w-8 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426] flex items-center justify-center shrink-0">
            <Mail className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-sm font-bold text-slate-900 dark:text-white truncate">
                {tr(`Signature de ${firstName}`, `${firstName}’s Signature`, `Firma de ${firstName}`)}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                · {tr('Enregistrée dans ce navigateur', 'Saved in browser', 'Guardada localmente')}
              </span>
            </div>
          </div>
        </div>

        {/* Center: Modifier / Aperçu Segmented Toggle */}
        <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900 p-0.5 shrink-0">
          <button
            type="button"
            onClick={() => setStudioMode('edit')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
              studioMode === 'edit'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>{tr('Modifier', 'Edit', 'Editar')}</span>
          </button>
          <button
            type="button"
            onClick={() => setStudioMode('preview')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
              studioMode === 'preview'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{tr('Aperçu', 'Preview', 'Vista previa')}</span>
          </button>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Share / Export popover */}
          <div className="relative" ref={shareMenuRef}>
            <button
              type="button"
              onClick={() => setShareMenuOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap transition-colors"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{tr('Exporter', 'Export', 'Exportar')}</span>
            </button>
            {shareMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1.5 shadow-lg z-30">
                <button
                  type="button"
                  onClick={() => void handleCopyHtml()}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Code2 className="h-3.5 w-3.5 text-teal-600" />
                  <span>{copiedHtml ? tr('HTML copié', 'HTML copied', 'HTML copiado') : tr('Copier le code HTML', 'Copy raw HTML', 'Copiar HTML')}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Download className="h-3.5 w-3.5 text-teal-600" />
                  <span>{tr('Télécharger en .HTML', 'Download .HTML file', 'Descargar .HTML')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopyPlain()}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Copy className="h-3.5 w-3.5 text-slate-500" />
                  <span>{copiedPlain ? tr('Texte copié', 'Text copied', 'Texto copiado') : tr('Copier en texte brut', 'Copy plain text', 'Copiar texto')}</span>
                </button>
              </div>
            )}
          </div>

          {/* Preview light/dark toggle */}
          <button
            type="button"
            onClick={() => setPreviewMode((m) => (m === 'dark' ? 'light' : 'dark'))}
            title={tr('Basculer aperçu clair / sombre', 'Toggle light / dark preview', 'Cambiar vista clara / oscura')}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {previewMode === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          {/* More menu (...) */}
          <div className="relative" ref={moreMenuRef}>
            <button
              type="button"
              onClick={() => setMoreMenuOpen((v) => !v)}
              title={tr('Plus d’options', 'More options', 'Más opciones')}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
            {moreMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1.5 shadow-lg z-30">
                <button
                  type="button"
                  onClick={() => {
                    setImportOpen(true);
                    setMoreMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Wand2 className="h-3.5 w-3.5 text-teal-600" />
                  <span>{tr('Importer une signature', 'Import existing signature', 'Importar firma')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStudioMode('preview');
                    setMoreMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Mail className="h-3.5 w-3.5 text-slate-500" />
                  <span>{tr('Guides Gmail / Outlook / Apple', 'Gmail / Outlook / Apple guides', 'Guías de instalación')}</span>
                </button>
                <div className="my-1 border-t border-slate-200 dark:border-slate-800" />
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{tr('Réinitialiser', 'Reset defaults', 'Restablecer')}</span>
                </button>
              </div>
            )}
          </div>

          {/* Primary Copy Signature CTA */}
          <button
            type="button"
            onClick={() => void handleCopyRich()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-3.5 py-1.5 text-xs font-semibold text-white dark:text-[#0B1426] hover:bg-[#1E3159] dark:hover:bg-[#19ccb8] whitespace-nowrap transition-colors"
          >
            {copiedRich ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>
              {copiedRich
                ? tr('Copiée', 'Copied', 'Copiada')
                : tr('Copier la signature', 'Copy signature', 'Copiar la firma')}
            </span>
          </button>
        </div>
      </div>

      {/* Inline Quick Import Drawer */}
      {importOpen && (
        <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-5 py-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-slate-900 dark:text-white">
              {tr(
                'Collez le texte d’une signature existante pour pré-remplir automatiquement vos coordonnées',
                'Paste an existing signature text to auto-fill your details',
                'Pega el texto de una firma existente para rellenar tus datos',
              )}
            </p>
            <button
              type="button"
              onClick={() => setImportOpen(false)}
              className="text-slate-500 hover:text-slate-800 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <textarea
            rows={3}
            value={rawImport}
            onChange={(e) => setRawImport(e.target.value)}
            placeholder={'Marc Laurent\nDirecteur | Dupont Plomberie\n+33 6 12 34 56 78\nmarc@dupont-plomberie.fr\nhttps://dupont-plomberie.fr'}
            className={inputCls}
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setImportOpen(false)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200"
            >
              {tr('Annuler', 'Cancel', 'Cancelar')}
            </button>
            <button
              type="button"
              onClick={handleApplyImport}
              className="rounded-lg bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
            >
              {tr('Extraire automatiquement', 'Extract details', 'Extraer datos')}
            </button>
          </div>
        </div>
      )}

      {/* ── Reversed 3-Column Studio Body ── */}
      {/* Desktop order: [LEFT: Modèle + Couleur + Police] | [CENTER: Canvas] | [RIGHT: Contenu / Calques] */}
      <div className="flex flex-col lg:flex-row lg:items-stretch min-h-[640px]">
        {/* ══ LEFT COLUMN: Style Picker (Modèle · Couleur · Police · Boîte de réception) ══ */}
        <aside className="lg:w-[272px] shrink-0 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            {/* Modèle — Scrollable grid with visible scrollbar + range slider */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h2 className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {tr('Modèle', 'Template', 'Plantilla')}
                </h2>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                  {SIGNATURE_TEMPLATE_OPTIONS.length} {tr('modèles', 'templates', 'plantillas')}
                </span>
              </div>

              <div
                ref={templatesScrollRef}
                onScroll={handleTemplatesScroll}
                className="lb-scroll-panel max-h-[304px] overflow-y-scroll pr-1.5"
              >
                <div className="grid grid-cols-2 gap-2">
                  {SIGNATURE_TEMPLATE_OPTIONS.map((tpl) => {
                    const active = data.template === tpl.id;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => {
                          const defaultVariant = TEMPLATE_VARIANTS[tpl.id as SignatureTemplateId]?.[0]?.id || '';
                          commitChange((prev) => ({
                            ...prev,
                            template: tpl.id as SignatureTemplateId,
                            templateVariant: defaultVariant,
                          }));
                        }}
                        className={`group rounded-xl border p-2 text-left transition-all ${
                          active
                            ? 'border-slate-900 dark:border-teal-400 bg-slate-50/70 dark:bg-teal-950/30 ring-1 ring-slate-900/10 dark:ring-teal-400/20'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        <div className="rounded-lg bg-slate-50 dark:bg-slate-950/70 border border-slate-100 dark:border-slate-800/80 mb-1.5 overflow-hidden">
                          <SignatureTemplateThumb templateId={tpl.id} accent={sanitizeHexColor(data.accentColor)} />
                        </div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[11px] font-semibold text-slate-900 dark:text-slate-100 truncate">
                            {tpl.labels[lang]}
                          </span>
                          {active && <Check className="h-3 w-3 shrink-0 text-teal-700 dark:text-teal-400" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive scroll slider for quickly browsing all templates */}
              <div className="mt-2.5 flex items-center gap-2">
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={templateScrollPct}
                  onChange={(e) => handleTemplateSliderChange(Number(e.target.value))}
                  aria-label={tr('Parcourir les modèles', 'Browse templates', 'Explorar plantillas')}
                  className="lb-slider w-full"
                />
                <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 tabular-nums w-7 text-right shrink-0">
                  {templateScrollPct}%
                </span>
              </div>

              {/* Compact variant switcher for shape/typography templates */}
              {activeVariants.length > 0 && (
                <div className="mt-3 space-y-1.5">
                  <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {tr('Style du modèle', 'Template style', 'Estilo de plantilla')}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {activeVariants.map((variant) => {
                      const selected = activeVariantId === variant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => updateField('templateVariant', variant.id)}
                          className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors ${
                            selected
                              ? 'border-[#14213D] dark:border-[#16B8A6] bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-teal-500'
                          }`}
                        >
                          {variant.labels[lang]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800" />

            {/* Couleur */}
            <div>
              <h2 className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2.5">
                {tr('Couleur', 'Color', 'Color')}
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                {ACCENT_PRESETS.map((preset) => {
                  const selected = data.accentColor.toLowerCase() === preset.color.toLowerCase();
                  return (
                    <button
                      key={preset.color}
                      type="button"
                      title={preset.label}
                      aria-label={preset.label}
                      onClick={() => updateField('accentColor', preset.color)}
                      style={{ backgroundColor: preset.color }}
                      className={`h-7 w-7 rounded-full flex items-center justify-center transition-transform hover:scale-105 ${
                        selected ? 'ring-2 ring-offset-2 ring-slate-900 dark:ring-white dark:ring-offset-slate-950' : ''
                      }`}
                    >
                      {selected && <Check className="h-3.5 w-3.5 text-white drop-shadow-sm" />}
                    </button>
                  );
                })}
                <label
                  title={tr('Couleur personnalisée', 'Custom color', 'Color personalizado')}
                  className="relative h-7 w-7 rounded-full border border-dashed border-slate-400 dark:border-slate-600 flex items-center justify-center cursor-pointer hover:border-teal-600 transition-colors overflow-hidden"
                >
                  <Plus className="h-3.5 w-3.5 text-slate-500 dark:text-slate-300" />
                  <input
                    type="color"
                    value={sanitizeHexColor(data.accentColor)}
                    onChange={(e) => updateField('accentColor', e.target.value)}
                    aria-label={tr('Couleur personnalisée', 'Custom color', 'Color personalizado')}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </label>
              </div>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800" />

            {/* Police — Dropdown + Gras / Italique / Souligné + Taille */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                {tr('Police et style', 'Font & style', 'Fuente y estilo')}
              </h2>

              <div className="relative">
                <select
                  value={data.fontFamily || 'arial'}
                  onChange={(e) => updateField('fontFamily', e.target.value as SignatureFontId)}
                  aria-label={tr('Choisir la police', 'Choose font', 'Elegir fuente')}
                  style={{
                    fontFamily:
                      EMAIL_FONT_OPTIONS.find((f) => f.id === data.fontFamily)?.previewCss ||
                      EMAIL_FONT_OPTIONS[0].previewCss,
                  }}
                  className="w-full appearance-none rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900 pl-3 pr-8 py-2 text-xs font-medium text-slate-900 dark:text-slate-100 focus:border-teal-600 focus:bg-white dark:focus:bg-slate-900 focus:outline-none transition-colors cursor-pointer"
                >
                  {EMAIL_FONT_OPTIONS.map((font) => (
                    <option
                      key={font.id}
                      value={font.id}
                      style={{ fontFamily: font.previewCss }}
                    >
                      {font.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
              </div>

              <div className="flex items-center justify-between gap-1.5">
                {/* Style toggles: Bold · Italic · Underline */}
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    aria-pressed={Boolean(data.fontBold)}
                    title={tr('Gras', 'Bold', 'Negrita')}
                    onClick={() => updateField('fontBold', !data.fontBold)}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                      data.fontBold
                        ? 'border-[#14213D] dark:border-[#16B8A6] bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Bold className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-pressed={Boolean(data.fontItalic)}
                    title={tr('Italique', 'Italic', 'Cursiva')}
                    onClick={() => updateField('fontItalic', !data.fontItalic)}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                      data.fontItalic
                        ? 'border-[#14213D] dark:border-[#16B8A6] bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Italic className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-pressed={Boolean(data.fontUnderline)}
                    title={tr('Souligné', 'Underline', 'Subrayado')}
                    onClick={() => updateField('fontUnderline', !data.fontUnderline)}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                      data.fontUnderline
                        ? 'border-[#14213D] dark:border-[#16B8A6] bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Underline className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Text size stepper */}
                <div
                  className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden"
                  role="group"
                  aria-label={tr('Taille du texte', 'Text size', 'Tamaño de texto')}
                >
                  <button
                    type="button"
                    disabled={currentFontSize <= 11}
                    title={tr('Réduire la taille', 'Decrease size', 'Reducir tamaño')}
                    onClick={() => updateField('fontSize', Math.max(11, currentFontSize - 1))}
                    className="inline-flex h-8 w-7 items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 transition-colors"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="min-w-[38px] text-center text-[11px] font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    {currentFontSize}px
                  </span>
                  <button
                    type="button"
                    disabled={currentFontSize >= 20}
                    title={tr('Augmenter la taille', 'Increase size', 'Aumentar tamaño')}
                    onClick={() => updateField('fontSize', Math.min(20, currentFontSize + 1))}
                    className="inline-flex h-8 w-7 items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 transition-colors"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Inbox Preview Trigger */}
          <button
            type="button"
            onClick={() => setStudioMode(studioMode === 'preview' ? 'edit' : 'preview')}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900 px-3 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Eye className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
            <span>
              {studioMode === 'preview'
                ? tr('Revenir à l’éditeur', 'Back to editor', 'Volver al editor')
                : tr('La voir dans une boîte de réception', 'Preview in inbox', 'Ver en bandeja de entrada')}
            </span>
          </button>
        </aside>

        {/* ══ CENTER COLUMN: Interactive Canvas ══ */}
        <section className="flex-1 min-w-0 bg-[#F2F1EE] dark:bg-[#0B0F17] p-4 sm:p-6 flex flex-col justify-between gap-5">
          {/* Floating Toolbar: Undo · Redo · + Ajouter */}
          <div className="flex items-center justify-center">
            <div className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-1 shadow-sm">
              <button
                type="button"
                onClick={handleUndo}
                disabled={past.length === 0}
                title={tr('Annuler', 'Undo', 'Deshacer')}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
              >
                <Undo2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleRedo}
                disabled={future.length === 0}
                title={tr('Rétablir', 'Redo', 'Rehacer')}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
              >
                <Redo2 className="h-4 w-4" />
              </button>

              <div className="h-5 w-px bg-slate-200 dark:bg-slate-700 mx-0.5" />

              <div className="relative" ref={addMenuRef}>
                <button
                  type="button"
                  onClick={() => setAddMenuOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-teal-600 hover:bg-teal-700 px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{tr('Ajouter', 'Add', 'Añadir')}</span>
                </button>
                {addMenuOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-60 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1.5 shadow-lg z-30">
                    {[
                      { label: tr('Bouton Avis Google ★', 'Google Review CTA ★', 'Botón Reseña Google ★'), layer: 'reviewCta' as SignatureLayerKey, section: 'cta' as const },
                      { label: tr('Bouton Rendez-vous', 'Booking link', 'Enlace de cita'), layer: 'bookingCta' as SignatureLayerKey, section: 'cta' as const },
                      { label: tr('Photo ou logo', 'Photo or logo', 'Foto o logo'), layer: 'avatar' as SignatureLayerKey, section: 'visuals' as const },
                      { label: tr('Second logo entreprise', 'Secondary logo', 'Logo secundario'), layer: 'companyLogo' as SignatureLayerKey, section: 'visuals' as const },
                      { label: tr('Bannière 460 × 64', 'Banner 460 × 64', 'Banner 460 × 64'), layer: 'banner' as SignatureLayerKey, section: 'visuals' as const },
                      { label: tr('Accroche / statut', 'Tagline / status', 'Eslogan / estado'), layer: 'tagline' as SignatureLayerKey, section: 'identity' as const },
                      { label: tr('Réseaux sociaux', 'Social links', 'Redes sociales'), layer: 'socials' as SignatureLayerKey, section: 'socials' as const },
                      { label: tr('Adresse postale', 'Street address', 'Dirección'), layer: 'address' as SignatureLayerKey, section: 'contact' as const },
                    ].map((item) => (
                      <button
                        key={item.layer}
                        type="button"
                        onClick={() => ensureLayerVisibleAndFocus(item.layer, item.section)}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <span>{item.label}</span>
                        {data.hiddenLayers?.[item.layer] ? (
                          <span className="text-[11px] text-teal-600">{tr('Afficher', 'Show', 'Mostrar')}</span>
                        ) : (
                          <span className="text-[11px] text-slate-400">{tr('Éditer', 'Edit', 'Editar')}</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Signature Preview Surface */}
          <div className="flex-1 flex flex-col items-center justify-center gap-5">
            {studioMode === 'edit' ? (
              <div
                className={`rounded-2xl border shadow-sm overflow-hidden transition-all ${
                  previewMode === 'mobile' ? 'w-[360px] max-w-full' : 'w-full max-w-[600px]'
                } ${
                  previewMode === 'dark'
                    ? 'bg-slate-900 border-slate-700'
                    : 'bg-white border-slate-200/90'
                }`}
              >
                <iframe
                  title={tr('Aperçu signature e-mail', 'Email signature preview', 'Vista previa de firma')}
                  sandbox=""
                  srcDoc={previewSrcDoc}
                  className="w-full h-[340px] border-0 block"
                />
              </div>
            ) : (
              <div className="w-full max-w-[640px] space-y-4">
                {/* Realistic Inbox Frame */}
                <div
                  className={`rounded-2xl border shadow-sm overflow-hidden transition-all ${
                    previewMode === 'mobile' ? 'w-[360px] max-w-full mx-auto' : 'w-full'
                  } ${
                    previewMode === 'dark'
                      ? 'bg-slate-900 border-slate-700'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className={`px-5 py-3 border-b text-xs space-y-1 ${
                    previewMode === 'dark'
                      ? 'border-slate-800 bg-slate-950/60 text-slate-300'
                      : 'border-slate-100 bg-slate-50/80 text-slate-600'
                  }`}>
                    <div className="font-semibold text-sm text-slate-900 dark:text-white">
                      {tr('Récapitulatif de notre échange', 'Follow-up from our conversation', 'Resumen de nuestra llamada')}
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-[11px]">
                      <span>
                        <strong>{tr('De :', 'From:', 'De:')}</strong> {data.fullName || 'LocalBoost'} &lt;{data.email || 'contact@exemple.fr'}&gt;
                      </span>
                      <span>
                        <strong>{tr('À :', 'To:', 'Para:')}</strong> client@entreprise.fr
                      </span>
                    </div>
                  </div>
                  <iframe
                    title={tr('Aperçu dans la boîte de réception', 'Inbox preview', 'Vista en bandeja')}
                    sandbox=""
                    srcDoc={inboxSrcDoc}
                    className="w-full h-[390px] border-0 block"
                  />
                </div>

                {/* Compact 3-Step Install Guide */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                      {tr('Installer votre signature en 30 secondes', 'Install in 30 seconds', 'Instalar en 30 segundos')}
                    </h3>
                    <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-0.5 text-[11px]">
                      {(['gmail', 'outlook', 'apple'] as GuideClient[]).map((cl) => (
                        <button
                          key={cl}
                          type="button"
                          onClick={() => setGuideClient(cl)}
                          className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                            guideClient === cl
                              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                              : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {cl === 'gmail' ? 'Gmail' : cl === 'outlook' ? 'Outlook' : 'Apple Mail'}
                        </button>
                      ))}
                    </div>
                  </div>
                  {guideClient === 'gmail' && (
                    <ol className="list-decimal space-y-1 pl-4 text-xs text-slate-600 dark:text-slate-400">
                      <li>{tr('Cliquez sur « Copier la signature » en haut à droite.', 'Click "Copy signature" at top right.', 'Pulsa Copiar la firma.')}</li>
                      <li>{tr('Dans Gmail → Paramètres → Voir tous les paramètres → Général → Signature.', 'In Gmail → Settings → See all settings → Signature.', 'En Gmail → Configuración → Firma.')}</li>
                      <li>{tr('Collez (Ctrl+V / Cmd+V), choisissez-la par défaut et enregistrez.', 'Paste (Ctrl+V / Cmd+V), set as default, and save.', 'Pega y guarda los cambios.')}</li>
                    </ol>
                  )}
                  {guideClient === 'outlook' && (
                    <ol className="list-decimal space-y-1 pl-4 text-xs text-slate-600 dark:text-slate-400">
                      <li>{tr('Cliquez sur « Copier la signature » en haut à droite.', 'Click "Copy signature" at top right.', 'Pulsa Copiar la firma.')}</li>
                      <li>{tr('Dans Outlook → Paramètres → Courrier → Composer et répondre → Signature.', 'In Outlook → Settings → Mail → Compose and reply → Signature.', 'En Outlook → Correo → Firma.')}</li>
                      <li>{tr('Collez la signature, activez-la par défaut et enregistrez.', 'Paste, set as default, and save.', 'Pega y guarda.')}</li>
                    </ol>
                  )}
                  {guideClient === 'apple' && (
                    <ol className="list-decimal space-y-1 pl-4 text-xs text-slate-600 dark:text-slate-400">
                      <li>{tr('Cliquez sur « Copier la signature » en haut à droite.', 'Click "Copy signature" at top right.', 'Pulsa Copiar la firma.')}</li>
                      <li>{tr('Sur Mac : Mail → Réglages → Signatures → + puis décochez la police par défaut.', 'On Mac: Mail → Settings → Signatures → + and uncheck default font.', 'En Mac: Mail → Ajustes → Firmas.')}</li>
                      <li>{tr('Collez (Cmd+V) et fermez la fenêtre.', 'Paste (Cmd+V) and close.', 'Pega y cierra.')}</li>
                    </ol>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Canvas Status / Quick Mode Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => templatesScrollRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-600 transition-colors"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-slate-500" />
              <span>{activeTemplateMeta.labels[lang]}</span>
            </button>

            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              {tr(
                'Modifiez à droite · Changez de style à gauche · Testez l’aperçu',
                'Edit on the right · Switch style on the left · Preview inbox',
                'Edita a la derecha · Cambia estilo a la izquierda · Prueba vista previa',
              )}
            </p>

            <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-0.5 text-xs">
              {[
                { id: 'light' as const, label: tr('Clair', 'Light', 'Claro'), icon: Sun },
                { id: 'dark' as const, label: tr('Sombre', 'Dark', 'Oscuro'), icon: Moon },
                { id: 'mobile' as const, label: 'Mobile', icon: Smartphone },
              ].map((m) => {
                const Icon = m.icon;
                const active = previewMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPreviewMode(m.id)}
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium transition-colors ${
                      active
                        ? 'bg-slate-900 dark:bg-teal-500 text-white dark:text-slate-950'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    <span className="hidden sm:inline">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ══ RIGHT COLUMN: Content Form & Layers Inspector (Contenu | Calques) ══ */}
        <aside className="lg:w-[320px] shrink-0 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex flex-col">
          {/* Inspector Tabs */}
          <div className="p-3 border-b border-slate-200 dark:border-slate-800">
            <div className="grid grid-cols-2 rounded-lg bg-slate-100 dark:bg-slate-900 p-0.5">
              <button
                type="button"
                onClick={() => setInspectorTab('content')}
                className={`rounded-md py-1.5 text-xs font-semibold transition-colors ${
                  inspectorTab === 'content'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tr('Contenu', 'Content', 'Contenido')}
              </button>
              <button
                type="button"
                onClick={() => setInspectorTab('layers')}
                className={`rounded-md py-1.5 text-xs font-semibold transition-colors ${
                  inspectorTab === 'layers'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tr('Calques', 'Layers', 'Capas')}
              </button>
            </div>
          </div>

          {/* Scrollable Body */}
          <div ref={rightScrollRef} className="flex-1 lg:max-h-[620px] overflow-y-auto p-4 space-y-5">
            {inspectorTab === 'content' ? (
              <>
                {/* Coordonnées / Identité */}
                <div
                  ref={(el) => {
                    sectionRefs.current.identity = el;
                  }}
                  className="space-y-3"
                >
                  <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {tr('Coordonnées', 'Identity', 'Datos')}
                  </h3>
                  <div>
                    <label className={labelCls}>{tr('Nom complet', 'Full name', 'Nombre completo')}</label>
                    <input
                      type="text"
                      value={data.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>{tr('Poste', 'Job title', 'Cargo')}</label>
                    <input
                      type="text"
                      value={data.jobTitle}
                      onChange={(e) => updateField('jobTitle', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>{tr('Entreprise', 'Company', 'Empresa')}</label>
                    <input
                      type="text"
                      value={data.company}
                      onChange={(e) => updateField('company', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>
                      {tr('Accroche / statut (optionnel)', 'Tagline / status (optional)', 'Eslogan / estado (opcional)')}
                    </label>
                    <input
                      type="text"
                      value={data.tagline || ''}
                      onChange={(e) => updateField('tagline', e.target.value)}
                      placeholder={tr('Ex. Disponible pour vos projets', 'e.g. Available for new projects', 'Ej. Disponible')}
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800" />

                {/* Contact */}
                <div
                  ref={(el) => {
                    sectionRefs.current.contact = el;
                  }}
                  className="space-y-3"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {tr('Contact', 'Contact', 'Contacto')}
                    </h3>
                    <span className="text-[11px] text-slate-400 dark:text-slate-500">
                      {tr('Les champs vides sont masqués', 'Empty fields stay hidden', 'Vacíos ocultos')}
                    </span>
                  </div>
                  <div>
                    <label className={labelCls}>E-mail</label>
                    <input
                      type="email"
                      value={data.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>{tr('Téléphone', 'Phone', 'Teléfono')}</label>
                    <input
                      type="tel"
                      value={data.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>{tr('Site web', 'Website', 'Sitio web')}</label>
                    <input
                      type="url"
                      value={data.website}
                      onChange={(e) => updateField('website', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>{tr('Adresse', 'Address', 'Dirección')}</label>
                    <input
                      type="text"
                      value={data.address}
                      onChange={(e) => updateField('address', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800" />

                {/* Avis Google & Rendez-vous */}
                <div
                  ref={(el) => {
                    sectionRefs.current.cta = el;
                  }}
                  className="space-y-3"
                >
                  <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-400" />
                    <span>{tr('Avis Google & rendez-vous', 'Google Review & booking', 'Reseña Google y cita')}</span>
                  </h3>
                  <div>
                    <label className={labelCls}>{tr('Lien d’avis Google Maps', 'Google review URL', 'Enlace reseña Google')}</label>
                    <input
                      type="url"
                      value={data.reviewLink}
                      onChange={(e) => updateField('reviewLink', e.target.value)}
                      placeholder="https://g.page/r/VOTRE-LIEN/review"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>{tr('Texte du bouton avis', 'Review button label', 'Texto botón reseña')}</label>
                    <input
                      type="text"
                      value={data.reviewCtaLabel}
                      onChange={(e) => updateField('reviewCtaLabel', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>{tr('Lien devis / rendez-vous', 'Booking / quote URL', 'Enlace de cita')}</label>
                    <input
                      type="url"
                      value={data.bookingLink}
                      onChange={(e) => updateField('bookingLink', e.target.value)}
                      placeholder="https://calendly.com/..."
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>{tr('Texte du bouton RDV', 'Booking button label', 'Texto botón cita')}</label>
                    <input
                      type="text"
                      value={data.bookingCtaLabel}
                      onChange={(e) => updateField('bookingCtaLabel', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800" />

                {/* Visuels */}
                <div
                  ref={(el) => {
                    sectionRefs.current.visuals = el;
                  }}
                  className="space-y-3"
                >
                  <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {tr('Visuels (URL HTTPS ou import)', 'Images (HTTPS URL or upload)', 'Imágenes')}
                  </h3>

                  <div>
                    <label className={labelCls}>{tr('Photo ou logo principal', 'Main photo / logo', 'Foto o logo principal')}</label>
                    <div className="flex gap-1.5">
                      <input
                        type="url"
                        value={data.logoOrPhotoUrl}
                        onChange={(e) => updateField('logoOrPhotoUrl', e.target.value)}
                        placeholder="https://..."
                        className={`${inputCls} min-w-0`}
                      />
                      <label className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
                        <Upload className="h-3.5 w-3.5" />
                        <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e) => handleUploadFor('logoOrPhotoUrl', e)} className="hidden" />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className={labelCls}>{tr('Second logo (Duo Photo + Logo)', 'Secondary logo (Duo)', 'Logo secundario')}</label>
                    <div className="flex gap-1.5">
                      <input
                        type="url"
                        value={data.companyLogoUrl || ''}
                        onChange={(e) => updateField('companyLogoUrl', e.target.value)}
                        placeholder="https://..."
                        className={`${inputCls} min-w-0`}
                      />
                      <label className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
                        <Upload className="h-3.5 w-3.5" />
                        <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e) => handleUploadFor('companyLogoUrl', e)} className="hidden" />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className={labelCls}>{tr('Bannière 460×64 (Bandeau Studio)', 'Banner 460×64', 'Banner 460×64')}</label>
                    <div className="flex gap-1.5">
                      <input
                        type="url"
                        value={data.bannerImageUrl || ''}
                        onChange={(e) => updateField('bannerImageUrl', e.target.value)}
                        placeholder="https://..."
                        className={`${inputCls} min-w-0`}
                      />
                      <label className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
                        <Upload className="h-3.5 w-3.5" />
                        <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e) => handleUploadFor('bannerImageUrl', e)} className="hidden" />
                      </label>
                    </div>
                  </div>

                  {/* Quick 1-click gallery of fictional sample assets */}
                  <div className="pt-1 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {tr('Exemples prêts à l’emploi', 'Ready-to-use samples', 'Ejemplos listos')}
                      </span>
                      {(data.logoOrPhotoUrl || data.companyLogoUrl || data.bannerImageUrl) && (
                        <button
                          type="button"
                          onClick={() =>
                            commitChange((prev) => ({
                              ...prev,
                              logoOrPhotoUrl: '',
                              companyLogoUrl: '',
                              bannerImageUrl: '',
                            }))
                          }
                          className="text-[11px] font-medium text-teal-700 dark:text-teal-400 hover:underline"
                        >
                          {tr('Par défaut', 'Reset', 'Por defecto')}
                        </button>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {DEMO_PORTRAITS.map((item) => {
                        const active = data.logoOrPhotoUrl === item.src;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            title={item.label}
                            onClick={() => updateField('logoOrPhotoUrl', item.src)}
                            className={`h-9 w-9 rounded-lg overflow-hidden border transition-all ${
                              active
                                ? 'border-teal-600 ring-2 ring-teal-500/30'
                                : 'border-slate-200 dark:border-slate-700 hover:border-teal-500'
                            }`}
                          >
                            <img src={item.src} alt={item.label} referrerPolicy="no-referrer" className="h-full w-full object-cover object-top" />
                          </button>
                        );
                      })}
                      {DEMO_LOGOS.map((item) => {
                        const active = data.logoOrPhotoUrl === item.src || data.companyLogoUrl === item.src;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            title={item.label}
                            onClick={() =>
                              data.template === 'duo_split'
                                ? updateField('companyLogoUrl', item.src)
                                : updateField('logoOrPhotoUrl', item.src)
                            }
                            className={`h-9 w-12 rounded-lg overflow-hidden border bg-white p-0.5 transition-all ${
                              active
                                ? 'border-teal-600 ring-2 ring-teal-500/30'
                                : 'border-slate-200 dark:border-slate-700 hover:border-teal-500'
                            }`}
                          >
                            <img src={item.src} alt={item.label} referrerPolicy="no-referrer" className="h-full w-full object-contain" />
                          </button>
                        );
                      })}
                    </div>
                    {DEMO_BANNERS.map((item) => {
                      const active = data.bannerImageUrl === item.src;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          title={item.label}
                          onClick={() => updateField('bannerImageUrl', item.src)}
                          className={`w-full h-9 rounded-lg overflow-hidden border transition-all ${
                            active
                              ? 'border-teal-600 ring-2 ring-teal-500/30'
                              : 'border-slate-200 dark:border-slate-700 hover:border-teal-500'
                          }`}
                        >
                          <img src={item.src} alt={item.label} referrerPolicy="no-referrer" className="h-full w-full object-cover object-center" />
                        </button>
                      );
                    })}
                  </div>

                  {uploadError && <p className="text-[11px] text-rose-600 dark:text-rose-400">{uploadError}</p>}
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800" />

                {/* Réseaux sociaux */}
                <div
                  ref={(el) => {
                    sectionRefs.current.socials = el;
                  }}
                  className="space-y-2.5"
                >
                  <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {tr('Réseaux sociaux', 'Social links', 'Redes sociales')}
                  </h3>
                  <input
                    type="url"
                    value={data.linkedinUrl}
                    onChange={(e) => updateField('linkedinUrl', e.target.value)}
                    placeholder="LinkedIn URL"
                    className={inputCls}
                  />
                  <input
                    type="url"
                    value={data.instagramUrl}
                    onChange={(e) => updateField('instagramUrl', e.target.value)}
                    placeholder="Instagram URL"
                    className={inputCls}
                  />
                  <input
                    type="url"
                    value={data.xUrl}
                    onChange={(e) => updateField('xUrl', e.target.value)}
                    placeholder="X (Twitter) URL"
                    className={inputCls}
                  />
                  <input
                    type="url"
                    value={data.facebookUrl}
                    onChange={(e) => updateField('facebookUrl', e.target.value)}
                    placeholder="Facebook URL"
                    className={inputCls}
                  />
                </div>
              </>
            ) : (
              <div className="space-y-1.5">
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                  {tr(
                    'Affichez ou masquez chaque bloc de votre signature instantanément.',
                    'Toggle each block on or off instantly.',
                    'Activa o desactiva cada bloque al instante.',
                  )}
                </p>
                {layerItems.map((layer) => {
                  const hidden = Boolean(data.hiddenLayers?.[layer.key]);
                  return (
                    <div
                      key={layer.key}
                      className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 transition-colors ${
                        hidden
                          ? 'border-slate-100 dark:border-slate-800/70 bg-slate-50/50 dark:bg-slate-900/40 opacity-60'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => ensureLayerVisibleAndFocus(null, layer.section)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <span className="block text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {layer.label}
                        </span>
                        <span className="block text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {layer.meta}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleLayerVisibility(layer.key)}
                        title={hidden ? tr('Afficher ce calque', 'Show layer', 'Mostrar capa') : tr('Masquer ce calque', 'Hide layer', 'Ocultar capa')}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        {hidden ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
