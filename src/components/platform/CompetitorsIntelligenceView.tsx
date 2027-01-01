import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Star,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  buildYouAndCompetitors,
  type CompetitorEvent,
  type CompetitorProfile,
} from './localSeoIntelligenceData';
import { CompetitorAvatar } from './CompetitorAvatar';

interface CompetitorsIntelligenceViewProps {
  lang: Lang;
  businessName: string;
  city?: string;
  primaryKeyword?: string;
  initialMode?: 'feed' | 'vs';
  onAction?: (label: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

type EventFilter = 'all' | 'reviews' | 'photos' | 'posts' | 'services' | 'attributes' | 'hours' | 'category' | 'rating';
type VsTab = 'overview' | 'rankings' | 'reviews' | 'photos' | 'attributes';

function MiniTrend({ values, positive }: { values: number[]; positive: boolean }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(0.2, max - min);
  const pts = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * 68;
      const y = 3 + ((v - min) / span) * 16;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  return (
    <svg viewBox="0 0 68 22" className="w-16 h-5 shrink-0">
      <polyline
        points={pts}
        fill="none"
        stroke={positive ? '#10B981' : '#EF4444'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EventTimelineList({ events }: { events: CompetitorEvent[] }) {
  if (events.length === 0) {
    return <p className="text-xs text-[#94A3B8] py-2">Aucun événement sur cette période.</p>;
  }
  return (
    <div className="space-y-2.5">
      {events.map((ev) => (
        <div key={ev.id} className="space-y-1.5">
          <div className="flex items-start justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold ${
                  ev.type === 'reviews'
                    ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300'
                    : ev.type === 'position'
                    ? ev.positive
                      ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300'
                      : 'bg-rose-50 text-rose-500 dark:bg-rose-500/20 dark:text-rose-300'
                    : 'bg-slate-100 text-[#64748B] dark:bg-white/10 dark:text-slate-300'
                }`}
              >
                {ev.type === 'reviews' ? '★' : ev.type === 'position' ? (ev.positive ? '↗' : '↘') : '⇄'}
              </span>
              <span className="font-bold text-[#14213D] dark:text-white truncate">{ev.title}</span>
              <span className="rounded bg-[#F1F5F9] dark:bg-white/10 px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#64748B] dark:text-slate-300 shrink-0">
                {ev.type}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0 font-mono-data text-[11px]">
              {ev.delta && (
                <span className={ev.positive ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-rose-500 dark:text-rose-400 font-bold'}>
                  {ev.delta}
                </span>
              )}
              <span className="text-[#94A3B8]">{ev.date}</span>
            </div>
          </div>
          {ev.chips && ev.chips.length > 0 && (
            <div className="pl-7 flex flex-wrap gap-1.5">
              {ev.chips.map((ch, idx) => (
                <span
                  key={`${ev.id}-c-${idx}`}
                  className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                    ch.kind === 'added'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30'
                      : ch.kind === 'removed'
                      ? 'bg-rose-50 text-rose-600 border border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30 line-through'
                      : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                  }`}
                >
                  {ch.label}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function CompetitorsIntelligenceView({
  businessName,
  city = 'Paris, FR',
  primaryKeyword = 'services locaux',
  initialMode = 'feed',
}: CompetitorsIntelligenceViewProps) {
  const { you, competitors } = useMemo(
    () => buildYouAndCompetitors(businessName, city, primaryKeyword),
    [businessName, city, primaryKeyword],
  );

  const [mode, setMode] = useState<'feed' | 'vs'>(initialMode);
  const [period, setPeriod] = useState<'7j' | '30j' | '90j'>('7j');
  const [filter, setFilter] = useState<EventFilter>('all');
  const [expandedIds, setExpandedIds] = useState<string[]>(['you', competitors[0].id, competitors[1].id]);
  const [vsRivalId, setVsRivalId] = useState<string>(competitors[0].id);
  const [vsTab, setVsTab] = useState<VsTab>('overview');

  const rival: CompetitorProfile =
    competitors.find((c) => c.id === vsRivalId) || competitors[0];

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const openVs = (id: string) => {
    setVsRivalId(id);
    setVsTab('overview');
    setMode('vs');
  };

  const filterEvents = (evs: CompetitorEvent[]) =>
    filter === 'all' ? evs : evs.filter((e) => e.type === filter);

  const mult = period === '7j' ? 1 : period === '30j' ? 3 : 7;

  // Dual-line ranking chart coordinates
  const chartDates = ['10 juil.', '11 juil.', '12 juil.', '13 juil.', '14 juil.', '15 juil.', '16 juil.', 'Auj.'];
  const allRanks = [...you.rankSeries, ...rival.rankSeries];
  const minR = Math.max(1, Math.floor(Math.min(...allRanks) - 1));
  const maxR = Math.ceil(Math.max(...allRanks) + 1);
  const spanR = Math.max(1, maxR - minR);
  const toPts = (arr: number[]) =>
    arr
      .map((val, idx) => {
        const x = 40 + (idx / (arr.length - 1)) * 490;
        const y = 20 + ((val - minR) / spanR) * 145;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  /* ── HEAD-TO-HEAD VS MODE ───────────────────────────────────────────── */
  if (mode === 'vs') {
    const battleRows = [
      { label: 'Total des avis', youVal: you.reviews, rivalVal: rival.reviews, format: (v: number) => `${v}` },
      { label: 'Vélocité des avis', youVal: you.velocityPerDay, rivalVal: rival.velocityPerDay, format: (v: number) => `${v.toFixed(1)}/j` },
      { label: 'Photos', youVal: you.photos, rivalVal: rival.photos, format: (v: number) => `${v}` },
      { label: 'Services listés', youVal: you.services.length, rivalVal: rival.services.length, format: (v: number) => `${v}` },
      { label: 'Heures hebdo', youVal: you.weeklyHours, rivalVal: rival.weeklyHours, format: (v: number) => `${v}h` },
    ];

    return (
      <div className="space-y-5">
        {/* Back button */}
        <button
          type="button"
          onClick={() => setMode('feed')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#64748B] hover:text-[#14213D] dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Retour à l’activité des concurrents</span>
        </button>

        {/* Header: YOU VS COMPETITOR + switcher */}
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <CompetitorAvatar profile={you} sizeClass="h-11 w-11 rounded-xl text-sm" />
              <div className="min-w-0">
                <p className="font-display text-sm font-extrabold text-[#14213D] dark:text-white flex items-center gap-2">
                  <span className="truncate">{you.name}</span>
                  <span className="rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 px-1.5 py-0.5 text-[9px] font-extrabold">VOUS</span>
                </p>
                <p className="text-[11px] text-[#64748B] tabular-nums">
                  Classement #{you.avgRank.toFixed(1)} · {you.rating.toFixed(1)}★ · {you.reviews} avis
                </p>
              </div>
            </div>

            <span className="h-8 w-8 rounded-full border border-[#E5EAF1] dark:border-white/15 flex items-center justify-center text-[10px] font-extrabold text-[#64748B]">
              VS
            </span>

            <div className="flex items-center gap-3 min-w-0 text-right">
              <div className="min-w-0">
                <p className="font-display text-sm font-extrabold text-[#14213D] dark:text-white truncate">
                  {rival.name}
                </p>
                <p className="text-[11px] text-[#64748B] tabular-nums">
                  Classement #{rival.avgRank.toFixed(1)} · {rival.rating.toFixed(1)}★ · {rival.reviews} avis
                </p>
              </div>
              <CompetitorAvatar profile={rival} sizeClass="h-11 w-11 rounded-xl text-sm" />
            </div>
          </div>

          {/* Switch competitor chips */}
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E5EAF1] dark:border-white/10">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] mr-1">
              Changer de concurrent
            </span>
            {competitors.map((c) => {
              const active = c.id === rival.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setVsRivalId(c.id)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                      : 'border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 text-[#475569] dark:text-slate-200 hover:border-[#16B8A6]'
                  }`}
                >
                  {c.name} <span className="opacity-70 font-mono-data">#{c.avgRank.toFixed(1)}</span>
                </button>
              );
            })}
          </div>

          {/* 5 Sub-tabs */}
          <div className="flex flex-wrap gap-5 border-t border-[#E5EAF1] dark:border-white/10 pt-2 text-xs font-bold">
            {(
              [
                { id: 'overview', label: 'Vue d’ensemble' },
                { id: 'rankings', label: 'Classement & visibilité' },
                { id: 'reviews', label: 'Avis' },
                { id: 'photos', label: 'Photos' },
                { id: 'attributes', label: 'Attributs' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setVsTab(t.id)}
                className={`py-2 border-b-2 transition-colors ${
                  vsTab === t.id
                    ? 'border-[#0E7A6E] text-[#0E7A6E] dark:text-[#2DD4BF]'
                    : 'border-transparent text-[#64748B] hover:text-[#14213D]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6 VS KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 tabular-nums">
          {[
            {
              label: 'Classement moy.',
              youText: `#${you.avgRank.toFixed(1)}`,
              rivalText: `#${rival.avgRank.toFixed(1)}`,
              sub: `${Math.abs(you.avgRank - rival.avgRank).toFixed(1)} positions d’écart`,
              trend: you.rankDelta >= 0 ? `+${you.rankDelta}` : `${you.rankDelta}`,
              ok: you.rankDelta >= 0,
            },
            {
              label: 'Avis',
              youText: `${you.reviews}`,
              rivalText: `${rival.reviews}`,
              sub: `${Math.abs(you.reviews - rival.reviews)} avis d’écart`,
              trend: `+${you.reviewsDelta}`,
              ok: you.reviews >= rival.reviews,
            },
            {
              label: 'Note',
              youText: `${you.rating.toFixed(1)}★`,
              rivalText: `${rival.rating.toFixed(1)}★`,
              sub: `${Math.abs(you.rating - rival.rating).toFixed(1)} d’écart de note`,
              trend: '',
              ok: you.rating >= rival.rating,
            },
            {
              label: 'Vélocité',
              youText: `${you.velocityPerDay.toFixed(1)}/j`,
              rivalText: `${rival.velocityPerDay.toFixed(1)}/j`,
              sub: you.velocityPerDay >= rival.velocityPerDay ? 'Plus rapide' : 'Plus lent',
              trend: '',
              ok: you.velocityPerDay >= rival.velocityPerDay,
            },
            {
              label: 'Photos',
              youText: `${you.photos}`,
              rivalText: `${rival.photos}`,
              sub: `${Math.abs(you.photos - rival.photos)} photos d’écart`,
              trend: '',
              ok: you.photos >= rival.photos,
            },
            {
              label: 'Posts (30j)',
              youText: `${you.posts30d}`,
              rivalText: `${rival.posts30d}`,
              sub: you.posts30d === rival.posts30d ? 'Même nombre' : `${Math.abs(you.posts30d - rival.posts30d)} posts d’écart`,
              trend: '',
              ok: you.posts30d >= rival.posts30d,
            },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 space-y-1.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">{k.label}</p>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-lg font-extrabold text-[#14213D] dark:text-white">{k.youText}</span>
                <span className="text-[10px] text-[#94A3B8]">vs</span>
                <span className="font-mono-data text-sm font-semibold text-[#64748B]">{k.rivalText}</span>
              </div>
              <p className="text-[10px] text-[#64748B]">{k.sub}</p>
              {k.trend && (
                <p className={`text-[10px] font-bold ${k.ok ? 'text-emerald-600' : 'text-rose-500'}`}>
                  {k.ok ? '↗ ' : '↘ '}{k.trend}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Dual-line Ranking Chart + Face à face Horizontal Bar Battle */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <div className="xl:col-span-7 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
            <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
              Évolution du classement
            </h3>
            <svg viewBox="0 0 560 200" className="w-full h-52">
              {[20, 92, 165].map((y, idx) => (
                <g key={y}>
                  <line x1="40" y1={y} x2="530" y2={y} stroke="#E5EAF1" strokeDasharray="3 4" />
                  <text x="8" y={y + 4} fontSize="10" fill="#94A3B8" fontFamily="monospace">
                    #{Math.round(minR + (idx / 2) * spanR)}
                  </text>
                </g>
              ))}
              <polyline
                points={toPts(rival.rankSeries)}
                fill="none"
                stroke="#94A3B8"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <polyline
                points={toPts(you.rankSeries)}
                fill="none"
                stroke="#0E7A6E"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {chartDates.map((d, idx) => (
                <text
                  key={d}
                  x={40 + (idx / (chartDates.length - 1)) * 490}
                  y="190"
                  textAnchor="middle"
                  fontSize="9.5"
                  fill="#94A3B8"
                >
                  {d}
                </text>
              ))}
            </svg>
            <div className="flex items-center justify-center gap-6 text-[11px] font-semibold text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 bg-[#0E7A6E]" /> Vous
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 border-t-2 border-dashed border-[#94A3B8]" /> {rival.name}
              </span>
            </div>
          </div>

          <div className="xl:col-span-5 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
            <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
              Face à face
            </h3>
            <div className="space-y-3.5 tabular-nums">
              {battleRows.map((row) => {
                const maxV = Math.max(1, row.youVal, row.rivalVal);
                const youLeads = row.youVal >= row.rivalVal;
                return (
                  <div key={row.label} className="space-y-1 text-xs">
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                      <span className="text-[#64748B]">{row.label}</span>
                      <span className={youLeads ? 'text-emerald-600' : 'text-rose-500'}>
                        {youLeads ? 'VOUS MENEZ' : 'ILS MÈNENT'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-8 text-[11px] font-semibold text-[#64748B]">Vous</span>
                      <div className="flex-1 h-2 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                        <div className={`h-full rounded-full ${youLeads ? 'bg-[#0E7A6E]' : 'bg-[#14213D] dark:bg-slate-400'}`} style={{ width: `${Math.round((row.youVal / maxV) * 100)}%` }} />
                      </div>
                      <span className="w-10 text-right font-mono-data font-bold text-[#14213D] dark:text-white">{row.format(row.youVal)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-8 text-[11px] text-[#94A3B8]">Eux</span>
                      <div className="flex-1 h-2 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                        <div className={`h-full rounded-full ${!youLeads ? 'bg-[#0E7A6E]' : 'bg-slate-300 dark:bg-white/25'}`} style={{ width: `${Math.round((row.rivalVal / maxV) * 100)}%` }} />
                      </div>
                      <span className="w-10 text-right font-mono-data text-[#64748B]">{row.format(row.rivalVal)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom 2-column Side-by-Side Activity */}
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
          <div>
            <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
              Activité côte à côte
            </h3>
            <p className="text-[11px] text-[#64748B]">
              {you.events.length} événements vs {rival.events.length} — comparez l’activité
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-[#E5EAF1] dark:divide-white/10">
            <div className="space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                {you.name} (VOUS) · {you.events.length} événements
              </p>
              <EventTimelineList events={you.events} />
            </div>
            <div className="pt-5 lg:pt-0 lg:pl-6 space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                {rival.name} · {rival.events.length} événements
              </p>
              <EventTimelineList events={rival.events} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── WEEKLY ACTIVITY FEED MODE ──────────────────────────────────────── */
  const kpiCards = [
    { label: 'Avis gagnés', val: `+${43 * mult}`, dot: 'bg-amber-400' },
    { label: 'Photos ajoutées', val: `${14 * mult}`, dot: 'bg-emerald-500' },
    { label: 'Posts publiés', val: `${3 * mult}`, dot: 'bg-blue-500' },
    { label: 'Services modifiés', val: `+${18 * mult}`, dot: 'bg-rose-500' },
    { label: 'Attributs modifiés', val: `+${21 * mult}`, dot: 'bg-purple-500' },
    { label: 'Horaires modifiés', val: '0', dot: 'bg-slate-400' },
    { label: 'Changements catégorie', val: '0', dot: 'bg-indigo-500' },
    { label: 'Changements note', val: `+${mult > 1 ? 2 : 0}`, dot: 'bg-amber-500' },
  ];

  const feedList = [you, ...competitors];
  const totalWeakPoints = competitors.reduce((s, c) => s + c.weakPointsAgainstYou.length, 0);

  return (
    <div className="space-y-5">
      {/* Header + Period Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#14213D] dark:text-white">
            Ce que vos concurrents ont fait cette semaine
          </h2>
          <p className="text-xs text-[#64748B]">
            {competitors.length} concurrents suivis · {111 * mult} actions enregistrées · {period === '7j' ? '7 derniers jours' : period === '30j' ? '30 derniers jours' : '90 derniers jours'}
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] p-1 text-xs">
          {(['7j', '30j', '90j'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`rounded-lg px-3 py-1 font-bold ${period === p ? 'bg-[#14213D] text-white dark:bg-[#16B8A6] dark:text-[#0B1426]' : 'text-[#64748B]'}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* 8 KPI Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2.5 tabular-nums">
        {kpiCards.map((k) => (
          <div key={k.label} className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-3">
            <p className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-[#64748B] truncate">
              <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${k.dot}`} />
              <span className="truncate">{k.label}</span>
            </p>
            <p className="mt-1.5 font-display text-lg font-extrabold text-[#14213D] dark:text-white">{k.val}</p>
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] mr-1">Filter</span>
          {(
            [
              { id: 'all', label: 'Toute l’activité' },
              { id: 'reviews', label: 'Avis' },
              { id: 'photos', label: 'Photos' },
              { id: 'posts', label: 'Posts' },
              { id: 'services', label: 'Services' },
              { id: 'attributes', label: 'Attributs' },
              { id: 'hours', label: 'Horaires' },
              { id: 'category', label: 'Catégorie' },
              { id: 'rating', label: 'Note' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-lg px-2.5 py-1 font-bold transition-colors ${
                filter === f.id
                  ? 'bg-[#14213D] text-white dark:bg-[#16B8A6] dark:text-[#0B1426]'
                  : 'bg-white dark:bg-[#0B1426] border border-[#E5EAF1] dark:border-white/10 text-[#64748B] hover:text-[#14213D]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <span className="text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
          {totalWeakPoints} points faibles identifiés — voir « Vos points faibles »
        </span>
      </div>

      {/* Collapsible Competitor Cards */}
      <div className="space-y-3">
        {feedList.map((comp) => {
          const expanded = expandedIds.includes(comp.id);
          const filteredEvs = filterEvents(comp.events);
          return (
            <div key={comp.id} className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] overflow-hidden">
              <button
                type="button"
                onClick={() => toggleExpand(comp.id)}
                className="w-full px-5 py-4 flex flex-wrap items-center justify-between gap-4 hover:bg-[#F7F9FC]/60 dark:hover:bg-white/[0.02] transition-colors text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <CompetitorAvatar profile={comp} sizeClass="h-10 w-10 rounded-xl text-sm" />
                  <div className="min-w-0">
                    <p className="font-display text-sm font-extrabold text-[#14213D] dark:text-white flex flex-wrap items-center gap-2">
                      <span>{comp.name}</span>
                      {comp.isYou && (
                        <span className="rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 px-1.5 py-0.5 text-[9px] font-extrabold">
                          VOUS
                        </span>
                      )}
                      <span className="rounded bg-[#F1F5F9] dark:bg-white/10 px-1.5 py-0.5 font-mono-data text-[10px] font-bold text-[#64748B]">
                        POSITION #{comp.avgRank.toFixed(1)}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-5 tabular-nums text-[11px]">
                  <div className="text-center">
                    <p className="text-[9px] text-[#64748B] uppercase">Position</p>
                    <p className={`font-mono-data font-bold inline-flex items-center gap-0.5 ${comp.rankDelta >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                      {comp.rankDelta >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {comp.rankDelta >= 0 ? `+${comp.rankDelta}` : comp.rankDelta}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-[9px] text-[#64748B] uppercase">Avis</p>
                    <p className="font-mono-data font-bold text-emerald-600">+{comp.reviewsDelta}</p>
                  </div>
                  <div className="text-center hidden sm:block">
                    <p className="text-[9px] text-[#64748B] uppercase">Photos</p>
                    <p className="font-mono-data font-bold text-[#14213D] dark:text-white">{comp.photosDelta > 0 ? `+${comp.photosDelta}` : '—'}</p>
                  </div>
                  <div className="text-center hidden sm:block">
                    <p className="text-[9px] text-[#64748B] uppercase">Posts</p>
                    <p className="font-mono-data font-bold text-[#14213D] dark:text-white">{comp.postsDelta > 0 ? `+${comp.postsDelta}` : '—'}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[9px] text-[#64748B] uppercase">Note</p>
                    <p className="font-mono-data font-bold text-[#14213D] dark:text-white inline-flex items-center gap-0.5">
                      {comp.rating.toFixed(1)}<Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                    </p>
                  </div>
                  <MiniTrend values={comp.sparkline} positive={comp.rankDelta >= 0} />
                  {expanded ? <ChevronUp className="h-4 w-4 text-[#64748B]" /> : <ChevronDown className="h-4 w-4 text-[#64748B]" />}
                </div>
              </button>

              {expanded && (
                <div className="px-5 py-4 border-t border-[#E5EAF1] dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[#FAFCFB] dark:bg-white/[0.015]">
                  <div className={comp.isYou ? 'lg:col-span-12 space-y-3' : 'lg:col-span-8 space-y-3'}>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                      Ce qui s’est passé cette semaine
                    </p>
                    <EventTimelineList events={filteredEvs} />
                  </div>

                  {!comp.isYou && (
                    <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                      <div className="space-y-2.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                          Vos points faibles
                        </p>
                        {comp.weakPointsAgainstYou.map((wp) => (
                          <div
                            key={wp}
                            className="rounded-xl border border-rose-200/80 dark:border-rose-500/30 bg-white dark:bg-[#0B1426] px-3.5 py-2.5 text-xs font-semibold text-[#14213D] dark:text-white flex items-center gap-2"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" />
                            <span>{wp}</span>
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => openVs(comp.id)}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1426] dark:bg-[#16B8A6] px-4 py-2.5 text-xs font-bold text-white dark:text-[#0B1426] hover:opacity-90"
                      >
                        <span>Comparaison complète</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
