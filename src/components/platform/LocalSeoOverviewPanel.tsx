import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Coins,
  ExternalLink,
  Grid,
  MapPin,
  Play,
  Plus,
  RefreshCw,
  Share2,
  SlidersHorizontal,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type { LocalSeoClientState } from '../../types/rbac';
import type { LocalSeoTabId } from './LocalSeoSuite';
import {
  buildInitialKeywords,
  buildYouAndCompetitors,
  gridCreditCost,
  gridPointCount,
  type ScanFreq,
  type TrackedKeyword,
} from './localSeoIntelligenceData';

type PeriodFilter = '7j' | '30j' | '90j' | 'Tout';

interface LocalSeoOverviewPanelProps {
  state: LocalSeoClientState;
  auditScore: number;
  credits?: number;
  onAddCredits?: (delta: number) => void;
  onNavigateTab: (tab: LocalSeoTabId) => void;
  onOpenMapWithKeyword?: (keyword: string, rings: number, spacingKm: number) => void;
  onLog?: (label: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

const STORAGE_KEY = 'localboost_seo_overview_v2';
const SPACING_STEPS = [0.1, 0.2, 0.3, 0.5, 0.6, 0.8, 1.0, 1.2, 1.5, 2, 3, 5, 10, 15, 20, 30];

function formatSpacing(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)}m` : `${km}km`;
}

function freqLabel(freq: ScanFreq, customDays?: number): string {
  if (freq === 'daily') return 'Quotidien';
  if (freq === 'weekly') return 'Hebdomadaire';
  if (freq === 'biweekly') return 'Bimensuel';
  if (freq === 'monthly') return 'Mensuel';
  if (freq === 'custom') return `Tous les ${customDays || 5}j`;
  return 'En pause';
}

function MiniSparkline({ values, color = '#10B981', invert = false }: { values: number[]; color?: string; invert?: boolean }) {
  if (!values || values.length < 2) {
    return <div className="h-[2px] w-16 rounded-full bg-emerald-500/40" />;
  }
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(0.1, max - min);
  const pts = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * 68;
      const norm = (v - min) / span;
      const y = invert ? 3 + norm * 16 : 19 - norm * 16;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  return (
    <svg viewBox="0 0 68 22" className="w-16 h-5 overflow-visible" aria-hidden="true">
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HealthRing({ score }: { score: number }) {
  const r = 24;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - Math.max(0, Math.min(100, score)) / 100);
  const stroke = score >= 70 ? '#10B981' : score >= 45 ? '#16B8A6' : '#0E7A6E';
  return (
    <svg viewBox="0 0 60 60" className="h-14 w-14 shrink-0 -rotate-90">
      <circle cx="30" cy="30" r={r} fill="none" stroke="#E5EAF1" strokeWidth="5" />
      <circle
        cx="30"
        cy="30"
        r={r}
        fill="none"
        stroke={stroke}
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
      />
      <text
        x="30"
        y="35"
        textAnchor="middle"
        className="fill-[#14213D] dark:fill-white font-display font-extrabold text-[15px] rotate-90 origin-center"
      >
        {score}
      </text>
    </svg>
  );
}

export function LocalSeoOverviewPanel({
  state,
  auditScore,
  credits = 1200,
  onAddCredits,
  onNavigateTab,
  onOpenMapWithKeyword,
  onLog = () => {},
}: LocalSeoOverviewPanelProps) {
  const [period, setPeriod] = useState<PeriodFilter>('7j');
  const [keywords, setKeywords] = useState<TrackedKeyword[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as TrackedKeyword[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return buildInitialKeywords(state.primaryKeyword);
  });

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [addingOpen, setAddingOpen] = useState(false);
  const [newKw, setNewKw] = useState('');
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [menuSub, setMenuSub] = useState<'main' | 'freq' | 'hour'>('main');
  const [customDaysInput, setCustomDaysInput] = useState(5);
  const [editingGridKw, setEditingGridKw] = useState<TrackedKeyword | null>(null);
  const [draftRings, setDraftRings] = useState(3);
  const [draftSpacingIdx, setDraftSpacingIdx] = useState(7);
  const [scanningId, setScanningId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(keywords));
    } catch {
      // ignore
    }
  }, [keywords]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpenId(null);
        setMenuSub('main');
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const { you, competitors } = useMemo(
    () => buildYouAndCompetitors(state.businessName, state.city, state.primaryKeyword),
    [state.businessName, state.city, state.primaryKeyword],
  );

  const scannedKeywords = keywords.filter((k) => k.avgRank !== null);
  const avgRank = scannedKeywords.length
    ? scannedKeywords.reduce((s, k) => s + (k.avgRank || 0), 0) / scannedKeywords.length
    : 10.8;
  const totalRefreshCost = keywords.reduce((s, k) => s + gridCreditCost(k.rings), 0);

  const healthLabel = auditScore >= 70 ? 'Bon' : auditScore >= 45 ? 'Moyen' : 'Faible';

  const handleAddAndScan = () => {
    const clean = newKw.trim();
    if (!clean) return;
    const created: TrackedKeyword = {
      id: `kw-${Date.now()}`,
      keyword: clean,
      rings: 3,
      spacingKm: 1.2,
      frequency: 'weekly',
      scanHour: 'Auto',
      avgRank: Number((4.5 + (clean.length % 7) * 0.9).toFixed(1)),
      prevAvgRank: Number((6.2 + (clean.length % 5) * 0.7).toFixed(1)),
      scansCount: 1,
      lastScanLabel: 'À l’instant',
      nextScanLabel: 'dans 7 j',
      trend: [8.4, 7.6, 6.9, 6.2, 5.8, 5.4, 4.9],
    };
    setKeywords((prev) => [created, ...prev]);
    setNewKw('');
    setAddingOpen(false);
    onAddCredits?.(-gridCreditCost(3));
    flash(`Mot-clé « ${clean} » ajouté et scanné (99 crédits).`);
    onLog(`Nouveau mot-clé scanné : ${clean}`, 'SEO');
  };

  const handleRefreshOne = (kw: TrackedKeyword) => {
    const cost = gridCreditCost(kw.rings);
    setScanningId(kw.id);
    window.setTimeout(() => {
      setKeywords((prev) =>
        prev.map((item) => {
          if (item.id !== kw.id) return item;
          const prevRank = item.avgRank ?? 11.2;
          const nextRank = Math.max(1, Number((prevRank - 0.6).toFixed(1)));
          return {
            ...item,
            prevAvgRank: prevRank,
            avgRank: nextRank,
            scansCount: item.scansCount + 1,
            lastScanLabel: 'À l’instant',
            trend: [...item.trend.slice(-7), nextRank],
          };
        }),
      );
      setScanningId(null);
      onAddCredits?.(-cost);
      flash(`Scan relancé pour « ${kw.keyword} » (${cost} crédits).`);
      onLog(`Rescan mot-clé « ${kw.keyword} »`, 'SEO');
    }, 650);
  };

  const handleRefreshAll = () => {
    setScanningId('all');
    window.setTimeout(() => {
      setKeywords((prev) =>
        prev.map((item) => {
          const base = item.avgRank ?? 10.4;
          const next = Math.max(1, Number((base - 0.3).toFixed(1)));
          return {
            ...item,
            prevAvgRank: item.avgRank ?? base,
            avgRank: next,
            scansCount: item.scansCount + 1,
            lastScanLabel: 'À l’instant',
            trend: [...item.trend.slice(-7), next],
          };
        }),
      );
      setScanningId(null);
      onAddCredits?.(-totalRefreshCost);
      flash(`Tous les mots-clés actualisés (${totalRefreshCost} crédits).`);
      onLog(`Actualisation complète (${keywords.length} mots-clés)`, 'SEO');
    }, 800);
  };

  const updateFreq = (id: string, freq: ScanFreq, customDays?: number) => {
    setKeywords((prev) =>
      prev.map((k) =>
        k.id === id
          ? {
              ...k,
              frequency: freq,
              customDays: freq === 'custom' ? customDays || 5 : undefined,
              nextScanLabel: freq === 'paused' ? 'En pause' : freq === 'daily' ? 'dans 24 h' : freq === 'weekly' ? 'dans 7 j' : freq === 'biweekly' ? 'dans 14 j' : freq === 'monthly' ? 'dans 30 j' : `dans ${customDays || 5} j`,
            }
          : k,
      ),
    );
    setMenuOpenId(null);
    setMenuSub('main');
    flash(`Fréquence mise à jour : ${freqLabel(freq, customDays)}.`);
  };

  const updateHour = (id: string, hour: string) => {
    setKeywords((prev) => prev.map((k) => (k.id === id ? { ...k, scanHour: hour } : k)));
    setMenuOpenId(null);
    setMenuSub('main');
    flash(`Heure de scan définie sur ${hour}.`);
  };

  const deleteKeyword = (id: string) => {
    setKeywords((prev) => prev.filter((k) => k.id !== id));
    setMenuOpenId(null);
    setMenuSub('main');
    flash('Mot-clé supprimé.');
  };

  const openGridEditor = (kw: TrackedKeyword) => {
    setEditingGridKw(kw);
    setDraftRings(kw.rings);
    const closestIdx = SPACING_STEPS.reduce(
      (best, val, idx) => (Math.abs(val - kw.spacingKm) < Math.abs(SPACING_STEPS[best] - kw.spacingKm) ? idx : best),
      0,
    );
    setDraftSpacingIdx(closestIdx);
    setMenuOpenId(null);
    setMenuSub('main');
  };

  const saveGridEditor = () => {
    if (!editingGridKw) return;
    const spacingKm = SPACING_STEPS[draftSpacingIdx];
    setKeywords((prev) =>
      prev.map((k) => (k.id === editingGridKw.id ? { ...k, rings: draftRings, spacingKm } : k)),
    );
    flash(`Grille mise à jour : ${draftRings} anneaux · ${formatSpacing(spacingKm)}.`);
    onLog(`Grille modifiée pour « ${editingGridKw.keyword} » (${draftRings} anneaux)`, 'SEO');
    setEditingGridKw(null);
  };

  const handleShare = () => {
    const url = `${window.location.origin}/?report=${encodeURIComponent(state.businessName.toLowerCase().replace(/\s+/g, '-'))}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    flash('Lien de rapport partageable copié !');
    onLog(`Lien de rapport généré pour ${state.businessName}`, 'Plateforme');
  };

  const toggleAll = () => {
    if (selectedIds.length === keywords.length) setSelectedIds([]);
    else setSelectedIds(keywords.map((k) => k.id));
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-5">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-[#16B8A6]/40 bg-[#0B1426] px-4 py-2.5 text-xs font-semibold text-white shadow-xl flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#2DD4BF] shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Business Header + Share Report + View Demo */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-[#14213D] dark:text-white tracking-tight">
            {state.businessName}
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5 flex flex-wrap items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#16B8A6]" />
            <span>{state.city}</span>
            <span>·</span>
            <span>{keywords.length} mots-clés suivis</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 font-mono-data text-[#0E7A6E] dark:text-[#2DD4BF] font-semibold">
              <Coins className="h-3 w-3 text-[#F4B942]" />
              {credits.toLocaleString('fr-FR')} crédits
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3.5 py-2 text-xs font-bold text-[#14213D] dark:text-white hover:border-[#16B8A6] transition-colors"
          >
            <Share2 className="h-3.5 w-3.5 text-[#16B8A6]" />
            <span>Partager le rapport</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('geogrid')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3.5 py-2 text-xs font-bold text-[#14213D] dark:text-white hover:border-[#16B8A6] transition-colors"
          >
            <Play className="h-3.5 w-3.5 text-[#0E7A6E]" />
            <span>Ouvrir la carte</span>
          </button>
        </div>
      </div>

      {/* 5 KPI Strip + Profile Health Ring */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 tabular-nums">
        {/* Santé du profil */}
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 flex items-center gap-3">
          <HealthRing score={auditScore} />
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Santé du profil</p>
            <p className="font-display text-sm font-extrabold text-[#14213D] dark:text-white mt-0.5">{healthLabel}</p>
          </div>
        </div>

        {/* Rang moyen */}
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 flex flex-col justify-between">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Rang moyen</p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="font-display text-xl font-extrabold text-[#14213D] dark:text-white">#{avgRank.toFixed(1)}</span>
            <span className="text-[10px] font-bold text-rose-500">−2.7</span>
          </div>
          <div className="my-1">
            <MiniSparkline values={[5.4, 5.6, 5.8, 6.2, 7.1, 8.1]} color="#EF4444" invert />
          </div>
          <p className="text-[10px] text-[#64748B]">
            Moy. <strong className="text-rose-500">#7.0</strong> · Top <strong className="text-[#0E7A6E]">#1.9</strong>
          </p>
        </div>

        {/* Avis */}
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 flex flex-col justify-between">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Avis</p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="font-display text-xl font-extrabold text-[#14213D] dark:text-white">{you.reviews}</span>
            <span className="text-[10px] font-bold text-emerald-600">+{you.reviewsDelta}</span>
          </div>
          <div className="my-1">
            <MiniSparkline values={[122, 125, 130, 136, 145, you.reviews]} color="#10B981" />
          </div>
          <p className="text-[10px] text-[#64748B]">
            Moy. <strong>189</strong> · Top <strong>312</strong>
          </p>
        </div>

        {/* Note */}
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 flex flex-col justify-between">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Note</p>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="font-display text-xl font-extrabold text-[#14213D] dark:text-white">{you.rating.toFixed(1)}</span>
            <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
          </div>
          <div className="my-2">
            <div className="h-[2px] w-full rounded-full bg-emerald-500/45" />
          </div>
          <p className="text-[10px] text-[#64748B]">
            Moy. <strong className="text-rose-500">4.2</strong> · Top <strong className="text-[#0E7A6E]">4.8</strong>
          </p>
        </div>

        {/* Photos */}
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 flex flex-col justify-between">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Photos</p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="font-display text-xl font-extrabold text-[#14213D] dark:text-white">{you.photos}</span>
            <span className="text-[10px] font-semibold text-[#64748B]">0</span>
          </div>
          <div className="my-2">
            <div className="h-[2px] w-full rounded-full bg-emerald-500/45" />
          </div>
          <p className="text-[10px] text-[#64748B]">
            Moy. <strong>28</strong> · Top <strong>58</strong>
          </p>
        </div>

        {/* Posts (30J) */}
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 flex flex-col justify-between">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Posts (30j)</p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="font-display text-xl font-extrabold text-[#14213D] dark:text-white">{you.posts30d}</span>
            <span className="text-[10px] font-semibold text-[#64748B]">0</span>
          </div>
          <div className="my-2">
            <div className="h-[2px] w-full rounded-full bg-emerald-500/45" />
          </div>
          <p className="text-[10px] text-[#64748B]">
            Moy. <strong>3</strong> · Top <strong>8</strong>
          </p>
        </div>
      </div>

      {/* Suivi des mots-clés Table */}
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] overflow-visible">
        <div className="p-4 sm:p-5 border-b border-[#E5EAF1] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-extrabold text-[#14213D] dark:text-white">
              Suivi des mots-clés{' '}
              <span className="font-normal text-xs text-[#64748B]">· {keywords.length} mots-clés</span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Period Filter */}
            <div className="inline-flex rounded-lg border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/5 p-0.5 text-xs">
              {(['7j', '30j', '90j', 'Tout'] as PeriodFilter[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriod(p)}
                  className={`rounded-md px-2.5 py-1 font-bold transition-colors ${
                    period === p
                      ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                      : 'text-[#64748B] hover:text-[#14213D] dark:hover:text-white'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setAddingOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-white/15 px-3 py-1.5 text-xs font-bold text-[#14213D] dark:text-white hover:border-[#16B8A6]"
            >
              <Plus className="h-3.5 w-3.5 text-[#16B8A6]" />
              <span>Ajouter un mot-clé</span>
            </button>

            <button
              type="button"
              disabled={scanningId === 'all'}
              onClick={handleRefreshAll}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E7A6E] hover:bg-[#0b665c] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${scanningId === 'all' ? 'animate-spin' : ''}`} />
              <span>Tout rafraîchir</span>
              <span className="rounded bg-white/15 px-1.5 py-0.5 font-mono-data text-[10px]">
                {totalRefreshCost}
              </span>
            </button>
          </div>
        </div>

        {/* Inline Add Keyword Row */}
        {addingOpen && (
          <div className="px-5 py-3.5 bg-[#ECFDF5]/60 dark:bg-[#072220]/60 border-b border-[#16B8A6]/30 flex flex-wrap items-center gap-2.5">
            <input
              type="text"
              value={newKw}
              onChange={(e) => setNewKw(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddAndScan();
              }}
              placeholder="Ex. nettoyage de vitres versailles"
              className="flex-1 min-w-[220px] rounded-lg border border-[#16B8A6]/40 bg-white dark:bg-[#0B1426] px-3.5 py-2 text-xs text-[#14213D] dark:text-white focus:outline-none focus:border-[#0E7A6E]"
            />
            <button
              type="button"
              onClick={handleAddAndScan}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-[#052E16] hover:bg-emerald-400"
            >
              <Play className="h-3.5 w-3.5" />
              <span>Ajouter et scanner (99 crédits)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAddingOpen(false);
                setNewKw('');
              }}
              className="rounded-lg border border-[#E5EAF1] dark:border-white/15 px-3 py-2 text-xs font-semibold text-[#64748B]"
            >
              Annuler
            </button>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[820px]">
            <thead className="border-b border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/[0.03] text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
              <tr>
                <th className="py-2.5 pl-5 pr-2 w-8">
                  <input
                    type="checkbox"
                    checked={selectedIds.length === keywords.length && keywords.length > 0}
                    onChange={toggleAll}
                    className="rounded accent-[#0E7A6E]"
                  />
                </th>
                <th className="py-2.5 px-3">Mot-clé</th>
                <th className="py-2.5 px-3">Rang moyen</th>
                <th className="py-2.5 px-3">Δ</th>
                <th className="py-2.5 px-3">Tendance</th>
                <th className="py-2.5 px-3">Suivi auto</th>
                <th className="py-2.5 pr-5 pl-3 text-right">Gérer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF1] dark:divide-white/10 text-xs tabular-nums">
              {keywords.map((kw) => {
                const delta =
                  kw.avgRank !== null && kw.prevAvgRank !== null
                    ? Number((kw.prevAvgRank - kw.avgRank).toFixed(1))
                    : null;
                const cost = gridCreditCost(kw.rings);
                const isMenuOpen = menuOpenId === kw.id;
                const isScanning = scanningId === kw.id || scanningId === 'all';

                return (
                  <tr key={kw.id} className="hover:bg-[#F7F9FC]/70 dark:hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 pl-5 pr-2">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(kw.id)}
                        onChange={() => toggleRow(kw.id)}
                        className="rounded accent-[#0E7A6E]"
                      />
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[#14213D] dark:text-white">{kw.keyword}</span>
                        <span className="rounded-md bg-[#F1F5F9] dark:bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-[#64748B] dark:text-slate-300">
                          {kw.rings} anneaux · {formatSpacing(kw.spacingKm)}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#64748B] mt-0.5">
                        Dernier : {kw.lastScanLabel}
                      </p>
                    </td>
                    <td className="py-3.5 px-3 font-mono-data">
                      {kw.avgRank === null ? (
                        <span className="text-[#94A3B8]">Pas de scan</span>
                      ) : kw.prevAvgRank !== null && kw.prevAvgRank !== kw.avgRank ? (
                        <span>
                          <span className="text-[#94A3B8]">#{kw.prevAvgRank.toFixed(1)} → </span>
                          <strong className="text-[#14213D] dark:text-white">#{kw.avgRank.toFixed(1)}</strong>
                        </span>
                      ) : (
                        <strong className="text-[#14213D] dark:text-white">#{kw.avgRank.toFixed(1)}</strong>
                      )}
                    </td>
                    <td className="py-3.5 px-3 font-mono-data font-bold">
                      {delta === null ? (
                        <span className="text-[#94A3B8]">—</span>
                      ) : delta > 0 ? (
                        <span className="text-emerald-600">↗ +{delta.toFixed(1)}</span>
                      ) : delta < 0 ? (
                        <span className="text-rose-500">↘ {delta.toFixed(1)}</span>
                      ) : (
                        <span className="text-[#64748B]">— 0.0</span>
                      )}
                    </td>
                    <td className="py-3.5 px-3">
                      <MiniSparkline
                        values={kw.trend}
                        color={delta !== null && delta < 0 ? '#EF4444' : '#10B981'}
                        invert
                      />
                    </td>
                    <td className="py-3.5 px-3">
                      <p
                        className={`font-bold ${
                          kw.frequency === 'paused'
                            ? 'text-[#64748B]'
                            : 'text-[#0E7A6E] dark:text-[#2DD4BF]'
                        }`}
                      >
                        {freqLabel(kw.frequency, kw.customDays)}
                      </p>
                      {kw.frequency !== 'paused' && (
                        <p className="text-[10px] text-[#64748B]">Prochain : {kw.nextScanLabel}</p>
                      )}
                    </td>
                    <td className="py-3.5 pr-5 pl-3">
                      <div className="flex items-center justify-end gap-1.5 relative">
                        {/* Gérer Popover */}
                        <div className="relative" ref={isMenuOpen ? menuRef : undefined}>
                          <button
                            type="button"
                            onClick={() => {
                              setMenuOpenId(isMenuOpen ? null : kw.id);
                              setMenuSub('main');
                            }}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-colors ${
                              isMenuOpen
                                ? 'bg-[#14213D] text-white border-[#14213D]'
                                : 'border-[#E5EAF1] dark:border-white/15 text-[#14213D] dark:text-white hover:border-[#16B8A6]'
                            }`}
                          >
                            <SlidersHorizontal className="h-3 w-3" />
                            <span>Gérer</span>
                            <ChevronDown className="h-3 w-3" />
                          </button>

                          {isMenuOpen && (
                            <div className="absolute right-0 top-full mt-1.5 z-40 w-60 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0F1B33] p-1.5 shadow-2xl text-left">
                              {menuSub === 'main' && (
                                <div className="space-y-0.5">
                                  <button
                                    type="button"
                                    onClick={() => openGridEditor(kw)}
                                    className="w-full flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-white hover:bg-[#F7F9FC] dark:hover:bg-white/10"
                                  >
                                    <span className="inline-flex items-center gap-2">
                                      <Grid className="h-3.5 w-3.5 text-[#0E7A6E]" />
                                      Modifier la carte
                                    </span>
                                    <span className="text-[10px] text-[#64748B]">
                                      {kw.rings}a · {formatSpacing(kw.spacingKm)}
                                    </span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setMenuSub('freq')}
                                    className="w-full flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-white hover:bg-[#F7F9FC] dark:hover:bg-white/10"
                                  >
                                    <span className="inline-flex items-center gap-2">
                                      <Clock className="h-3.5 w-3.5 text-[#0E7A6E]" />
                                      Fréquence de suivi
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-[10px] text-[#64748B]">
                                      {freqLabel(kw.frequency, kw.customDays)}
                                      <ChevronRight className="h-3 w-3" />
                                    </span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setMenuSub('hour')}
                                    className="w-full flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-white hover:bg-[#F7F9FC] dark:hover:bg-white/10"
                                  >
                                    <span className="inline-flex items-center gap-2">
                                      <Clock className="h-3.5 w-3.5 text-[#64748B]" />
                                      Heure de scan
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-[10px] text-[#64748B]">
                                      {kw.scanHour}
                                      <ChevronRight className="h-3 w-3" />
                                    </span>
                                  </button>
                                  <div className="my-1 border-t border-[#E5EAF1] dark:border-white/10" />
                                  <button
                                    type="button"
                                    onClick={() => deleteKeyword(kw.id)}
                                    className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    <span>Supprimer le mot-clé</span>
                                  </button>
                                </div>
                              )}

                              {menuSub === 'freq' && (
                                <div className="space-y-1 p-1">
                                  <button
                                    type="button"
                                    onClick={() => setMenuSub('main')}
                                    className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] px-2 pb-1 hover:text-[#14213D]"
                                  >
                                    ← Fréquence de scan
                                  </button>
                                  {(
                                    [
                                      { id: 'daily', title: 'Quotidien', sub: 'toutes les 24h' },
                                      { id: 'weekly', title: 'Hebdomadaire', sub: 'tous les 7 jours' },
                                      { id: 'biweekly', title: 'Bimensuel', sub: 'tous les 14 jours' },
                                      { id: 'monthly', title: 'Mensuel', sub: 'tous les 30 jours' },
                                    ] as const
                                  ).map((opt) => (
                                    <button
                                      key={opt.id}
                                      type="button"
                                      onClick={() => updateFreq(kw.id, opt.id)}
                                      className={`w-full flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs ${
                                        kw.frequency === opt.id
                                          ? 'bg-[#ECFDF5] dark:bg-[#072220] text-[#0E7A6E] font-bold'
                                          : 'hover:bg-[#F7F9FC] dark:hover:bg-white/10 text-[#14213D] dark:text-white'
                                      }`}
                                    >
                                      <span className={`h-3 w-3 rounded-full border-2 ${kw.frequency === opt.id ? 'border-[#0E7A6E] bg-[#0E7A6E]' : 'border-slate-300'}`} />
                                      <span>{opt.title}</span>
                                      <span className="text-[10px] text-[#64748B]">· {opt.sub}</span>
                                    </button>
                                  ))}
                                  <div className="flex items-center gap-1.5 px-2.5 py-1.5">
                                    <span className="text-[11px] text-[#64748B]">Tous les</span>
                                    <input
                                      type="number"
                                      min={2}
                                      max={60}
                                      value={customDaysInput}
                                      onChange={(e) => setCustomDaysInput(Math.max(2, Number(e.target.value) || 5))}
                                      className="w-12 rounded border border-[#E5EAF1] dark:border-white/20 bg-white dark:bg-[#0B1426] px-1.5 py-0.5 text-xs text-center"
                                    />
                                    <span className="text-[11px] text-[#64748B]">j</span>
                                    <button
                                      type="button"
                                      onClick={() => updateFreq(kw.id, 'custom', customDaysInput)}
                                      className="ml-auto rounded bg-[#0E7A6E] px-2 py-0.5 text-[10px] font-bold text-white"
                                    >
                                      OK
                                    </button>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => updateFreq(kw.id, 'paused')}
                                    className={`w-full flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs ${
                                      kw.frequency === 'paused'
                                        ? 'bg-slate-100 dark:bg-white/10 font-bold text-[#14213D] dark:text-white'
                                        : 'hover:bg-[#F7F9FC] dark:hover:bg-white/10 text-[#64748B]'
                                    }`}
                                  >
                                    <span className={`h-3 w-3 rounded-full border-2 ${kw.frequency === 'paused' ? 'border-[#0E7A6E] bg-[#0E7A6E]' : 'border-slate-300'}`} />
                                    <span>En pause · suivi désactivé</span>
                                  </button>
                                </div>
                              )}

                              {menuSub === 'hour' && (
                                <div className="space-y-0.5 p-1">
                                  <button
                                    type="button"
                                    onClick={() => setMenuSub('main')}
                                    className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] px-2 pb-1 hover:text-[#14213D]"
                                  >
                                    ← Heure de scan
                                  </button>
                                  {['Auto', '07:00', '09:30', '12:00', '15:30', '19:00'].map((hr) => (
                                    <button
                                      key={hr}
                                      type="button"
                                      onClick={() => updateHour(kw.id, hr)}
                                      className={`w-full text-left rounded-lg px-2.5 py-1.5 text-xs ${
                                        kw.scanHour === hr
                                          ? 'bg-[#ECFDF5] dark:bg-[#072220] text-[#0E7A6E] font-bold'
                                          : 'hover:bg-[#F7F9FC] dark:hover:bg-white/10 text-[#14213D] dark:text-white'
                                      }`}
                                    >
                                      {hr}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            if (onOpenMapWithKeyword) {
                              onOpenMapWithKeyword(kw.keyword, kw.rings, kw.spacingKm);
                            } else {
                              onNavigateTab('geogrid');
                            }
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-white/15 px-2.5 py-1.5 text-[11px] font-bold text-[#14213D] dark:text-white hover:border-[#16B8A6]"
                        >
                          <ExternalLink className="h-3 w-3 text-[#64748B]" />
                          <span>Ouvrir la carte</span>
                        </button>

                        <button
                          type="button"
                          disabled={isScanning}
                          onClick={() => handleRefreshOne(kw)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#0E7A6E] hover:bg-[#0b665c] px-2.5 py-1.5 text-[11px] font-bold text-white disabled:opacity-60"
                        >
                          {kw.avgRank === null ? (
                            <Play className="h-3 w-3" />
                          ) : (
                            <RefreshCw className={`h-3 w-3 ${isScanning ? 'animate-spin' : ''}`} />
                          )}
                          <span className="font-mono-data">{cost}</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom 2-column strip: Prochaines actions & Activité des concurrents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
              Prochaines actions
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab('audit')}
              className="text-xs font-bold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
            >
              Voir plus →
            </button>
          </div>
          <div className="space-y-2">
            {[
              { title: 'Catégorie principale GBP', tag: 'IMPACT ÉLEVÉ' },
              { title: 'Mots-clés dans le titre GBP', tag: 'IMPACT ÉLEVÉ' },
              { title: 'Activer HTTPS sur le site lié', tag: 'IMPACT ÉLEVÉ' },
            ].map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => onNavigateTab('audit')}
                className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/[0.03] px-4 py-3 flex items-center justify-between gap-2 text-left hover:border-[#16B8A6] transition-colors"
              >
                <span className="text-xs font-bold text-[#14213D] dark:text-white">{item.title}</span>
                <span className="text-[10px] font-extrabold tracking-wide text-rose-500 shrink-0">
                  {item.tag} →
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
              Activité des concurrents{' '}
              <span className="font-normal text-xs text-[#64748B]">· 6 événements</span>
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab('competitors')}
              className="text-xs font-bold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
            >
              Voir plus →
            </button>
          </div>
          <div className="space-y-2 tabular-nums">
            {[you, ...competitors.slice(0, 2)].map((comp) => (
              <button
                key={comp.id}
                type="button"
                onClick={() => onNavigateTab('competitors')}
                className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/[0.03] px-4 py-2.5 flex items-center justify-between gap-3 text-left hover:border-[#16B8A6] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="h-8 w-8 rounded-lg bg-[#14213D] dark:bg-white/10 text-white font-display text-xs font-bold flex items-center justify-center shrink-0">
                    {comp.name.charAt(0)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#14213D] dark:text-white truncate flex items-center gap-1.5">
                      <span>{comp.name}</span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                          comp.isYou
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-slate-200/80 dark:bg-white/10 text-[#64748B]'
                        }`}
                      >
                        {comp.isYou ? 'VOUS' : 'DÉTECTÉ'}
                      </span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-[11px] shrink-0">
                  <div className="text-right">
                    <p className="text-[9px] text-[#64748B] uppercase">Position</p>
                    <p className="font-mono-data font-bold text-[#14213D] dark:text-white">#{comp.avgRank.toFixed(1)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-[#64748B] uppercase">Avis</p>
                    <p className="font-mono-data font-bold text-[#14213D] dark:text-white">{comp.reviews}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-[#64748B] uppercase">Note</p>
                    <p className="font-mono-data font-bold text-[#14213D] dark:text-white">{comp.rating.toFixed(1)}★</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Grid Configuration Modal */}
      {editingGridKw && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1426]/65 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#14213D] dark:text-white">
                  Modifier la configuration de la grille
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">« {editingGridKw.keyword} »</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingGridKw(null)}
                className="h-8 w-8 rounded-lg border border-[#E5EAF1] dark:border-white/15 flex items-center justify-center text-[#64748B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-[#14213D] dark:text-white">Espacement des points</span>
                  <span className="text-[#0E7A6E] font-mono-data">{formatSpacing(SPACING_STEPS[draftSpacingIdx])}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={SPACING_STEPS.length - 1}
                  value={draftSpacingIdx}
                  onChange={(e) => setDraftSpacingIdx(Number(e.target.value))}
                  className="w-full accent-[#0E7A6E]"
                />
                <div className="flex justify-between text-[10px] text-[#64748B] mt-1">
                  <span>100m</span>
                  <span>30km</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-[#14213D] dark:text-white">Nombre d’anneaux</span>
                  <span className="text-[#0E7A6E] font-mono-data">{draftRings} anneaux</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={10}
                  value={draftRings}
                  onChange={(e) => setDraftRings(Number(e.target.value))}
                  className="w-full accent-[#0E7A6E]"
                />
                <div className="flex justify-between text-[10px] text-[#64748B] mt-1">
                  <span>2 anneaux (25 pts)</span>
                  <span>10 anneaux</span>
                </div>
              </div>

              <div className="rounded-xl bg-[#ECFDF5] dark:bg-[#072220] border border-[#16B8A6]/30 px-4 py-3 flex items-center justify-between text-xs">
                <span className="font-semibold text-[#065F46] dark:text-teal-200">
                  {gridPointCount(draftRings)} points de scan
                </span>
                <span className="font-mono-data font-extrabold text-[#0E7A6E] dark:text-[#2DD4BF]">
                  {gridCreditCost(draftRings)} crédits
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingGridKw(null)}
                className="rounded-xl border border-[#E5EAF1] dark:border-white/15 px-4 py-2 text-xs font-semibold text-[#64748B]"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={saveGridEditor}
                className="rounded-xl bg-[#0E7A6E] px-4 py-2 text-xs font-bold text-white hover:bg-[#0b665c]"
              >
                Enregistrer la grille
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
