import { useState, lazy, Suspense } from 'react';
import {
  ArrowRight,
  Search,
} from 'lucide-react';
import type { CheckoutSelection, Lang, RouteState } from '../types/site';
import { ASSETS } from '../data/assets';
import { UI_COPY, t } from '../data/translations';
import { HeroShowcasePhone } from '../components/HeroShowcasePhone';

const BusinessAuditModal = lazy(() =>
  import('../components/BusinessAuditModal').then((m) => ({ default: m.BusinessAuditModal }))
);
import { ManagedSeoShowcase } from '../components/ManagedSeoShowcase';
import { AudienceSpotlightBand } from '../components/AudienceSpotlightBand';
import { ThreePillarsSection } from '../components/ThreePillarsSection';
import { PricingPreviewSection } from '../components/PricingPreviewSection';
import {
  CoreServicesSection,
  FaqSection,
  FinalCtaSection,
  RoiSection,
} from '../components/HomeSections';
import { GrowthMethodSection } from '../components/GrowthMethodSection';

interface HomePageProps {
  lang: Lang;
  onNavigate: (r: RouteState) => void;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
}

export function HomePage({ lang, onNavigate, onOpenAuth }: HomePageProps) {
  const [query, setQuery] = useState('');
  const [auditOpen, setAuditOpen] = useState(false);

  const go = (r: RouteState) => {
    onNavigate(r);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuditOpen(true);
  };

  return (
    <div className="bg-[#F7F9FC] text-[#202B3C]">
      {/* HERO SECTION (Refreshed twilight urban grid showcase) */}
      <section className="relative bg-[#070E1C] text-white overflow-hidden">
        <img
          src={ASSETS.heroAtlasBg}
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-28 pointer-events-none select-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#070E1C]/96 via-[#0B1426]/86 to-[#0B1426]/74"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#070E1C]/70 via-transparent to-[#0B1426]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 pt-16 pb-16 lg:pt-24 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1.5 backdrop-blur-sm"
                aria-label={t(UI_COPY.hero.ratingBadgeAria, lang)}
              >
                <svg
                  viewBox="0 0 26 24"
                  className="h-5 w-[22px] shrink-0"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M13.8 6.6A7 7 0 1 0 18 13H12.2"
                    stroke="#618EFF"
                    strokeWidth="3.2"
                    strokeLinecap="butt"
                    strokeLinejoin="miter"
                  />
                  <text
                    x="16.4"
                    y="10.2"
                    fill="#618EFF"
                    fontSize="10"
                    fontWeight="800"
                    fontFamily="Manrope, system-ui, sans-serif"
                  >
                    2
                  </text>
                </svg>
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <svg
                      key={starIdx}
                      viewBox="0 0 20 20"
                      className="h-4 w-4 shrink-0"
                      fill="#FF5A3C"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 0 0-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 0 0-1.176 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 0 0-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.957Z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm font-bold tracking-tight text-[#8FB2FF] tabular-nums whitespace-nowrap">
                  {t(UI_COPY.hero.ratingBadge, lang)}
                </span>
              </div>
              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)' }}
              >
                {t(UI_COPY.hero.headline, lang)}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-slate-300 max-w-2xl">
                {t(UI_COPY.hero.subheadline, lang)}
              </p>

              {/* Interactive search input matching izyLocal */}
              <form
                onSubmit={handleScanSubmit}
                className="flex flex-col sm:flex-row gap-2.5 max-w-xl pt-2"
              >
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t(UI_COPY.hero.searchPlaceholder, lang)}
                    aria-label={t(UI_COPY.hero.searchPlaceholder, lang)}
                    className="w-full rounded-lg border border-white/15 bg-white/10 pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#16B8A6] focus:bg-white/15 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-3 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t(UI_COPY.hero.searchCta, lang)}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-5 pt-1 text-sm">
                <a
                  href={`/features${lang !== 'en' ? `?lang=${lang}` : ''}`}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    go({ page: 'features' });
                  }}
                  className="font-semibold text-white underline underline-offset-4 decoration-[#16B8A6] hover:text-[#2DD4BF] transition-colors"
                >
                  {t(UI_COPY.hero.secondaryCta, lang)}
                </a>
              </div>
              <p className="text-xs text-slate-400">{t(UI_COPY.hero.demoNote, lang)}</p>
            </div>

            <div className="lg:col-span-5">
              <HeroShowcasePhone lang={lang} businessName={query} />
            </div>
          </div>

          {/* 4-column Proof Strip below hero split */}
          <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {UI_COPY.hero.proofLabels.map((item) => (
              <div key={item.value} className="space-y-1.5">
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums tracking-tight">
                  {item.value}
                </p>
                <p className="text-sm font-semibold text-slate-100 leading-snug">
                  {t(item.label, lang)}
                </p>
                <p className="text-xs leading-relaxed text-slate-400">
                  {t(item.detail, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MANAGED LOCAL SEO BAND */}
      <ManagedSeoShowcase lang={lang} />

      {/* TARGET AUDIENCE BAND */}
      <AudienceSpotlightBand lang={lang} />

      {/* THREE-PILLAR FLYWHEEL (Local Authority System) */}
      <ThreePillarsSection lang={lang} />

      {/* THE 7 DEDICATED CORE SERVICES */}
      <CoreServicesSection lang={lang} onNavigate={onNavigate} />

      {/* ROI CALCULATOR */}
      <RoiSection lang={lang} />

      {/* PRICING PREVIEW */}
      <PricingPreviewSection
        lang={lang}
        onNavigate={onNavigate}
        onOpenAuth={onOpenAuth}
      />

      {/* 5-STEP GROWTH METHOD */}
      <GrowthMethodSection lang={lang} onNavigate={onNavigate} />

      {/* FAQ */}
      <FaqSection lang={lang} />

      {/* FINAL CTA */}
      <FinalCtaSection
        lang={lang}
        onNavigate={onNavigate}
        onOpenAuth={onOpenAuth}
      />

      {auditOpen && (
        <Suspense fallback={null}>
          <BusinessAuditModal
            open={auditOpen}
            lang={lang}
            initialQuery={query}
            onClose={() => setAuditOpen(false)}
            onQueryChange={setQuery}
            onOpenAuth={onOpenAuth}
          />
        </Suspense>
      )}
    </div>
  );
}
