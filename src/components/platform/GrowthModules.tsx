import { useMemo, useState } from 'react';
import {
  Star,
  Calendar,
  TrendingUp,
  CheckCircle2,
  Send,
  Plus,
  Image as ImageIcon,
  Clock,
  Sparkles,
  MessageSquare,
  Copy,
  Check,
  Mail,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  buildHistorySeries,
  buildYouAndCompetitors,
} from './localSeoIntelligenceData';
import { CompetitorsIntelligenceView } from './CompetitorsIntelligenceView';

interface ActionProps {
  lang: Lang;
  businessName: string;
  onAction: (label: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

type StatsTab = 'avis' | 'photos' | 'posts' | 'historique' | 'comparer';

function HistoryChart({
  title,
  dates,
  values,
  color,
  unit = '',
  invertY = false,
}: {
  title: string;
  dates: string[];
  values: number[];
  color: string;
  unit?: string;
  invertY?: boolean;
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(0.1, max - min);

  const coords = values.map((v, i) => {
    const x = 36 + (i / Math.max(1, values.length - 1)) * 310;
    const norm = (v - min) / span;
    const y = invertY ? 18 + norm * 106 : 124 - norm * 106;
    return { x, y, v, d: dates[i] };
  });

  const polyline = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const active = hoverIdx !== null ? coords[hoverIdx] : null;

  return (
    <div className="relative rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4">
      <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-2">{title}</p>
      <svg viewBox="0 0 364 148" className="w-full h-36 overflow-visible">
        {[18, 71, 124].map((y, idx) => {
          const val = invertY ? min + (idx / 2) * span : max - (idx / 2) * span;
          return (
            <g key={y}>
              <line x1="36" y1={y} x2="346" y2={y} stroke="#E5EAF1" strokeDasharray="3 3" />
              <text x="4" y={y + 3} fontSize="9" fill="#94A3B8" fontFamily="monospace">
                {val >= 100 ? Math.round(val) : val.toFixed(1).replace(/\.0$/, '')}
              </text>
            </g>
          );
        })}
        <polyline points={polyline} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        {coords.map((c, idx) => (
          <g key={c.d} onMouseEnter={() => setHoverIdx(idx)} onMouseLeave={() => setHoverIdx(null)} className="cursor-pointer">
            <circle cx={c.x} cy={c.y} r="10" fill="transparent" />
            <circle cx={c.x} cy={c.y} r={hoverIdx === idx ? 4.5 : 2.5} fill={color} stroke="#FFFFFF" strokeWidth="1.2" />
          </g>
        ))}
        <text x="36" y="142" fontSize="9" fill="#94A3B8">{dates[0]}</text>
        <text x="191" y="142" fontSize="9" fill="#94A3B8" textAnchor="middle">{dates[Math.floor(dates.length / 2)]}</text>
        <text x="346" y="142" fontSize="9" fill="#94A3B8" textAnchor="end">{dates[dates.length - 1]}</text>
      </svg>

      {active && (
        <div
          className="pointer-events-none absolute top-9 right-4 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0F1B33] px-2.5 py-1.5 shadow-lg text-[11px]"
        >
          <p className="font-bold text-[#14213D] dark:text-white">{active.d}</p>
          <p className="font-mono-data font-bold" style={{ color }}>
            {active.v}{unit}
          </p>
        </div>
      )}
    </div>
  );
}

/* ── 1. STATS & BENCHMARK (5 TABS: Avis, Photos, Posts, Historique, Comparer concurrents) ── */
export function StatsView({ lang, businessName, onAction }: ActionProps) {
  const [tab, setTab] = useState<StatsTab>('avis');
  const [histPeriod, setHistPeriod] = useState<'Tout' | '90j' | '30j' | '7j'>('Tout');
  const [photoAnalyzed, setPhotoAnalyzed] = useState(false);

  const { you, competitors } = useMemo(
    () => buildYouAndCompetitors(businessName, 'Paris, FR', 'services locaux'),
    [businessName],
  );
  const fullHistory = useMemo(() => buildHistorySeries(), []);
  const history = useMemo(() => {
    if (histPeriod === '7j') return fullHistory.slice(-4);
    if (histPeriod === '30j') return fullHistory.slice(-6);
    if (histPeriod === '90j') return fullHistory.slice(-9);
    return fullHistory;
  }, [fullHistory, histPeriod]);

  const dates = history.map((h) => h.date);
  const starBars = [
    { label: '5★', count: 6, pct: 22, color: 'bg-emerald-500' },
    { label: '4★', count: 5, pct: 19, color: 'bg-lime-500' },
    { label: '3★', count: 6, pct: 22, color: 'bg-amber-400' },
    { label: '2★', count: 5, pct: 19, color: 'bg-orange-500' },
    { label: '1★', count: 5, pct: 19, color: 'bg-rose-500' },
  ];

  return (
    <div className="space-y-5">
      {/* Sub-navigation 5 tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] p-1 gap-1 text-xs font-bold">
          {(
            [
              { id: 'avis', label: 'Avis' },
              { id: 'photos', label: 'Photos' },
              { id: 'posts', label: 'Posts' },
              { id: 'historique', label: 'Historique' },
              { id: 'comparer', label: 'Comparer concurrents' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-lg px-3.5 py-1.5 transition-colors ${
                tab === t.id
                  ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                  : 'text-[#64748B] hover:text-[#14213D] dark:hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onAction('Statistiques locales actualisées', 'SEO')}
          className="text-xs font-bold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
        >
          Actualiser
        </button>
      </div>

      {/* TAB 1: AVIS */}
      {tab === 'avis' && (
        <div className="space-y-4 tabular-nums">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Note sur Google Maps</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-[#14213D] dark:text-white">{you.rating.toFixed(1)}</p>
                <div className="flex items-center gap-0.5 text-amber-400 mt-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className={`h-3.5 w-3.5 ${i <= Math.round(you.rating) ? 'fill-current' : 'text-slate-200'}`} />
                  ))}
                </div>
              </div>
              <div className="text-right text-xs space-y-1 text-[#64748B]">
                <p>Moyenne <strong className="text-[#14213D] dark:text-white ml-2">4.1★</strong></p>
                <p>Meilleur <strong className="text-[#0E7A6E] ml-2">4.8★</strong></p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Total des avis</p>
              <p className="font-display text-3xl font-extrabold text-[#14213D] dark:text-white">
                {you.reviews} <span className="text-xs font-normal text-[#64748B]">avis</span>
              </p>
              <div className="h-2 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                <div className="h-full rounded-full bg-[#0E7A6E]" style={{ width: `${Math.min(100, Math.round((you.reviews / 312) * 100))}%` }} />
              </div>
              <div className="flex justify-between text-[11px] text-[#64748B]">
                <span>Moyenne : 189</span>
                <span>Meilleur : 312</span>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Récents (30j)</p>
              <p className="font-display text-3xl font-extrabold text-amber-500">
                {you.recent30d} <span className="text-xs font-normal text-[#64748B]">avis</span>
              </p>
              <div className="h-2 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: '58%' }} />
              </div>
              <div className="flex justify-between text-[11px] text-[#64748B]">
                <span>Moyenne : 22</span>
                <span>Meilleur : 34</span>
              </div>
            </div>

            {/* Review velocity arc gauge */}
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 flex items-center gap-6">
              <svg viewBox="0 0 110 70" className="w-28 h-20 shrink-0">
                <path d="M 15 58 A 40 40 0 0 1 95 58" fill="none" stroke="#E5EAF1" strokeWidth="10" strokeLinecap="round" />
                <path d="M 15 58 A 40 40 0 0 1 82 28" fill="none" stroke="#10B981" strokeWidth="10" strokeLinecap="round" />
                <text x="55" y="50" textAnchor="middle" className="fill-[#14213D] dark:fill-white font-display font-extrabold text-[18px]">
                  {you.velocityPerDay}
                </text>
                <text x="55" y="63" textAnchor="middle" className="fill-[#64748B] text-[9px]">avis/jour</text>
              </svg>
              <div className="flex-1 space-y-2 text-xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Vélocité des avis</p>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Moyenne</span>
                  <strong className="font-mono-data">0.7/j</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Meilleur</span>
                  <strong className="font-mono-data text-[#0E7A6E]">1.2/j</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Notes récentes (30j) donut + bars */}
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-4">Notes récentes (30j)</p>
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="relative h-24 w-24 shrink-0">
                <svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#10B981" strokeWidth="11" strokeDasharray="52 240" />
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#84CC16" strokeWidth="11" strokeDasharray="46 240" strokeDashoffset="-52" />
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#F59E0B" strokeWidth="11" strokeDasharray="52 240" strokeDashoffset="-98" />
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#F97316" strokeWidth="11" strokeDasharray="46 240" strokeDashoffset="-150" />
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#EF4444" strokeWidth="11" strokeDasharray="44 240" strokeDashoffset="-196" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-lg font-extrabold text-[#14213D] dark:text-white">3.1</span>
                  <span className="text-[9px] text-[#64748B]">★ avg</span>
                </div>
              </div>
              <div className="flex-1 w-full space-y-2 text-xs">
                {starBars.map((sb) => (
                  <div key={sb.label} className="flex items-center gap-3">
                    <span className="w-7 font-bold text-[#14213D] dark:text-white">{sb.label}</span>
                    <div className="flex-1 h-2 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                      <div className={`h-full rounded-full ${sb.color}`} style={{ width: `${sb.pct * 2.2}%` }} />
                    </div>
                    <span className="w-12 text-right font-mono-data text-[#64748B]">{sb.count} · {sb.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3 mini cards: Avis avec photos / Local Guide / Longueur */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Avis avec photos (30j)</p>
              <p className="font-display text-2xl font-extrabold text-blue-600">1<span className="text-sm font-normal text-[#94A3B8]">/27</span></p>
              <div className="h-1.5 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                <div className="h-full bg-blue-500 w-[18%]" />
              </div>
              <p className="text-[11px] text-[#64748B]">Moyenne : 1 · Meilleur : 5</p>
            </div>
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Avis Local Guide (30j)</p>
              <p className="font-display text-2xl font-extrabold text-emerald-600">{you.localGuide30d}<span className="text-sm font-normal text-[#94A3B8]">/27</span></p>
              <div className="h-1.5 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                <div className="h-full bg-purple-500 w-[62%]" />
              </div>
              <p className="text-[11px] text-[#64748B]">Moyenne : 4 · Meilleur : 9</p>
            </div>
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-2 text-xs">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Longueur des avis (30j)</p>
              <div className="flex justify-between"><span>Longs (&gt;250 car.)</span><strong>6</strong></div>
              <div className="flex justify-between"><span>Moyens (80–250)</span><strong>7</strong></div>
              <div className="flex justify-between"><span>Courts (&lt;80)</span><strong>14</strong></div>
            </div>
          </div>

          {/* Comparaison concurrents table */}
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] overflow-x-auto">
            <div className="px-5 py-3.5 border-b border-[#E5EAF1] dark:border-white/10">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Comparaison concurrents</p>
            </div>
            <table className="w-full text-left text-xs min-w-[460px]">
              <thead className="bg-[#F7F9FC] dark:bg-white/[0.03] text-[#64748B]">
                <tr>
                  <th className="py-2.5 px-5 font-semibold">Métrique</th>
                  <th className="py-2.5 px-4 text-right font-semibold">Vous</th>
                  <th className="py-2.5 px-4 text-right font-semibold">Moyenne</th>
                  <th className="py-2.5 px-5 text-right font-semibold">Meilleur</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1] dark:divide-white/10 font-mono-data">
                {[
                  { m: 'Total des avis', y: you.reviews, a: 189, b: 312 },
                  { m: 'Récents (30j)', y: you.recent30d, a: 22, b: 34 },
                  { m: 'Note', y: you.rating.toFixed(1), a: '4.1', b: '4.8' },
                  { m: 'Photos (30j)', y: 1, a: 2, b: 6 },
                  { m: 'Local Guide (30j)', y: you.localGuide30d, a: 4, b: 9 },
                  { m: 'Commentaires longs', y: you.longReviews30d, a: 5, b: 14 },
                  { m: 'Vélocité', y: `${you.velocityPerDay}/j`, a: '0.7/j', b: '1.2/j' },
                ].map((r) => (
                  <tr key={r.m}>
                    <td className="py-3 px-5 font-sans font-semibold text-[#14213D] dark:text-white">{r.m}</td>
                    <td className="py-3 px-4 text-right font-bold text-[#0E7A6E]">{r.y}</td>
                    <td className="py-3 px-4 text-right text-[#64748B]">{r.a}</td>
                    <td className="py-3 px-5 text-right text-[#14213D] dark:text-white">{r.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: PHOTOS */}
      {tab === 'photos' && (
        <div className="space-y-4 tabular-nums">
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-6 space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Photos propriétaire</p>
            <p className="font-display text-3xl font-extrabold text-[#14213D] dark:text-white">
              {you.photos} <span className="text-xs font-normal text-[#64748B]">photos</span>
            </p>
            <div className="h-2.5 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
              <div className="h-full rounded-full bg-[#0E7A6E]" style={{ width: `${Math.round((you.photos / 58) * 100)}%` }} />
            </div>
            <div className="flex justify-between text-xs text-[#64748B]">
              <span>Moyenne : 28 photos</span>
              <span>Meilleur concurrent : 58 photos</span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#16B8A6]/35 bg-[#ECFDF5]/60 dark:bg-[#072220] p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <h3 className="font-display text-base font-extrabold text-[#14213D] dark:text-white flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-[#0E7A6E]" />
                <span>Analyse approfondie des photos</span>
              </h3>
              <p className="text-xs text-[#475569] dark:text-teal-100/80">
                {photoAnalyzed
                  ? 'Diagnostic terminé : ajoutez 8 photos intérieures/équipe géolocalisées pour dépasser la moyenne locale.'
                  : 'Comparez la qualité, les catégories (équipe, façade, réalisations) et la fréquence d’ajout de vos photos face au Top 10.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setPhotoAnalyzed(true);
                onAction('Analyse approfondie des photos terminée', 'SEO');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0E7A6E] hover:bg-[#0b665c] px-4 py-2.5 text-xs font-bold text-white"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{photoAnalyzed ? 'Relancer l’analyse' : 'Analyser mes photos'}</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: POSTS */}
      {tab === 'posts' && (
        <div className="space-y-4 tabular-nums">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              { label: 'Fréquence de publication', val: `${you.postsPerWeek}/sem.` },
              { label: 'Dernier post', val: you.lastPostLabel },
              { label: 'Posts avec image', val: '100%' },
              { label: 'Posts avec bouton d’action', val: '50%' },
            ].map((k) => (
              <div key={k.label} className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">{k.label}</p>
                <p className="mt-1.5 font-display text-2xl font-extrabold text-[#14213D] dark:text-white">{k.val}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] overflow-x-auto">
            <div className="px-5 py-3.5 border-b border-[#E5EAF1] dark:border-white/10">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Comparaison avec vos concurrents</p>
            </div>
            <table className="w-full text-left text-xs min-w-[460px]">
              <thead className="bg-[#F7F9FC] dark:bg-white/[0.03] text-[#64748B]">
                <tr>
                  <th className="py-2.5 px-5 font-semibold">Établissement</th>
                  <th className="py-2.5 px-4 text-right font-semibold">Posts 30j</th>
                  <th className="py-2.5 px-4 text-right font-semibold">Posts/semaine</th>
                  <th className="py-2.5 px-5 text-right font-semibold">Dernier post</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1] dark:divide-white/10">
                {[you, ...competitors.slice(0, 4)].map((c) => (
                  <tr key={c.id} className={c.isYou ? 'bg-[#ECFDF5]/60 dark:bg-[#072220]' : ''}>
                    <td className="py-3 px-5 font-bold text-[#14213D] dark:text-white">
                      {c.name} {c.isYou && <span className="text-[10px] text-[#0E7A6E]">(Vous)</span>}
                    </td>
                    <td className="py-3 px-4 text-right font-mono-data">{c.posts30d}</td>
                    <td className="py-3 px-4 text-right font-mono-data">{c.postsPerWeek.toFixed(1)}</td>
                    <td className="py-3 px-5 text-right text-[#64748B]">{c.lastPostLabel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: HISTORIQUE (10 interactive SVG charts) */}
      {tab === 'historique' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] px-4 py-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 text-[#64748B] font-semibold">
              <Clock className="h-3.5 w-3.5" />
              Période :
            </span>
            <div className="inline-flex gap-1">
              {(['7j', '30j', '90j', 'Tout'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setHistPeriod(p)}
                  className={`rounded-lg px-3 py-1 font-bold ${histPeriod === p ? 'bg-[#0E7A6E] text-white' : 'text-[#64748B]'}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <HistoryChart title="Évolution de la position" dates={dates} values={history.map((h) => h.position)} color="#10B981" invertY />
            <HistoryChart title="Évolution des avis" dates={dates} values={history.map((h) => h.reviews)} color="#10B981" />
            <HistoryChart title="Avis récents (30j)" dates={dates} values={history.map((h) => h.recent30d)} color="#7C3AED" />
            <HistoryChart title="Vélocité des avis" dates={dates} values={history.map((h) => h.velocity)} color="#F97316" unit="/j" />
            <HistoryChart title="Avis avec photos (30j)" dates={dates} values={history.map((h) => h.reviewsWithPhotos)} color="#06B6D4" />
            <HistoryChart title="Note moy. récente (30j)" dates={dates} values={history.map((h) => h.recentRating)} color="#EC4899" unit="★" />
            <HistoryChart title="Évolution de la note" dates={dates} values={history.map((h) => h.rating)} color="#F59E0B" unit="★" />
            <HistoryChart title="Avis Local Guide (30j)" dates={dates} values={history.map((h) => h.localGuide30d)} color="#10B981" />
            <HistoryChart title="Photos propriétaire" dates={dates} values={history.map((h) => h.ownerPhotos)} color="#3B82F6" />
            <HistoryChart title="Posts (30 derniers jours)" dates={dates} values={history.map((h) => h.posts30d)} color="#0E7A6E" />
          </div>
        </div>
      )}

      {/* TAB 5: COMPARER CONCURRENTS (direct VS view) */}
      {tab === 'comparer' && (
        <CompetitorsIntelligenceView
          lang={lang}
          businessName={businessName}
          initialMode="vs"
          onAction={onAction}
        />
      )}
    </div>
  );
}

/* ── 2. POSTS CALENDAR ──────────────────────────────────────────────────── */
export function PostsCalendarView({ lang, businessName, onAction }: ActionProps) {
  const [title, setTitle] = useState('');
  const [selectedDay, setSelectedDay] = useState(19);
  const [posts, setPosts] = useState<Array<{ day: number; label: string; type: string }>>([
    { day: 4, label: lang === 'fr' ? 'Nouveauté' : 'New', type: 'Update' },
    { day: 9, label: lang === 'fr' ? 'Offre -15%' : 'Offer', type: 'Offer' },
    { day: 14, label: lang === 'fr' ? 'Événement' : 'Event', type: 'Event' },
    { day: 19, label: lang === 'fr' ? 'Coulisses' : 'Studio', type: 'Photo' },
    { day: 25, label: lang === 'fr' ? 'Conseils' : 'Tips', type: 'Guide' },
  ]);

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setPosts((prev) => [...prev, { day: selectedDay, label: title.trim(), type: 'Post' }]);
    onAction(
      lang === 'fr'
        ? `Post Google planifié le ${selectedDay} pour ${businessName}`
        : `Google post scheduled for day ${selectedDay} (${businessName})`,
      'Posts',
    );
    setTitle('');
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      <div className="xl:col-span-8 rounded-2xl border border-[#E5EAF1] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#16B8A6]" />
            <h2 className="font-display text-base font-bold text-[#14213D]">
              {lang === 'fr' ? 'Calendrier des publications Google' : 'Google Posts Calendar'}
            </h2>
          </div>
          <span className="font-mono-data text-xs font-semibold text-[#0E7A6E]">
            {posts.length} {lang === 'fr' ? 'posts planifiés' : 'scheduled'}
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-[#64748B] mb-2">
          {(lang === 'fr' ? ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']).map((d) => (
            <div key={d} className="py-1">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: 30 }).map((_, idx) => {
            const day = idx + 1;
            const dayPosts = posts.filter((p) => p.day === day);
            const active = selectedDay === day;
            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`min-h-[62px] rounded-lg border p-1.5 text-left transition-colors flex flex-col justify-between ${
                  active ? 'border-[#16B8A6] bg-[#F0FDFA]' : 'border-[#E5EAF1] hover:bg-[#F7F9FC]'
                }`}
              >
                <span className="font-mono-data text-[11px] font-semibold text-[#14213D]">{day}</span>
                {dayPosts.length > 0 && (
                  <span className="block truncate rounded px-1.5 py-0.5 text-[10px] font-semibold bg-emerald-500/18 text-emerald-700 dark:text-emerald-300">
                    {dayPosts[dayPosts.length - 1].label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSchedule} className="xl:col-span-4 rounded-2xl border border-[#E5EAF1] bg-white p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <h3 className="font-display text-base font-bold text-[#14213D]">
            {lang === 'fr' ? `Planifier un post (jour ${selectedDay})` : `Schedule post (day ${selectedDay})`}
          </h3>
          <p className="text-xs text-[#64748B]">
            {lang === 'fr'
              ? 'Publiez des actualités, offres et événements optimisés pour votre fiche Google.'
              : 'Draft updates, offers, and events ready for your Google Business Profile.'}
          </p>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={lang === 'fr' ? 'Titre court de la publication...' : 'Short post headline...'}
            className="w-full rounded-lg border border-[#E5EAF1] bg-[#F7F9FC] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#16B8A6]"
          />
        </div>
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#052E16] hover:bg-emerald-400 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>{lang === 'fr' ? 'Planifier & valider' : 'Schedule & Validate'}</span>
        </button>
      </form>
    </div>
  );
}

/* ── 3. REVIEWS INBOX ───────────────────────────────────────────────────── */
const REVIEW_LINK_KEY = 'localboost_google_review_link_v1';
const NATIVE_SMS_LOG_KEY = 'localboost_native_sms_log_v1';

interface NativeSmsLogEntry {
  id: string;
  name: string;
  phone: string;
  sentAt: string;
}

function readReviewLink(): string {
  try {
    return window.localStorage.getItem(REVIEW_LINK_KEY) || '';
  } catch {
    return '';
  }
}

function readNativeSmsLog(): NativeSmsLogEntry[] {
  try {
    const raw = window.localStorage.getItem(NATIVE_SMS_LOG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as NativeSmsLogEntry[]) : [];
  } catch {
    return [];
  }
}

function cleanSmsPhone(raw: string): string {
  return raw.replace(/[^\d+]/g, '');
}

export function ReviewsInboxView({ lang, businessName, onAction }: ActionProps) {
  const isFr = lang === 'fr';
  const isEs = lang === 'es';
  const tr = (fr: string, en: string, es: string) => (isFr ? fr : isEs ? es : en);

  const [autoReply, setAutoReply] = useState(true);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [reviewLink, setReviewLink] = useState<string>(() =>
    typeof window === 'undefined' ? '' : readReviewLink(),
  );
  const [smsCopied, setSmsCopied] = useState(false);
  const [smsLog, setSmsLog] = useState<NativeSmsLogEntry[]>(() =>
    typeof window === 'undefined' ? [] : readNativeSmsLog(),
  );
  const [customMessage, setCustomMessage] = useState('');

  const [reviews, setReviews] = useState([
    {
      id: 'r1',
      author: 'Marie L.',
      stars: 5,
      text: lang === 'fr' ? 'Super accueil et service impeccable, je recommande !' : 'Warm welcome and spotless service, highly recommend!',
      reply: lang === 'fr' ? `Merci beaucoup Marie ! Toute l’équipe de ${businessName} vous remercie.` : `Thank you Marie! The ${businessName} team appreciates your visit.`,
      sent: true,
    },
    {
      id: 'r2',
      author: 'Thomas R.',
      stars: 4,
      text: lang === 'fr' ? 'Très bien, un peu d’attente ce midi mais qualité au rendez-vous.' : 'Great quality, slight wait at lunch but worth it.',
      reply: lang === 'fr' ? 'Merci Thomas pour votre retour, nous renforçons l’équipe aux heures de pointe.' : 'Thank you Thomas, we are expanding midday staffing to reduce wait times.',
      sent: false,
    },
    {
      id: 'r3',
      author: 'Sophie M.',
      stars: 5,
      text: lang === 'fr' ? 'Une adresse qu’on recommande les yeux fermés.' : 'Our go-to spot in the neighborhood.',
      reply: lang === 'fr' ? 'Merci Sophie ! À très bientôt.' : 'Thank you Sophie! See you soon.',
      sent: false,
    },
  ]);

  const defaultInviteMessage = useMemo(() => {
    const firstName = customerName.trim().split(/\s+/)[0] || '';
    const linkText = reviewLink.trim() || tr('[VOTRE LIEN AVIS GOOGLE]', '[YOUR GOOGLE REVIEW LINK]', '[TU ENLACE DE RESEÑA GOOGLE]');
    return tr(
      `Bonjour${firstName ? ` ${firstName}` : ''}, merci d’avoir fait confiance à ${businessName} ! Votre avis nous aide énormément. Vous pouvez le partager directement sur Google ici : ${linkText}`,
      `Hi${firstName ? ` ${firstName}` : ''}, thank you for choosing ${businessName}! Your feedback means a lot. Feel free to leave us a Google review here: ${linkText}`,
      `Hola${firstName ? ` ${firstName}` : ''}, ¡gracias por confiar en ${businessName}! Puedes dejar tu reseña en Google directamente aquí: ${linkText}`,
    );
  }, [customerName, reviewLink, businessName, isFr, isEs]);

  const activeMessage = customMessage.trim() ? customMessage : defaultInviteMessage;
  const cleanedPhone = cleanSmsPhone(customerPhone);
  const smsHref = cleanedPhone ? `sms:${cleanedPhone}?body=${encodeURIComponent(activeMessage)}` : '';
  const mailHref = customerEmail.trim()
    ? `mailto:${encodeURIComponent(customerEmail.trim())}?subject=${encodeURIComponent(
        tr(`Merci de votre visite — ${businessName}`, `Thank you — ${businessName}`, `Gracias — ${businessName}`),
      )}&body=${encodeURIComponent(activeMessage)}`
    : '';

  const saveReviewLink = (value: string) => {
    setReviewLink(value);
    try {
      window.localStorage.setItem(REVIEW_LINK_KEY, value);
    } catch {
      // ignore storage errors
    }
  };

  const recordNativeInvite = (channel: 'SMS' | 'E-mail') => {
    const labelName = customerName.trim() || customerPhone.trim() || customerEmail.trim() || tr('Client', 'Customer', 'Cliente');
    const entry: NativeSmsLogEntry = {
      id: `nsms-${Date.now()}`,
      name: labelName,
      phone: customerPhone.trim() || customerEmail.trim() || '—',
      sentAt: new Date().toISOString(),
    };
    const next = [entry, ...smsLog].slice(0, 8);
    setSmsLog(next);
    try {
      window.localStorage.setItem(NATIVE_SMS_LOG_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    onAction(
      tr(`Demande d’avis ${channel} (1 clic) ouverte pour ${labelName}`, `1-click ${channel} review request opened for ${labelName}`, `Solicitud de reseña ${channel} abierta para ${labelName}`),
      'SEO',
    );
  };

  const handleCopyInvite = () => {
    navigator.clipboard?.writeText(activeMessage).catch(() => {});
    setSmsCopied(true);
    window.setTimeout(() => setSmsCopied(false), 1800);
  };

  const sendReply = (id: string, author: string) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, sent: true } : r)));
    onAction(lang === 'fr' ? `Réponse envoyée à l’avis de ${author}` : `Reply sent to ${author}`, 'SEO');
  };

  return (
    <div className="space-y-4">
      {/* 1-click Native SMS Review Request Launcher (0 € / no Twilio / no A2P 10DLC) */}
      <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-gradient-to-br from-emerald-50/80 via-white to-white dark:from-emerald-950/30 dark:via-slate-900 dark:to-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 dark:border-emerald-800 bg-emerald-100/80 dark:bg-emerald-950/60 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
              <MessageSquare className="h-3 w-3" />
              <span>{tr('0 € · Sans Twilio ni A2P 10DLC', 'Free · No Twilio or 10DLC needed', 'Gratis · Sin Twilio')}</span>
            </div>
            <h2 className="mt-1.5 font-display text-base sm:text-lg font-bold text-[#14213D] dark:text-white">
              {tr('Demander un avis par SMS natif (1 clic)', 'Request a review via native SMS (1-click)', 'Solicitar reseña por SMS nativo (1 clic)')}
            </h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              {tr(
                'Ouvre directement l’app SMS de votre téléphone avec le message prêt à envoyer (lien direct Google, sans filtrage d’avis).',
                'Opens your phone’s native SMS app with a ready-to-send Google review invite (no review gating).',
                'Abre la app SMS nativa de tu teléfono con el mensaje listo para enviar.',
              )}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              {tr('Nom du client', 'Customer name', 'Nombre del cliente')}
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Ex. Sophie Martin"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-[#14213D] dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              {tr('Téléphone (US / FR / Intl)', 'Phone (US / Intl)', 'Teléfono')}
            </label>
            <input
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="+1 512 555 0148"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-[#14213D] dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              {tr('E-mail client (optionnel)', 'Customer email (optional)', 'Correo (opcional)')}
            </label>
            <input
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="client@exemple.com"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-[#14213D] dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
            {tr('Lien direct d’avis Google (sauvegardé automatiquement)', 'Direct Google review link (saved automatically)', 'Enlace directo de reseña Google')}
          </label>
          <input
            type="url"
            value={reviewLink}
            onChange={(e) => saveReviewLink(e.target.value)}
            placeholder="https://g.page/r/VOTRE-LIEN/review"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-[#14213D] dark:text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between gap-2">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              {tr('Message prêt à envoyer', 'Ready-to-send message', 'Mensaje listo para enviar')}
            </label>
            {customMessage.trim() && (
              <button
                type="button"
                onClick={() => setCustomMessage('')}
                className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                {tr('Réinitialiser le modèle', 'Reset template', 'Restablecer')}
              </button>
            )}
          </div>
          <textarea
            rows={2}
            value={activeMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-[#14213D] dark:text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {smsHref ? (
            <a
              href={smsHref}
              onClick={() => recordNativeInvite('SMS')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>{tr('Envoyer par SMS natif (1 clic)', 'Send via native SMS (1-click)', 'Enviar por SMS nativo (1 clic)')}</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600/50 px-4 py-2 text-xs font-semibold text-white cursor-not-allowed"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>{tr('Saisir un téléphone pour envoyer par SMS', 'Enter a phone number to send SMS', 'Introduce un teléfono')}</span>
            </button>
          )}

          {mailHref && (
            <a
              href={mailHref}
              onClick={() => recordNativeInvite('E-mail')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-slate-50 dark:hover:bg-slate-700"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{tr('Ouvrir E-mail (1 clic)', 'Open Email (1-click)', 'Abrir Correo')}</span>
            </a>
          )}

          <button
            type="button"
            onClick={handleCopyInvite}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
          >
            {smsCopied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{smsCopied ? tr('Message copié', 'Copied', 'Copiado') : tr('Copier le message', 'Copy message', 'Copiar mensaje')}</span>
          </button>
        </div>

        {smsLog.length > 0 && (
          <div className="border-t border-emerald-200/70 dark:border-emerald-900/60 pt-3">
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {tr('Derniers envois rapides ouverts', 'Recent quick invites opened', 'Últimas invitaciones abiertas')}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {smsLog.map((entry) => (
                <span
                  key={entry.id}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2 py-0.5 text-[11px] text-slate-700 dark:text-slate-300"
                >
                  <span className="font-semibold">{entry.name}</span>
                  <span className="text-slate-400">·</span>
                  <span>{entry.phone}</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
            {lang === 'fr' ? 'Boîte de réception des avis' : 'Customer Reviews Inbox'}
          </h2>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            {lang === 'fr' ? 'Validez vos réponses avant envoi ou activez le mode automatique.' : 'Approve drafted replies or enable auto-reply.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setAutoReply((v) => !v);
            onAction(lang === 'fr' ? `Réponse auto avis : ${!autoReply ? 'activée' : 'désactivée'}` : `Auto-reply ${!autoReply ? 'enabled' : 'paused'}`, 'Plateforme');
          }}
          className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
            autoReply
              ? 'border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
              : 'border-[#E5EAF1] dark:border-slate-700 bg-[#F7F9FC] dark:bg-slate-800 text-[#475569] dark:text-slate-300'
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>{lang === 'fr' ? `Réponse auto : ${autoReply ? 'ON' : 'OFF'}` : `Auto-reply: ${autoReply ? 'ON' : 'OFF'}`}</span>
        </button>
      </div>

      <div className="space-y-3">
        {reviews.map((rev) => (
          <div key={rev.id} className="rounded-2xl border border-[#E5EAF1] bg-white p-5 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-sm text-[#14213D]">{rev.author}</p>
                <div className="mt-0.5 flex items-center gap-0.5 text-[#F4B942]">
                  {Array.from({ length: rev.stars }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
              {rev.sent ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {lang === 'fr' ? 'Répondu' : 'Replied'}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => sendReply(rev.id, rev.author)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-[#052E16] hover:bg-emerald-400"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{lang === 'fr' ? 'Envoyer la réponse' : 'Send reply'}</span>
                </button>
              )}
            </div>
            <p className="text-sm text-[#334155]">{rev.text}</p>
            <div className="rounded-lg border border-[#E5EAF1] bg-[#F7F9FC] px-3.5 py-2.5 text-xs text-[#475569]">
              <strong className="text-[#14213D]">{lang === 'fr' ? 'Réponse : ' : 'Reply: '}</strong>
              {rev.reply}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── 4. COMPETITORS TRACKING (delegates to full weekly intelligence + VS view) ── */
export function CompetitorsView({ lang, businessName, onAction }: ActionProps) {
  return (
    <CompetitorsIntelligenceView
      lang={lang}
      businessName={businessName}
      onAction={onAction}
    />
  );
}

export { TrendingUp };
