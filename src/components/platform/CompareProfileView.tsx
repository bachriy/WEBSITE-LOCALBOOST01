import { useMemo, useState } from 'react';
import {
  Check,
  ChevronRight,
  Coins,
  Layers,
  MapPin,
  Phone,
  Plus,
  RefreshCw,
  Sparkles,
  Star,
  Globe,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import { buildYouAndCompetitors } from './localSeoIntelligenceData';

interface CompareProfileViewProps {
  lang: Lang;
  businessName: string;
  city: string;
  primaryKeyword: string;
  credits?: number;
  onAddCredits?: (delta: number) => void;
  onAction?: (label: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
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

  const rival = competitors.find((c) => c.id === selectedId) || competitors[0];

  const runAnalysis = () => {
    setScanning(true);
    window.setTimeout(() => {
      setScanning(false);
      setHasAnalyzed(true);
      onAddCredits?.(-60);
      onAction?.(`Comparaison de fiche lancée face à ${rival.name} (60 crédits)`, 'SEO');
    }, 900);
  };

  // Compute service & attribute diffs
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

  const primaryAdoption = [
    { label: rival.primaryCategory, pct: 60, isRival: true, isYou: you.primaryCategory === rival.primaryCategory },
    { label: you.primaryCategory, pct: 40, isYou: true, isRival: you.primaryCategory === rival.primaryCategory },
  ].filter((item, idx, arr) => arr.findIndex((x) => x.label === item.label) === idx);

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
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-bold text-[#14213D] dark:text-white">
          {['Catégorie principale', 'Catégories secondaires', 'Services', 'Attributs'].map((sig) => (
            <div key={sig} className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/5 p-3">
              {sig}
            </div>
          ))}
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
    <div className="space-y-5">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#14213D] dark:text-white flex flex-wrap items-center gap-2">
            <span>Comparer votre fiche</span>
            <span className="rounded-lg bg-[#ECFDF5] dark:bg-[#072220] px-2.5 py-0.5 text-xs font-bold text-[#0E7A6E] dark:text-[#2DD4BF]">
              VOTRE FICHE #{you.avgRank.toFixed(1)}
            </span>
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Comparez vos catégories, services et attributs face à chaque concurrent du Top 10 local.
          </p>
        </div>

        <button
          type="button"
          disabled={scanning}
          onClick={runAnalysis}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0E7A6E] hover:bg-[#0b665c] px-4 py-2 text-xs font-bold text-white disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${scanning ? 'animate-spin' : ''}`} />
          <span>{scanning ? 'Actualisation…' : 'Actualiser'}</span>
          <span className="rounded bg-white/20 px-1.5 py-0.5 font-mono-data text-[10px] inline-flex items-center gap-0.5">
            <Coins className="h-3 w-3 text-[#F4B942]" /> 60
          </span>
        </button>
      </div>

      {/* Horizontal Competitor Selector Carousel */}
      <div className="overflow-x-auto pb-2">
        <div className="flex gap-3 min-w-max">
          {competitors.map((comp) => {
            const active = comp.id === rival.id;
            return (
              <button
                key={comp.id}
                type="button"
                onClick={() => setSelectedId(comp.id)}
                className={`w-64 text-left rounded-2xl border p-4 transition-all shrink-0 flex flex-col justify-between gap-3 ${
                  active
                    ? 'border-[#0E7A6E] bg-[#ECFDF5]/60 dark:bg-[#072220] shadow-sm'
                    : 'border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] hover:border-[#16B8A6]/60'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-data text-xs font-extrabold text-[#0E7A6E] dark:text-[#2DD4BF]">
                      #{comp.avgRank.toFixed(1)}
                    </span>
                    {comp.isTopCompetitor && (
                      <span className="rounded bg-amber-100 text-amber-800 px-1.5 py-0.5 text-[9px] font-extrabold uppercase">
                        Top concurrent
                      </span>
                    )}
                  </div>
                  <p className="font-display text-sm font-extrabold text-[#14213D] dark:text-white truncate">
                    {comp.name}
                  </p>
                  <p className="text-[11px] text-[#64748B] truncate">{comp.primaryCategory}</p>
                  <p className="text-[11px] text-[#64748B] inline-flex items-center gap-1.5 tabular-nums">
                    <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                    <strong className="text-[#14213D] dark:text-white">{comp.rating.toFixed(1)}</strong>
                    <span>({comp.reviews} avis)</span>
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E5EAF1] dark:border-white/10 flex items-center justify-between text-[11px] font-bold">
                  <span className={active ? 'text-[#0E7A6E] dark:text-[#2DD4BF]' : 'text-[#64748B]'}>
                    {active ? 'Sélectionné' : 'Comparer'}
                  </span>
                  <ChevronRight className={`h-3.5 w-3.5 ${active ? 'text-[#0E7A6E]' : 'text-[#94A3B8]'}`} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Identity Signals: Address / Website / Phone */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[
          { icon: MapPin, title: 'Adresse visible', yourVal: you.address, rivalVal: rival.address, pct: '90% Top 10' },
          { icon: Globe, title: 'Site web lié', yourVal: you.website, rivalVal: rival.website, pct: '80% Top 10' },
          { icon: Phone, title: 'Numéro de téléphone', yourVal: you.phone, rivalVal: rival.phone, pct: '100% Top 10' },
        ].map((card) => {
          const Icon = card.icon;
          const isHttpsIssue = card.title === 'Site web lié' && card.yourVal.startsWith('http://') && card.rivalVal.startsWith('https://');
          return (
            <div key={card.title} className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#14213D] dark:text-white">
                  <Icon className="h-3.5 w-3.5 text-[#0E7A6E]" />
                  {card.title}
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[9px] font-extrabold uppercase ${
                    isHttpsIssue
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-700'
                  }`}
                >
                  {isHttpsIssue ? '+1 OPPORTUNITÉ' : 'IDENTIQUE'}
                </span>
              </div>

              <div className="space-y-1.5 text-[11px]">
                <div className={`rounded-lg border px-2.5 py-2 ${isHttpsIssue ? 'border-amber-200 bg-amber-50/70 text-amber-900' : 'border-emerald-200 bg-emerald-50/70 text-emerald-900'}`}>
                  <p className="text-[9px] font-bold uppercase opacity-75">Vous</p>
                  <p className="font-semibold truncate">{card.yourVal}</p>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-2.5 py-2 text-emerald-900">
                  <p className="text-[9px] font-bold uppercase opacity-75">{rival.name}</p>
                  <p className="font-semibold truncate">{card.rivalVal}</p>
                </div>
              </div>
              <p className="text-[10px] font-semibold text-[#64748B] text-right">{card.pct}</p>
            </div>
          );
        })}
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
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-amber-100 text-amber-800'
            }`}
          >
            {you.primaryCategory === rival.primaryCategory ? 'IDENTIQUE' : '+1 OPPORTUNITÉ'}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          {you.primaryCategory !== rival.primaryCategory && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 font-bold text-amber-800">
              <Plus className="h-3.5 w-3.5" />
              {rival.primaryCategory} (chez {rival.name})
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-lg border border-purple-300 bg-purple-50 px-3 py-1.5 font-bold text-purple-800">
            <Sparkles className="h-3.5 w-3.5" />
            {you.primaryCategory} (vous)
          </span>
        </div>

        <div className="pt-2 border-t border-[#E5EAF1] dark:border-white/10 space-y-2.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
            Adoption dans le Top 10 concurrents
          </p>
          {primaryAdoption.map((bar) => (
            <div key={bar.label} className="space-y-1 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#14213D] dark:text-white flex items-center gap-2">
                  <span>{bar.label}</span>
                  {bar.isYou && <span className="rounded bg-purple-100 px-1.5 py-0.5 text-[9px] font-extrabold text-purple-700">VOUS</span>}
                  {bar.isRival && <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-800">{rival.name}</span>}
                </span>
                <span className="font-mono-data font-bold text-[#0E7A6E]">{bar.pct}%</span>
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
          <span className={`rounded-md px-2.5 py-1 text-[10px] font-extrabold uppercase ${missingSecCats.length ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-700'}`}>
            {missingSecCats.length ? `+${missingSecCats.length} OPPORTUNITÉ` : 'ALIGNÉ'}
          </span>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          {missingSecCats.map((c) => (
            <span key={c} className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 font-bold text-amber-800">
              <Plus className="h-3.5 w-3.5" /> {c}
            </span>
          ))}
          {sharedSecCats.map((c) => (
            <span key={c} className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 font-bold text-emerald-800">
              <Check className="h-3.5 w-3.5" /> {c}
            </span>
          ))}
          {yoursOnlySecCats.map((c) => (
            <span key={c} className="inline-flex items-center gap-1 rounded-lg border border-purple-300 bg-purple-50 px-3 py-1.5 font-bold text-purple-800">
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
          <span className="rounded-md bg-amber-100 text-amber-800 px-2.5 py-1 text-[10px] font-extrabold uppercase">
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
                        <span key={name} className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 font-bold text-amber-800">
                          <Plus className="h-3.5 w-3.5" /> {name}
                        </span>
                      );
                    }
                    if (hasYou && hasRival) {
                      return (
                        <span key={name} className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 font-bold text-emerald-800">
                          <Check className="h-3.5 w-3.5" /> {name}
                        </span>
                      );
                    }
                    return (
                      <span key={name} className="inline-flex items-center gap-1 rounded-lg border border-purple-300 bg-purple-50 px-3 py-1.5 font-bold text-purple-800">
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
          <span className={`rounded-md px-2.5 py-1 text-[10px] font-extrabold uppercase ${missingAttrs.length ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-700'}`}>
            +{missingAttrs.length} OPPORTUNITÉ(S)
          </span>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          {missingAttrs.map((a) => (
            <span key={a} className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 font-bold text-amber-800">
              <Plus className="h-3.5 w-3.5" /> {a}
            </span>
          ))}
          {sharedAttrs.map((a) => (
            <span key={a} className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 font-bold text-emerald-800">
              <Check className="h-3.5 w-3.5" /> {a}
            </span>
          ))}
          {yoursOnlyAttrs.map((a) => (
            <span key={a} className="inline-flex items-center gap-1 rounded-lg border border-purple-300 bg-purple-50 px-3 py-1.5 font-bold text-purple-800">
              ☆ {a}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
