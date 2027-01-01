import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  FileText,
  History,
  Image as ImageIcon,
  Loader2,
  Megaphone,
  Palette,
  Share2,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import type {
  ContentStudioMode,
  ContentStudioResult,
  ContentTone,
  GeneratedLocalArticle,
} from '../../types/contentStudio';

interface ContentStudioViewProps {
  lang: Lang;
  businessName: string;
  city: string;
  primaryKeyword: string;
  onAction?: (label: string, cat?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

const STORAGE_KEY = 'localboost_content_studio_v1';
const MAX_SAVED = 15;

type VisualRatio = '1:1' | '16:9' | '4:5';

const VISUAL_THEMES = [
  { id: 'navy-teal', label: 'LocalBoost', bgA: '#0F1B33', bgB: '#0D4E52', accent: '#16B8A6', text: '#FFFFFF', sub: '#CBD5E1' },
  { id: 'emerald', label: 'Émeraude', bgA: '#052E16', bgB: '#065F46', accent: '#34D399', text: '#FFFFFF', sub: '#D1FAE5' },
  { id: 'indigo', label: 'Indigo', bgA: '#1E1B4B', bgB: '#3730A3', accent: '#818CF8', text: '#FFFFFF', sub: '#E0E7FF' },
  { id: 'light-pro', label: 'Clair Pro', bgA: '#F8FAFC', bgB: '#E2E8F0', accent: '#0E7A6E', text: '#0F172A', sub: '#475569' },
  { id: 'warm', label: 'Terracotta', bgA: '#431407', bgB: '#7C2D12', accent: '#FDBA74', text: '#FFFFFF', sub: '#FFEDD5' },
];

const RATIO_DIMS: Record<VisualRatio, { w: number; h: number; label: string }> = {
  '1:1': { w: 1080, h: 1080, label: '1:1 Post / Insta' },
  '16:9': { w: 1200, h: 675, label: '16:9 Bannière' },
  '4:5': { w: 1080, h: 1350, label: '4:5 Portrait' },
};

function loadSaved(): ContentStudioResult[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as ContentStudioResult[]) : [];
  } catch {
    return [];
  }
}

function articleToMarkdown(article: GeneratedLocalArticle): string {
  const lines: string[] = [
    `---`,
    `title: "${article.seoTitle.replace(/"/g, '\\"')}"`,
    `description: "${article.metaDescription.replace(/"/g, '\\"')}"`,
    `keywords: "${article.targetKeywords.join(', ')}"`,
    `---`,
    '',
    `# ${article.h1}`,
    '',
    article.intro,
    '',
  ];
  for (const sec of article.sections) {
    lines.push(`## ${sec.heading}`, '', sec.body, '');
  }
  if (article.faq.length > 0) {
    lines.push('## Questions fréquentes (FAQ)', '');
    for (const f of article.faq) {
      lines.push(`### ${f.question}`, '', f.answer, '');
    }
  }
  if (article.cta) {
    lines.push('---', '', article.cta, '');
  }
  return lines.join('\n');
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
      if (lines.length >= maxLines - 1) break;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

export function ContentStudioView({
  lang,
  businessName,
  city,
  primaryKeyword,
  onAction,
}: ContentStudioViewProps) {
  const isFr = lang === 'fr';
  const isEs = lang === 'es';
  const tr = (fr: string, en: string, es: string) => (isFr ? fr : isEs ? es : en);

  const [mode, setMode] = useState<ContentStudioMode>('article');
  const [formBusinessName, setFormBusinessName] = useState(businessName);
  const [formCity, setFormCity] = useState(city);
  const [formKeyword, setFormKeyword] = useState(primaryKeyword);
  const [formTopic, setFormTopic] = useState('');
  const [tone, setTone] = useState<ContentTone>('professional');
  const [postCount, setPostCount] = useState(4);

  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<ContentStudioResult[]>(() => loadSaved());
  const [activeId, setActiveId] = useState<string | null>(() => loadSaved()[0]?.id ?? null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Free Browser PNG Visual Builder state
  const [visualRatio, setVisualRatio] = useState<VisualRatio>('1:1');
  const [visualThemeId, setVisualThemeId] = useState('navy-teal');
  const [visualBadge, setVisualBadge] = useState(city.toUpperCase().slice(0, 20) || 'LOCAL');
  const [visualHeadline, setVisualHeadline] = useState(
    tr(
      `${primaryKeyword || 'Service local'} à ${city || 'votre ville'}`,
      `${primaryKeyword || 'Local service'} in ${city || 'your city'}`,
      `${primaryKeyword || 'Servicio local'} en ${city || 'tu ciudad'}`,
    ),
  );
  const [visualSubtitle, setVisualSubtitle] = useState(
    tr(
      `Intervention rapide, devis clair et expertise locale avec ${businessName}.`,
      `Fast service, clear pricing, and trusted local expertise with ${businessName}.`,
      `Atención rápida, presupuesto claro y experiencia local con ${businessName}.`,
    ),
  );
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setFormBusinessName(businessName);
    setFormCity(city);
    setFormKeyword((prev) => prev || primaryKeyword);
  }, [businessName, city, primaryKeyword]);

  const activeResult = useMemo(() => {
    if (!saved.length) return null;
    return saved.find((s) => s.id === activeId) ?? saved[0];
  }, [saved, activeId]);

  const visualTheme = useMemo(
    () => VISUAL_THEMES.find((t) => t.id === visualThemeId) ?? VISUAL_THEMES[0],
    [visualThemeId],
  );

  // Draw crisp PNG graphic directly on canvas (100% free, client-side)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { w, h } = RATIO_DIMS[visualRatio];
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, visualTheme.bgA);
    grad.addColorStop(1, visualTheme.bgB);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle decorative geometric glows
    ctx.save();
    ctx.globalAlpha = visualThemeId === 'light-pro' ? 0.14 : 0.22;
    ctx.fillStyle = visualTheme.accent;
    ctx.beginPath();
    ctx.arc(w * 0.88, h * 0.14, Math.min(w, h) * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(w * 0.1, h * 0.92, Math.min(w, h) * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Subtle framing border
    const pad = Math.round(Math.min(w, h) * 0.085);
    ctx.save();
    ctx.strokeStyle = visualTheme.accent;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 3;
    ctx.strokeRect(pad * 0.55, pad * 0.55, w - pad * 1.1, h - pad * 1.1);
    ctx.restore();

    // Top badge pill
    const badgeText = (visualBadge || formCity || 'LOCAL').toUpperCase().slice(0, 26);
    ctx.font = `700 ${Math.round(w * 0.024)}px system-ui, -apple-system, sans-serif`;
    const badgeW = ctx.measureText(badgeText).width + 48;
    const badgeH = Math.round(w * 0.056);
    ctx.fillStyle = visualTheme.accent;
    ctx.beginPath();
    ctx.roundRect(pad, pad, badgeW, badgeH, 999);
    ctx.fill();
    ctx.fillStyle = visualThemeId === 'light-pro' ? '#FFFFFF' : '#052E16';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeText, pad + 24, pad + badgeH / 2 + 1);

    // Main Headline
    const headlineSize = visualRatio === '16:9' ? Math.round(w * 0.052) : Math.round(w * 0.068);
    ctx.font = `800 ${headlineSize}px system-ui, -apple-system, sans-serif`;
    ctx.fillStyle = visualTheme.text;
    ctx.textBaseline = 'top';
    const headlineLines = wrapCanvasText(ctx, visualHeadline || 'Votre titre ici', w - pad * 2, 3);
    const lineHeight = headlineSize * 1.16;
    let cursorY = visualRatio === '16:9' ? pad + badgeH + 46 : h * 0.34;
    for (const line of headlineLines) {
      ctx.fillText(line, pad, cursorY);
      cursorY += lineHeight;
    }

    // Accent divider line
    ctx.fillStyle = visualTheme.accent;
    ctx.fillRect(pad, cursorY + 18, 96, 6);
    cursorY += 52;

    // Subtitle
    const subSize = visualRatio === '16:9' ? Math.round(w * 0.026) : Math.round(w * 0.032);
    ctx.font = `500 ${subSize}px system-ui, -apple-system, sans-serif`;
    ctx.fillStyle = visualTheme.sub;
    const subLines = wrapCanvasText(ctx, visualSubtitle || '', w - pad * 2, 3);
    for (const line of subLines) {
      ctx.fillText(line, pad, cursorY);
      cursorY += subSize * 1.42;
    }

    // Footer business identity bar
    const footerY = h - pad - 24;
    ctx.font = `700 ${Math.round(w * 0.026)}px system-ui, -apple-system, sans-serif`;
    ctx.fillStyle = visualTheme.text;
    ctx.textBaseline = 'bottom';
    ctx.fillText(formBusinessName || businessName, pad, footerY);

    ctx.font = `500 ${Math.round(w * 0.022)}px system-ui, -apple-system, sans-serif`;
    ctx.fillStyle = visualTheme.accent;
    const rightText = formCity || city;
    const rightW = ctx.measureText(rightText).width;
    ctx.fillText(rightText, w - pad - rightW, footerY);
  }, [visualRatio, visualTheme, visualThemeId, visualBadge, visualHeadline, visualSubtitle, formBusinessName, formCity, businessName, city]);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
  };

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    const slug = (visualHeadline || formBusinessName || 'visuel')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 40);
    a.download = `localboost-${slug}-${visualRatio.replace(':', 'x')}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    onAction?.(tr(`Visuel PNG téléchargé (${visualRatio})`, `PNG visual downloaded (${visualRatio})`, `Visual PNG descargado (${visualRatio})`), 'Posts');
  };

  const handleDownloadMarkdown = (article: GeneratedLocalArticle) => {
    const md = articleToMarkdown(article);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const slug = article.h1.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 45);
    a.download = `${slug || 'article-seo-local'}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setGenerating(true);
    try {
      const res = await fetch('/api/content-studio/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          mode,
          businessName: formBusinessName.trim() || businessName,
          city: formCity.trim() || city,
          keyword: formKeyword.trim() || primaryKeyword,
          topic: formTopic.trim() || `${formKeyword.trim() || primaryKeyword} à ${formCity.trim() || city}`,
          tone,
          lang,
          postCount: mode === 'gbp_post' ? postCount : 1,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        content?: ContentStudioResult;
      };
      if (!res.ok || !data.ok || !data.content) {
        setError(data.error || tr('Impossible de générer le contenu.', 'Unable to generate content.', 'No se pudo generar el contenido.'));
        return;
      }

      const nextList = [data.content, ...saved.filter((s) => s.id !== data.content!.id)].slice(0, MAX_SAVED);
      setSaved(nextList);
      setActiveId(data.content.id);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
      } catch {
        // ignore quota errors
      }
      setVisualHeadline(data.content.visualHeadline);
      setVisualSubtitle(data.content.visualSubtitle);
      setVisualBadge(data.content.visualBadge);
      onAction?.(
        tr(
          `Contenu généré (${mode === 'article' ? 'Article SEO' : mode === 'gbp_post' ? 'Google Posts' : 'Pack Réseaux'}) : ${data.content.topic.slice(0, 38)}`,
          `Content generated (${mode}): ${data.content.topic.slice(0, 38)}`,
          `Contenido generado (${mode}): ${data.content.topic.slice(0, 38)}`,
        ),
        'Posts',
      );
    } catch {
      setError(tr('Erreur réseau lors de la génération.', 'Network error while generating content.', 'Error de red al generar contenido.'));
    } finally {
      setGenerating(false);
    }
  };

  const applyToVisual = (headline: string, subtitle: string, badge?: string) => {
    setVisualHeadline(headline.slice(0, 80));
    setVisualSubtitle(subtitle.slice(0, 140));
    if (badge) setVisualBadge(badge.slice(0, 24));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/50 dark:text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{tr('Rédaction IA gratuite + Visuels PNG HD', 'Free AI Writing + HD PNG Visuals', 'Redacción IA gratis + Visuales PNG')}</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {tr('Studio Articles, Posts & Visuels', 'Articles, Posts & Visuals Studio', 'Estudio de Artículos, Posts y Visuales')}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            {tr(
              'Générez vos articles SEO locaux, vos séries de Google Posts et vos publications réseaux sociaux, puis exportez instantanément vos bannières et visuels graphiques en PNG haute netteté.',
              'Generate local SEO articles, Google Post series, and social media packs, then export sharp PNG banners and post visuals directly from your browser.',
              'Genera artículos SEO locales, Google Posts y packs de redes sociales, y descarga tus visuales en PNG al instante.',
            )}
          </p>
        </div>
      </div>

      {/* Mode note about paid image AI declined */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
        {tr(
          'La génération photo IA payante est désactivée : ce studio utilise Gemini (textes IA) pour vos articles, Google Posts et réseaux sociaux, ainsi qu’un moteur graphique intégré 100 % gratuit pour télécharger vos visuels PNG (plus un prompt photo prêt à copier si vous utilisez un outil externe).',
          'Paid AI photo generation is turned off: this studio uses Gemini for articles, Google Posts, and social copy, plus a built-in free browser canvas to download sharp PNG visuals (and a ready-to-copy photo prompt).',
          'La generación fotográfica IA de pago está desactivada: este estudio redacta textos con Gemini y genera visuales PNG gratis directamente en el navegador.',
        )}
      </div>

      {/* Generator Form */}
      <form
        onSubmit={handleGenerate}
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4"
      >
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'article' as const, label: tr('Article SEO local', 'Local SEO Article', 'Artículo SEO local'), icon: FileText },
            { id: 'gbp_post' as const, label: tr('Google Posts', 'Google Posts', 'Google Posts'), icon: Megaphone },
            { id: 'social_pack' as const, label: tr('Pack Réseaux (FB/IG/IN)', 'Social Pack (FB/IG/IN)', 'Pack Redes'), icon: Share2 },
          ].map((item) => {
            const Icon = item.icon;
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              {tr('Entreprise', 'Business', 'Negocio')}
            </label>
            <input
              type="text"
              value={formBusinessName}
              onChange={(e) => setFormBusinessName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              {tr('Ville / zone', 'City', 'Ciudad')}
            </label>
            <input
              type="text"
              value={formCity}
              onChange={(e) => setFormCity(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              {tr('Mot-clé principal', 'Target keyword', 'Palabra clave')}
            </label>
            <input
              type="text"
              value={formKeyword}
              onChange={(e) => setFormKeyword(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              {tr('Ton éditorial', 'Tone', 'Tono')}
            </label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value as ContentTone)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="professional">{tr('Professionnel & crédible', 'Professional', 'Profesional')}</option>
              <option value="friendly">{tr('Chaleureux & humain', 'Friendly', 'Cercano')}</option>
              <option value="expert">{tr('Expert & pédagogique', 'Expert', 'Experto')}</option>
              <option value="urgent">{tr('Réactif / urgence', 'Urgent / direct', 'Directo')}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div className={mode === 'gbp_post' ? 'md:col-span-3' : 'md:col-span-4'}>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              {tr('Sujet ou angle (optionnel)', 'Topic / angle (optional)', 'Tema (opcional)')}
            </label>
            <input
              type="text"
              value={formTopic}
              onChange={(e) => setFormTopic(e.target.value)}
              placeholder={tr(
                'Ex. Comment choisir un bon professionnel en urgence sans mauvaise surprise',
                'e.g. How to choose a reliable local specialist quickly',
                'Ej. Cómo elegir un especialista local de confianza',
              )}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
          {mode === 'gbp_post' && (
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                {tr('Nombre de posts', 'Post count', 'Cantidad')}
              </label>
              <select
                value={postCount}
                onChange={(e) => setPostCount(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value={1}>1 post</option>
                <option value={2}>2 posts</option>
                <option value={4}>{tr('4 posts (1 mois)', '4 posts (1 month)', '4 posts (1 mes)')}</option>
              </select>
            </div>
          )}
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={generating}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            <span>
              {generating
                ? tr('Rédaction en cours…', 'Generating…', 'Generando…')
                : tr('Générer avec l’IA', 'Generate with AI', 'Generar con IA')}
            </span>
          </button>
        </div>
      </form>

      {/* Saved History */}
      {saved.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <History className="h-3.5 w-3.5" />
            <span>{tr('Créations récentes', 'Recent generations', 'Creaciones recientes')} ({saved.length}/{MAX_SAVED})</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {saved.map((item) => {
              const selected = activeResult?.id === item.id;
              return (
                <div
                  key={item.id}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs ${
                    selected
                      ? 'border-indigo-500 bg-indigo-50 font-semibold text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-200'
                      : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveId(item.id);
                      setVisualHeadline(item.visualHeadline);
                      setVisualSubtitle(item.visualSubtitle);
                      setVisualBadge(item.visualBadge);
                    }}
                    className="truncate max-w-[200px]"
                  >
                    {item.mode === 'article' ? '📄 ' : item.mode === 'gbp_post' ? '📣 ' : '📱 '}
                    {item.topic}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = saved.filter((s) => s.id !== item.id);
                      setSaved(next);
                      try {
                        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
                      } catch {
                        // ignore
                      }
                      if (activeId === item.id) setActiveId(next[0]?.id ?? null);
                    }}
                    aria-label="Supprimer"
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Split: Generated Copy + Free HD PNG Visual Builder */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        {/* Left: Copy Results */}
        <div className="space-y-4 xl:col-span-3">
          {!activeResult ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
              <FileText className="mx-auto h-10 w-10 text-indigo-500" />
              <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
                {tr('Prêt à rédiger votre prochain contenu', 'Ready to draft your next content', 'Listo para redactar tu contenido')}
              </h3>
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
                {tr(
                  'Choisissez un format ci-dessus (Article SEO, Google Posts ou Pack Réseaux) et cliquez sur Générer. Le visuel PNG à droite se mettra automatiquement à jour.',
                  'Pick a format above and click Generate. The PNG visual builder on the right updates automatically.',
                  'Elige un formato arriba y pulsa Generar. El visual PNG de la derecha se actualizará solo.',
                )}
              </p>
            </div>
          ) : activeResult.article ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="space-y-1">
                  <span className="inline-flex rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                    {tr(`Article SEO · ${activeResult.article.estimatedReadMinutes} min de lecture`, `SEO Article · ${activeResult.article.estimatedReadMinutes} min read`, `Artículo SEO · ${activeResult.article.estimatedReadMinutes} min`)}
                  </span>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">{activeResult.article.h1}</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <strong>Meta Title :</strong> {activeResult.article.seoTitle}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <strong>Meta Description :</strong> {activeResult.article.metaDescription}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(articleToMarkdown(activeResult.article!), 'art-md')}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                  >
                    {copiedKey === 'art-md' ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedKey === 'art-md' ? tr('Copié', 'Copied', 'Copiado') : tr('Copier', 'Copy', 'Copiar')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadMarkdown(activeResult.article!)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>.MD</span>
                  </button>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{activeResult.article.intro}</p>

              <div className="space-y-4">
                {activeResult.article.sections.map((sec, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">{sec.heading}</h3>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">{sec.body}</p>
                  </div>
                ))}
              </div>

              {activeResult.article.faq.length > 0 && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 dark:border-slate-800 dark:bg-slate-800/50">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {tr('Questions fréquentes (FAQ)', 'Frequently asked questions', 'Preguntas frecuentes')}
                  </h3>
                  {activeResult.article.faq.map((f, i) => (
                    <div key={i} className="space-y-0.5">
                      <p className="text-xs font-semibold text-slate-900 dark:text-white">{f.question}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{f.answer}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeResult.article.imagePromptSuggestion && (
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3 text-xs dark:border-indigo-900 dark:bg-indigo-950/30 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-indigo-900 dark:text-indigo-200">
                      {tr('Idée de prompt photo (outil externe) :', 'Photo prompt idea:', 'Idea de prompt foto:')}
                    </p>
                    <p className="mt-0.5 text-slate-700 dark:text-slate-300">{activeResult.article.imagePromptSuggestion}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(activeResult.article!.imagePromptSuggestion, 'art-img-prompt')}
                    className="shrink-0 rounded-lg border border-indigo-200 bg-white px-2 py-1 text-[11px] font-medium text-indigo-700 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300"
                  >
                    {copiedKey === 'art-img-prompt' ? tr('Copié', 'Copied', 'Copiado') : tr('Copier', 'Copy', 'Copiar')}
                  </button>
                </div>
              )}
            </div>
          ) : activeResult.gbpPosts ? (
            <div className="space-y-3">
              {activeResult.gbpPosts.map((post, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold uppercase text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                        {post.postType === 'offer'
                          ? tr('Offre', 'Offer', 'Oferta')
                          : post.postType === 'event'
                            ? tr('Événement', 'Event', 'Evento')
                            : tr('Nouveauté', 'Update', 'Novedad')}
                      </span>
                      <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">{post.title}</h3>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => applyToVisual(post.title, post.body.slice(0, 95), post.ctaLabel)}
                        className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300"
                      >
                        {tr('Visuel PNG', 'To PNG', 'A PNG')}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(`${post.title}\n\n${post.body}\n\n${post.hashtags.join(' ')}`, `gbp-${i}`)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                      >
                        {copiedKey === `gbp-${i}` ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copiedKey === `gbp-${i}` ? tr('Copié', 'Copied', 'Copiado') : tr('Copier', 'Copy', 'Copiar')}</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">{post.body}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs dark:border-slate-800">
                    <span className="font-semibold text-indigo-700 dark:text-indigo-300">CTA : {post.ctaLabel}</span>
                    <span className="text-slate-500 dark:text-slate-400">{post.hashtags.join(' ')}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : activeResult.socialPosts ? (
            <div className="space-y-3">
              {activeResult.socialPosts.map((sp, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="inline-flex rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold uppercase text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                        {sp.platform} · {sp.bestTimeHint}
                      </span>
                      <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">{sp.headline}</h3>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => applyToVisual(sp.headline, sp.caption.slice(0, 95), sp.platform.toUpperCase())}
                        className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300"
                      >
                        {tr('Visuel PNG', 'To PNG', 'A PNG')}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(`${sp.caption}\n\n${sp.hashtags.join(' ')}`, `soc-${i}`)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                      >
                        {copiedKey === `soc-${i}` ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copiedKey === `soc-${i}` ? tr('Copié', 'Copied', 'Copiado') : tr('Copier', 'Copy', 'Copiar')}</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">{sp.caption}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{sp.hashtags.join(' ')}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* Right: Free Browser HD PNG Visual Builder */}
        <div className="xl:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4 sticky top-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  {tr('Créateur de visuel PNG (gratuit)', 'Free PNG Visual Builder', 'Creador PNG gratis')}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleDownloadPng}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                <Download className="h-3.5 w-3.5" />
                <span>PNG HD</span>
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <canvas ref={canvasRef} className="w-full h-auto block" />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(RATIO_DIMS) as VisualRatio[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setVisualRatio(r)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                    visualRatio === r
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {RATIO_DIMS[r].label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Palette className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <div className="flex flex-wrap gap-1.5">
                {VISUAL_THEMES.map((th) => (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => setVisualThemeId(th.id)}
                    className={`rounded-lg border px-2 py-1 text-[11px] font-medium transition ${
                      visualThemeId === th.id
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-200'
                        : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {th.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              <div>
                <label className="mb-1 block font-medium text-slate-600 dark:text-slate-400">
                  {tr('Badge', 'Badge', 'Etiqueta')}
                </label>
                <input
                  type="text"
                  value={visualBadge}
                  onChange={(e) => setVisualBadge(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block font-medium text-slate-600 dark:text-slate-400">
                  {tr('Titre principal', 'Headline', 'Título')}
                </label>
                <input
                  type="text"
                  value={visualHeadline}
                  onChange={(e) => setVisualHeadline(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block font-medium text-slate-600 dark:text-slate-400">
                  {tr('Sous-titre', 'Subtitle', 'Subtítulo')}
                </label>
                <textarea
                  rows={2}
                  value={visualSubtitle}
                  onChange={(e) => setVisualSubtitle(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
