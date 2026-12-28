import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  Image as ImageIcon,
  Layers,
  MapPin,
  Plus,
  RefreshCw,
  SlidersHorizontal,
  Star,
  Trash2,
  TrendingDown,
  TrendingUp,
  Users,
} from 'lucide-react';
import type { LocalSeoClientState } from '../../types/rbac';
import { getRankPinStyle } from '../../utils/geoGrid';
import type { LocalSeoTabId } from './LocalSeoSuite';

type PeriodKey = '7d' | '30d' | '90d';
type ScanFrequency = 'daily' | 'weekly' | 'bimonthly' | 'monthly';
type SpacingOption = '0.5' | '1' | '2.5' | '5' | '10';
type DetailTab = 'actions' | 'competitors';

interface KeywordConfig {
  id: string;
  keyword: string;
  rings: number; // 2..5 (3 recommended)
  spacingKm: SpacingOption; // 0.5 km (dense) -> 10 km (rural)
  frequency: ScanFrequency;
  scansCount: number; // >= 2 unlocks competitor evolution
  lastScanAt: string;
  locationLabel: string;
}

interface PriorityAction {
  id: string;
  title: string;
  impact: 'Critique #1' | 'Élevé' | 'Moyen';
  category: string;
  done: boolean;
  targetTab?: LocalSeoTabId;
}

interface LocalSeoOverviewPanelProps {
  state: LocalSeoClientState;
  auditScore: number;
  onNavigateTab: (tab: LocalSeoTabId) => void;
  onLog?: (label: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

const STORAGE_KEY = 'localboost_seo_overview_v1';

const FREQUENCY_LABELS: Record<ScanFrequency, { label: string; hint: string }> = {
  daily: { label: 'Quotidienne', hint: 'Niche très concurrentielle' },
  weekly: { label: 'Hebdomadaire', hint: 'Minimum recommandé' },
  bimonthly: { label: 'Bi-mensuelle', hint: 'Zone modérée' },
  monthly: { label: 'Mensuelle', hint: 'Suivi léger' },
};

const SPACING_OPTIONS: Array<{ value: SpacingOption; label: string; zone: string }> = [
  { value: '0.5', label: '0.3 mi (0.5 km)', zone: 'Centre-ville dense' },
  { value: '1', label: '0.6 mi (1 km)', zone: 'Urbain concurrentiel' },
  { value: '2.5', label: '1.5 mi (2.5 km)', zone: 'Banlieue / métropole' },
  { value: '5', label: '3.1 mi (5 km)', zone: 'Zone élargie' },
  { value: '10', label: '6.2 mi (10 km)', zone: 'Zone rurale / faible densité' },
];

const INITIAL_KEYWORDS: KeywordConfig[] = [
  {
    id: 'kw-1',
    keyword: 'plumber',
    rings: 3,
    spacingKm: '0.5',
    frequency: 'daily',
    scansCount: 2,
    lastScanAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    locationLabel: 'Austin, TX · South Congress',
  },
  {
    id: 'kw-2',
    keyword: 'plumber austin tx',
    rings: 3,
    spacingKm: '1',
    frequency: 'weekly',
    scansCount: 1,
    lastScanAt: new Date(Date.now() - 18 * 3600 * 1000).toISOString(),
    locationLabel: 'Austin, TX · Downtown',
  },
  {
    id: 'kw-3',
    keyword: 'emergency plumber south congress',
    rings: 3,
    spacingKm: '1',
    frequency: 'daily',
    scansCount: 2,
    lastScanAt: new Date(Date.now() - 6 * 3600 * 1000).toISOString(),
    locationLabel: 'Austin, TX · South Congress',
  },
  {
    id: 'kw-4',
    keyword: 'water heater repair austin',
    rings: 3,
    spacingKm: '2.5',
    frequency: 'weekly',
    scansCount: 1,
    lastScanAt: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
    locationLabel: 'Austin, TX · South Austin',
  },
  {
    id: 'kw-5',
    keyword: 'leak detection soco',
    rings: 3,
    spacingKm: '0.5',
    frequency: 'weekly',
    scansCount: 2,
    lastScanAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
    locationLabel: 'Austin, TX · South Congress',
  },
];

const INITIAL_ACTIONS: PriorityAction[] = [
  {
    id: 'act-1',
    title: 'Aligner la catégorie principale GBP sur les 3 leaders locaux',
    impact: 'Critique #1',
    category: 'Catégories',
    done: false,
    targetTab: 'audit',
  },
  {
    id: 'act-2',
    title: 'Nettoyer les catégories secondaires et ajouter les services manquants',
    impact: 'Élevé',
    category: 'Services',
    done: false,
    targetTab: 'audit',
  },
  {
    id: 'act-3',
    title: 'Répondre aux avis clients récents avec mots-clés locaux naturels',
    impact: 'Élevé',
    category: 'Avis',
    done: false,
    targetTab: 'reviews',
  },
  {
    id: 'act-4',
    title: 'Publier 3 Google Posts cette semaine avec photos géolocalisées',
    impact: 'Élevé',
    category: 'Posts & photos',
    done: false,
    targetTab: 'posts',
  },
  {
    id: 'act-5',
    title: 'Vérifier la cohérence NAP sur les 120 annuaires locaux US',
    impact: 'Moyen',
    category: 'Citations',
    done: true,
    targetTab: 'citations',
  },
];

const COMPETITOR_POOLS: Record<string, string[]> = {
  plumber: ['Lone Star Pipe Pros', 'Austin Rapid Rooter', 'Capital City Plumbing', 'Barton Creek Drain'],
  austin: ['ATX Emergency Plumbing', 'Hill Country Plumbers', 'Congress Ave Plumbing', 'River City Pipe Co.'],
  emergency: ['24/7 SoCo Pipe Rescue', 'Midnight Drain Experts', 'FlashFlow Plumbing TX', 'Metro Urgent Rooter'],
  water: ['Texas Tankless Pros', 'Austin HotWater Techs', 'ClearStream Heaters', 'Southside Boiler Co.'],
  leak: ['Pinpoint Leak Austin', 'HydroScan TX', 'SlabLeak Specialists', 'SoCo Moisture Pros'],
};

function hashStr(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function getCompetitorsForKeyword(kw: KeywordConfig) {
  const lower = kw.keyword.toLowerCase();
  const poolKey = lower.includes('emergency')
    ? 'emergency'
    : lower.includes('water') || lower.includes('heater')
    ? 'water'
    : lower.includes('leak')
    ? 'leak'
    : lower.includes('austin')
    ? 'austin'
    : 'plumber';
  const names = COMPETITOR_POOLS[poolKey];
  const baseSeed = hashStr(`${kw.id}|${kw.keyword}|${kw.spacingKm}|${kw.rings}`);
  return names.map((name, idx) => {
    const r = ((baseSeed + idx * 71) % 100) / 100;
    const rank = Number((1.2 + idx * 0.9 + r * 0.7).toFixed(1));
    const prevDeltaRaw = (((baseSeed + idx * 37 + kw.scansCount * 19) % 19) - 9) / 10; // -0.9..+0.9
    return {
      name,
      avgRank: rank,
      delta: kw.scansCount >= 2 ? Number(prevDeltaRaw.toFixed(1)) : null,
      rating: Number((4.5 + ((idx + baseSeed) % 5) * 0.1).toFixed(1)),
      reviews: 64 + ((baseSeed + idx * 43) % 190),
      photos: 22 + ((baseSeed + idx * 29) % 85),
    };
  });
}

function buildRadialPoints(kw: KeywordConfig) {
  const seed = hashStr(`${kw.id}|${kw.keyword}|${kw.rings}|${kw.spacingKm}|${kw.scansCount}`);
  const points: Array<{ x: number; y: number; ring: number; rank: number }> = [];
  const spacingFactor = Number(kw.spacingKm) >= 5 ? 1.25 : Number(kw.spacingKm) <= 0.5 ? 0.85 : 1;

  // Center point
  const centerRank = Math.max(1, Math.min(8, 1 + (seed % 3)));
  points.push({ x: 160, y: 160, ring: 0, rank: centerRank });

  for (let r = 1; r <= kw.rings; r += 1) {
    const count = 8;
    const radiusPx = (r / kw.rings) * 124;
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2;
      const noise = ((seed + r * 31 + i * 17) % 5) - 2;
      const rawRank = 1 + r * 1.9 * spacingFactor + noise * 0.8 - Math.min(1.5, (kw.scansCount - 1) * 0.4);
      const rank = Math.max(1, Math.min(20, Math.round(rawRank)));
      points.push({
        x: 160 + Math.cos(angle) * radiusPx,
        y: 160 + Math.sin(angle) * radiusPx,
        ring: r,
        rank,
      });
    }
  }
  return points;
}

export function LocalSeoOverviewPanel({
  state,
  auditScore,
  onNavigateTab,
  onLog = () => {},
}: LocalSeoOverviewPanelProps) {
  const [period, setPeriod] = useState<PeriodKey>('30d');
  const [detailTab, setDetailTab] = useState<DetailTab>('actions');
  const [keywords, setKeywords] = useState<KeywordConfig[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { keywords?: KeywordConfig[] };
        if (Array.isArray(parsed.keywords) && parsed.keywords.length > 0) return parsed.keywords;
      }
    } catch {
      // ignore
    }
    return INITIAL_KEYWORDS;
  });
  const [actions, setActions] = useState<PriorityAction[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { actions?: PriorityAction[] };
        if (Array.isArray(parsed.actions) && parsed.actions.length > 0) return parsed.actions;
      }
    } catch {
      // ignore
    }
    return INITIAL_ACTIONS;
  });

  const [activeKwId, setActiveKwId] = useState<string>(keywords[0]?.id || 'kw-1');
  const [newKwInput, setNewKwInput] = useState('');
  const [editingMap, setEditingMap] = useState(false);
  const [draftRings, setDraftRings] = useState(3);
  const [draftSpacing, setDraftSpacing] = useState<SpacingOption>('1');
  const [draftFreq, setDraftFreq] = useState<ScanFrequency>('weekly');
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ keywords, actions }));
    } catch {
      // ignore
    }
  }, [keywords, actions]);

  const activeKw = useMemo(
    () => keywords.find((k) => k.id === activeKwId) || keywords[0],
    [keywords, activeKwId],
  );

  useEffect(() => {
    if (!activeKw) return;
    setDraftRings(activeKw.rings);
    setDraftSpacing(activeKw.spacingKm);
    setDraftFreq(activeKw.frequency);
  }, [activeKw]);

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const radialPoints = useMemo(() => buildRadialPoints(activeKw), [activeKw]);
  const avgRankActive = useMemo(
    () => Number((radialPoints.reduce((acc, p) => acc + p.rank, 0) / Math.max(1, radialPoints.length)).toFixed(1)),
    [radialPoints],
  );
  const top3Pct = useMemo(
    () => Math.round((radialPoints.filter((p) => p.rank <= 3).length / Math.max(1, radialPoints.length)) * 100),
    [radialPoints],
  );
  const competitors = useMemo(() => getCompetitorsForKeyword(activeKw), [activeKw]);

  const completedActionsCount = actions.filter((a) => a.done).length;
  const profileHealth = Math.min(
    99,
    Math.round(auditScore * 0.65 + top3Pct * 0.25 + (completedActionsCount / Math.max(1, actions.length)) * 18),
  );

  const periodStats = useMemo(() => {
    const mult = period === '7d' ? 1 : period === '30d' ? 3 : 7;
    const baseReviews = 68 + state.reviewRequestsSent;
    const basePhotos = 26 + state.weeklyPhotosPublished * 2;
    return {
      avgRankDelta: Number((0.4 * mult * 0.55).toFixed(1)),
      reviewsTotal: baseReviews,
      reviewsDelta: Math.round(4 * mult),
      rating: 4.6,
      ratingDelta: period === '7d' ? '+0.1' : period === '30d' ? '+0.2' : '+0.4',
      photosTotal: basePhotos,
      photosDelta: Math.round(3 * mult),
      label: period === '7d' ? '7 jours' : period === '30d' ? '30 jours' : '90 jours',
    };
  }, [period, state.reviewRequestsSent, state.weeklyPhotosPublished]);

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setKeywords((prev) =>
        prev.map((k) =>
          k.id === activeKw.id
            ? { ...k, scansCount: k.scansCount + 1, lastScanAt: new Date().toISOString() }
            : k,
        ),
      );
      setRefreshing(false);
      flash(`Données et concurrents rafraîchis pour « ${activeKw.keyword} ».`);
      onLog(`Rafraîchissement mot-clé « ${activeKw.keyword} » (scan #${activeKw.scansCount + 1})`, 'SEO');
    }, 450);
  };

  const handleAddKeyword = (e: FormEvent) => {
    e.preventDefault();
    const clean = newKwInput.trim();
    if (!clean) return;
    const created: KeywordConfig = {
      id: `kw-${Date.now()}`,
      keyword: clean,
      rings: 3,
      spacingKm: '1',
      frequency: 'weekly',
      scansCount: 1,
      lastScanAt: new Date().toISOString(),
      locationLabel: state.city || 'Austin, TX · South Congress',
    };
    setKeywords((prev) => [...prev, created]);
    setActiveKwId(created.id);
    setNewKwInput('');
    flash(`Mot-clé « ${clean} » ajouté — lancez un 2ᵉ scan pour voir l’évolution des concurrents.`);
    onLog(`Nouveau mot-clé suivi : « ${clean} »`, 'SEO');
  };

  const handleDeleteKeyword = (id: string) => {
    if (keywords.length <= 1) {
      flash('Conservez au moins 1 mot-clé suivi.');
      return;
    }
    const next = keywords.filter((k) => k.id !== id);
    setKeywords(next);
    if (activeKwId === id) setActiveKwId(next[0].id);
  };

  const handleSaveMapEdit = (asNewScan: boolean) => {
    if (asNewScan) {
      const clone: KeywordConfig = {
        ...activeKw,
        id: `kw-${Date.now()}`,
        rings: draftRings,
        spacingKm: draftSpacing,
        frequency: draftFreq,
        scansCount: 1,
        lastScanAt: new Date().toISOString(),
      };
      setKeywords((prev) => [...prev, clone]);
      setActiveKwId(clone.id);
      flash(`Nouvelle carte créée pour « ${clone.keyword} » (${clone.rings} anneaux · ${clone.spacingKm} km).`);
      onLog(`Nouvelle carte lancée : « ${clone.keyword} » (${clone.spacingKm} km)`, 'SEO');
    } else {
      setKeywords((prev) =>
        prev.map((k) =>
          k.id === activeKw.id
            ? {
                ...k,
                rings: draftRings,
                spacingKm: draftSpacing,
                frequency: draftFreq,
                scansCount: k.scansCount + 1,
                lastScanAt: new Date().toISOString(),
              }
            : k,
        ),
      );
      flash(`Carte mise à jour et rescan lancé pour « ${activeKw.keyword} ».`);
    }
    setEditingMap(false);
  };

  const toggleAction = (id: string) => {
    setActions((prev) => prev.map((a) => (a.id === id ? { ...a, done: !a.done } : a)));
  };

  return (
    <div className="space-y-5">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-[#16B8A6]/40 bg-[#0B1426] px-4 py-2.5 text-xs font-semibold text-white shadow-xl flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#2DD4BF] shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Bar: Profile Health + Period Switcher (7d / 30d / 90d) + Refresh */}
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 rounded-2xl bg-[#ECFDF5] dark:bg-[#072220] border border-[#16B8A6]/35 flex flex-col items-center justify-center tabular-nums">
            <span className="font-display text-2xl font-extrabold text-[#0E7A6E] dark:text-[#2DD4BF] leading-none">
              {profileHealth}
            </span>
            <span className="text-[9px] font-bold text-[#065F46] dark:text-teal-300 mt-0.5">/100</span>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-extrabold text-[#14213D] dark:text-white">
                Santé du profil LocalBoost
              </h3>
              <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                Aperçu pilote
              </span>
            </div>
            <p className="text-xs text-[#64748B] mt-0.5">
              Visibilité estimée sur Google Maps selon vos {keywords.length} mots-clés suivis, vos avis, votre note et vos photos.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/5 p-1">
            {([
              { id: '7d' as PeriodKey, label: '7 j' },
              { id: '30d' as PeriodKey, label: '30 j' },
              { id: '90d' as PeriodKey, label: '90 j' },
            ]).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPeriod(p.id)}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition-colors ${
                  period === p.id
                    ? 'bg-[#0E7A6E] text-white'
                    : 'text-[#475569] dark:text-slate-300 hover:text-[#14213D]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            disabled={refreshing}
            onClick={handleRefresh}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-3.5 py-2 text-xs font-bold text-white dark:text-[#04231f] hover:opacity-90 disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            <span>Rafraîchir</span>
          </button>
        </div>
      </div>

      {/* 4 Trend KPI Cards driven by 7d / 30d / 90d */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#64748B]">
            <span>Position moyenne</span>
            <MapPin className="h-3.5 w-3.5 text-[#0E7A6E]" />
          </div>
          <p className="mt-1.5 font-display text-3xl font-extrabold text-[#0E7A6E] dark:text-[#2DD4BF]">
            #{avgRankActive.toFixed(1)}
          </p>
          <p className="mt-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <TrendingUp className="h-3 w-3" />
            <span>+{periodStats.avgRankDelta} places sur {periodStats.label}</span>
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#64748B]">
            <span>Avis clients</span>
            <Activity className="h-3.5 w-3.5 text-emerald-500" />
          </div>
          <p className="mt-1.5 font-display text-3xl font-extrabold text-[#14213D] dark:text-white">
            {periodStats.reviewsTotal}
          </p>
          <p className="mt-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
            +{periodStats.reviewsDelta} nouveaux avis ({periodStats.label})
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#64748B]">
            <span>Note moyenne</span>
            <Star className="h-3.5 w-3.5 text-amber-500" />
          </div>
          <p className="mt-1.5 font-display text-3xl font-extrabold text-[#14213D] dark:text-white">
            {periodStats.rating.toFixed(1)}★
          </p>
          <p className="mt-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
            {periodStats.ratingDelta} étoile sur {periodStats.label}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#64748B]">
            <span>Photos publiées</span>
            <ImageIcon className="h-3.5 w-3.5 text-indigo-500" />
          </div>
          <p className="mt-1.5 font-display text-3xl font-extrabold text-[#14213D] dark:text-white">
            {periodStats.photosTotal}
          </p>
          <p className="mt-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
            +{periodStats.photosDelta} photos ajoutées ({periodStats.label})
          </p>
        </div>
      </div>

      {/* Keyword Tracker Bar (5 recommended by default + add/remove) */}
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
              Mots-clés suivis ({keywords.length})
            </h4>
            <p className="text-[11px] text-[#64748B]">
              5 mots-clés rentables recommandés en moyenne. Chaque mot-clé affiche sa propre carte et ses propres concurrents.
            </p>
          </div>
          <form onSubmit={handleAddKeyword} className="flex items-center gap-1.5">
            <input
              type="text"
              value={newKwInput}
              onChange={(e) => setNewKwInput(e.target.value)}
              placeholder="Ajouter (ex. plumber austin)…"
              className="w-48 sm:w-56 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-1.5 text-xs text-[#14213D] dark:text-white"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-lg bg-[#0E7A6E] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0b665c]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Ajouter</span>
            </button>
          </form>
        </div>

        <div className="flex flex-wrap gap-2">
          {keywords.map((kw) => {
            const active = kw.id === activeKw.id;
            return (
              <div
                key={kw.id}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#0E7A6E] bg-[#ECFDF5] dark:bg-[#072220] text-[#065F46] dark:text-[#2DD4BF]'
                    : 'border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/5 text-[#334155] dark:text-slate-300'
                }`}
              >
                <button type="button" onClick={() => setActiveKwId(kw.id)} className="text-left flex items-center gap-1.5">
                  <span>{kw.keyword}</span>
                  <span className="rounded bg-black/5 dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-bold">
                    {kw.rings} ann. · {kw.spacingKm} km
                  </span>
                </button>
                {keywords.length > 1 && (
                  <button
                    type="button"
                    aria-label={`Supprimer ${kw.keyword}`}
                    onClick={() => handleDeleteKeyword(kw.id)}
                    className="text-[#94A3B8] hover:text-rose-500 ml-0.5"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Split: Radial Ring Map + Map Editor | Actions Prioritaires / Concurrents */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Concentric radial ring map + Frequency / Spacing editor */}
        <div className="lg:col-span-6 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-extrabold text-[#14213D] dark:text-white">
                Carte radiale — « {activeKw.keyword} »
              </h3>
              <p className="text-[11px] text-[#64748B]">
                {activeKw.locationLabel} · {activeKw.rings} anneaux ({radialPoints.length} pts) · espacement {activeKw.spacingKm} km · suivi {FREQUENCY_LABELS[activeKw.frequency].label.toLowerCase()}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditingMap((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-white/15 px-2.5 py-1.5 text-[11px] font-bold text-[#14213D] dark:text-white hover:border-[#0E7A6E]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#0E7A6E]" />
              <span>Modifier la carte</span>
            </button>
          </div>

          {editingMap && (
            <div className="rounded-xl border border-[#16B8A6]/40 bg-[#ECFDF5]/60 dark:bg-[#072220]/70 p-3.5 space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className="block font-bold text-[#14213D] dark:text-white mb-1">Anneaux</label>
                  <select
                    value={draftRings}
                    onChange={(e) => setDraftRings(Number(e.target.value))}
                    className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-2.5 py-1.5"
                  >
                    <option value={2}>2 anneaux (17 pts)</option>
                    <option value={3}>3 anneaux (25 pts · recommandé)</option>
                    <option value={4}>4 anneaux (33 pts)</option>
                    <option value={5}>5 anneaux (41 pts)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#14213D] dark:text-white mb-1">Espacement</label>
                  <select
                    value={draftSpacing}
                    onChange={(e) => setDraftSpacing(e.target.value as SpacingOption)}
                    className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-2.5 py-1.5"
                  >
                    {SPACING_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label} — {o.zone}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#14213D] dark:text-white mb-1">Fréquence</label>
                  <select
                    value={draftFreq}
                    onChange={(e) => setDraftFreq(e.target.value as ScanFrequency)}
                    className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-2.5 py-1.5"
                  >
                    {(Object.keys(FREQUENCY_LABELS) as ScanFrequency[]).map((f) => (
                      <option key={f} value={f}>
                        {FREQUENCY_LABELS[f].label} ({FREQUENCY_LABELS[f].hint})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => handleSaveMapEdit(false)}
                  className="rounded-lg border border-[#0E7A6E] bg-white dark:bg-transparent px-3 py-1.5 font-bold text-[#0E7A6E]"
                >
                  Appliquer sur cette carte
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveMapEdit(true)}
                  className="rounded-lg bg-[#0E7A6E] px-3 py-1.5 font-bold text-white hover:bg-[#0b665c]"
                >
                  Lancer comme nouvelle carte
                </button>
              </div>
            </div>
          )}

          {/* Concentric Ring SVG */}
          <div className="relative rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#EAECE6] dark:bg-[#0D1A30] p-3">
            <svg viewBox="0 0 320 320" className="w-full max-w-[330px] mx-auto block">
              {Array.from({ length: activeKw.rings }, (_, idx) => {
                const rPx = ((idx + 1) / activeKw.rings) * 124;
                return (
                  <circle
                    key={idx}
                    cx="160"
                    cy="160"
                    r={rPx}
                    fill="none"
                    stroke="#0E7A6E"
                    strokeOpacity="0.28"
                    strokeDasharray="4 4"
                    strokeWidth="1.2"
                  />
                );
              })}
              {radialPoints.map((pt, idx) => {
                const st = getRankPinStyle(pt.rank);
                return (
                  <g key={idx}>
                    <circle cx={pt.x} cy={pt.y} r={pt.ring === 0 ? 13 : 11} fill={st.fill} stroke="#FFFFFF" strokeWidth="1.5" />
                    <text
                      x={pt.x}
                      y={pt.y + 4}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fill={st.text}
                    >
                      {pt.rank}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#334155] dark:text-slate-300 tabular-nums px-1">
              <span>Top 3 : <strong className="text-[#0E7A6E]">{top3Pct}%</strong></span>
              <span>Scans effectués : <strong>{activeKw.scansCount}</strong></span>
              <button
                type="button"
                onClick={() => onNavigateTab('geogrid')}
                className="text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline font-bold"
              >
                Ouvrir grille 49 pts →
              </button>
            </div>
          </div>
        </div>

        {/* Right: Dual Tab — Actions prioritaires & Activité des concurrents */}
        <div className="lg:col-span-6 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 flex flex-col space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/5 p-1">
              <button
                type="button"
                onClick={() => setDetailTab('actions')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  detailTab === 'actions'
                    ? 'bg-[#14213D] text-white dark:bg-[#16B8A6] dark:text-[#04231f]'
                    : 'text-[#475569] dark:text-slate-300'
                }`}
              >
                <ClipboardCheck className="h-3.5 w-3.5" />
                <span>Actions prioritaires ({actions.filter((a) => !a.done).length})</span>
              </button>
              <button
                type="button"
                onClick={() => setDetailTab('competitors')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  detailTab === 'competitors'
                    ? 'bg-[#14213D] text-white dark:bg-[#16B8A6] dark:text-[#04231f]'
                    : 'text-[#475569] dark:text-slate-300'
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                <span>Concurrents · « {activeKw.keyword} »</span>
              </button>
            </div>
          </div>

          {detailTab === 'actions' ? (
            <div className="space-y-2.5 flex-1">
              <p className="text-[11px] text-[#64748B]">
                Votre feuille de route issue de l’audit SEO local : cochez les actions réalisées pour suivre la progression de votre fiche.
              </p>
              {actions.map((act) => (
                <div
                  key={act.id}
                  className={`rounded-xl border p-3 flex items-start justify-between gap-3 transition-colors ${
                    act.done
                      ? 'border-emerald-500/25 bg-emerald-50/40 dark:bg-emerald-950/15'
                      : 'border-[#E5EAF1] dark:border-white/10 bg-[#FAFCFB] dark:bg-white/[0.02]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleAction(act.id)}
                    className="flex items-start gap-2.5 text-left min-w-0 flex-1"
                  >
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        act.done
                          ? 'border-emerald-500 bg-emerald-500 text-white'
                          : 'border-[#CBD5E1] bg-white dark:bg-transparent'
                      }`}
                    >
                      {act.done && <CheckCircle2 className="h-3 w-3" />}
                    </span>
                    <div className="min-w-0">
                      <p className={`text-xs font-bold ${act.done ? 'line-through text-[#64748B]' : 'text-[#14213D] dark:text-white'}`}>
                        {act.title}
                      </p>
                      <div className="mt-1 flex items-center gap-2 text-[10px]">
                        <span
                          className={`rounded px-1.5 py-0.5 font-extrabold ${
                            act.impact === 'Critique #1'
                              ? 'bg-rose-500/15 text-rose-600'
                              : act.impact === 'Élevé'
                              ? 'bg-amber-500/15 text-amber-700'
                              : 'bg-sky-500/15 text-sky-700'
                          }`}
                        >
                          {act.impact}
                        </span>
                        <span className="text-[#64748B] font-medium">{act.category}</span>
                      </div>
                    </div>
                  </button>
                  {act.targetTab && (
                    <button
                      type="button"
                      onClick={() => onNavigateTab(act.targetTab!)}
                      className="shrink-0 text-[11px] font-bold text-[#0E7A6E] hover:underline"
                    >
                      Ouvrir →
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2 text-[11px] text-[#64748B]">
                <Layers className="h-3.5 w-3.5 text-[#0E7A6E]" />
                <span>
                  Concurrents spécifiques au mot-clé <strong>« {activeKw.keyword} »</strong> (différents d’un mot-clé à l’autre).
                </span>
              </div>

              {activeKw.scansCount < 2 && (
                <div className="rounded-xl border border-amber-400/60 bg-amber-50 dark:bg-amber-950/25 p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-start gap-2 text-amber-900 dark:text-amber-200 max-w-sm">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>
                      <strong>1 seul scan effectué.</strong> Lancez au moins <strong>2 scans</strong> pour afficher la hausse ou la baisse des concurrents.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleRefresh}
                    className="rounded-lg bg-amber-600 px-3 py-1.5 font-bold text-white hover:bg-amber-700"
                  >
                    Lancer le 2ᵉ scan
                  </button>
                </div>
              )}

              <div className="space-y-2.5 tabular-nums">
                {competitors.map((c, idx) => (
                  <div
                    key={c.name}
                    className="rounded-xl border border-[#E5EAF1] dark:border-white/10 p-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#14213D] dark:text-white truncate">
                        {idx + 1}. {c.name}
                      </p>
                      <p className="text-[11px] text-[#64748B]">
                        {c.rating.toFixed(1)}★ ({c.reviews} avis) · {c.photos} photos
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-display text-sm font-extrabold text-[#0E7A6E]">#{c.avgRank.toFixed(1)}</p>
                      {c.delta === null ? (
                        <p className="text-[10px] font-semibold text-[#94A3B8]">2 scans requis</p>
                      ) : c.delta > 0 ? (
                        <p className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-600">
                          <TrendingUp className="h-3 w-3" /> +{c.delta.toFixed(1)}
                        </p>
                      ) : c.delta < 0 ? (
                        <p className="inline-flex items-center gap-0.5 text-[10px] font-bold text-rose-600">
                          <TrendingDown className="h-3 w-3" /> {c.delta.toFixed(1)}
                        </p>
                      ) : (
                        <p className="text-[10px] font-bold text-[#64748B]">Stable</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
