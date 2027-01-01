import { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Coins,
  Crown,
  Globe,
  Info,
  Layers,
  MapPin,
  Phone,
  Plus,
  RefreshCw,
  Sparkles,
  Star,
  Store,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import { buildYouAndCompetitors, type CompetitorProfile } from './localSeoIntelligenceData';

interface CompareProfileViewProps {
  lang: Lang;
  businessName: string;
  city: string;
  primaryKeyword: string;
  credits?: number;
  onAddCredits?: (delta: number) => void;
  onAction?: (label: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

function CompetitorThumb({ comp }: { comp: CompetitorProfile }) {
  const [failed, setFailed] = useState(false);
  if (!comp.photoUrl || failed) {
    return (
      <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-[#14213D] to-[#0E7A6E] text-white font-display text-lg font-extrabold flex items-center justify-center shrink-0">
        {comp.name.charAt(0)}
      </div>
    );
  }
  return (
    <img
      src={comp.photoUrl}
      alt={comp.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-14 w-14 rounded-xl object-cover shrink-0 border border-[#E5EAF1] dark:border-white/10"
    />
  );
}

export function CompareProfileView({
  businessName,
  city,
  primaryKeyword,
  onAddCredits,
  onAction,
}: CompareProfileViewProps) {
  const { you, competitors } = useMemo(
    () => buildYouAndCompetitors(businessName, city, primaryKeyword),
    [businessName, city, primaryKeyword],
  );

  const [hasAnalyzed, setHasAnalyzed] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(competitors[0].id);
  const [scansCount, setScansCount] = useState(1);

  const rival = competitors.find((c) => c.id === selectedId) || competitors[0];

  const runAnalysis = () => {
    setScanning(true);
    window.setTimeout(() => {
      setScanning(false);
      setHasAnalyzed(true);
      setScansCount((c) => c + 1);
      onAddCredits?.(-60);
      onAction?.(`Comparaison de fiche lancée face à ${rival.name} (60 crédits)`, 'SEO');
    }, 850);
  };

  // Top 10 dynamic stats
  const top10Count = competitors.length || 1;
  const visibleAddrCount = competitors.filter((c) => c.addressVisible !== false).length;
  const visibleAddrPct = Math.round((visibleAddrCount / top10Count) * 100);
  const hasWebsiteCount = competitors.filter((c) => c.website && c.website !== '—').length;
  const hasWebsitePct = Math.round((hasWebsiteCount / top10Count) * 100);
  const hasPhoneCount = competitors.filter((c) => Boolean(c.phone)).length;
  const hasPhonePct = Math.round((hasPhoneCount / top10Count) * 100);

  // Service & attribute diffs
  const yourServiceNames = new Set(you.services.map((s) => s.name));
  const rivalServiceNames = new Set(rival.services.map((s) => s.name));
  const serviceGroups = Array.from(
    new Set([...you.services, ...rival.services].map((s) => s.group)),
  );

  const missingAttrs = rival.attributes.filter((a) => !you.attributes.includes(a));
  const sharedAttrs = rival.attributes.filter((a) => you.attributes.includes(a));
  const yoursOnlyAttrs = you.attributes.filter((a) => !rival.attributes.includes(a));

  const missingSecCats = rival.secondaryCategories.filter((c) => !you.secondaryCategories.includes(c));
  const sharedSecCats = rival.secondaryCategories.filter((c) => you.secondaryCategories.includes(c));
  const yoursOnlySecCats = you.secondaryCategories.filter((c) => !rival.secondaryCategories.includes(c));

  const primaryAdoption = (() => {
    const counts = new Map<string, number>();
    for (const c of competitors) {
      counts.set(c.primaryCategory, (counts.get(c.primaryCategory) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([label, count]) => ({
        label,
        count,
        pct: Math.round((count / top10Count) * 100),
        isYou: you.primaryCategory === label,
        isRival: rival.primaryCategory === label,
      }))
      .sort((a, b) => b.count - a.count);
  })();

  const youAddressVisible = you.addressVisible !== false;
  const rivalAddressVisible = rival.addressVisible !== false;
  const addressIdentical = youAddressVisible === rivalAddressVisible;

  const isWebsiteOpportunity =
    (you.website.startsWith('http://') && rival.website.startsWith('https://')) ||
    (you.website === '—' && rival.website !== '—');
  const phoneIdentical = Boolean(you.phone) === Boolean(rival.phone);

  if (!hasAnalyzed) {
    return (
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-10 text-center max-w-2xl mx-auto space-y-6">
        <div className="h-14 w-14 rounded-2xl bg-[#ECFDF5] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#2DD4BF] mx-auto flex items-center justify-center">
          <Layers className="h-7 w-7" />
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-extrabold text-[#14213D] dark:text-white">
            Comparez votre fiche au Top 10 local
          </h2>
          <p className="text-sm text-[#64748B]">
            Analysez exactement ce que vos rivaux renseignent sur Google Business Profile et identifiez vos opportunités immédiates.
          </p>
        </div>
        <button
          type="button"
          disabled={scanning}
          onClick={runAnalysis}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0E7A6E] hover:bg-[#0b665c] px-6 py-3 text-sm font-bold text-white disabled:opacity-60"
        >
          <RefreshCw className={`h-4 w-4 ${scanning ? 'animate-spin' : ''}`} />
          <span>{scanning ? 'Scan en cours…' : 'Lancer l’analyse (60 crédits)'}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Top Keyword Context Bar matching reference */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] px-4 py-2.5">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/5 px-3 py-1.5 text-xs font-bold text-[#14213D] dark:text-white"
        >
          <span>{primaryKeyword || 'services locaux'}</span>
          <span className="rounded bg-[#E5EAF1] dark:bg-white/15 px-1.5 py-0.5 font-mono-data text-[10px] font-bold text-[#334155] dark:text-slate-100">
            #{you.avgRank.toFixed(1)}
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-[#64748B]" />
        </button>

        <div className="flex items-center gap-4 text-[11px] text-[#64748B]">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            Dernier scan <strong className="text-[#14213D] dark:text-white">il y a 2 min</strong>
          </span>
          <span className="tabular-nums">
            Scans : <strong className="text-[#14213D] dark:text-white">{scansCount}</strong>
          </span>
        </div>
      </div>

      {/* Refresh Action Row */}
      <div className="flex items-center justify-end gap-3">
        <span className="text-[11px] text-[#64748B]">Dernier scan il y a 1 min</span>
        <button
          type="button"
          disabled={scanning}
          onClick={runAnalysis}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0E7A6E] hover:bg-[#0b665c] px-4 py-2 text-xs font-bold text-white disabled:opacity-60 transition-colors"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${scanning ? 'animate-spin' : ''}`} />
          <span>{scanning ? 'Actualisation…' : 'Actualiser'}</span>
          <span className="rounded-md bg-white/20 px-1.5 py-0.5 font-mono-data text-[10px] inline-flex items-center gap-1">
            <Coins className="h-3 w-3 text-[#F4B942]" /> 60
          </span>
        </button>
      </div>

      {/* Card 1: Comparer avec (10 Profiles with Photos) */}
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#ECFDF5] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#2DD4BF] shrink-0">
              <Store className="h-4.5 w-4.5" />
            </span>
            <div>
              <h2 className="font-display text-base font-extrabold text-[#14213D] dark:text-white">
                Comparer avec ({competitors.length} profils)
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Choisissez un concurrent pour comparer votre fiche — le mieux classé est sélectionné par défaut.
              </p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
              VOTRE FICHE
            </p>
            <span className="mt-1 inline-flex rounded-lg bg-[#F1F5F9] dark:bg-white/10 px-2.5 py-0.5 font-mono-data text-xs font-extrabold text-[#14213D] dark:text-white">
              #{you.avgRank.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Horizontal Carousel of 10 Competitor Cards with Photos */}
        <div className="overflow-x-auto pb-2 -mx-1 px-1">
          <div className="flex gap-3 min-w-max">
            {competitors.map((comp) => {
              const active = comp.id === rival.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setSelectedId(comp.id)}
                  className={`w-[272px] text-left rounded-2xl border p-4 transition-all shrink-0 flex flex-col justify-between gap-3 ${
                    active
                      ? 'border-[#0E7A6E] ring-1 ring-[#0E7A6E]/30 bg-white dark:bg-[#072220]/70 shadow-sm'
                      : 'border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0E1729] hover:border-[#16B8A6]/60'
                  }`}
                >
                  <div className="space-y-2.5">
                    {/* Top row: Top Competitor crown badge + green checkmark when selected */}
                    <div className="flex items-center justify-between gap-2 min-h-[24px]">
                      {comp.isTopCompetitor ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 dark:bg-amber-500/20 border border-amber-200 dark:border-amber-500/30 px-2 py-0.5 text-[10px] font-extrabold uppercase text-amber-800 dark:text-amber-300">
                          <Crown className="h-3 w-3" />
                          Top concurrent
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold text-[#94A3B8]">
                          Top 10 local
                        </span>
                      )}
                      {active && (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#16A34A] text-white shrink-0">
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                        </span>
                      )}
                    </div>

                    {/* Photo + Rank/Rating + Name + Category */}
                    <div className="flex items-center gap-3">
                      <CompetitorThumb comp={comp} />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center gap-1.5 text-[11px] tabular-nums">
                          <span className="rounded bg-[#F1F5F9] dark:bg-white/10 px-1.5 py-0.5 font-mono-data text-[10px] font-extrabold text-[#14213D] dark:text-white">
                            #{comp.avgRank.toFixed(1)}
                          </span>
                          <span className="inline-flex items-center gap-0.5 font-bold text-[#14213D] dark:text-white">
                            <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                            {comp.rating.toFixed(1)}
                          </span>
                          <span className="text-[#64748B]">({comp.reviews})</span>
                        </div>
                        <p className="font-display text-sm font-extrabold text-[#14213D] dark:text-white truncate">
                          {comp.name}
                        </p>
                        <p className="text-[11px] text-[#64748B] truncate">
                          {comp.primaryCategory}
                        </p>
                      </div>
                    </div>

                    {/* Street Address */}
                    <div className="flex items-center gap-1.5 text-[11px] text-[#64748B]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
                      <span className="truncate">{comp.address}</span>
                    </div>
                  </div>

                  {/* Bottom Selection Pill */}
                  <div className="pt-2 border-t border-[#F1F5F9] dark:border-white/10">
                    {active ? (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/15 px-3 py-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                        <Check className="h-3.5 w-3.5" />
                        Sélectionné
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/5 px-3 py-1.5 text-[11px] font-bold text-[#334155] dark:text-slate-200">
                        Comparer
                        <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Card 2: Adresse visible (Full-width side-by-side matching screenshot) */}
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3.5">
        <div className="flex items-start gap-3">
          <MapPin className="h-5 w-5 text-[#0E7A6E] dark:text-[#2DD4BF] mt-0.5 shrink-0" />
          <div className="space-y-1 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
                Adresse visible
              </h3>
              <span
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                  addressIdentical
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30'
                    : 'bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30'
                }`}
              >
                {addressIdentical ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                {addressIdentical ? 'IDENTIQUE' : 'DIFFÉRENT'}
              </span>
            </div>
            <p className="text-xs text-[#64748B] flex items-center gap-1.5">
              <span>
                Les fiches qui affichent une adresse physique sont mieux classées localement que celles qui masquent leur adresse (entreprises « en zone de service »).
              </span>
              <Info className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
            </p>
          </div>
        </div>

        <p
          className={`text-xs font-semibold flex items-center gap-1.5 ${
            addressIdentical
              ? 'text-emerald-700 dark:text-emerald-300'
              : 'text-amber-700 dark:text-amber-300'
          }`}
        >
          <Check className="h-4 w-4 shrink-0" />
          {youAddressVisible && rivalAddressVisible
            ? 'Vos deux fiches affichent leur adresse physique'
            : !rivalAddressVisible
              ? `Votre fiche affiche une adresse physique ; ${rival.name} masque son adresse`
              : `${rival.name} affiche une adresse physique visible`}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-500/10 px-4 py-3 flex items-start gap-2.5">
            <MapPin className="h-4 w-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-800/80 dark:text-emerald-300">
                VOTRE FICHE
              </p>
              <p className="font-semibold text-[#14213D] dark:text-white mt-0.5 truncate">
                {you.address}
              </p>
            </div>
          </div>

          <div
            className={`rounded-xl border px-4 py-3 flex items-start gap-2.5 ${
              rivalAddressVisible
                ? 'border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-500/10'
                : 'border-amber-200 dark:border-amber-500/30 bg-amber-50/60 dark:bg-amber-500/10'
            }`}
          >
            <MapPin
              className={`h-4 w-4 mt-0.5 shrink-0 ${
                rivalAddressVisible
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            />
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-800/80 dark:text-emerald-300 truncate">
                {rival.name}
              </p>
              <p className="font-semibold text-[#14213D] dark:text-white mt-0.5 truncate">
                {rival.address}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#F1F5F9] dark:border-white/10 flex flex-wrap items-center gap-3 text-xs tabular-nums">
          <span className="text-[#64748B]">Concurrents affichant une adresse (Top {top10Count})</span>
          <span className="font-display font-extrabold text-[#14213D] dark:text-white">{visibleAddrPct}%</span>
          <span className="text-[#94A3B8]">{visibleAddrCount}/{top10Count}</span>
        </div>
      </div>

      {/* Site web lié & Numéro de téléphone (side-by-side cards) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#14213D] dark:text-white">
              <Globe className="h-4 w-4 text-[#0E7A6E] dark:text-[#2DD4BF]" />
              Site web lié
            </span>
            <span
              className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                isWebsiteOpportunity
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                  : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
              }`}
            >
              {isWebsiteOpportunity ? '+1 OPPORTUNITÉ' : 'IDENTIQUE'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div
              className={`rounded-xl border px-3 py-2.5 ${
                isWebsiteOpportunity
                  ? 'border-amber-200 bg-amber-50/70 dark:border-amber-500/30 dark:bg-amber-500/10'
                  : 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-500/10'
              }`}
            >
              <p className="text-[9px] font-bold uppercase text-[#64748B]">VOTRE FICHE</p>
              <p className="font-semibold text-[#14213D] dark:text-white truncate mt-0.5">{you.website}</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-500/10 px-3 py-2.5">
              <p className="text-[9px] font-bold uppercase text-[#64748B] truncate">{rival.name}</p>
              <p className="font-semibold text-[#14213D] dark:text-white truncate mt-0.5">{rival.website}</p>
            </div>
          </div>
          <p className="text-[11px] text-[#64748B] tabular-nums">
            Concurrents avec un site web (Top {top10Count}) : <strong className="text-[#14213D] dark:text-white">{hasWebsitePct}%</strong> ({hasWebsiteCount}/{top10Count})
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#14213D] dark:text-white">
              <Phone className="h-4 w-4 text-[#0E7A6E] dark:text-[#2DD4BF]" />
              Numéro de téléphone
            </span>
            <span
              className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                phoneIdentical
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                  : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
              }`}
            >
              {phoneIdentical ? 'IDENTIQUE' : '+1 OPPORTUNITÉ'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-500/10 px-3 py-2.5">
              <p className="text-[9px] font-bold uppercase text-[#64748B]">VOTRE FICHE</p>
              <p className="font-semibold text-[#14213D] dark:text-white truncate mt-0.5">{you.phone}</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-500/10 px-3 py-2.5">
              <p className="text-[9px] font-bold uppercase text-[#64748B] truncate">{rival.name}</p>
              <p className="font-semibold text-[#14213D] dark:text-white truncate mt-0.5">{rival.phone}</p>
            </div>
          </div>
          <p className="text-[11px] text-[#64748B] tabular-nums">
            Concurrents avec téléphone (Top {top10Count}) : <strong className="text-[#14213D] dark:text-white">{hasPhonePct}%</strong> ({hasPhoneCount}/{top10Count})
          </p>
        </div>
      </div>

      {/* Primary Category + Top 10 Adoption Breakdown */}
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
              Catégorie principale
            </h3>
            <p className="text-[11px] text-[#64748B]">Signal de pertinence #1 sur Google Maps</p>
          </div>
          <span
            className={`rounded-md px-2.5 py-1 text-[10px] font-extrabold uppercase ${
              you.primaryCategory === rival.primaryCategory
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
            }`}
          >
            {you.primaryCategory === rival.primaryCategory ? 'IDENTIQUE' : '+1 OPPORTUNITÉ'}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          {you.primaryCategory !== rival.primaryCategory && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-500/15 px-3 py-1.5 font-bold text-amber-800 dark:text-amber-300">
              <Plus className="h-3.5 w-3.5" />
              {rival.primaryCategory} (chez {rival.name})
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-lg border border-purple-300 bg-purple-50 dark:border-purple-500/30 dark:bg-purple-500/15 px-3 py-1.5 font-bold text-purple-800 dark:text-purple-200">
            <Sparkles className="h-3.5 w-3.5" />
            {you.primaryCategory} (vous)
          </span>
        </div>

        <div className="pt-2 border-t border-[#E5EAF1] dark:border-white/10 space-y-2.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
            Adoption dans le Top {top10Count} concurrents
          </p>
          {primaryAdoption.map((bar) => (
            <div key={bar.label} className="space-y-1 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#14213D] dark:text-white flex flex-wrap items-center gap-2">
                  <span>{bar.label}</span>
                  {bar.isYou && (
                    <span className="rounded bg-purple-100 dark:bg-purple-500/20 px-1.5 py-0.5 text-[9px] font-extrabold text-purple-700 dark:text-purple-300">
                      VOUS
                    </span>
                  )}
                  {bar.isRival && (
                    <span className="rounded bg-amber-100 dark:bg-amber-500/20 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-800 dark:text-amber-300">
                      {rival.name}
                    </span>
                  )}
                </span>
                <span className="font-mono-data font-bold text-[#0E7A6E] dark:text-[#2DD4BF]">
                  {bar.pct}% ({bar.count}/{top10Count})
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                <div className="h-full rounded-full bg-[#0E7A6E]" style={{ width: `${bar.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Secondary Categories */}
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
            Catégories secondaires
          </h3>
          <span
            className={`rounded-md px-2.5 py-1 text-[10px] font-extrabold uppercase ${
              missingSecCats.length
                ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
            }`}
          >
            {missingSecCats.length ? `+${missingSecCats.length} OPPORTUNITÉ` : 'ALIGNÉ'}
          </span>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          {missingSecCats.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-500/15 px-3 py-1.5 font-bold text-amber-800 dark:text-amber-300"
            >
              <Plus className="h-3.5 w-3.5" /> {c}
            </span>
          ))}
          {sharedSecCats.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 dark:border-emerald-500/30 dark:bg-emerald-500/15 px-3 py-1.5 font-bold text-emerald-800 dark:text-emerald-300"
            >
              <Check className="h-3.5 w-3.5" /> {c}
            </span>
          ))}
          {yoursOnlySecCats.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-1 rounded-lg border border-purple-300 bg-purple-50 dark:border-purple-500/30 dark:bg-purple-500/15 px-3 py-1.5 font-bold text-purple-800 dark:text-purple-200"
            >
              ☆ {c}
            </span>
          ))}
        </div>
      </div>

      {/* Services Grouped by Rubrique */}
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
              Services listés sur la fiche
            </h3>
            <p className="text-[11px] text-[#64748B]">
              Ambre (+) = à ajouter · Vert (✓) = en commun · Violet (☆) = exclusif chez vous
            </p>
          </div>
          <span className="rounded-md bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 px-2.5 py-1 text-[10px] font-extrabold uppercase">
            {rival.services.filter((s) => !yourServiceNames.has(s.name)).length} OPPORTUNITÉ(S)
          </span>
        </div>

        <div className="space-y-4">
          {serviceGroups.map((grp) => {
            const names = Array.from(
              new Set(
                [...you.services, ...rival.services]
                  .filter((s) => s.group === grp)
                  .map((s) => s.name),
              ),
            );
            return (
              <div key={grp} className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                  Rubrique {grp}
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  {names.map((name) => {
                    const hasYou = yourServiceNames.has(name);
                    const hasRival = rivalServiceNames.has(name);
                    if (!hasYou && hasRival) {
                      return (
                        <span
                          key={name}
                          className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-500/15 px-3 py-1.5 font-bold text-amber-800 dark:text-amber-300"
                        >
                          <Plus className="h-3.5 w-3.5" /> {name}
                        </span>
                      );
                    }
                    if (hasYou && hasRival) {
                      return (
                        <span
                          key={name}
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 dark:border-emerald-500/30 dark:bg-emerald-500/15 px-3 py-1.5 font-bold text-emerald-800 dark:text-emerald-300"
                        >
                          <Check className="h-3.5 w-3.5" /> {name}
                        </span>
                      );
                    }
                    return (
                      <span
                        key={name}
                        className="inline-flex items-center gap-1 rounded-lg border border-purple-300 bg-purple-50 dark:border-purple-500/30 dark:bg-purple-500/15 px-3 py-1.5 font-bold text-purple-800 dark:text-purple-200"
                      >
                        ☆ {name}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Attributes */}
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
            Attributs de la fiche
          </h3>
          <span
            className={`rounded-md px-2.5 py-1 text-[10px] font-extrabold uppercase ${
              missingAttrs.length
                ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
            }`}
          >
            +{missingAttrs.length} OPPORTUNITÉ(S)
          </span>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          {missingAttrs.map((a) => (
            <span
              key={a}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-500/15 px-3 py-1.5 font-bold text-amber-800 dark:text-amber-300"
            >
              <Plus className="h-3.5 w-3.5" /> {a}
            </span>
          ))}
          {sharedAttrs.map((a) => (
            <span
              key={a}
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 dark:border-emerald-500/30 dark:bg-emerald-500/15 px-3 py-1.5 font-bold text-emerald-800 dark:text-emerald-300"
            >
              <Check className="h-3.5 w-3.5" /> {a}
            </span>
          ))}
          {yoursOnlyAttrs.map((a) => (
            <span
              key={a}
              className="inline-flex items-center gap-1 rounded-lg border border-purple-300 bg-purple-50 dark:border-purple-500/30 dark:bg-purple-500/15 px-3 py-1.5 font-bold text-purple-800 dark:text-purple-200"
            >
              ☆ {a}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
