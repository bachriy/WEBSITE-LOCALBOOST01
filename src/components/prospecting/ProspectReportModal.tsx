import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Globe,
  LayoutDashboard,
  Printer,
  Share2,
  Sparkles,
  Zap,
} from 'lucide-react';
import type { ProspectAuditFactor, ProspectRecord } from '../../types/prospecting';
import {
  AUDIT_CATEGORY_META,
  WEBSITE_PRESENCE_META,
  buildProspectPitchScript,
  computeAuditScore,
  computeCategoryScores,
} from '../../data/prospectingCatalog';
import { MiniComparisonGridMap } from './ProspectDiscoveryMap';

interface ProspectReportModalProps {
  prospect: ProspectRecord;
  agencyName: string;
  onBack: () => void;
  onOpenAssistant: (prospect: ProspectRecord, factor: ProspectAuditFactor | null) => void;
  onMarkFactorFixed: (prospectId: string, factorId: string) => void;
  onOpenDashboard: (prospect: ProspectRecord) => void;
}

type ReportTab = 'overview' | 'audit' | 'stats';
type FactorFilter = 'quick' | 'all' | 'failed' | 'improve' | 'ok' | 'fixed';

function ScoreRing({ score, label, compScore }: { score: number; label: string; compScore: number }) {
  const radius = 34;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (Math.max(0, Math.min(100, score)) / 100) * circ;
  const color = score >= 70 ? '#0E7A6E' : score >= 45 ? '#F59E0B' : '#EF4444';

  return (
    <div className="flex items-center gap-3.5">
      <div className="relative h-20 w-20 shrink-0">
        <svg viewBox="0 0 84 84" className="h-20 w-20 -rotate-90">
          <circle cx="42" cy="42" r={radius} fill="none" stroke="#E5EAF1" strokeWidth="7" />
          <circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-display text-2xl font-extrabold text-[#14213D] dark:text-white tabular-nums">
          {score}
        </div>
      </div>
      <div className="text-[11px] leading-tight">
        <p className="font-bold uppercase tracking-wider text-[#64748B]">{label}</p>
        <p className="mt-0.5 text-sm font-extrabold text-[#14213D] dark:text-white">
          {score >= 70 ? 'Bon' : score >= 45 ? 'Moyen' : 'Faible'}
        </p>
        <p className="mt-0.5 text-[10px] text-[#64748B]">
          Concurrent <strong className="text-rose-600">{compScore}</strong>
        </p>
      </div>
    </div>
  );
}

export function ProspectReportModal({
  prospect,
  agencyName,
  onBack,
  onOpenAssistant,
  onMarkFactorFixed,
  onOpenDashboard,
}: ProspectReportModalProps) {
  const [tab, setTab] = useState<ReportTab>('overview');
  const [factorFilter, setFactorFilter] = useState<FactorFilter>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const liveScore = useMemo(() => computeAuditScore(prospect.auditFactors), [prospect.auditFactors]);
  const categories = useMemo(() => computeCategoryScores(prospect.auditFactors), [prospect.auditFactors]);

  const counts = useMemo(() => {
    const quick = prospect.auditFactors.filter((f) => f.quickWin && f.status !== 'fixed' && f.status !== 'ok').length;
    const failed = prospect.auditFactors.filter((f) => f.status === 'failed').length;
    const improve = prospect.auditFactors.filter((f) => f.status === 'improve').length;
    const ok = prospect.auditFactors.filter((f) => f.status === 'ok').length;
    const fixed = prospect.auditFactors.filter((f) => f.status === 'fixed').length;
    return { quick, all: prospect.auditFactors.length, failed, improve, ok, fixed };
  }, [prospect.auditFactors]);

  const filteredFactors = useMemo(() => {
    if (factorFilter === 'all') return prospect.auditFactors;
    if (factorFilter === 'quick') return prospect.auditFactors.filter((f) => f.quickWin && f.status !== 'fixed' && f.status !== 'ok');
    return prospect.auditFactors.filter((f) => f.status === factorFilter);
  }, [prospect.auditFactors, factorFilter]);

  const gapPlaces = Math.max(0.2, Number((prospect.avgRank - prospect.competitor.avgRank).toFixed(1)));
  const scoreLag = Math.max(0, prospect.competitorHealthScore - liveScore);
  const pitchScript = useMemo(() => buildProspectPitchScript(prospect), [prospect]);

  const copyWithFlash = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div className="space-y-5">
      {/* Report Top Bar */}
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 sm:p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-white hover:border-[#16B8A6]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Prospects</span>
            </button>
            <div className="min-w-0">
              <p className="font-display text-base sm:text-lg font-extrabold text-[#14213D] dark:text-white truncate">
                Rapport de visibilité locale · {prospect.name}
              </p>
              <p className="text-[11px] text-[#64748B]">
                Préparé par <strong className="text-[#14213D] dark:text-white">{agencyName}</strong> · Données du{' '}
                {new Date(prospect.foundAt).toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 print:hidden">
            <button
              type="button"
              onClick={() => copyWithFlash('pitch', pitchScript)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-white hover:border-[#16B8A6]"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>{copiedKey === 'pitch' ? 'Argumentaire copié !' : 'Copier argumentaire'}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenDashboard(prospect)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-white hover:border-[#16B8A6]"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>Tableau de bord</span>
            </button>
            <button
              type="button"
              onClick={() => copyWithFlash('link', window.location.href)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-white hover:border-[#16B8A6]"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>{copiedKey === 'link' ? 'Lien copié' : 'Partager'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E7A6E] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0b665c]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>PDF</span>
            </button>
          </div>
        </div>

        {/* Sub-tabs matching screenshots */}
        <div className="mt-4 flex items-center gap-2 border-t border-[#E5EAF1] dark:border-white/10 pt-3">
          {[
            { id: 'overview' as ReportTab, label: "Vue d'ensemble", icon: LayoutDashboard },
            { id: 'audit' as ReportTab, label: 'Audit SEO local', icon: ClipboardCheck },
            { id: 'stats' as ReportTab, label: 'Stats', icon: BarChart3 },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 border-b-2 px-3 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'border-[#0E7A6E] text-[#0E7A6E] dark:text-[#2DD4BF]'
                    : 'border-transparent text-[#64748B] hover:text-[#14213D] dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Special opportunity banner for NO-WEBSITE prospects */}
      {!prospect.hasOwnWebsite && (
        <div className="rounded-2xl border border-amber-400/50 bg-amber-50 dark:bg-amber-950/30 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Globe className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-extrabold text-amber-900 dark:text-amber-200">
                Scénario prioritaire : Aucun site web propre détecté ({WEBSITE_PRESENCE_META[prospect.websitePresence].label})
              </p>
              <p className="text-xs text-amber-800/90 dark:text-amber-300/90">
                Double opportunité commerciale : création d&apos;un site LocalBoost <strong>WEB SITES (SEO/GEO/AEO)</strong> + optimisation Google Maps & Avis.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenAssistant(prospect, prospect.auditFactors.find((f) => f.id === 'f-own-website') || null)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-amber-700"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Préparer l&apos;offre site web</span>
          </button>
        </div>
      )}

      {/* ── TAB 1: VUE D'ENSEMBLE ──────────────────────────────────────────── */}
      {tab === 'overview' && (
        <div className="space-y-5">
          {/* 6 KPI Strip matching screenshot 26 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 tabular-nums">
            <div className="lg:col-span-2 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 flex items-center">
              <ScoreRing
                score={liveScore}
                label="Santé du profil"
                compScore={prospect.competitorHealthScore}
              />
            </div>

            {[
              { label: 'Rang moyen', val: `#${prospect.avgRank.toFixed(1)}`, comp: `Concurrent #${prospect.competitor.avgRank.toFixed(1)}` },
              { label: 'Avis', val: `${prospect.reviewsCount}`, comp: `Concurrent ${prospect.competitor.reviewsCount}` },
              { label: 'Note', val: `${prospect.rating.toFixed(1)}`, comp: `Concurrent ${prospect.competitor.rating.toFixed(1)}` },
              { label: 'Photos', val: `${prospect.photosCount}`, comp: `Concurrent ${prospect.competitor.photosCount}` },
            ].map((kpi) => (
              <div key={kpi.label} className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 flex flex-col justify-between">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">{kpi.label}</p>
                <p className="my-1.5 font-display text-2xl font-extrabold text-[#14213D] dark:text-white">{kpi.val}</p>
                <div className="h-1 w-full rounded-full bg-[#0E7A6E]/25 overflow-hidden">
                  <div className="h-full w-2/3 bg-[#0E7A6E]" />
                </div>
                <p className="mt-1.5 text-[10px] text-[#64748B]">
                  {kpi.comp.split(' ')[0]} <strong className="text-rose-600">{kpi.comp.split(' ')[1]}</strong>
                </p>
              </div>
            ))}
          </div>

          {/* Keyword tracking strip */}
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5">
            <div className="flex items-center justify-between border-b border-[#E5EAF1] dark:border-white/10 pb-3">
              <h4 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
                Suivi des mots-clés <span className="font-normal text-[#64748B]">· 1 mot-clé</span>
              </h4>
              <span className="text-[11px] font-mono-data text-[#64748B]">2 anneaux · 500 m · 25 pts</span>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#14213D] dark:text-white">{prospect.primaryKeyword}</span>
                <span className="rounded bg-[#F1F5F9] dark:bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-[#64748B]">
                  2 anneaux · 500m
                </span>
              </div>
              <div className="flex items-center gap-6 tabular-nums">
                <span className="font-mono-data font-extrabold text-[#14213D] dark:text-white">
                  #{prospect.avgRank.toFixed(1)}
                </span>
                <span className="text-[#64748B]">— 0.0</span>
                <span className="h-0.5 w-16 rounded-full bg-[#0E7A6E]" />
              </div>
            </div>
          </div>

          {/* Side-by-side 25-point competitor comparison maps */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <MiniComparisonGridMap
              title={prospect.name}
              subtitleLabel="Fiche auditée"
              points25={prospect.gridPoints25}
              avgRank={prospect.avgRank}
              presenceText="25/25"
              top3Pct={prospect.top3Pct}
              top10Pct={prospect.top10Pct}
            />
            <MiniComparisonGridMap
              title={prospect.competitor.name}
              subtitleLabel="Meilleur concurrent sur ce scan"
              points25={prospect.competitor.gridPoints25}
              avgRank={prospect.competitor.avgRank}
              presenceText="24/25"
              top3Pct={prospect.competitor.top3Pct}
              top10Pct={prospect.competitor.top10Pct}
            />
          </div>

          {/* Sales Argument Highlight Card matching screenshots 28-29 */}
          <div className="rounded-2xl border border-[#0E7A6E]/40 bg-gradient-to-br from-[#071F1C] via-[#0B2A26] to-[#081C19] p-6 text-white shadow-lg">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#2DD4BF]">
              Rang moyen · « {prospect.primaryKeyword} »
            </p>
            <h3 className="mt-1 font-display text-xl sm:text-2xl font-extrabold">
              Lui vs son concurrent
            </h3>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-4 gap-3 tabular-nums">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-[10px] font-semibold text-white/60">1 · Ton prospect</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#F5C542]">
                  #{prospect.avgRank.toFixed(1).replace('.', ',')}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-[10px] font-semibold text-white/60">2 · Son concurrent</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#F5C542]">
                  #{prospect.competitor.avgRank.toFixed(1).replace('.', ',')}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-[10px] font-semibold text-white/60">= L&apos;écart</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#F5C542]">
                  {gapPlaces} places
                </p>
              </div>
              <div className="rounded-xl border border-[#F5C542]/60 bg-[#F5C542]/10 p-4">
                <p className="text-[10px] font-semibold text-white/80">Ton argument :</p>
                <p className="mt-1 font-display text-lg font-extrabold text-[#F5C542]">
                  {prospect.hasOwnWebsite ? 'passer devant' : 'site web + Top 3'}
                </p>
              </div>
            </div>
            <div className="mt-4 rounded-xl bg-black/25 border border-white/10 p-3.5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-white/85 leading-relaxed max-w-3xl">{pitchScript}</p>
              <button
                type="button"
                onClick={() => onOpenAssistant(prospect, null)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2DD4BF] px-3.5 py-2 text-xs font-extrabold text-[#071F1C] hover:bg-[#5eead4] shrink-0"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ouvrir l&apos;assistant IA</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 2: AUDIT SEO LOCAL (COMPATIBLE 116 FACTEURS) ──────────────── */}
      {tab === 'audit' && (
        <div className="space-y-5">
          {/* Global Score Card */}
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <ScoreRing
                score={liveScore}
                label="Score global"
                compScore={prospect.competitorHealthScore}
              />
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#14213D] dark:text-white">
                  Votre score global de visibilité
                </h3>
                <p className="mt-1 text-xs text-[#64748B] max-w-lg leading-relaxed">
                  Basé sur <strong>{prospect.auditFactors.length} facteurs</strong> analysés dans 6 catégories (100% compatibles avec l&apos;audit complet <strong>116 facteurs LocalBoost</strong>). Vous avez{' '}
                  <strong className="text-rose-600">{scoreLag} points de retard</strong> sur le concurrent comparé ({prospect.competitorHealthScore}/100).
                </p>
              </div>
            </div>
            <div className="flex items-center gap-5 text-center tabular-nums">
              <div>
                <p className="font-display text-xl font-extrabold text-rose-600">{counts.failed}</p>
                <p className="text-[10px] font-semibold text-[#64748B]">En échec</p>
              </div>
              <div>
                <p className="font-display text-xl font-extrabold text-amber-500">{counts.improve}</p>
                <p className="text-[10px] font-semibold text-[#64748B]">À améliorer</p>
              </div>
              <div>
                <p className="font-display text-xl font-extrabold text-[#0E7A6E]">{counts.ok}</p>
                <p className="text-[10px] font-semibold text-[#64748B]">OK</p>
              </div>
              <div>
                <p className="font-display text-xl font-extrabold text-blue-600">{counts.fixed}</p>
                <p className="text-[10px] font-semibold text-[#64748B]">Corrigés</p>
              </div>
            </div>
          </div>

          {/* 6 Category Score Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 tabular-nums">
            {categories.map((cat) => (
              <div key={cat.id} className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">{cat.label}</p>
                    <p className="text-[10px] text-[#64748B]">
                      {cat.factorCount} facteurs · {cat.lastAuditedLabel}
                    </p>
                  </div>
                  <span
                    className={`font-mono-data text-xs font-bold ${
                      cat.deltaVsCompetitor >= 0 ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    {cat.deltaVsCompetitor >= 0 ? '+' : ''}
                    {cat.deltaVsCompetitor} vs conc.
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-2xl font-extrabold text-[#14213D] dark:text-white">{cat.score}</span>
                  <span className="text-xs text-[#64748B]">/100</span>
                </div>
                <div className="h-1.5 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.max(2, cat.score)}%`,
                      backgroundColor: AUDIT_CATEGORY_META[cat.id].accent,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Filter pills matching screenshot 30-31 */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'quick' as FactorFilter, label: `Gains rapides · ${counts.quick}`, icon: Zap },
              { id: 'all' as FactorFilter, label: `${counts.all} facteurs` },
              { id: 'failed' as FactorFilter, label: `En échec · ${counts.failed}` },
              { id: 'improve' as FactorFilter, label: `À améliorer · ${counts.improve}` },
              { id: 'ok' as FactorFilter, label: `OK · ${counts.ok}` },
              { id: 'fixed' as FactorFilter, label: `Corrigés · ${counts.fixed}` },
            ].map((pill) => {
              const Icon = pill.icon;
              const active = factorFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setFactorFilter(pill.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? 'border-[#14213D] bg-[#14213D] text-white dark:border-[#16B8A6] dark:bg-[#16B8A6] dark:text-[#0B1426]'
                      : 'border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]'
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5 text-amber-500" />}
                  <span>{pill.label}</span>
                </button>
              );
            })}
          </div>

          {/* Factor rows list */}
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] divide-y divide-[#E5EAF1] dark:divide-white/10">
            {filteredFactors.map((f) => {
              const statusBadge =
                f.status === 'fixed'
                  ? { text: 'Corrigé', cls: 'bg-blue-500/15 text-blue-600' }
                  : f.status === 'ok'
                  ? { text: 'OK', cls: 'bg-emerald-500/15 text-emerald-700' }
                  : f.status === 'improve'
                  ? { text: 'À améliorer', cls: 'bg-amber-500/15 text-amber-700' }
                  : { text: 'En échec', cls: 'bg-rose-500/15 text-rose-600' };

              return (
                <div key={f.id} className="p-4 flex flex-wrap items-center justify-between gap-4 hover:bg-[#F7F9FC] dark:hover:bg-white/[0.02]">
                  <div className="flex items-start gap-3 min-w-[260px] flex-1">
                    <span className="font-mono-data text-xs text-[#64748B] w-9 shrink-0 pt-0.5">#{f.code}</span>
                    <span className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold ${statusBadge.cls}`}>
                      {statusBadge.text}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#14213D] dark:text-white">{f.title}</p>
                      <p className="mt-0.5 text-[11px] text-[#64748B]">
                        Actuel : <strong className="text-[#14213D] dark:text-slate-200">{f.currentValue}</strong> · Cible :{' '}
                        <span className="font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">{f.targetValue}</span> · Vous {f.prospectScore} · Conc. {f.competitorScore}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline rounded-md border border-[#E5EAF1] dark:border-white/15 px-2 py-1 text-[10px] font-semibold text-[#475569] dark:text-slate-300">
                      {AUDIT_CATEGORY_META[f.category].label}
                    </span>
                    <div className="text-center w-10 tabular-nums">
                      <p className="text-[9px] font-bold uppercase text-[#64748B]">Poids</p>
                      <p className="font-mono-data text-xs font-extrabold text-[#14213D] dark:text-white">{f.weight}</p>
                    </div>
                    <span
                      className={`hidden sm:inline text-[11px] font-bold ${
                        f.difficulty === 'easy' ? 'text-[#0E7A6E]' : 'text-amber-600'
                      }`}
                    >
                      {f.difficulty === 'easy' ? 'Facile' : 'Moyen'}
                    </span>

                    {f.status !== 'fixed' && f.status !== 'ok' ? (
                      <button
                        type="button"
                        onClick={() => onOpenAssistant(prospect, f)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0E7A6E] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0b665c]"
                      >
                        <span>Corriger</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onMarkFactorFixed(prospect.id, f.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-bold text-emerald-700"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Validé</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── TAB 3: STATS COMPARATIVES ─────────────────────────────────────── */}
      {tab === 'stats' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 tabular-nums">
          {[
            { label: 'Avis clients', prospectVal: prospect.reviewsCount, compVal: prospect.competitor.reviewsCount, suffix: '' },
            { label: 'Photos sur la fiche', prospectVal: prospect.photosCount, compVal: prospect.competitor.photosCount, suffix: '' },
            { label: 'Google Posts (30j)', prospectVal: prospect.posts30d, compVal: prospect.competitor.posts30d, suffix: '' },
            { label: 'Visibilité Top 10 (grille 25 pts)', prospectVal: prospect.top10Pct, compVal: prospect.competitor.top10Pct, suffix: '%' },
            { label: 'Note moyenne Google', prospectVal: Math.round(prospect.rating * 20), compVal: Math.round(prospect.competitor.rating * 20), displayP: `${prospect.rating.toFixed(1)}★`, displayC: `${prospect.competitor.rating.toFixed(1)}★` },
            { label: 'Score santé SEO local', prospectVal: liveScore, compVal: prospect.competitorHealthScore, suffix: '/100' },
          ].map((row) => {
            const max = Math.max(1, row.prospectVal, row.compVal);
            return (
              <div key={row.label} className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
                <p className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">{row.label}</p>
                <div className="space-y-2 text-xs">
                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span className="text-[#0E7A6E]">{prospect.name}</span>
                      <span className="font-mono-data">{row.displayP ?? `${row.prospectVal}${row.suffix}`}</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                      <div className="h-full bg-[#0E7A6E]" style={{ width: `${Math.round((row.prospectVal / max) * 100)}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span className="text-rose-600">{prospect.competitor.name}</span>
                      <span className="font-mono-data">{row.displayC ?? `${row.compVal}${row.suffix}`}</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                      <div className="h-full bg-rose-500" style={{ width: `${Math.round((row.compVal / max) * 100)}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
