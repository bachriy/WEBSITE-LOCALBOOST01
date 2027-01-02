import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import type { CheckoutSelection, Lang, RouteState } from '../types/site';
import { PRICING_TIERS } from '../data/contentData';
import { UI_COPY, t } from '../data/translations';
import { FeatureInfoTooltip } from './FeatureInfoTooltip';

interface PricingPreviewSectionProps {
  lang: Lang;
  onNavigate: (r: RouteState) => void;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
}

const TITLE_PARTS: Record<Lang, { before: string; highlight: string }> = {
  en: { before: 'Transparent,', highlight: 'scalable pricing' },
  fr: { before: 'Des tarifs', highlight: 'transparents et évolutifs' },
  es: { before: 'Precios', highlight: 'claros y escalables' },
};

const TIER_ACCENTS = [
  {
    bar: 'from-[#64748B] via-[#16B8A6] to-[#3B6BFF]',
    glow: 'bg-[#16B8A6]/12',
    hoverBorder: 'hover:border-[#16B8A6]/50 dark:hover:border-[#2DD4BF]/45',
  },
  {
    bar: 'from-[#16B8A6] via-[#2DD4BF] to-[#3B6BFF]',
    glow: 'bg-[#16B8A6]/16',
    hoverBorder: 'hover:border-[#16B8A6]/60 dark:hover:border-[#2DD4BF]/55',
  },
  {
    bar: 'from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]',
    glow: 'bg-[#16B8A6]/26',
    hoverBorder: 'hover:border-[#2DD4BF]/80',
  },
  {
    bar: 'from-[#3B6BFF] via-[#618EFF] to-[#16B8A6]',
    glow: 'bg-[#3B6BFF]/18',
    hoverBorder: 'hover:border-[#3B6BFF]/55 dark:hover:border-[#618EFF]/55',
  },
];

export function PricingPreviewSection({
  lang,
  onNavigate,
  onOpenAuth,
}: PricingPreviewSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [billing, setBilling] = useState<'monthly' | 'quarterly' | 'annual'>('annual');
  const [locations, setLocations] = useState(1);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const discountFactor =
    locations >= 11 ? 0.65 : locations >= 6 ? 0.72 : locations >= 2 ? 0.85 : 1;
  const titleParts = TITLE_PARTS[lang];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F7F9FC]"
    >
      {/* Subtle architectural dot-grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18] dark:opacity-[0.12]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(100, 116, 139, 0.45) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'radial-gradient(ellipse 80% 78% at 50% 55%, black 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 78% at 50% 55%, black 25%, transparent 100%)',
        }}
      />

      {/* Ambient teal & electric-blue glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#16B8A6]/12 dark:bg-[#16B8A6]/16 blur-[95px] lb-pin-halo"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-[#3B6BFF]/12 dark:bg-[#3B6BFF]/16 blur-[95px] lb-pin-halo"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2
              className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white ${
                visible ? 'lb-headline-enter-right' : 'opacity-0'
              }`}
            >
              {titleParts.before}{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-[#0E7A6E] via-[#3B6BFF] to-[#0E7A6E] dark:from-[#2DD4BF] dark:via-[#618EFF] dark:to-[#2DD4BF] bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow">
                  {titleParts.highlight}
                </span>
                <span
                  aria-hidden="true"
                  className={`block h-[3px] mt-1 rounded-full bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#16B8A6] origin-right transition-transform duration-900 ease-out delay-300 ${
                    visible ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </span>
            </h2>
          </div>

          <div
            className={`flex flex-wrap items-center gap-4 transition-all duration-700 delay-150 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            <div className="inline-flex rounded-xl bg-white dark:bg-[#0D1117] border border-[#E5EAF1] dark:border-[#1D232D] p-1">
              {(['monthly', 'quarterly', 'annual'] as const).map((cycle) => (
                <button
                  key={cycle}
                  type="button"
                  onClick={() => setBilling(cycle)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    billing === cycle
                      ? 'bg-[#14213D] text-white'
                      : 'text-[#475569] hover:text-[#14213D] dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {cycle === 'monthly'
                    ? lang === 'fr' ? 'Mensuel' : lang === 'es' ? 'Mensual' : 'Monthly'
                    : cycle === 'quarterly'
                    ? lang === 'fr' ? 'Trimestriel' : lang === 'es' ? 'Trimestral' : 'Quarterly'
                    : lang === 'fr' ? 'Annuel' : lang === 'es' ? 'Anual' : 'Annual'}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-2 rounded-xl bg-white dark:bg-[#0D1117] border border-[#E5EAF1] dark:border-[#1D232D] px-3 py-1.5 text-xs">
              <span className="text-[#64748B] dark:text-slate-400">
                {lang === 'fr' ? 'Fiches' : lang === 'es' ? 'Locales' : 'Locations'}
              </span>
              <button
                type="button"
                onClick={() => setLocations((v) => Math.max(1, v - 1))}
                className="h-6 w-6 rounded bg-[#F7F9FC] dark:bg-[#141922] font-bold text-[#14213D] dark:text-white"
              >
                -
              </button>
              <span className="font-mono-data font-bold text-[#14213D] dark:text-white w-5 text-center">
                {locations}
              </span>
              <button
                type="button"
                onClick={() => setLocations((v) => Math.min(25, v + 1))}
                className="h-6 w-6 rounded bg-[#F7F9FC] dark:bg-[#141922] font-bold text-[#14213D] dark:text-white"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* 3D perspective stage for staggered depth reveal */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
          style={{ perspective: '1400px' }}
        >
          {PRICING_TIERS.map((tier, idx) => {
            const cycleMonths = billing === 'annual' ? 12 : billing === 'quarterly' ? 3 : 1;
            const totalForCycle = Math.round(tier[billing] * discountFactor);
            const perMonth = Math.round(totalForCycle / cycleMonths);
            const showStrike = tier.id !== 'free' && perMonth < tier.monthly;
            const accent = TIER_ACCENTS[idx] || TIER_ACCENTS[0];
            const staggerDelayMs = 100 + idx * 170;

            return (
              <div
                key={tier.id}
                style={{ animationDelay: `${staggerDelayMs}ms` }}
                className={`group relative overflow-hidden rounded-2xl p-6 flex flex-col justify-between border transition-all duration-300 hover:-translate-y-1.5 ${
                  tier.highlight
                    ? 'bg-[#14213D] dark:bg-[#0D1729] text-white border-[#16B8A6]/45 shadow-[0_20px_50px_rgba(20,33,61,0.22)] dark:shadow-[0_22px_55px_rgba(22,184,166,0.12)] hover:shadow-[0_24px_56px_rgba(22,184,166,0.22)]'
                    : 'bg-white dark:bg-[#0B0F16] text-[#202B3C] dark:text-slate-200 border-[#E5EAF1] dark:border-[#1D232D] hover:shadow-[0_22px_50px_rgba(20,33,61,0.12)] dark:hover:shadow-[0_22px_55px_rgba(0,0,0,0.65)]'
                } ${accent.hoverBorder} ${visible ? 'lb-depth-emerge' : 'opacity-0'}`}
              >
                {/* Top gradient accent hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] overflow-hidden"
                >
                  <div
                    className={`h-full w-full bg-gradient-to-r ${accent.bar} ${
                      tier.highlight ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'
                    } transition-opacity`}
                  />
                </div>

                {/* Inner corner ambient glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full ${accent.glow} blur-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
                />

                <div className="relative">
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      className={`font-display text-lg font-bold ${
                        tier.highlight ? 'text-white' : 'text-[#14213D] dark:text-white'
                      }`}
                    >
                      {t(tier.name, lang)}
                    </h3>
                    {tier.highlight && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#16B8A6]/45 bg-[#16B8A6]/18 px-2 py-0.5 text-[10px] font-bold text-[#5EEAD4] whitespace-nowrap shrink-0">
                        <Sparkles className="h-2.5 w-2.5" />
                        {tier.id === 'system-pro'
                          ? lang === 'fr' ? 'Tout-en-un' : lang === 'es' ? 'Todo en uno' : 'All-in-one'
                          : lang === 'fr' ? 'Populaire' : lang === 'es' ? 'Popular' : 'Popular'}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-1 text-xs ${
                      tier.highlight ? 'text-slate-300' : 'text-[#64748B] dark:text-slate-400'
                    }`}
                  >
                    {t(tier.audience, lang)}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1.5 tabular-nums">
                    {showStrike && (
                      <span
                        className={`text-sm line-through ${
                          tier.highlight ? 'text-slate-300' : 'text-[#64748B]'
                        }`}
                      >
                        ${tier.monthly}
                      </span>
                    )}
                    <span className="font-display text-3xl font-extrabold">${perMonth}</span>
                    <span
                      className={`text-xs ${
                        tier.highlight ? 'text-slate-300' : 'text-[#64748B] dark:text-slate-400'
                      }`}
                    >
                      {lang === 'fr' ? '/mois' : lang === 'es' ? '/mes' : '/mo'}
                    </span>
                  </div>

                  {tier.id !== 'free' && billing !== 'monthly' && (
                    <p
                      className={`mt-0.5 text-[11px] tabular-nums ${
                        tier.highlight ? 'text-[#5EEAD4]' : 'text-[#0E7A6E] dark:text-[#2DD4BF]'
                      }`}
                    >
                      {billing === 'annual'
                        ? lang === 'fr'
                          ? `Facturé ${totalForCycle.toLocaleString()} $/an`
                          : lang === 'es'
                          ? `Facturado $${totalForCycle.toLocaleString()}/año`
                          : `Billed $${totalForCycle.toLocaleString()}/yr`
                        : lang === 'fr'
                        ? `Facturé ${totalForCycle.toLocaleString()} $/trim.`
                        : lang === 'es'
                        ? `Facturado $${totalForCycle.toLocaleString()}/trim.`
                        : `Billed $${totalForCycle.toLocaleString()}/qtr`}
                      {locations > 1 ? ` · ×${locations}` : ''}
                    </p>
                  )}

                  <p
                    className={`mt-1 text-[11px] ${
                      tier.highlight ? 'text-slate-400' : 'text-[#64748B] dark:text-slate-400'
                    }`}
                  >
                    {tier.keywords}{' '}
                    {lang === 'fr' ? 'mots-clés' : lang === 'es' ? 'palabras clave' : 'keywords'} ·{' '}
                    {tier.audits}
                  </p>

                  {/* Animated accent progress rule under pricing */}
                  <div
                    aria-hidden="true"
                    className={`mt-4 h-[2px] w-full overflow-hidden rounded-full ${
                      tier.highlight ? 'bg-white/10' : 'bg-[#E5EAF1] dark:bg-white/10'
                    }`}
                  >
                    <div
                      style={{ transitionDelay: `${staggerDelayMs + 260}ms` }}
                      className={`h-full rounded-full bg-gradient-to-r ${accent.bar} origin-left transition-transform duration-700 ease-out ${
                        visible ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </div>

                  <ul
                    className={`mt-4 space-y-2.5 text-xs ${
                      tier.highlight ? 'text-slate-200' : 'text-[#334155] dark:text-slate-300'
                    }`}
                  >
                    {tier.features.map((f) => (
                      <li key={f.en} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-[#16B8A6] shrink-0 mt-0.5" />
                        <span className="inline-flex flex-wrap items-center gap-1.5 leading-snug">
                          <span>{t(f, lang)}</span>
                          {f.info && (
                            <FeatureInfoTooltip
                              text={t(f.info, lang)}
                              label={t(f, lang)}
                              dark={Boolean(tier.highlight)}
                            />
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenAuth('signup', {
                      source: 'saas-plan',
                      planId: tier.id,
                      billing,
                    })
                  }
                  className={`relative mt-6 w-full rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                    tier.highlight
                      ? 'bg-[#16B8A6] text-[#0B1426] hover:bg-[#19ccb8]'
                      : 'bg-[#14213D] text-white hover:bg-[#1c2d52]'
                  }`}
                >
                  {t(tier.cta, lang)}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <a
            href={`/pricing${lang !== 'en' ? `?lang=${lang}` : ''}`}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate({ page: 'pricing' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:text-[#0E7A6E] dark:hover:text-[#2DD4BF] inline-flex items-center gap-1.5 transition-colors"
          >
            <span>
              {lang === 'fr'
                ? 'Voir le tableau comparatif complet'
                : lang === 'es'
                ? 'Ver tabla comparativa completa'
                : 'View full plan comparison'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
