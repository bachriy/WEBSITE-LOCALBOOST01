import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  Cpu,
  Globe,
  BarChart3,
} from 'lucide-react';
import type { CheckoutSelection, Lang, RouteState } from '../types/site';
import {
  BUSINESS_SCENARIOS,
  COMPARISON_MATRIX,
  OVERVIEW_PACKAGES,
  PACKAGE_BREAKDOWNS,
  PLATFORM_HIGHLIGHTS,
  PRICING_FAQS,
} from '../data/pricingOverviewData';
import { t } from '../data/translations';
import { SectionBackdrop, SectionOrnament } from '../components/SectionMotion';

interface PricingPageProps {
  lang: Lang;
  onNavigate: (r: RouteState) => void;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
}

const HIGHLIGHT_ICONS = [BarChart3, Cpu, ShieldCheck, Globe];

function renderMatrixCell(value: string | boolean) {
  if (value === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#16B8A6]/15 text-[#0E7A6E] dark:text-[#2dd4bf]">
        <Check className="h-3.5 w-3.5" aria-label="Included" />
      </span>
    );
  }
  if (value === false) {
    return <span className="text-[#94A3B8]" aria-label="Not included">—</span>;
  }
  return <span className="text-xs font-medium text-[#334155] dark:text-slate-300 tabular-nums">{value}</span>;
}

export function PricingPage({ lang, onNavigate, onOpenAuth }: PricingPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#F7F9FC] dark:bg-black text-[#202B3C] dark:text-slate-100">
      {/* 1. HERO & 4 PACKAGES OVERVIEW */}
      <section className="relative overflow-hidden bg-white dark:bg-[#050608] border-b border-[#E5EAF1] dark:border-[#1d232d]">
        <SectionBackdrop variant="white" withBeams />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 pt-16 pb-14 lg:pt-20 lg:pb-16">
          <div className="max-w-3xl">
            <SectionOrnament
              visible
              kicker={
                lang === 'fr'
                  ? 'Forfaits & Tarifs'
                  : lang === 'es'
                  ? 'Planes y precios'
                  : 'Packages and pricing'
              }
            />
            <h1
              className="mt-3 font-display font-extrabold tracking-tight leading-[1.08] text-[#0B1426] dark:text-white text-balance lb-headline-enter-right"
              style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.65rem)' }}
            >
              {lang === 'fr' ? (
                <>
                  Quatre façons de travailler ensemble.{' '}
                  <span className="bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow bg-gradient-to-r from-[#0E7A6E] via-[#3B6BFF] to-[#0E7A6E] dark:from-[#2DD4BF] dark:via-[#618EFF] dark:to-[#2DD4BF]">
                    Un seul objectif : plus de clients.
                  </span>
                </>
              ) : lang === 'es' ? (
                <>
                  Cuatro formas de trabajar juntos.{' '}
                  <span className="bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow bg-gradient-to-r from-[#0E7A6E] via-[#3B6BFF] to-[#0E7A6E] dark:from-[#2DD4BF] dark:via-[#618EFF] dark:to-[#2DD4BF]">
                    Un objetivo: más clientes.
                  </span>
                </>
              ) : (
                <>
                  Four ways to work with us.{' '}
                  <span className="bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow bg-gradient-to-r from-[#0E7A6E] via-[#3B6BFF] to-[#0E7A6E] dark:from-[#2DD4BF] dark:via-[#618EFF] dark:to-[#2DD4BF]">
                    One goal: more booked jobs.
                  </span>
                </>
              )}
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-slate-300 max-w-2xl">
              {lang === 'fr'
                ? 'Ce que comprend chaque formule, son tarif exact et le déroulement des premières semaines. Aucun paiement réel n’est activé dans cet aperçu.'
                : lang === 'es'
                ? 'Qué incluye cada plan, su precio exacto y cómo arrancan las primeras semanas. No se procesan pagos reales en esta vista previa.'
                : 'Everything each package includes, what it costs, and how the first weeks unfold. Pick the one that fits, or start free and upgrade anytime. No live billing is active in this preview.'}
            </p>
          </div>

          {/* 4 Package Cards */}
          <div
            className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch"
            style={{ perspective: '1400px' }}
          >
            {OVERVIEW_PACKAGES.map((pkg, idx) => {
              const isHighlight = Boolean(pkg.highlight);
              return (
                <article
                  key={pkg.id}
                  style={{ animationDelay: `${80 + idx * 140}ms` }}
                  className={`relative rounded-2xl flex flex-col justify-between overflow-hidden lb-depth-emerge transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                    isHighlight
                      ? 'bg-[#0B1426] dark:bg-[#0c1d21] text-white border-2 border-[#16B8A6] shadow-xl lg:-my-2'
                      : 'bg-[#F0F4F8] dark:bg-[#0c1017] text-[#14213D] dark:text-slate-100 border border-[#DCE4EE] dark:border-[#1f2735]'
                  }`}
                >
                  <div>
                    {isHighlight && pkg.popularTag && (
                      <div className="bg-[#F4B942] px-4 py-1.5 text-center text-[11px] font-bold tracking-wide text-[#0B1426]">
                        {t(pkg.popularTag, lang)}
                      </div>
                    )}
                    <div className="p-6">
                      <p
                        className={`text-xs italic leading-snug ${
                          isHighlight ? 'text-[#7BE4D7]' : 'text-[#475569] dark:text-slate-400'
                        }`}
                      >
                        {t(pkg.quote, lang)}
                      </p>
                      <h2
                        className={`mt-2.5 font-display text-2xl font-extrabold tracking-tight ${
                          isHighlight ? 'text-white' : 'text-[#0B1426] dark:text-white'
                        }`}
                      >
                        {t(pkg.title, lang)}
                      </h2>
                      <p
                        className={`mt-2 font-display text-3xl font-extrabold tabular-nums tracking-tight ${
                          isHighlight ? 'text-white' : 'text-[#0B1426] dark:text-white'
                        }`}
                      >
                        {t(pkg.priceDisplay, lang)}
                      </p>
                      <p
                        className={`mt-2 text-xs leading-relaxed ${
                          isHighlight ? 'text-slate-300' : 'text-[#64748B] dark:text-slate-400'
                        }`}
                      >
                        {t(pkg.priceNote, lang)}
                      </p>

                      <div
                        className={`my-5 h-px ${
                          isHighlight ? 'bg-white/15' : 'bg-[#DCE4EE] dark:bg-[#1f2735]'
                        }`}
                      />

                      <ul
                        className={`space-y-2.5 text-xs leading-relaxed ${
                          isHighlight ? 'text-slate-200' : 'text-[#334155] dark:text-slate-300'
                        }`}
                      >
                        {pkg.features.map((feat) => (
                          <li key={feat.en} className="flex items-start gap-2.5">
                            <span
                              className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                                isHighlight
                                  ? 'bg-[#16B8A6] text-[#0B1426]'
                                  : 'bg-[#0E7A6E] text-white dark:bg-[#16B8A6] dark:text-[#0B1426]'
                              }`}
                            >
                              <Check className="h-2.5 w-2.5 stroke-[3]" />
                            </span>
                            <span>{t(feat, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 space-y-3">
                    <button
                      type="button"
                      onClick={() => onOpenAuth('signup', pkg.selection)}
                      className={`w-full rounded-full px-4 py-3 text-xs font-bold whitespace-nowrap transition-colors ${
                        isHighlight
                          ? 'bg-[#16B8A6] text-[#0B1426] hover:bg-[#19ccb8]'
                          : 'bg-[#0B1426] text-white hover:bg-[#1c2d52] dark:bg-[#1c2533] dark:hover:bg-[#253143]'
                      }`}
                    >
                      {t(pkg.cta, lang)}
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection(pkg.anchorId)}
                      className={`w-full inline-flex items-center justify-center gap-1 text-xs font-semibold transition-colors ${
                        isHighlight
                          ? 'text-slate-200 hover:text-white'
                          : 'text-[#334155] dark:text-slate-300 hover:text-[#0E7A6E] dark:hover:text-[#16B8A6]'
                      }`}
                    >
                      <span className="underline underline-offset-4">{t(pkg.detailLabel, lang)}</span>
                      <ArrowDown className="h-3 w-3 shrink-0" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 4-Column Platform Highlights Strip */}
          <div className="mt-12 pt-8 border-t border-[#E5EAF1] dark:border-[#1d232d] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PLATFORM_HIGHLIGHTS.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <div key={item.value.en} className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6F7F5] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#16B8A6]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-extrabold text-[#0B1426] dark:text-white tabular-nums">
                      {t(item.value, lang)}
                    </p>
                    <p className="text-xs font-medium text-[#334155] dark:text-slate-300">
                      {t(item.label, lang)}
                    </p>
                    <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                      {t(item.detail, lang)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. FOUR DETAILED BREAKDOWN SECTIONS */}
      {PACKAGE_BREAKDOWNS.map((section) => {
        const isTinted = section.bandTone === 'tinted';
        return (
          <section
            key={section.id}
            id={section.id}
            className={`scroll-mt-20 border-b border-[#E5EAF1] dark:border-[#1d232d] ${
              isTinted ? 'bg-[#EEF4F6] dark:bg-[#070b10]' : 'bg-white dark:bg-[#000000]'
            }`}
          >
            <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-16 lg:py-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Left sticky summary column */}
                <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
                  <div>
                    <p className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6]">
                      {t(section.kicker, lang)}
                    </p>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1426] dark:text-white">
                      {t(section.title, lang)}
                    </h2>
                  </div>

                  <div
                    className={`rounded-2xl p-6 border ${
                      isTinted
                        ? 'bg-white dark:bg-[#0d121a] border-[#DCE4EE] dark:border-[#1f2735]'
                        : 'bg-[#F3F6FA] dark:bg-[#0d121a] border-[#E5EAF1] dark:border-[#1f2735]'
                    }`}
                  >
                    <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1426] dark:text-white tabular-nums">
                      {t(section.priceHeadline, lang)}
                    </p>
                    <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#475569] dark:text-slate-300">
                      {section.priceBullets.map((b) => (
                        <li key={b.en} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 rounded-full bg-[#0E7A6E] dark:bg-[#16B8A6] shrink-0" />
                          <span>{t(b, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                    <strong className="text-[#0B1426] dark:text-white">
                      {lang === 'fr' ? 'Idéal pour : ' : lang === 'es' ? 'Ideal para: ' : 'Best for: '}
                    </strong>
                    {t(section.bestFor, lang)}
                  </p>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenAuth('signup', section.selection)}
                      className="rounded-full bg-[#0E7A6E] dark:bg-[#16B8A6] px-5 py-2.5 text-xs sm:text-sm font-bold text-white dark:text-[#0B1426] hover:bg-[#0b665c] dark:hover:bg-[#19ccb8] transition-colors whitespace-nowrap"
                    >
                      {t(section.primaryCta, lang)}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (section.secondaryRoute.type === 'tools') {
                          onNavigate({ page: 'tools' });
                        } else {
                          onNavigate({ page: 'service', serviceId: section.secondaryRoute.serviceId });
                        }
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] dark:border-[#2c3647] bg-white dark:bg-transparent px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#0E7A6E] dark:hover:border-[#16B8A6] transition-colors whitespace-nowrap"
                    >
                      <span>{t(section.secondaryCta, lang)}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  </div>
                </div>

                {/* Right detail panels + dark 3-step timeline */}
                <div className="lg:col-span-7 space-y-5">
                  <p className="text-sm sm:text-base leading-relaxed text-[#334155] dark:text-slate-300 max-w-2xl">
                    {t(section.intro, lang)}
                  </p>

                  {section.panels.map((panel) => (
                    <div
                      key={panel.title.en}
                      className={`rounded-2xl p-6 border ${
                        panel.tone === 'white'
                          ? 'bg-white dark:bg-[#0c1017] border-[#DCE4EE] dark:border-[#1f2735]'
                          : 'bg-[#F0F4F8] dark:bg-[#0d121a] border-[#E5EAF1] dark:border-[#1f2735]'
                      }`}
                    >
                      <h3 className="font-display text-base font-bold text-[#0B1426] dark:text-white">
                        {t(panel.title, lang)}
                      </h3>
                      <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs sm:text-sm text-[#334155] dark:text-slate-300">
                        {panel.items.map((item) => (
                          <li key={item.en} className="flex items-start gap-2.5">
                            <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0E7A6E] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]">
                              <Check className="h-2.5 w-2.5 stroke-[3]" />
                            </span>
                            <span>{t(item, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  {/* Dark 3-step timeline */}
                  <div className="rounded-2xl bg-[#0B1426] dark:bg-[#0c1d21] text-white p-6 border border-[#14213D] dark:border-[#18383d]">
                    <h3 className="font-display text-sm font-bold text-white">
                      {lang === 'fr' ? 'Comment cela démarre' : lang === 'es' ? 'Cómo empieza' : 'How it starts'}
                    </h3>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-0 sm:divide-x sm:divide-white/15">
                      {section.timeline.map((step, i) => (
                        <div key={step.step.en} className={i === 0 ? 'sm:pr-5' : i === 2 ? 'sm:pl-5' : 'sm:px-5'}>
                          <p className="text-xs font-semibold text-[#16B8A6]">{t(step.step, lang)}</p>
                          <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-200">
                            {t(step.desc, lang)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* 3. FULL COMPARISON MATRIX TABLE */}
      <section className="bg-white dark:bg-[#000000] py-16 lg:py-20 border-b border-[#E5EAF1] dark:border-[#1d232d]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6]">
              {lang === 'fr' ? 'Comparatif détaillé' : lang === 'es' ? 'Comparativa detallada' : 'Compare packages'}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1426] dark:text-white">
              {lang === 'fr'
                ? 'Tout ce que vous obtenez, formule par formule.'
                : lang === 'es'
                ? 'Todo lo que incluye cada plan.'
                : 'Everything you get, side by side.'}
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#DCE4EE] dark:border-[#1f2735] bg-white dark:bg-[#0a0c10]">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-[#DCE4EE] dark:border-[#1f2735]">
                  <th className="py-4 px-5 text-xs font-semibold text-[#475569] dark:text-slate-400">
                    {lang === 'fr' ? 'Fonctionnalité' : lang === 'es' ? 'Qué obtienes' : 'What you get'}
                  </th>
                  <th className="py-4 px-4 text-center text-xs sm:text-sm font-bold text-[#0B1426] dark:text-white">
                    {lang === 'fr' ? 'Local SEO & Avis' : lang === 'es' ? 'SEO Local y Reseñas' : 'Local SEO & Reviews'}
                  </th>
                  <th className="py-4 px-4 text-center text-xs sm:text-sm font-bold text-[#0B1426] dark:text-white">
                    {lang === 'fr' ? 'Sites Web' : lang === 'es' ? 'Webs' : 'Websites'}
                  </th>
                  <th className="py-4 px-4 text-center text-xs sm:text-sm font-bold bg-[#0E7A6E] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]">
                    {lang === 'fr' ? 'Growth + Site Web' : lang === 'es' ? 'Growth + Web' : 'Growth + Website'}
                  </th>
                  <th className="py-4 px-4 text-center text-xs sm:text-sm font-bold text-[#0B1426] dark:text-white">
                    {lang === 'fr' ? 'Pro Multi-Sites' : lang === 'es' ? 'Pro Multi-Sede' : 'Pro Multi-Site'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1] dark:divide-[#1a202a] text-xs sm:text-sm">
                {COMPARISON_MATRIX.map((row) => (
                  <tr key={row.label.en} className="hover:bg-[#F7F9FC] dark:hover:bg-[#11161f] transition-colors">
                    <td className="py-3.5 px-5 font-medium text-[#202B3C] dark:text-slate-200">
                      {t(row.label, lang)}
                    </td>
                    <td className="py-3.5 px-4 text-center">{renderMatrixCell(row.seo)}</td>
                    <td className="py-3.5 px-4 text-center">{renderMatrixCell(row.websites)}</td>
                    <td className="py-3.5 px-4 text-center bg-[#EBF7F5]/70 dark:bg-[#072220]/70">
                      {renderMatrixCell(row.growthBundle)}
                    </td>
                    <td className="py-3.5 px-4 text-center">{renderMatrixCell(row.pro)}</td>
                  </tr>
                ))}
                <tr className="bg-[#F7F9FC] dark:bg-[#0d121a] border-t border-[#DCE4EE] dark:border-[#1f2735] font-display font-bold tabular-nums">
                  <td className="py-4 px-5 text-[#0B1426] dark:text-white">
                    {lang === 'fr' ? 'Tarif mensuel' : lang === 'es' ? 'Precio mensual' : 'Price'}
                  </td>
                  <td className="py-4 px-4 text-center text-[#0B1426] dark:text-white">
                    {lang === 'fr' ? 'Dès $97/mois' : lang === 'es' ? 'Desde $97/mes' : 'From $97/mo'}
                  </td>
                  <td className="py-4 px-4 text-center text-[#0B1426] dark:text-white">
                    {lang === 'fr' ? 'Dès $139/mois' : lang === 'es' ? 'Desde $139/mes' : 'From $139/mo'}
                  </td>
                  <td className="py-4 px-4 text-center bg-[#EBF7F5] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#16B8A6]">
                    {lang === 'fr' ? '$283/mois' : lang === 'es' ? '$283/mes' : '$283/mo'}
                  </td>
                  <td className="py-4 px-4 text-center text-[#0B1426] dark:text-white">
                    {lang === 'fr' ? '$169/mois' : lang === 'es' ? '$169/mes' : '$169/mo'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. ILLUSTRATIVE LOCAL-BUSINESS SCENARIOS MOSAIC (adapts PDF p.5 honestly) */}
      <section className="bg-[#EEF4F6] dark:bg-[#070b10] py-16 lg:py-20 border-b border-[#E5EAF1] dark:border-[#1d232d]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6]">
                {lang === 'fr'
                  ? 'Cas d’usage · Exemples illustratifs'
                  : lang === 'es'
                  ? 'Casos de uso · Ejemplos ilustrativos'
                  : 'How local teams use LocalBoost · Illustrative scenarios'}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1426] dark:text-white">
                {lang === 'fr'
                  ? 'Une formule pensée pour chaque activité locale.'
                  : lang === 'es'
                  ? 'Un plan adaptado a cada tipo de negocio local.'
                  : 'The right setup for every kind of local business.'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate({ page: 'solutions' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline whitespace-nowrap shrink-0"
            >
              <span>{lang === 'fr' ? 'Explorer toutes les solutions' : lang === 'es' ? 'Ver todas las soluciones' : 'Explore all solutions'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {BUSINESS_SCENARIOS.map((card) => {
              const toneClass =
                card.tone === 'navy'
                  ? 'bg-[#0B1426] text-white border-[#14213D]'
                  : card.tone === 'teal'
                  ? 'bg-[#0E7A6E] text-white border-[#0E7A6E] dark:bg-[#0d544c] dark:border-[#16B8A6]/40'
                  : card.tone === 'soft'
                  ? 'bg-[#F8FAFC] dark:bg-[#0d121a] text-[#14213D] dark:text-slate-100 border-[#DCE4EE] dark:border-[#1f2735]'
                  : 'bg-white dark:bg-[#0c1017] text-[#14213D] dark:text-slate-100 border-[#DCE4EE] dark:border-[#1f2735]';
              const isDarkCard = card.tone === 'navy' || card.tone === 'teal';
              return (
                <article
                  key={card.sector.en}
                  className={`rounded-2xl p-6 border flex flex-col justify-between min-h-[260px] ${toneClass}`}
                >
                  <div>
                    <p
                      className={`text-xs font-semibold ${
                        isDarkCard ? 'text-[#A7F3E9]' : 'text-[#0E7A6E] dark:text-[#16B8A6]'
                      }`}
                    >
                      {t(card.sector, lang)}
                    </p>
                    <h3 className={`mt-2.5 font-display text-lg font-bold leading-snug ${isDarkCard ? 'text-white' : 'text-[#0B1426] dark:text-white'}`}>
                      {t(card.headline, lang)}
                    </h3>
                    <p
                      className={`mt-3 text-xs leading-relaxed ${
                        isDarkCard ? 'text-white/85' : 'text-[#475569] dark:text-slate-300'
                      }`}
                    >
                      {t(card.summary, lang)}
                    </p>
                  </div>
                  <div
                    className={`mt-6 pt-4 border-t text-xs font-semibold ${
                      isDarkCard
                        ? 'border-white/15 text-[#F4B942]'
                        : 'border-[#E5EAF1] dark:border-[#1f2735] text-[#0E7A6E] dark:text-[#16B8A6]'
                    }`}
                  >
                    {t(card.outcomeLabel, lang)}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FAQ ACCORDION */}
      <section className="bg-white dark:bg-[#000000] py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6]">FAQ</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1426] dark:text-white">
              {lang === 'fr' ? 'Questions fréquentes' : lang === 'es' ? 'Preguntas frecuentes' : 'Frequently asked questions'}
            </h2>
          </div>

          <div className="divide-y divide-[#E5EAF1] dark:divide-[#1f2735] border-y border-[#E5EAF1] dark:border-[#1f2735]">
            {PRICING_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q.en} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
                    className="flex w-full items-center justify-between gap-4 text-left font-display text-sm sm:text-base font-bold text-[#0B1426] dark:text-white"
                  >
                    <span>{t(faq.q, lang)}</span>
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#0E7A6E] dark:text-[#16B8A6]">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-slate-300 pr-8">
                      {t(faq.a, lang)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CLOSING CTA BANNER */}
      <section className="bg-white dark:bg-[#000000] pb-20 px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1160px] rounded-3xl bg-[#0B1426] dark:bg-[#0c1d21] border border-[#14213D] dark:border-[#18383d] px-6 py-14 sm:px-12 sm:py-16 text-center text-white relative overflow-hidden">
          <SectionBackdrop variant="dark" withBeams />
          <div className="relative max-w-2xl mx-auto">
            <SectionOrnament visible align="center" dark />
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance lb-headline-enter-right">
              {lang === 'fr'
                ? 'Vous hésitez entre deux formules ? Parlons-en.'
                : lang === 'es'
                ? '¿Dudas entre dos planes? Te ayudamos.'
                : 'Not sure which one? Ask us.'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {lang === 'fr'
                ? 'Créez un compte gratuit ou testez nos outils SEO locaux, Codes QR et cartes vCard pour voir immédiatement par où commencer.'
                : lang === 'es'
                ? 'Crea una cuenta gratis o prueba nuestras herramientas SEO, QR y vCard para saber por dónde empezar.'
                : 'Start with a free account or try our free SEO, QR Code, and vCard tools to discover the best fit for your business — even if it is the smallest plan.'}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onOpenAuth('signup', { source: 'general', label: 'Pricing Page Inquiry' })}
                className="rounded-full bg-[#16B8A6] px-6 py-3 text-sm font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap"
              >
                {lang === 'fr' ? 'Créer un compte gratuit' : lang === 'es' ? 'Crear cuenta gratis' : 'Start Free Account'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ page: 'tools' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <span>{lang === 'fr' ? 'Explorer les outils gratuits' : lang === 'es' ? 'Explorar herramientas gratis' : 'Explore Free Tools'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
