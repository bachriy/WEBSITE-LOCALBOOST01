import { useState, type ChangeEvent } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Upload,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Palette,
  Layers,
  Globe,
  Sliders,
  Image as ImageIcon,
  Loader2,
  Check,
  AlertCircle,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import type {
  WbAsset,
  WbBusinessInfo,
  WbDesignIdentity,
  WbDesignStyle,
  WbFeaturesConfig,
  WbLanguage,
  WbReferenceAnalysis,
  WbTemplateItem,
  WebsiteProject,
} from '../../types/websiteBuilder';
import {
  WB_COLOR_PALETTES,
  WB_DEFAULT_PAGES,
  WB_DESIGN_STYLES,
  WB_GOOGLE_FONTS,
  WB_INDUSTRY_TEMPLATES,
  buildTemplateDraftProject,
} from '../../data/websiteTemplates';

interface WebsiteWizardModalProps {
  lang: Lang;
  ownerId: string;
  initialTemplate?: WbTemplateItem | null;
  editingProject?: WebsiteProject | null;
  initialStep?: number;
  onClose: () => void;
  onComplete: (project: WebsiteProject) => void;
}

interface WizardPageItem {
  slug: string;
  title: string;
  inNav: boolean;
  goal: string;
}

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_UPLOAD_BYTES = 3 * 1024 * 1024;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsDataURL(file);
  });
}

function makeSlug(raw: string): string {
  return (raw || 'page')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'page';
}

export function WebsiteWizardModal({
  lang,
  ownerId,
  initialTemplate,
  editingProject,
  initialStep,
  onClose,
  onComplete,
}: WebsiteWizardModalProps) {
  const [step, setStep] = useState(initialStep && initialStep >= 1 && initialStep <= 5 ? initialStep : 1);
  const tpl = initialTemplate || WB_INDUSTRY_TEMPLATES[0];

  const [business, setBusiness] = useState<WbBusinessInfo>(
    editingProject?.business || {
      businessName: '',
      domain: '',
      category: tpl.industry,
      description: '',
      mainServices: tpl.mainServices,
      secondaryServices: tpl.secondaryServices,
      email: '',
      primaryPhone: '',
      additionalPhones: '',
      whatsapp: '',
      address: '',
      city: '',
      country: lang === 'fr' ? 'France' : lang === 'es' ? 'España' : 'United States',
      coordinates: '',
      openingHours: lang === 'fr' ? 'Lun–Sam 08:00–19:00' : 'Mon–Sat 8:00 AM–6:00 PM',
      socialFacebook: '',
      socialInstagram: '',
      socialLinkedin: '',
      socialYoutube: '',
      socialTiktok: '',
      ownerName: '',
      preferredLanguage: lang,
      additionalLanguages: '',
      targetAudience: '',
      objectives: lang === 'fr' ? 'Générer plus d’appels et de demandes de devis qualifiées' : 'Generate more calls and qualified quote requests',
    }
  );

  const [logoDataUrl, setLogoDataUrl] = useState<string>(editingProject?.logoDataUrl || '');
  const [galleryAssets, setGalleryAssets] = useState<WbAsset[]>(editingProject?.galleryAssets || []);

  const [design, setDesign] = useState<WbDesignIdentity>(
    editingProject?.design || {
      palette: { ...tpl.palette },
      headingFont: tpl.headingFont,
      bodyFont: tpl.bodyFont,
      headingWeight: '700',
      bodySize: '16px',
      spacing: 'balanced',
      style: tpl.style,
      headerStyle: 'classic',
      navStyle: 'sticky-blur',
      heroLayout: tpl.heroLayout,
      footerStyle: 'columns',
      buttonStyle: 'rounded',
      cardStyle: 'bordered',
      imageStyle: 'rounded',
      animations: 'subtle',
    }
  );

  const [referenceUrlsText, setReferenceUrlsText] = useState<string>(
    editingProject?.references.referenceUrls.join('\n') || ''
  );
  const [reproduceNotes, setReproduceNotes] = useState<string>(editingProject?.references.reproduceNotes || '');
  const [avoidNotes, setAvoidNotes] = useState<string>(editingProject?.references.avoidNotes || '');
  const [refScreenshots, setRefScreenshots] = useState<Array<{ name: string; mimeType: string; dataUrl: string }>>([]);
  const [refAnalysis, setRefAnalysis] = useState<WbReferenceAnalysis | null>(editingProject?.references.analysis || null);
  const [analyzingRefs, setAnalyzingRefs] = useState(false);
  const [generatingPalette, setGeneratingPalette] = useState(false);
  const [paletteMood, setPaletteMood] = useState('');

  const [pages, setPages] = useState<WizardPageItem[]>(
    editingProject
      ? editingProject.pages.map((p) => ({ slug: p.slug, title: p.title, inNav: p.inNav, goal: p.conversionGoal }))
      : WB_DEFAULT_PAGES.filter((p) => tpl.defaultPages.includes(p.slug) || p.slug === 'privacy-policy')
  );
  const [newPageTitle, setNewPageTitle] = useState('');

  const [features, setFeatures] = useState<WbFeaturesConfig>(
    editingProject?.features || {
      experience3d: {
        enabled: Boolean(tpl.is3dFeatured),
        mode: tpl.is3dFeatured ? 'canvas-mesh' : 'css-tilt',
        reducedMotionSafe: true,
      },
      membership: { enabled: false, allowSignup: false, portalLabel: lang === 'fr' ? 'Espace client' : 'Client Portal' },
      chatbot: {
        enabled: true,
        welcomeMessage: '',
        leadQualification: true,
        appointmentRedirect: '',
        handoffPhone: true,
        handoffWhatsApp: true,
        faqItems: [],
      },
      whatsapp: {
        enabled: true,
        number: '',
        greeting: lang === 'fr' ? 'Bonjour, je souhaite un devis rapide.' : 'Hello, I would like a quick estimate.',
        position: 'bottom-right',
      },
      contact: {
        enabled: true,
        showMapLink: true,
        clickToCall: true,
        confirmationMessage: lang === 'fr' ? 'Merci ! Votre demande a bien été transmise.' : 'Thank you! We received your request.',
        spamHoneypot: true,
      },
      crm: {
        enabled: true,
        provider: 'localboost-crm',
        webhookUrl: '',
        leadSource: 'Website',
        defaultStatus: 'New',
      },
      quotation: {
        enabled: true,
        mode: 'none',
        embedOrUrl: '',
        allowAttachments: false,
        buttonLabel: lang === 'fr' ? 'Devis gratuit' : lang === 'es' ? 'Presupuesto gratis' : 'Request Free Quote',
      },
    }
  );

  const [generating, setGenerating] = useState(false);
  const [genStage, setGenStage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const stepsMeta = [
    { id: 1, icon: Globe, label: lang === 'fr' ? 'Entreprise' : lang === 'es' ? 'Empresa' : 'Business Info' },
    { id: 2, icon: Palette, label: lang === 'fr' ? 'Design' : lang === 'es' ? 'Diseño' : 'Brand & Design' },
    { id: 3, icon: ImageIcon, label: 'AI Style Transfer' },
    { id: 4, icon: Layers, label: lang === 'fr' ? 'Pages' : lang === 'es' ? 'Páginas' : 'Structure' },
    { id: 5, icon: Sliders, label: lang === 'fr' ? 'Modules' : lang === 'es' ? 'Funciones' : 'Features' },
  ];

  const handleLogoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!ALLOWED_IMAGE_TYPES.has(file.type) || file.size > MAX_UPLOAD_BYTES) {
      setErrorMsg('Logo must be JPEG, PNG, or WebP under 3 MB.');
      return;
    }
    try {
      const url = await readFileAsDataUrl(file);
      setLogoDataUrl(url);
      setErrorMsg('');
    } catch {
      setErrorMsg('Could not read the selected logo file.');
    }
  };

  const handleAssetsUpload = async (e: ChangeEvent<HTMLInputElement>, kind: WbAsset['kind']) => {
    const files = Array.from(e.target.files || []).slice(0, 6);
    if (files.length === 0) return;
    const added: WbAsset[] = [];
    for (const file of files) {
      if (file.size > MAX_UPLOAD_BYTES) {
        setErrorMsg(`${file.name} exceeds 3 MB and was skipped.`);
        continue;
      }
      const isImg = ALLOWED_IMAGE_TYPES.has(file.type);
      const dataUrl = isImg ? await readFileAsDataUrl(file) : undefined;
      added.push({
        id: `ast-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        kind,
        mimeType: file.type || 'application/octet-stream',
        dataUrl,
        sizeBytes: file.size,
      });
    }
    setGalleryAssets((prev) => [...prev, ...added].slice(0, 12));
  };

  const handleRefScreenshotUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 3);
    const loaded: Array<{ name: string; mimeType: string; dataUrl: string }> = [];
    for (const file of files) {
      if (!ALLOWED_IMAGE_TYPES.has(file.type) || file.size > MAX_UPLOAD_BYTES) {
        setErrorMsg('Reference screenshots must be JPEG, PNG, or WebP under 3 MB each (max 3).');
        continue;
      }
      const dataUrl = await readFileAsDataUrl(file);
      loaded.push({ name: file.name, mimeType: file.type, dataUrl });
    }
    setRefScreenshots((prev) => [...prev, ...loaded].slice(0, 3));
  };

  const handleAiPalette = async () => {
    setErrorMsg('');
    setInfoMsg('');
    setGeneratingPalette(true);
    try {
      const resp = await fetch('/api/website-builder/generate-palette', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName: business.businessName,
          category: business.category,
          style: design.style,
          mood: paletteMood,
        }),
      });
      const json = (await resp.json()) as {
        error?: string;
        name?: string;
        primary?: string;
        secondary?: string;
        accent?: string;
        background?: string;
        text?: string;
        rationale?: string;
      };
      if (!resp.ok) {
        setErrorMsg(json.error || 'Could not generate palette.');
        return;
      }
      setDesign((prev) => ({
        ...prev,
        palette: {
          name: json.name || 'AI Palette',
          primary: json.primary || prev.palette.primary,
          secondary: json.secondary || prev.palette.secondary,
          accent: json.accent || prev.palette.accent,
          background: json.background || prev.palette.background,
          text: json.text || prev.palette.text,
        },
      }));
      setInfoMsg(json.rationale || 'AI color palette applied.');
    } catch {
      setErrorMsg('Network error while calling AI palette generator.');
    } finally {
      setGeneratingPalette(false);
    }
  };

  const handleAnalyzeReferences = async () => {
    setErrorMsg('');
    setInfoMsg('');
    setAnalyzingRefs(true);
    try {
      const urls = referenceUrlsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      const resp = await fetch('/api/website-builder/analyze-references', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: business.category,
          referenceUrls: urls,
          reproduce: reproduceNotes,
          avoid: avoidNotes,
          images: refScreenshots.map((img) => ({ mimeType: img.mimeType, data: img.dataUrl })),
        }),
      });
      const json = (await resp.json()) as WbReferenceAnalysis & { error?: string };
      if (!resp.ok) {
        setErrorMsg(json.error || 'Reference analysis failed.');
        return;
      }
      setRefAnalysis(json);
      setDesign((prev) => ({
        ...prev,
        palette: { ...prev.palette, ...json.palette, name: 'AI Style Transfer Palette' },
        headingFont: WB_GOOGLE_FONTS.includes(json.headingFont) ? json.headingFont : prev.headingFont,
        bodyFont: WB_GOOGLE_FONTS.includes(json.bodyFont) ? json.bodyFont : prev.bodyFont,
        navStyle: json.suggestedNavStyle || prev.navStyle,
        heroLayout: json.suggestedHeroLayout || prev.heroLayout,
        buttonStyle: json.suggestedButtonStyle || prev.buttonStyle,
        animations: json.suggestedAnimations || prev.animations,
        headerStyle: json.suggestedHeaderStyle || prev.headerStyle,
        cardStyle: json.suggestedCardStyle || prev.cardStyle,
        style: 'Custom AI-generated style',
      }));
      setInfoMsg(
        json.note ||
          (lang === 'fr'
            ? 'AI Design Style Transfer appliqué : palette, polices, menus, boutons, disposition et animations transférés tout en conservant votre marque.'
            : 'AI Design Style Transfer applied across palette, fonts, menus, buttons, layout, and motion while preserving your brand identity.')
      );
    } catch {
      setErrorMsg('Network error while analyzing references.');
    } finally {
      setAnalyzingRefs(false);
    }
  };

  const addCustomPage = () => {
    const cleanTitle = newPageTitle.trim();
    if (!cleanTitle) return;
    const slug = makeSlug(cleanTitle);
    if (pages.some((p) => p.slug === slug)) return;
    setPages((prev) => [...prev, { slug, title: cleanTitle, inNav: true, goal: 'Drive inquiries' }]);
    setNewPageTitle('');
  };

  const movePage = (idx: number, delta: number) => {
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= pages.length) return;
    setPages((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(idx, 1);
      copy.splice(nextIdx, 0, moved);
      return copy;
    });
  };

  const buildBaseInput = (): Omit<WebsiteProject, 'pages' | 'tagline' | 'heroBadge' | 'seoKeywords'> => {
    const nowIso = new Date().toISOString();
    const waResolved = features.whatsapp.number || business.whatsapp || business.primaryPhone;
    return {
      id: editingProject?.id || `site-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      ownerId,
      status: 'generated',
      templateId: tpl.id,
      templateName: tpl.name,
      createdAt: editingProject?.createdAt || nowIso,
      updatedAt: nowIso,
      business: { ...business, businessName: business.businessName.trim() || `${tpl.industry} Studio` },
      design,
      references: {
        referenceUrls: referenceUrlsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 5),
        reproduceNotes,
        avoidNotes,
        analysis: refAnalysis,
      },
      features: {
        ...features,
        whatsapp: { ...features.whatsapp, number: waResolved },
      },
      customCode: editingProject?.customCode || { htmlHead: '', css: '', js: '' },
      exports: editingProject?.exports || [],
      logoDataUrl: logoDataUrl || undefined,
      galleryAssets: galleryAssets.length > 0 ? galleryAssets : undefined,
    };
  };

  const handleUseTemplateDraft = () => {
    if (!business.businessName.trim()) {
      setStep(1);
      setErrorMsg(lang === 'fr' ? 'Veuillez saisir le nom de l’entreprise.' : 'Please enter the business name first.');
      return;
    }
    const base = buildBaseInput();
    const draft = buildTemplateDraftProject(base, pages.length > 0 ? pages : WB_DEFAULT_PAGES.slice(0, 5));
    onComplete({ ...draft, status: 'draft', generatedBy: 'template-draft' });
  };

  const handleGenerateWithAi = async () => {
    if (!business.businessName.trim()) {
      setStep(1);
      setErrorMsg(lang === 'fr' ? 'Veuillez saisir le nom de l’entreprise.' : 'Please enter the business name first.');
      return;
    }
    setErrorMsg('');
    setInfoMsg('');
    setGenerating(true);
    setGenStage(lang === 'fr' ? 'Analyse de l’activité et de la stratégie SEO/GEO/AEO...' : 'Analyzing business info & SEO/GEO/AEO strategy...');
    try {
      const base = buildBaseInput();
      const resp = await fetch('/api/website-builder/generate-website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          business: base.business,
          design: base.design,
          references: base.references,
          pages: pages.map((p) => ({
            id: p.slug,
            slug: p.slug,
            title: p.title,
            conversionGoal: p.goal,
          })),
          features: base.features,
        }),
      });
      setGenStage(lang === 'fr' ? 'Structuration des pages et contenus de conversion...' : 'Structuring conversion-ready pages & schema...');
      const json = (await resp.json()) as {
        error?: string;
        data?: {
          tagline?: string;
          heroBadge?: string;
          chatbotWelcome?: string;
          chatbotFaqs?: Array<{ q: string; a: string }>;
          seoKeywords?: string[];
          pages?: Array<{
            slug: string;
            title: string;
            seoTitle: string;
            metaDescription: string;
            h1: string;
            conversionGoal?: string;
            targetKeyword?: string;
            sections: Array<{
              type: string;
              eyebrow?: string;
              heading: string;
              subheading: string;
              body?: string;
              ctaLabel?: string;
              ctaHref?: string;
              secondaryCtaLabel?: string;
              items: Array<{ title: string; description: string; meta?: string }>;
            }>;
          }>;
        };
      };
      if (!resp.ok || !json.data) {
        setErrorMsg(
          json.error ||
            'AI generation could not finish. You can click "Start from Template Draft" below to open the editor immediately.'
        );
        return;
      }

      const fallbackDraft = buildTemplateDraftProject(base, pages);
      const validTypes = new Set(['hero', 'services', 'features', 'process', 'gallery', 'testimonials', 'faq', 'cta', 'contact', 'text', 'pricing']);
      const aiPages = Array.isArray(json.data.pages) && json.data.pages.length > 0
        ? json.data.pages.map((ap, pIdx) => ({
            id: `pg-${pIdx}-${makeSlug(ap.slug)}`,
            slug: makeSlug(ap.slug),
            title: ap.title || pages[pIdx]?.title || 'Page',
            navLabel: pages.find((p) => makeSlug(p.slug) === makeSlug(ap.slug))?.title || ap.title || 'Page',
            inNav: pages.find((p) => makeSlug(p.slug) === makeSlug(ap.slug))?.inNav ?? true,
            seoTitle: ap.seoTitle || `${ap.title} | ${base.business.businessName}`,
            metaDescription: ap.metaDescription || base.business.description.slice(0, 155),
            h1: ap.h1 || ap.title,
            targetKeyword: ap.targetKeyword || base.business.category,
            conversionGoal: ap.conversionGoal || pages[pIdx]?.goal || 'Generate qualified leads',
            sections: (ap.sections || []).map((sec, sIdx) => ({
              id: `sec-${pIdx}-${sIdx}`,
              type: (validTypes.has(sec.type) ? sec.type : 'features') as WebsiteProject['pages'][0]['sections'][0]['type'],
              eyebrow: sec.eyebrow || '',
              heading: sec.heading || ap.title,
              subheading: sec.subheading || '',
              body: sec.body || '',
              ctaLabel: sec.ctaLabel || base.features.quotation.buttonLabel || 'Get a Quote',
              ctaHref: sec.ctaHref || 'contact.html',
              secondaryCtaLabel: sec.secondaryCtaLabel || '',
              items: (sec.items || []).map((it, iIdx) => ({
                id: `it-${pIdx}-${sIdx}-${iIdx}`,
                title: it.title,
                description: it.description,
                meta: it.meta || '',
              })),
            })),
          }))
        : fallbackDraft.pages;

      const finalProject: WebsiteProject = {
        ...base,
        status: 'generated',
        generatedBy: 'gemini-helium',
        tagline: json.data.tagline || fallbackDraft.tagline,
        heroBadge: json.data.heroBadge || fallbackDraft.heroBadge,
        seoKeywords: json.data.seoKeywords || fallbackDraft.seoKeywords,
        pages: aiPages,
        features: {
          ...base.features,
          chatbot: {
            ...base.features.chatbot,
            welcomeMessage: json.data.chatbotWelcome || fallbackDraft.features.chatbot.welcomeMessage,
            faqItems: json.data.chatbotFaqs?.length ? json.data.chatbotFaqs : fallbackDraft.features.chatbot.faqItems,
          },
        },
      };
      onComplete(finalProject);
    } catch {
      setErrorMsg('Network error during AI generation. You can retry or click "Start from Template Draft".');
    } finally {
      setGenerating(false);
      setGenStage('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1426]/80 p-3 sm:p-6" role="dialog" aria-modal="true">
      <div className="w-full max-w-5xl max-h-[92vh] rounded-2xl bg-white border border-[#E5EAF1] flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 bg-[#0B1426] text-white flex items-center justify-between gap-4 border-b border-white/10">
          <div>
            <p className="text-xs font-semibold text-[#16B8A6]">
              {lang === 'fr' ? 'Assistant de création IA · 5 étapes' : lang === 'es' ? 'Asistente IA · 5 pasos' : 'AI Website Creation Wizard · 5 Steps'}
            </p>
            <h2 className="font-display text-lg font-bold">
              {editingProject
                ? editingProject.business.businessName
                : lang === 'fr'
                ? 'Créer un nouveau site client'
                : lang === 'es'
                ? 'Crear nueva web de cliente'
                : 'Create New Client Website'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Close wizard"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Stepper */}
        <div className="px-6 py-3 bg-[#F7F9FC] border-b border-[#E5EAF1] flex items-center gap-2 overflow-x-auto">
          {stepsMeta.map((s) => {
            const Icon = s.icon;
            const active = step === s.id;
            const done = step > s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#14213D] text-white'
                    : done
                    ? 'bg-[#F0FDFA] text-[#0E7A6E]'
                    : 'text-[#64748B] hover:bg-white hover:text-[#14213D]'
                }`}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : <Icon className="h-3.5 w-3.5" />}
                <span>{s.id}. {s.label}</span>
              </button>
            );
          })}
        </div>

        {/* Feedback Banners */}
        {(errorMsg || infoMsg) && (
          <div className="px-6 pt-3">
            {errorMsg && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}
            {infoMsg && (
              <div className="rounded-lg border border-[#16B8A6]/40 bg-[#F0FDFA] px-3.5 py-2.5 text-xs text-[#0E7A6E] flex items-start gap-2">
                <Check className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{infoMsg}</span>
              </div>
            )}
          </div>
        )}

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5 text-sm text-[#202B3C]">
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Business name *</label>
                  <input
                    className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm"
                    value={business.businessName}
                    onChange={(e) => setBusiness({ ...business, businessName: e.target.value })}
                    placeholder="e.g. Harbor Flow Plumbing"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Domain name</label>
                  <input
                    className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm"
                    value={business.domain}
                    onChange={(e) => setBusiness({ ...business, domain: e.target.value })}
                    placeholder="harborflow.example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Category & activity *</label>
                  <input
                    className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm"
                    value={business.category}
                    onChange={(e) => setBusiness({ ...business, category: e.target.value })}
                    placeholder="Plumbers, Dentists, Lawyers..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#14213D] mb-1">Business description</label>
                <textarea
                  className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm"
                  rows={2}
                  value={business.description}
                  onChange={(e) => setBusiness({ ...business, description: e.target.value })}
                  placeholder="Key value proposition, certifications, service area, years of experience..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Main services (comma-separated)</label>
                  <textarea
                    className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm"
                    rows={2}
                    value={business.mainServices}
                    onChange={(e) => setBusiness({ ...business, mainServices: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Secondary services</label>
                  <textarea
                    className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm"
                    rows={2}
                    value={business.secondaryServices}
                    onChange={(e) => setBusiness({ ...business, secondaryServices: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Business email</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm" value={business.email} onChange={(e) => setBusiness({ ...business, email: e.target.value })} placeholder="contact@domain.com" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Primary phone</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm" value={business.primaryPhone} onChange={(e) => setBusiness({ ...business, primaryPhone: e.target.value })} placeholder="+33 1 42 00 00 00" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Additional phones</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm" value={business.additionalPhones} onChange={(e) => setBusiness({ ...business, additionalPhones: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">WhatsApp number</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm" value={business.whatsapp} onChange={(e) => setBusiness({ ...business, whatsapp: e.target.value })} placeholder="+33612345678" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Complete address</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm" value={business.address} onChange={(e) => setBusiness({ ...business, address: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">City</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm" value={business.city} onChange={(e) => setBusiness({ ...business, city: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Country</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm" value={business.country} onChange={(e) => setBusiness({ ...business, country: e.target.value })} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Google Maps coords</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm" value={business.coordinates} onChange={(e) => setBusiness({ ...business, coordinates: e.target.value })} placeholder="48.8566, 2.3522" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Opening hours</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm" value={business.openingHours} onChange={(e) => setBusiness({ ...business, openingHours: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Owner name</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm" value={business.ownerName} onChange={(e) => setBusiness({ ...business, ownerName: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Preferred language</label>
                  <select
                    className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm bg-white"
                    value={business.preferredLanguage}
                    onChange={(e) => setBusiness({ ...business, preferredLanguage: e.target.value as WbLanguage })}
                  >
                    <option value="fr">Français</option>
                    <option value="en">English</option>
                    <option value="es">Español</option>
                    <option value="de">Deutsch</option>
                    <option value="it">Italiano</option>
                    <option value="pt">Português</option>
                    <option value="nl">Nederlands</option>
                    <option value="ar">العربية</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Additional languages</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm" value={business.additionalLanguages} onChange={(e) => setBusiness({ ...business, additionalLanguages: e.target.value })} placeholder="EN, ES" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Target audience</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm" value={business.targetAudience} onChange={(e) => setBusiness({ ...business, targetAudience: e.target.value })} placeholder="Homeowners, SMEs..." />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Main business objectives</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm" value={business.objectives} onChange={(e) => setBusiness({ ...business, objectives: e.target.value })} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                <input className="rounded-lg border border-[#CBD5E1] px-3 py-1.5 text-xs" placeholder="Facebook URL" value={business.socialFacebook} onChange={(e) => setBusiness({ ...business, socialFacebook: e.target.value })} />
                <input className="rounded-lg border border-[#CBD5E1] px-3 py-1.5 text-xs" placeholder="Instagram URL" value={business.socialInstagram} onChange={(e) => setBusiness({ ...business, socialInstagram: e.target.value })} />
                <input className="rounded-lg border border-[#CBD5E1] px-3 py-1.5 text-xs" placeholder="LinkedIn URL" value={business.socialLinkedin} onChange={(e) => setBusiness({ ...business, socialLinkedin: e.target.value })} />
                <input className="rounded-lg border border-[#CBD5E1] px-3 py-1.5 text-xs" placeholder="YouTube URL" value={business.socialYoutube} onChange={(e) => setBusiness({ ...business, socialYoutube: e.target.value })} />
                <input className="rounded-lg border border-[#CBD5E1] px-3 py-1.5 text-xs" placeholder="TikTok URL" value={business.socialTiktok} onChange={(e) => setBusiness({ ...business, socialTiktok: e.target.value })} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#E5EAF1]">
                <label className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F7F9FC] p-4 flex items-center justify-between gap-3 cursor-pointer hover:border-[#16B8A6]">
                  <div>
                    <p className="text-xs font-semibold text-[#14213D]">Business logo upload</p>
                    <p className="text-[11px] text-[#64748B]">PNG, JPEG or WebP (max 3 MB, bundled into ZIP exports)</p>
                  </div>
                  <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={handleLogoUpload} />
                  {logoDataUrl ? (
                    <img src={logoDataUrl} alt="Logo" className="h-9 w-9 object-contain rounded" />
                  ) : (
                    <Upload className="h-4 w-4 text-[#0E7A6E]" />
                  )}
                </label>
                <label className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F7F9FC] p-4 flex items-center justify-between gap-3 cursor-pointer hover:border-[#16B8A6]">
                  <div>
                    <p className="text-xs font-semibold text-[#14213D]">Photos, videos & brand documents</p>
                    <p className="text-[11px] text-[#64748B]">
                      {galleryAssets.length > 0 ? `${galleryAssets.length} file(s) attached` : 'Attach up to 12 files (included in assets ZIP)'}
                    </p>
                  </div>
                  <input type="file" multiple className="hidden" onChange={(e) => handleAssetsUpload(e, 'photo')} />
                  <Upload className="h-4 w-4 text-[#0E7A6E]" />
                </label>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <h3 className="font-display text-base font-bold text-[#14213D]">Predefined & Custom Color Palettes</h3>
                  <div className="flex items-center gap-2">
                    <input
                      className="rounded-lg border border-[#CBD5E1] px-3 py-1.5 text-xs w-48"
                      placeholder="Mood (e.g. warm luxury)"
                      value={paletteMood}
                      onChange={(e) => setPaletteMood(e.target.value)}
                    />
                    <button
                      type="button"
                      disabled={generatingPalette}
                      onClick={handleAiPalette}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E3158] disabled:opacity-60"
                    >
                      {generatingPalette ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5 text-[#16B8A6]" />}
                      <span>AI Palette</span>
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {WB_COLOR_PALETTES.map((pal) => (
                    <button
                      key={pal.name}
                      type="button"
                      onClick={() => setDesign({ ...design, palette: { ...pal } })}
                      className={`rounded-xl border p-3 text-left transition-colors ${
                        design.palette.name === pal.name ? 'border-[#16B8A6] bg-[#F0FDFA]' : 'border-[#E5EAF1] bg-white hover:border-[#94A3B8]'
                      }`}
                    >
                      <div className="flex gap-1 mb-2">
                        {[pal.primary, pal.secondary, pal.accent, pal.background].map((c) => (
                          <span key={c} className="h-4 flex-1 rounded" style={{ backgroundColor: c }} />
                        ))}
                      </div>
                      <p className="text-[11px] font-semibold text-[#14213D] truncate">{pal.name}</p>
                    </button>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {(['primary', 'secondary', 'accent', 'background', 'text'] as const).map((key) => (
                    <label key={key} className="rounded-lg border border-[#E5EAF1] p-2.5 flex items-center gap-2 text-xs">
                      <input
                        type="color"
                        value={design.palette[key]}
                        onChange={(e) => setDesign({ ...design, palette: { ...design.palette, name: 'Custom', [key]: e.target.value } })}
                        className="h-7 w-7 rounded border-0 cursor-pointer"
                      />
                      <div>
                        <span className="block capitalize font-semibold text-[#14213D]">{key}</span>
                        <span className="font-mono-data text-[10px] text-[#64748B]">{design.palette[key]}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-4 border-t border-[#E5EAF1]">
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Heading Font</label>
                  <select className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm bg-white" value={design.headingFont} onChange={(e) => setDesign({ ...design, headingFont: e.target.value })}>
                    {WB_GOOGLE_FONTS.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Body Font</label>
                  <select className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm bg-white" value={design.bodyFont} onChange={(e) => setDesign({ ...design, bodyFont: e.target.value })}>
                    {WB_GOOGLE_FONTS.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Heading Weight</label>
                  <select className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm bg-white" value={design.headingWeight} onChange={(e) => setDesign({ ...design, headingWeight: e.target.value })}>
                    <option value="600">600 Semibold</option>
                    <option value="700">700 Bold</option>
                    <option value="800">800 Extrabold</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Base Font Size & Spacing</label>
                  <div className="flex gap-2">
                    <select className="flex-1 rounded-lg border border-[#CBD5E1] px-2 py-2 text-xs bg-white" value={design.bodySize} onChange={(e) => setDesign({ ...design, bodySize: e.target.value as WbDesignIdentity['bodySize'] })}>
                      <option value="15px">15px</option>
                      <option value="16px">16px</option>
                      <option value="17px">17px</option>
                    </select>
                    <select className="flex-1 rounded-lg border border-[#CBD5E1] px-2 py-2 text-xs bg-white" value={design.spacing} onChange={(e) => setDesign({ ...design, spacing: e.target.value as WbDesignIdentity['spacing'] })}>
                      <option value="compact">Compact</option>
                      <option value="balanced">Balanced</option>
                      <option value="spacious">Spacious</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5EAF1]">
                <label className="block text-xs font-semibold text-[#14213D] mb-2">Website Style</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {WB_DESIGN_STYLES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setDesign({ ...design, style: st as WbDesignStyle })}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold text-left ${
                        design.style === st ? 'bg-[#14213D] text-white border-[#14213D]' : 'bg-white text-[#475569] border-[#E5EAF1] hover:border-[#94A3B8]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t border-[#E5EAF1]">
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Header style</label>
                  <select className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-2 text-xs bg-white" value={design.headerStyle} onChange={(e) => setDesign({ ...design, headerStyle: e.target.value as WbDesignIdentity['headerStyle'] })}>
                    <option value="classic">Classic left/right</option>
                    <option value="centered">Centered</option>
                    <option value="minimal">Minimal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Navigation style</label>
                  <select className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-2 text-xs bg-white" value={design.navStyle} onChange={(e) => setDesign({ ...design, navStyle: e.target.value as WbDesignIdentity['navStyle'] })}>
                    <option value="sticky-blur">Sticky glass</option>
                    <option value="inline">Standard inline</option>
                    <option value="split-cta">Split with CTA</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Hero layout</label>
                  <select className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-2 text-xs bg-white" value={design.heroLayout} onChange={(e) => setDesign({ ...design, heroLayout: e.target.value as WbDesignIdentity['heroLayout'] })}>
                    <option value="conversion-form">Lead form above fold</option>
                    <option value="split">Split 2-column</option>
                    <option value="centered">Centered</option>
                    <option value="fullbleed">Full-width bold</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Footer design</label>
                  <select className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-2 text-xs bg-white" value={design.footerStyle} onChange={(e) => setDesign({ ...design, footerStyle: e.target.value as WbDesignIdentity['footerStyle'] })}>
                    <option value="columns">Multi-column dark</option>
                    <option value="minimal">Clean light minimal</option>
                    <option value="dark-cta">Dark with CTA</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Buttons & CTA</label>
                  <select className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-2 text-xs bg-white" value={design.buttonStyle} onChange={(e) => setDesign({ ...design, buttonStyle: e.target.value as WbDesignIdentity['buttonStyle'] })}>
                    <option value="rounded">Rounded solid</option>
                    <option value="sharp">Sharp architectural</option>
                    <option value="outline">Refined outline</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Cards & services</label>
                  <select className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-2 text-xs bg-white" value={design.cardStyle} onChange={(e) => setDesign({ ...design, cardStyle: e.target.value as WbDesignIdentity['cardStyle'] })}>
                    <option value="bordered">Hairline bordered</option>
                    <option value="elevated">Soft elevated</option>
                    <option value="soft">Tinted surface</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Image framing</label>
                  <select className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-2 text-xs bg-white" value={design.imageStyle} onChange={(e) => setDesign({ ...design, imageStyle: e.target.value as WbDesignIdentity['imageStyle'] })}>
                    <option value="rounded">Rounded corners</option>
                    <option value="sharp">Sharp edges</option>
                    <option value="framed">Framed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">Animations</label>
                  <select className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-2 text-xs bg-white" value={design.animations} onChange={(e) => setDesign({ ...design, animations: e.target.value as WbDesignIdentity['animations'] })}>
                    <option value="subtle">Subtle transitions</option>
                    <option value="dynamic">Dynamic motion</option>
                    <option value="none">Minimal / static</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div className="rounded-xl bg-[#0B1426] text-white p-5 space-y-2">
                <p className="text-xs font-semibold text-[#16B8A6]">AI Design Style Transfer · 9 dimensions</p>
                <h3 className="font-display text-lg font-bold">
                  {lang === 'fr'
                    ? 'Transférez le style de n’importe quel site vers votre client'
                    : 'Transfer style from any inspiration site to your client brand'}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {lang === 'fr'
                    ? 'Saisissez une URL ou importez des captures d’écran. L’IA analyse les 9 caractéristiques (couleurs, polices, disposition, visuels, présentation des services, menus, animations, boutons, organisation des pages) et les applique au site tout en conservant l’identité de marque du client. Par sécurité, les URL servent uniquement de contexte (importez des captures pour l’analyse visuelle pixel par pixel).'
                    : 'Enter a reference URL or upload screenshots. AI extracts all 9 characteristics (colors, fonts, layout, visuals, services presentation, menu design, animations, buttons, and page organization) and applies them while preserving your client’s brand identity. For security, URLs are treated as brand context only (upload screenshots for pixel-level vision analysis).'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">
                    {lang === 'fr' ? 'URLs de sites de référence (une par ligne)' : 'Reference website URLs (one per line)'}
                  </label>
                  <textarea
                    className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm font-mono-data"
                    rows={3}
                    value={referenceUrlsText}
                    onChange={(e) => setReferenceUrlsText(e.target.value)}
                    placeholder="https://inspiration-one.example"
                  />
                </div>
                <label className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F7F9FC] p-4 flex flex-col items-center justify-center text-center gap-2 cursor-pointer hover:border-[#16B8A6]">
                  <Upload className="h-5 w-5 text-[#0E7A6E]" />
                  <p className="text-xs font-semibold text-[#14213D]">
                    {lang === 'fr' ? 'Importer des captures d’écran / moodboard (max 3)' : 'Upload screenshots or moodboard images (max 3)'}
                  </p>
                  <p className="text-[11px] text-[#64748B]">JPEG, PNG, or WebP · under 3 MB each</p>
                  <input type="file" multiple accept="image/png,image/jpeg,image/webp" className="hidden" onChange={handleRefScreenshotUpload} />
                </label>
              </div>

              {refScreenshots.length > 0 && (
                <div className="grid grid-cols-3 gap-3">
                  {refScreenshots.map((img, i) => (
                    <div key={img.name + i} className="relative rounded-lg border border-[#E5EAF1] overflow-hidden bg-[#0B1426]">
                      <img src={img.dataUrl} alt={img.name} className="w-full h-24 object-cover" />
                      <button
                        type="button"
                        onClick={() => setRefScreenshots((prev) => prev.filter((_, idx) => idx !== i))}
                        className="absolute top-1 right-1 rounded bg-[#0B1426]/80 p-1 text-white"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">
                    {lang === 'fr' ? 'Éléments à reproduire / adapter' : 'Elements to draw inspiration from'}
                  </label>
                  <textarea className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm" rows={2} value={reproduceNotes} onChange={(e) => setReproduceNotes(e.target.value)} placeholder="Bento emerald cards, bold stats, clear menus, rounded CTAs..." />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14213D] mb-1">
                    {lang === 'fr' ? 'Éléments à éviter' : 'Elements to avoid'}
                  </label>
                  <textarea className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm" rows={2} value={avoidNotes} onChange={(e) => setAvoidNotes(e.target.value)} placeholder="Cluttered popups, hard-to-read contrast, heavy autoplay video..." />
                </div>
              </div>

              <button
                type="button"
                disabled={analyzingRefs}
                onClick={handleAnalyzeReferences}
                className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-2.5 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] disabled:opacity-60"
              >
                {analyzingRefs ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                <span>
                  {lang === 'fr' ? 'Analyser & appliquer le Style Transfer' : 'Analyze & Apply Style Transfer'}
                </span>
              </button>

              {refAnalysis && (
                <div className="rounded-xl border border-[#16B8A6]/40 bg-[#F7F9FC] p-5 space-y-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display text-sm font-bold text-[#14213D]">
                      {lang === 'fr' ? 'Style Transfer extrait et appliqué (9 caractéristiques)' : 'Extracted & Applied Style Transfer (9 Dimensions)'}
                    </p>
                    <div className="flex items-center gap-1.5">
                      {[refAnalysis.palette.primary, refAnalysis.palette.secondary, refAnalysis.palette.accent, refAnalysis.palette.background, refAnalysis.palette.text].map((hex) => (
                        <span key={hex} className="h-4 w-6 rounded border border-black/10" style={{ backgroundColor: hex }} title={hex} />
                      ))}
                    </div>
                  </div>
                  <p className="text-[#334155] leading-relaxed">{refAnalysis.designDirection}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[#475569]">
                    <div className="rounded-lg bg-white border border-[#E5EAF1] p-3">
                      <p className="font-semibold text-[#14213D] mb-0.5">1. {lang === 'fr' ? 'Couleurs' : 'Colors'}</p>
                      <p className="font-mono text-[11px]">{refAnalysis.palette.primary} · {refAnalysis.palette.accent}</p>
                    </div>
                    <div className="rounded-lg bg-white border border-[#E5EAF1] p-3">
                      <p className="font-semibold text-[#14213D] mb-0.5">2. {lang === 'fr' ? 'Polices' : 'Fonts'}</p>
                      <p>{refAnalysis.headingFont} + {refAnalysis.bodyFont}</p>
                    </div>
                    <div className="rounded-lg bg-white border border-[#E5EAF1] p-3">
                      <p className="font-semibold text-[#14213D] mb-0.5">3. {lang === 'fr' ? 'Disposition' : 'Layout'}</p>
                      <p>{refAnalysis.layoutStructure || refAnalysis.heroLayout}</p>
                    </div>
                    <div className="rounded-lg bg-white border border-[#E5EAF1] p-3">
                      <p className="font-semibold text-[#14213D] mb-0.5">4. {lang === 'fr' ? 'Visuels' : 'Visual Style'}</p>
                      <p>{refAnalysis.imageryStyle}</p>
                    </div>
                    <div className="rounded-lg bg-white border border-[#E5EAF1] p-3">
                      <p className="font-semibold text-[#14213D] mb-0.5">5. {lang === 'fr' ? 'Services' : 'Services'}</p>
                      <p>{refAnalysis.servicesPresentation || refAnalysis.sectionRhythm}</p>
                    </div>
                    <div className="rounded-lg bg-white border border-[#E5EAF1] p-3">
                      <p className="font-semibold text-[#14213D] mb-0.5">6. {lang === 'fr' ? 'Menus' : 'Menus'}</p>
                      <p>{refAnalysis.menuDesign || refAnalysis.headerStructure}</p>
                    </div>
                    <div className="rounded-lg bg-white border border-[#E5EAF1] p-3">
                      <p className="font-semibold text-[#14213D] mb-0.5">7. {lang === 'fr' ? 'Animations' : 'Animations'}</p>
                      <p>{refAnalysis.animationStyle || design.animations}</p>
                    </div>
                    <div className="rounded-lg bg-white border border-[#E5EAF1] p-3">
                      <p className="font-semibold text-[#14213D] mb-0.5">8. {lang === 'fr' ? 'Boutons' : 'Buttons'}</p>
                      <p>{refAnalysis.buttonStyle}</p>
                    </div>
                    <div className="rounded-lg bg-white border border-[#E5EAF1] p-3">
                      <p className="font-semibold text-[#14213D] mb-0.5">9. {lang === 'fr' ? 'Organisation des pages' : 'Page Organization'}</p>
                      <p>{refAnalysis.pageOrganization || refAnalysis.sectionRhythm}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#475569]">
                  Add, rename, reorder, or remove pages. Each page receives its own SEO metadata, schema, and conversion focus.
                </p>
                <div className="flex gap-2">
                  <input
                    className="rounded-lg border border-[#CBD5E1] px-3 py-1.5 text-xs"
                    placeholder="New page title (e.g. Pricing)"
                    value={newPageTitle}
                    onChange={(e) => setNewPageTitle(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={addCustomPage}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#14213D] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Page
                  </button>
                </div>
              </div>

              <div className="divide-y divide-[#E5EAF1] rounded-xl border border-[#E5EAF1] bg-white">
                {pages.map((p, idx) => (
                  <div key={p.slug} className="p-3 grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                    <div className="md:col-span-3 flex items-center gap-2">
                      <input
                        className="w-full rounded border border-[#E5EAF1] px-2.5 py-1 text-xs font-semibold text-[#14213D]"
                        value={p.title}
                        onChange={(e) => setPages((prev) => prev.map((it, i) => (i === idx ? { ...it, title: e.target.value } : it)))}
                      />
                    </div>
                    <div className="md:col-span-5">
                      <input
                        className="w-full rounded border border-[#E5EAF1] px-2.5 py-1 text-xs text-[#475569]"
                        value={p.goal}
                        onChange={(e) => setPages((prev) => prev.map((it, i) => (i === idx ? { ...it, goal: e.target.value } : it)))}
                        placeholder="Conversion objective"
                      />
                    </div>
                    <label className="md:col-span-2 inline-flex items-center gap-1.5 text-xs text-[#475569]">
                      <input
                        type="checkbox"
                        checked={p.inNav}
                        onChange={(e) => setPages((prev) => prev.map((it, i) => (i === idx ? { ...it, inNav: e.target.checked } : it)))}
                      />
                      Show in menu
                    </label>
                    <div className="md:col-span-2 flex items-center justify-end gap-1">
                      <button type="button" onClick={() => movePage(idx, -1)} className="p-1 rounded hover:bg-[#F7F9FC]" aria-label="Move up"><ArrowUp className="h-3.5 w-3.5" /></button>
                      <button type="button" onClick={() => movePage(idx, 1)} className="p-1 rounded hover:bg-[#F7F9FC]" aria-label="Move down"><ArrowDown className="h-3.5 w-3.5" /></button>
                      {p.slug !== 'index' && (
                        <button type="button" onClick={() => setPages((prev) => prev.filter((_, i) => i !== idx))} className="p-1 rounded text-red-600 hover:bg-red-50" aria-label="Delete page"><Trash2 className="h-3.5 w-3.5" /></button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* A. 3D */}
              <div className="rounded-xl border border-[#E5EAF1] p-4 space-y-2.5">
                <label className="flex items-center justify-between font-display text-sm font-bold text-[#14213D]">
                  <span>A. Lightweight 3D Experience</span>
                  <input type="checkbox" checked={features.experience3d.enabled} onChange={(e) => setFeatures({ ...features, experience3d: { ...features.experience3d, enabled: e.target.checked } })} />
                </label>
                <p className="text-[11px] text-[#64748B]">Built-in: subtle perspective canvas mesh or CSS 3D tilt cards, honoring reduced motion for fast mobile loading.</p>
                {features.experience3d.enabled && (
                  <select className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 text-xs bg-white" value={features.experience3d.mode} onChange={(e) => setFeatures({ ...features, experience3d: { ...features.experience3d, mode: e.target.value as 'css-tilt' | 'canvas-mesh' } })}>
                    <option value="css-tilt">Interactive 3D Tilt Cards</option>
                    <option value="canvas-mesh">Animated Perspective Hero Mesh</option>
                  </select>
                )}
              </div>

              {/* B. Membership */}
              <div className="rounded-xl border border-[#E5EAF1] p-4 space-y-2.5">
                <label className="flex items-center justify-between font-display text-sm font-bold text-[#14213D]">
                  <span>B. Membership / Client Portal</span>
                  <input type="checkbox" checked={features.membership.enabled} onChange={(e) => setFeatures({ ...features, membership: { ...features.membership, enabled: e.target.checked } })} />
                </label>
                <p className="text-[11px] text-[#64748B]">Generates account.html UI template. Live login/signup requires connecting an auth backend.</p>
                {features.membership.enabled && (
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 text-xs" value={features.membership.portalLabel} onChange={(e) => setFeatures({ ...features, membership: { ...features.membership, portalLabel: e.target.value } })} />
                )}
              </div>

              {/* C. AI Chatbot */}
              <div className="rounded-xl border border-[#E5EAF1] p-4 space-y-2.5">
                <label className="flex items-center justify-between font-display text-sm font-bold text-[#14213D]">
                  <span>C. Website AI Chatbot Widget</span>
                  <input type="checkbox" checked={features.chatbot.enabled} onChange={(e) => setFeatures({ ...features, chatbot: { ...features.chatbot, enabled: e.target.checked } })} />
                </label>
                <p className="text-[11px] text-[#64748B]">Built-in FAQ assistant with quick replies + phone/WhatsApp handoff. Live open-ended LLM chat requires server API.</p>
                {features.chatbot.enabled && (
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 text-xs" placeholder="Custom welcome message" value={features.chatbot.welcomeMessage} onChange={(e) => setFeatures({ ...features, chatbot: { ...features.chatbot, welcomeMessage: e.target.value } })} />
                )}
              </div>

              {/* D. WhatsApp */}
              <div className="rounded-xl border border-[#E5EAF1] p-4 space-y-2.5">
                <label className="flex items-center justify-between font-display text-sm font-bold text-[#14213D]">
                  <span>D. Floating WhatsApp Button</span>
                  <input type="checkbox" checked={features.whatsapp.enabled} onChange={(e) => setFeatures({ ...features, whatsapp: { ...features.whatsapp, enabled: e.target.checked } })} />
                </label>
                {features.whatsapp.enabled && (
                  <div className="space-y-2">
                    <input className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 text-xs" placeholder="+33612345678" value={features.whatsapp.number || business.whatsapp || business.primaryPhone} onChange={(e) => setFeatures({ ...features, whatsapp: { ...features.whatsapp, number: e.target.value } })} />
                    <input className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 text-xs" placeholder="Prefilled greeting message" value={features.whatsapp.greeting} onChange={(e) => setFeatures({ ...features, whatsapp: { ...features.whatsapp, greeting: e.target.value } })} />
                  </div>
                )}
              </div>

              {/* E. Contact */}
              <div className="rounded-xl border border-[#E5EAF1] p-4 space-y-2.5">
                <label className="flex items-center justify-between font-display text-sm font-bold text-[#14213D]">
                  <span>E. Contact & Spam Protection</span>
                  <input type="checkbox" checked={features.contact.enabled} onChange={(e) => setFeatures({ ...features, contact: { ...features.contact, enabled: e.target.checked } })} />
                </label>
                <p className="text-[11px] text-[#64748B]">Includes click-to-call, Google Maps link, honeypot anti-spam field, and instant confirmation message.</p>
              </div>

              {/* F. CRM */}
              <div className="rounded-xl border border-[#E5EAF1] p-4 space-y-2.5">
                <label className="flex items-center justify-between font-display text-sm font-bold text-[#14213D]">
                  <span>F. CRM / Webhook Integration</span>
                  <input type="checkbox" checked={features.crm.enabled} onChange={(e) => setFeatures({ ...features, crm: { ...features.crm, enabled: e.target.checked } })} />
                </label>
                {features.crm.enabled && (
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 text-xs" placeholder="Optional webhook URL (https://...)" value={features.crm.webhookUrl} onChange={(e) => setFeatures({ ...features, crm: { ...features.crm, webhookUrl: e.target.value } })} />
                )}
              </div>

              {/* G. Quotation */}
              <div className="md:col-span-2 rounded-xl border border-[#E5EAF1] p-4 space-y-2.5">
                <label className="flex items-center justify-between font-display text-sm font-bold text-[#14213D]">
                  <span>G. Quotation & Estimate Software Integration</span>
                  <input type="checkbox" checked={features.quotation.enabled} onChange={(e) => setFeatures({ ...features, quotation: { ...features.quotation, enabled: e.target.checked } })} />
                </label>
                {features.quotation.enabled && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    <select className="rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 text-xs bg-white" value={features.quotation.mode} onChange={(e) => setFeatures({ ...features, quotation: { ...features.quotation, mode: e.target.value as WbFeaturesConfig['quotation']['mode'] } })}>
                      <option value="none">Built-in Quote Form</option>
                      <option value="external-link">External Booking / Quote URL</option>
                      <option value="webhook">External Webhook Endpoint</option>
                    </select>
                    <input className="rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 text-xs" placeholder="CTA button label" value={features.quotation.buttonLabel} onChange={(e) => setFeatures({ ...features, quotation: { ...features.quotation, buttonLabel: e.target.value } })} />
                    <input className="rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 text-xs" placeholder="External URL / webhook" value={features.quotation.embedOrUrl} onChange={(e) => setFeatures({ ...features, quotation: { ...features.quotation, embedOrUrl: e.target.value } })} />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#F7F9FC] border-t border-[#E5EAF1] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#14213D] hover:bg-[#F1F5F9]"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back
              </button>
            )}
            <button
              type="button"
              onClick={handleUseTemplateDraft}
              className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#475569] hover:text-[#14213D]"
            >
              Start from Template Draft
            </button>
          </div>

          <div className="flex items-center gap-2">
            {step < 5 ? (
              <button
                type="button"
                onClick={() => {
                  setErrorMsg('');
                  setStep(step + 1);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1E3158]"
              >
                <span>Next Step</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                disabled={generating}
                onClick={handleGenerateWithAi}
                className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-2.5 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] disabled:opacity-60"
              >
                {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                <span>{generating ? genStage || 'Generating...' : 'GENERATE MY WEBSITE WITH AI'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
