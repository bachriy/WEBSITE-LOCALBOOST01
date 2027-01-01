import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Ban,
  Check,
  CheckCircle2,
  Copy,
  Database,
  Download,
  History,
  KeyRound,
  Layers,
  Loader2,
  MapPin,
  Plug,
  Search,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import type {
  KeywordProviderStatus,
  LocalKeywordAnalysisResult,
  LocalKeywordOpportunity,
} from '../../types/localKeywords';
import { buildYouAndCompetitors } from './localSeoIntelligenceData';

interface LocalKeywordsViewProps {
  lang: Lang;
  businessName: string;
  city: string;
  primaryKeyword: string;
  onSelectPrimaryKeyword: (kw: string, openMap?: boolean) => void;
  onAction?: (label: string, cat?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

type TierFilter = 'all' | 'primary' | 'quick_win' | 'secondary' | 'long_tail';

const STORAGE_KEY = 'localboost_keyword_analyses_v1';
const MAX_SAVED = 12;

function loadSavedAnalyses(): LocalKeywordAnalysisResult[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as LocalKeywordAnalysisResult[]) : [];
  } catch {
    return [];
  }
}

function escapeCsvCell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (/[",\n\r;]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function exportAnalysisCsv(analysis: LocalKeywordAnalysisResult): void {
  const headers = [
    'Mot-cle',
    'Priorite',
    'Intention',
    'Score intention',
    'Valeur commerciale',
    'Difficulte',
    'Categorie Google recommandee',
    'Ou utiliser',
    'Volume mensuel (API)',
    'CPC EUR (API)',
    'Indice concurrence (API)',
    'Clics GSC (API)',
    'Impressions GSC (API)',
    'Position moyenne GSC (API)',
    'Source metriques',
    'Justification',
  ];
  const rows = analysis.opportunities.map((op) => [
    op.keyword,
    op.priorityTier,
    op.intent,
    op.intentScore,
    op.commercialValue,
    op.difficulty,
    op.recommendedPrimaryCategory,
    op.whereToUse.join(' | '),
    op.monthlyVolume ?? '',
    op.cpcEstimate ?? '',
    op.competitionIndex ?? '',
    op.searchConsoleClicks ?? '',
    op.searchConsoleImpressions ?? '',
    op.searchConsoleAvgPosition ?? '',
    op.metricSource,
    op.rationale,
  ]);
  const csv = [headers, ...rows].map((row) => row.map(escapeCsvCell).join(';')).join('\n');
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const slug = `${analysis.businessName}-${analysis.city}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  link.href = url;
  link.download = `localboost-mots-cles-${slug || 'analyse'}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

const INTENT_LABELS: Record<LocalKeywordOpportunity['intent'], Record<Lang, string>> = {
  urgent: { fr: 'Urgence', en: 'Urgent', es: 'Urgente' },
  transactional: { fr: 'Transactionnel', en: 'Transactional', es: 'Transaccional' },
  local_comparison: { fr: 'Comparaison locale', en: 'Local comparison', es: 'Comparación local' },
  informational: { fr: 'Informationnel', en: 'Informational', es: 'Informativo' },
};

const TIER_LABELS: Record<TierFilter, Record<Lang, string>> = {
  all: { fr: 'Tous', en: 'All', es: 'Todos' },
  primary: { fr: 'Principal', en: 'Primary', es: 'Principal' },
  quick_win: { fr: 'Quick wins', en: 'Quick wins', es: 'Quick wins' },
  secondary: { fr: 'Secondaires', en: 'Secondary', es: 'Secundarias' },
  long_tail: { fr: 'Longue traîne', en: 'Long tail', es: 'Cola larga' },
};

const VALUE_LABELS: Record<LocalKeywordOpportunity['commercialValue'], Record<Lang, string>> = {
  very_high: { fr: 'Très élevée', en: 'Very high', es: 'Muy alta' },
  high: { fr: 'Élevée', en: 'High', es: 'Alta' },
  medium: { fr: 'Moyenne', en: 'Medium', es: 'Media' },
};

const DIFFICULTY_LABELS: Record<LocalKeywordOpportunity['difficulty'], Record<Lang, string>> = {
  low: { fr: 'Faible', en: 'Low', es: 'Baja' },
  medium: { fr: 'Moyenne', en: 'Medium', es: 'Media' },
  high: { fr: 'Élevée', en: 'High', es: 'Alta' },
};

export function LocalKeywordsView({
  lang,
  businessName,
  city,
  primaryKeyword,
  onSelectPrimaryKeyword,
  onAction,
}: LocalKeywordsViewProps) {
  const isFr = lang === 'fr';
  const isEs = lang === 'es';
  const tr = (fr: string, en: string, es: string) => (isFr ? fr : isEs ? es : en);

  const defaultCompetitorContext = useMemo(() => {
    try {
      const { competitors } = buildYouAndCompetitors(businessName, city, primaryKeyword);
      return competitors
        .slice(0, 3)
        .map((c) => `${c.name} (${c.primaryCategory}, ${c.reviews} avis)`)
        .join(' ; ');
    } catch {
      return '';
    }
  }, [businessName, city, primaryKeyword]);

  const [formBusinessName, setFormBusinessName] = useState(businessName);
  const [formNiche, setFormNiche] = useState(primaryKeyword);
  const [formCity, setFormCity] = useState(city);
  const [formCurrentKeyword, setFormCurrentKeyword] = useState(primaryKeyword);
  const [formCompetitorContext, setFormCompetitorContext] = useState(defaultCompetitorContext);

  const [providerStatus, setProviderStatus] = useState<KeywordProviderStatus | null>(null);
  const [loadingProviders, setLoadingProviders] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [savedAnalyses, setSavedAnalyses] = useState<LocalKeywordAnalysisResult[]>(() => loadSavedAnalyses());
  const [activeId, setActiveId] = useState<string | null>(() => {
    const initial = loadSavedAnalyses();
    return initial[0]?.id ?? null;
  });

  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setFormBusinessName(businessName);
    setFormCity(city);
    setFormNiche((prev) => prev || primaryKeyword);
    setFormCurrentKeyword(primaryKeyword);
    setFormCompetitorContext(defaultCompetitorContext);
  }, [businessName, city, primaryKeyword, defaultCompetitorContext]);

  useEffect(() => {
    let active = true;
    setLoadingProviders(true);
    fetch('/api/keywords/providers', { credentials: 'include' })
      .then((res) => res.json())
      .then((data: { ok?: boolean; status?: KeywordProviderStatus }) => {
        if (active && data.ok && data.status) {
          setProviderStatus(data.status);
        }
      })
      .catch(() => {
        // Leave null silently; UI will display honest unknown/disconnected state
      })
      .finally(() => {
        if (active) setLoadingProviders(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const persistAnalyses = (next: LocalKeywordAnalysisResult[]) => {
    setSavedAnalyses(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }
  };

  const activeAnalysis = useMemo(() => {
    if (!savedAnalyses.length) return null;
    return savedAnalyses.find((item) => item.id === activeId) ?? savedAnalyses[0];
  }, [savedAnalyses, activeId]);

  const effectiveProviders = activeAnalysis?.providerStatus ?? providerStatus;

  const filteredOpportunities = useMemo(() => {
    if (!activeAnalysis) return [];
    const q = searchTerm.trim().toLowerCase();
    return activeAnalysis.opportunities.filter((op) => {
      if (tierFilter !== 'all' && op.priorityTier !== tierFilter) return false;
      if (!q) return true;
      return (
        op.keyword.toLowerCase().includes(q) ||
        op.recommendedPrimaryCategory.toLowerCase().includes(q) ||
        op.rationale.toLowerCase().includes(q)
      );
    });
  }, [activeAnalysis, tierFilter, searchTerm]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(id);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmedCity = formCity.trim();
    const trimmedNiche = formNiche.trim();
    if (!trimmedCity || !trimmedNiche) {
      setError(
        tr(
          'Veuillez renseigner la ville et l’activité principale.',
          'Please enter the city and primary business activity.',
          'Por favor, indique la ciudad y la actividad principal.',
        ),
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/keywords/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          businessName: formBusinessName.trim() || businessName,
          city: trimmedCity,
          niche: trimmedNiche,
          currentKeyword: formCurrentKeyword.trim() || trimmedNiche,
          competitorContext: formCompetitorContext.trim(),
          lang,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        analysis?: LocalKeywordAnalysisResult;
      };
      if (!response.ok || !data.ok || !data.analysis) {
        setError(
          data.error ||
            tr(
              'Impossible d’analyser les mots-clés pour le moment.',
              'Unable to analyze keywords right now.',
              'No se pudieron analizar las palabras clave en este momento.',
            ),
        );
        return;
      }

      const nextList = [data.analysis, ...savedAnalyses.filter((a) => a.id !== data.analysis!.id)].slice(
        0,
        MAX_SAVED,
      );
      persistAnalyses(nextList);
      setActiveId(data.analysis.id);
      setProviderStatus(data.analysis.providerStatus);
      setTierFilter('all');
      setSearchTerm('');
      onAction?.(
        tr(
          `Analyse mots-clés locaux : ${data.analysis.recommendedPrimaryKeyword} (${data.analysis.city})`,
          `Local keyword analysis: ${data.analysis.recommendedPrimaryKeyword} (${data.analysis.city})`,
          `Análisis de palabras clave: ${data.analysis.recommendedPrimaryKeyword} (${data.analysis.city})`,
        ),
        'SEO',
      );
    } catch {
      setError(
        tr(
          'Erreur réseau lors de l’analyse des mots-clés. Réessayez.',
          'Network error while analyzing keywords. Please try again.',
          'Error de red al analizar las palabras clave. Inténtalo de nuevo.',
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteSaved = (id: string) => {
    const nextList = savedAnalyses.filter((item) => item.id !== id);
    persistAnalyses(nextList);
    if (activeId === id) {
      setActiveId(nextList[0]?.id ?? null);
    }
  };

  const handleApplyTarget = (kw: string, openMap: boolean) => {
    onSelectPrimaryKeyword(kw, openMap);
    onAction?.(
      tr(
        `Mot-clé cible appliqué : ${kw}`,
        `Target keyword applied: ${kw}`,
        `Palabra clave objetivo aplicada: ${kw}`,
      ),
      'SEO',
    );
  };

  const providerCards = [
    {
      label: tr('Stratégie IA (Gemini)', 'AI Strategy (Gemini)', 'Estrategia IA (Gemini)'),
      connected: Boolean(effectiveProviders?.geminiConfigured),
      detail: tr(
        'Intention, priorité, catégories & clusters',
        'Intent, priority, categories & clusters',
        'Intención, prioridad, categorías y clusters',
      ),
    },
    {
      label: 'DataForSEO',
      connected: Boolean(effectiveProviders?.dataForSeoConfigured),
      detail: tr(
        'Volumes mensuels, CPC & concurrence',
        'Monthly volumes, CPC & competition',
        'Volúmenes mensuales, CPC y competencia',
      ),
    },
    {
      label: 'Google Ads Keyword Planner',
      connected: Boolean(effectiveProviders?.googleAdsConfigured),
      detail: tr(
        'Données officielles de volume & enchères',
        'Official search volume & bid data',
        'Datos oficiales de volumen y pujas',
      ),
    },
    {
      label: 'Google Search Console',
      connected: Boolean(effectiveProviders?.searchConsoleConfigured),
      detail: tr(
        'Clics, impressions & position réelle',
        'Clicks, impressions & live average position',
        'Clics, impresiones y posición real',
      ),
    },
  ];

  const tierStyle = (tier: LocalKeywordOpportunity['priorityTier']) => {
    switch (tier) {
      case 'primary':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800';
      case 'quick_win':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800';
      case 'secondary':
        return 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
    }
  };

  const difficultyStyle = (d: LocalKeywordOpportunity['difficulty']) => {
    if (d === 'low') {
      return 'text-emerald-700 dark:text-emerald-400';
    }
    if (d === 'medium') {
      return 'text-amber-700 dark:text-amber-400';
    }
    return 'text-rose-700 dark:text-rose-400';
  };

  const valueStyle = (v: LocalKeywordOpportunity['commercialValue']) => {
    if (v === 'very_high') {
      return 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800';
    }
    if (v === 'high') {
      return 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800';
    }
    return 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800/70 dark:text-slate-300 dark:border-slate-700';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/50 dark:text-indigo-300">
            <KeyRound className="h-3.5 w-3.5" />
            <span>{tr('Stratégie Mots-clés & MCP LocalBoost', 'Keyword Strategy & LocalBoost MCP', 'Estrategia de Palabras Clave & MCP')}</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {tr('Studio Mots-clés locaux', 'Local Keywords Studio', 'Estudio de Palabras Clave Locales')}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            {tr(
              'Identifiez votre mot-clé principal N°1, les quick wins locaux et les catégories Google associées. Aucun volume ou CPC n’est inventé : les métriques chiffrées s’activent automatiquement dès connexion de DataForSEO, Google Ads ou Search Console.',
              'Identify your #1 primary keyword, local quick wins, and matching Google categories. No search volume or CPC is fabricated: live metrics activate automatically once DataForSEO, Google Ads, or Search Console is connected.',
              'Identifica tu palabra clave principal N.º 1, quick wins locales y categorías Google. No se inventan volúmenes ni CPC: las métricas reales se activan al conectar DataForSEO, Google Ads o Search Console.',
            )}
          </p>
        </div>

        {activeAnalysis && (
          <button
            type="button"
            onClick={() => exportAnalysisCsv(activeAnalysis)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Download className="h-4 w-4" />
            <span>{tr('Exporter CSV', 'Export CSV', 'Exportar CSV')}</span>
          </button>
        )}
      </div>

      {/* Honest Data Sources Status Bar */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {providerCards.map((prov) => (
          <div
            key={prov.label}
            className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                <Plug className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span className="truncate">{prov.label}</span>
              </div>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{prov.detail}</p>
            </div>
            <span
              className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                loadingProviders && !effectiveProviders
                  ? 'border-slate-200 bg-slate-100 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                  : prov.connected
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
              }`}
            >
              {loadingProviders && !effectiveProviders
                ? '...'
                : prov.connected
                  ? tr('Connecté', 'Connected', 'Conectado')
                  : tr('À connecter', 'To connect', 'Por conectar')}
            </span>
          </div>
        ))}
      </div>

      {/* Analysis Form */}
      <form
        onSubmit={handleAnalyze}
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {tr('Lancer une analyse stratégique', 'Run a strategic analysis', 'Lanzar un análisis estratégico')}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              {tr('Établissement', 'Business name', 'Negocio')}
            </label>
            <input
              type="text"
              value={formBusinessName}
              onChange={(e) => setFormBusinessName(e.target.value)}
              placeholder="Ex. Plomberie Dupont"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              {tr('Activité / métier *', 'Niche / activity *', 'Actividad *')}
            </label>
            <input
              type="text"
              required
              value={formNiche}
              onChange={(e) => setFormNiche(e.target.value)}
              placeholder={tr('Ex. plombier chauffagiste', 'e.g. emergency plumber', 'Ej. fontanero urgente')}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              {tr('Ville / zone *', 'City / service area *', 'Ciudad / zona *')}
            </label>
            <input
              type="text"
              required
              value={formCity}
              onChange={(e) => setFormCity(e.target.value)}
              placeholder="Ex. Versailles"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              {tr('Mot-clé actuel', 'Current keyword', 'Palabra clave actual')}
            </label>
            <input
              type="text"
              value={formCurrentKeyword}
              onChange={(e) => setFormCurrentKeyword(e.target.value)}
              placeholder={tr('Ex. plombier Versailles', 'e.g. plumber Versailles', 'Ej. fontanero Madrid')}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-900"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
            {tr(
              'Contexte concurrents (optionnel — pré-rempli depuis votre veille locale)',
              'Competitor context (optional — pre-filled from local intel)',
              'Contexto de competidores (opcional)',
            )}
          </label>
          <input
            type="text"
            value={formCompetitorContext}
            onChange={(e) => setFormCompetitorContext(e.target.value)}
            placeholder={tr(
              'Ex. Concurrent A (Plombier, 180 avis) ; Concurrent B (Chauffagiste, 95 avis)',
              'e.g. Competitor A (Plumber, 180 reviews); Competitor B (HVAC, 95 reviews)',
              'Ej. Competidor A (Fontanero, 180 reseñas)',
            )}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-900"
          />
        </div>

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {tr(
              'Également disponible directement dans le Chat IA via l’outil MCP analyze_local_keywords.',
              'Also available directly in AI Chat via the analyze_local_keywords MCP tool.',
              'También disponible en el Chat IA mediante la herramienta MCP analyze_local_keywords.',
            )}
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{tr('Analyse en cours…', 'Analyzing…', 'Analizando…')}</span>
              </>
            ) : (
              <>
                <Target className="h-4 w-4" />
                <span>{tr('Analyser les mots-clés locaux', 'Analyze local keywords', 'Analizar palabras clave')}</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Saved History Strip */}
      {savedAnalyses.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <History className="h-3.5 w-3.5" />
            <span>
              {tr('Analyses sauvegardées localement', 'Saved analyses', 'Análisis guardados')} ({savedAnalyses.length}/{MAX_SAVED})
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {savedAnalyses.map((item) => {
              const selected = activeAnalysis?.id === item.id;
              return (
                <div
                  key={item.id}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs transition ${
                    selected
                      ? 'border-indigo-500 bg-indigo-50 font-semibold text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-200'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveId(item.id);
                      setTierFilter('all');
                      setSearchTerm('');
                    }}
                    className="flex items-center gap-1.5 text-left"
                  >
                    <span>{item.recommendedPrimaryKeyword}</span>
                    <span className="text-slate-400">·</span>
                    <span className="font-normal text-slate-500 dark:text-slate-400">{item.city}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSaved(item.id)}
                    aria-label={tr('Supprimer', 'Delete', 'Eliminar')}
                    className="rounded p-0.5 text-slate-400 hover:bg-slate-200 hover:text-rose-600 dark:hover:bg-slate-700 dark:hover:text-rose-400"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Active Analysis Results */}
      {!activeAnalysis ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
            <KeyRound className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
            {tr(
              'Aucune analyse générée pour le moment',
              'No keyword analysis yet',
              'Aún no hay análisis generado',
            )}
          </h3>
          <p className="mx-auto mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
            {tr(
              'Renseignez votre activité et votre ville ci-dessus pour obtenir votre mot-clé principal N°1, vos quick wins, vos clusters et les mots-clés à éviter.',
              'Enter your activity and city above to get your #1 primary keyword, quick wins, clusters, and keywords to avoid.',
              'Indica tu actividad y ciudad arriba para obtener tu palabra clave principal N.º 1, quick wins y clusters.',
            )}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Hero #1 Recommended Primary Keyword */}
          <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-6 shadow-sm dark:border-indigo-900/80 dark:from-indigo-950/50 dark:via-slate-900 dark:to-slate-900">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>{tr('Mot-clé principal N°1 recommandé', 'Recommended #1 Primary Keyword', 'Palabra clave principal N.º 1')}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    {activeAnalysis.recommendedPrimaryKeyword}
                  </h2>
                  <button
                    type="button"
                    onClick={() => handleCopy(activeAnalysis.recommendedPrimaryKeyword, 'hero-kw')}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {copiedKey === 'hero-kw' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>{tr('Copié', 'Copied', 'Copiado')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{tr('Copier', 'Copy', 'Copiar')}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-white/80 px-2.5 py-1 text-xs font-semibold text-indigo-800 dark:border-indigo-800 dark:bg-slate-900/80 dark:text-indigo-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {tr('Catégorie Google principale :', 'Google primary category:', 'Categoría Google principal:')}{' '}
                    {activeAnalysis.recommendedPrimaryCategory}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {activeAnalysis.businessName} · {activeAnalysis.city}
                  </span>
                </div>

                <p className="max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeAnalysis.primaryRationale}
                </p>

                {activeAnalysis.secondaryCategories.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {tr('Catégories secondaires :', 'Secondary categories:', 'Categorías secundarias:')}
                    </span>
                    {activeAnalysis.secondaryCategories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col">
                <button
                  type="button"
                  onClick={() => handleApplyTarget(activeAnalysis.recommendedPrimaryKeyword, true)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                >
                  <MapPin className="h-4 w-4" />
                  <span>{tr('Utiliser sur la Carte & l’Audit', 'Use on Map & Audit', 'Usar en Mapa y Auditoría')}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyTarget(activeAnalysis.recommendedPrimaryKeyword, false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <Target className="h-3.5 w-3.5" />
                  <span>{tr('Définir comme mot-clé actif', 'Set as active keyword', 'Fijar como palabra clave activa')}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Filter & Search Toolbar */}
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'primary', 'quick_win', 'secondary', 'long_tail'] as TierFilter[]).map((tier) => {
                const count =
                  tier === 'all'
                    ? activeAnalysis.opportunities.length
                    : activeAnalysis.opportunities.filter((op) => op.priorityTier === tier).length;
                const active = tierFilter === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setTierFilter(tier)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span>{TIER_LABELS[tier][lang]}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                        active
                          ? 'bg-white/20 text-white dark:bg-slate-900/15 dark:text-slate-900'
                          : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={tr('Filtrer les mots-clés…', 'Filter keywords…', 'Filtrar palabras clave…')}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-400"
              />
            </div>
          </div>

          {/* Opportunities Table */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {tr('Opportunités de mots-clés locaux', 'Local keyword opportunities', 'Oportunidades de palabras clave')} (
                  {filteredOpportunities.length})
                </h3>
              </div>
              {!activeAnalysis.providerStatus.dataForSeoConfigured &&
                !activeAnalysis.providerStatus.googleAdsConfigured && (
                  <span className="text-xs font-medium text-amber-700 dark:text-amber-400">
                    {tr(
                      'Volumes/CPC : API à connecter',
                      'Volumes/CPC: API to connect',
                      'Volúmenes/CPC: API por conectar',
                    )}
                  </span>
                )}
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-3">{tr('Mot-clé', 'Keyword', 'Palabra clave')}</th>
                    <th className="px-3 py-3">{tr('Priorité', 'Tier', 'Prioridad')}</th>
                    <th className="px-3 py-3">{tr('Intention', 'Intent', 'Intención')}</th>
                    <th className="px-3 py-3">{tr('Valeur comm.', 'Value', 'Valor')}</th>
                    <th className="px-3 py-3">{tr('Difficulté', 'Difficulty', 'Dificultad')}</th>
                    <th className="px-3 py-3">{tr('Catégorie Google', 'Google category', 'Categoría Google')}</th>
                    <th className="px-3 py-3">{tr('Volume / CPC (live)', 'Volume / CPC (live)', 'Volumen / CPC (real)')}</th>
                    <th className="px-4 py-3 text-right">{tr('Actions', 'Actions', 'Acciones')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredOpportunities.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                        {tr(
                          'Aucun mot-clé ne correspond à ce filtre.',
                          'No keywords match this filter.',
                          'Ninguna palabra clave coincide con este filtro.',
                        )}
                      </td>
                    </tr>
                  ) : (
                    filteredOpportunities.map((op) => {
                      const rowId = `op-${op.keyword}`;
                      const hasLiveMetrics =
                        op.monthlyVolume !== null ||
                        op.cpcEstimate !== null ||
                        op.searchConsoleClicks !== null;
                      return (
                        <tr
                          key={op.keyword}
                          className="align-top transition hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                        >
                          <td className="min-w-[230px] px-4 py-3.5">
                            <div className="font-semibold text-slate-900 dark:text-white">{op.keyword}</div>
                            <p className="mt-0.5 text-xs leading-snug text-slate-500 dark:text-slate-400">
                              {op.rationale}
                            </p>
                            {op.whereToUse.length > 0 && (
                              <div className="mt-1.5 flex flex-wrap gap-1">
                                {op.whereToUse.map((place) => (
                                  <span
                                    key={place}
                                    className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                                  >
                                    {place}
                                  </span>
                                ))}
                              </div>
                            )}
                          </td>
                          <td className="whitespace-nowrap px-3 py-3.5">
                            <span
                              className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${tierStyle(
                                op.priorityTier,
                              )}`}
                            >
                              {TIER_LABELS[op.priorityTier][lang]}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-3 py-3.5">
                            <div className="text-xs font-medium text-slate-800 dark:text-slate-200">
                              {INTENT_LABELS[op.intent][lang]}
                            </div>
                            <div className="mt-1 flex items-center gap-1.5">
                              <div className="h-1.5 w-14 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                                <div
                                  className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400"
                                  style={{ width: `${Math.min(100, Math.max(0, op.intentScore))}%` }}
                                />
                              </div>
                              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                                {op.intentScore}
                              </span>
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-3 py-3.5">
                            <span
                              className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-medium ${valueStyle(
                                op.commercialValue,
                              )}`}
                            >
                              {VALUE_LABELS[op.commercialValue][lang]}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-3 py-3.5 text-xs font-semibold">
                            <span className={difficultyStyle(op.difficulty)}>
                              {DIFFICULTY_LABELS[op.difficulty][lang]}
                            </span>
                          </td>
                          <td className="max-w-[180px] px-3 py-3.5 text-xs text-slate-700 dark:text-slate-300">
                            {op.recommendedPrimaryCategory}
                          </td>
                          <td className="whitespace-nowrap px-3 py-3.5 text-xs">
                            {hasLiveMetrics ? (
                              <div className="space-y-0.5">
                                {op.monthlyVolume !== null && (
                                  <div className="font-semibold text-slate-900 dark:text-white">
                                    {op.monthlyVolume.toLocaleString()} / {tr('mois', 'mo', 'mes')}
                                  </div>
                                )}
                                {op.cpcEstimate !== null && (
                                  <div className="text-slate-600 dark:text-slate-400">
                                    CPC : {op.cpcEstimate.toFixed(2)} €
                                  </div>
                                )}
                                {op.searchConsoleClicks !== null && (
                                  <div className="text-emerald-700 dark:text-emerald-400">
                                    GSC : {op.searchConsoleClicks} {tr('clics', 'clicks', 'clics')}
                                    {op.searchConsoleAvgPosition !== null
                                      ? ` · #${op.searchConsoleAvgPosition.toFixed(1)}`
                                      : ''}
                                  </div>
                                )}
                              </div>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-md border border-dashed border-amber-300 bg-amber-50/70 px-2 py-0.5 text-[11px] text-amber-800 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-300">
                                <Plug className="h-3 w-3" />
                                {tr('API à connecter', 'API to connect', 'API por conectar')}
                              </span>
                            )}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleCopy(op.keyword, rowId)}
                                title={tr('Copier', 'Copy', 'Copiar')}
                                className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                              >
                                {copiedKey === rowId ? (
                                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleApplyTarget(op.keyword, true)}
                                className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/60"
                              >
                                <Target className="h-3 w-3" />
                                <span>{tr('Cibler', 'Target', 'Fijar')}</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Clusters & Avoid Keywords */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Clusters */}
            <div className="space-y-3 lg:col-span-2">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  {tr('Clusters sémantiques & plan d’action', 'Semantic clusters & action plan', 'Clusters semánticos y plan de acción')}
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {activeAnalysis.clusters.map((cluster) => (
                  <div
                    key={cluster.name}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-slate-900 dark:text-white">{cluster.name}</h4>
                        <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {cluster.intent}
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {cluster.keywords.map((kw) => (
                          <button
                            key={kw}
                            type="button"
                            onClick={() => handleApplyTarget(kw, false)}
                            title={tr('Définir comme mot-clé actif', 'Set as active keyword', 'Fijar como palabra clave activa')}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/50 dark:hover:text-indigo-300"
                          >
                            {kw}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {tr('Action : ', 'Action: ', 'Acción: ')}
                      </span>
                      {cluster.recommendedAction}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Avoid Keywords Warning Card */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Ban className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  {tr('Mots-clés à éviter', 'Keywords to avoid', 'Palabras clave a evitar')}
                </h3>
              </div>
              <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900/70 dark:bg-rose-950/30">
                {activeAnalysis.avoidKeywords.length === 0 ? (
                  <p className="text-sm text-rose-800/80 dark:text-rose-200/80">
                    {tr('Aucun terme à exclure identifié.', 'No terms flagged to exclude.', 'No se detectaron términos a evitar.')}
                  </p>
                ) : (
                  <ul className="space-y-3">
                    {activeAnalysis.avoidKeywords.map((item) => (
                      <li
                        key={item.keyword}
                        className="rounded-xl border border-rose-200/80 bg-white/80 p-3 dark:border-rose-900/60 dark:bg-slate-900/80"
                      >
                        <div className="text-sm font-semibold text-rose-700 dark:text-rose-300">
                          {item.keyword}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.reason}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
