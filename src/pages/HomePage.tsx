import { useState } from 'react';
import {
  ArrowRight,
  Search,
  ChevronDown,
  MapPin,
  Globe,
  PhoneCall,
  Users,
  ScanLine,
  QrCode,
  IdCard,
  Check,
} from 'lucide-react';
import type { CheckoutSelection, Lang, RouteState, ServiceId } from '../types/site';
import { ASSETS } from '../data/assets';
import { SERVICES_DATA } from '../data/servicesData';
import { PRICING_TIERS } from '../data/contentData';
import { UI_COPY, t } from '../data/translations';
import {
  GeoGridMockup,
  AuditScoreMockup,
  AiVisibilityMockup,
  AiAssistantActionMockup,
  ReviewSocialCardMockup,
  RoiCalculator,
} from '../components/InteractiveMockups';
import { HeroShowcasePhone } from '../components/HeroShowcasePhone';

interface HomePageProps {
  lang: Lang;
  onNavigate: (r: RouteState) => void;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
}

const SERVICE_ICONS: Record<ServiceId, typeof MapPin> = {
  'local-seo-gmb': MapPin,
  websites: Globe,
  'ai-communication': PhoneCall,
  crm: Users,
  'card-scanner': ScanLine,
  'qr-codes': QrCode,
  vcard: IdCard,
};

type PreviewTab = 'visibility' | 'audit' | 'ai' | 'assistant' | 'reviews';

export function HomePage({ lang, onNavigate, onOpenAuth }: HomePageProps) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<PreviewTab>('visibility');
  const [billing, setBilling] = useState<'monthly' | 'quarterly' | 'annual'>('annual');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [locations, setLocations] = useState(1);

  const go = (r: RouteState) => {
    onNavigate(r);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('interactive-preview');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setActiveTab('visibility');
  };

  const discountFactor = locations >= 11 ? 0.65 : locations >= 6 ? 0.72 : locations >= 2 ? 0.85 : 1;

  const previewTabs: Array<{ id: PreviewTab; label: { en: string; fr: string; es: string } }> = [
    { id: 'visibility', label: { en: 'Map Grid', fr: 'Carte de classement', es: 'Mapa ranking' } },
    { id: 'audit', label: { en: '116-Factor Audit', fr: 'Audit 116 facteurs', es: 'Auditoría 116' } },
    { id: 'ai', label: { en: 'AI Visibility', fr: 'Visibilité IA', es: 'Visibilidad IA' } },
    { id: 'assistant', label: { en: 'AI Assistant', fr: 'Assistant IA', es: 'Asistente IA' } },
    { id: 'reviews', label: { en: 'Reviews & Social', fr: 'Avis & Réseaux', es: 'Reseñas y redes' } },
  ];

  return (
    <div className="bg-[#F7F9FC] text-[#202B3C]">
      {/* HERO SECTION (Refreshed twilight urban grid showcase) */}
      <section className="relative bg-[#070E1C] text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-28 bg-cover bg-center"
          style={{ backgroundImage: `url(${ASSETS.heroAtlasBg})` }}
          aria-hidden="true"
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
              <p className="text-xs font-medium tracking-wide text-[#16B8A6]">
                {t(UI_COPY.hero.eyebrow, lang)}
              </p>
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
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="font-semibold text-white underline underline-offset-4 decoration-[#16B8A6] hover:text-[#16B8A6] transition-colors"
                >
                  {t(UI_COPY.nav.startFree, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => go({ page: 'features' })}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {t(UI_COPY.hero.secondaryCta, lang)}
                </button>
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

      {/* INTERACTIVE PRODUCT PREVIEW */}
      <section id="interactive-preview" className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0E7A6E]">
              {lang === 'fr' ? 'Aperçu interactif de la plateforme' : lang === 'es' ? 'Vista previa interactiva' : 'Interactive Platform Preview'}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]">
              {lang === 'fr'
                ? 'Votre visibilité locale, lisible en un regard'
                : lang === 'es'
                ? 'Tu visibilidad local en un solo vistazo'
                : 'Your entire local visibility in one clear view'}
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-white border border-[#E5EAF1] p-1 rounded-xl">
            {previewTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-[#14213D] text-white'
                    : 'text-[#475569] hover:text-[#14213D] hover:bg-[#F7F9FC]'
                }`}
              >
                {t(tab.label, lang)}
              </button>
            ))}
          </div>
        </div>

        <div className="animate-fade-up">
          {activeTab === 'visibility' && <GeoGridMockup lang={lang} businessName={query} />}
          {activeTab === 'audit' && <AuditScoreMockup lang={lang} />}
          {activeTab === 'ai' && <AiVisibilityMockup lang={lang} />}
          {activeTab === 'assistant' && <AiAssistantActionMockup lang={lang} />}
          {activeTab === 'reviews' && <ReviewSocialCardMockup lang={lang} />}
        </div>
      </section>

      {/* TARGET AUDIENCE BAND (Headline only) */}
      <section className="bg-[#0B1426] text-white border-y border-white/10">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {t(UI_COPY.home.audienceTitle, lang)}
            </h2>
          </div>
        </div>
      </section>

      {/* THREE-PILLAR FLYWHEEL (Local Authority System) */}
      <section className="bg-white border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0E7A6E]">{t(UI_COPY.home.flywheelKicker, lang)}</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]">
              {t(UI_COPY.home.flywheelTitle, lang)}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#64748B]">
              {t(UI_COPY.home.flywheelSub, lang)}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {UI_COPY.home.pillars.map((pillar) => (
              <div
                key={pillar.num}
                className="rounded-2xl border border-[#E5EAF1] bg-[#F7F9FC] p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-data text-sm font-semibold text-[#16B8A6]">{pillar.num}.</span>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#14213D]">
                    {t(pillar.title, lang)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {t(pillar.desc, lang)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE 6 DEDICATED CORE SERVICES */}
      <section className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0E7A6E]">
              {lang === 'fr' ? 'Architecture modulaire' : lang === 'es' ? 'Arquitectura modular' : 'Modular Service Suite'}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]">
              {t(UI_COPY.home.servicesTitle, lang)}
            </h2>
            <p className="mt-3 text-base text-[#64748B] leading-relaxed">
              {t(UI_COPY.home.servicesSub, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => go({ page: 'features' })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14213D] hover:text-[#16B8A6] whitespace-nowrap shrink-0"
          >
            {t(UI_COPY.hero.secondaryCta, lang)}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => {
            const Icon = SERVICE_ICONS[service.id];
            return (
              <div
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5EAF1] bg-white p-6 transition-colors hover:border-[#16B8A6]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#14213D] text-[#16B8A6]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono-data text-xs text-[#64748B]">
                      {(service.id === 'qr-codes' || service.id === 'vcard') && (
                        <span className="mr-2 font-sans font-bold uppercase tracking-wider text-[#0E7A6E]">
                          {lang === 'fr' ? 'Gratuit' : lang === 'es' ? 'Gratis' : 'Free'}
                        </span>
                      )}
                      {service.order}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#14213D]">
                    {t(service.navLabel, lang)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {t(service.subheadline, lang)}
                  </p>
                  <ul className="mt-5 space-y-2 text-xs text-[#334155]">
                    {service.benefits.slice(0, 2).map((b) => (
                      <li key={b.en} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-[#16B8A6] shrink-0 mt-0.5" />
                        <span>{t(b, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => go({ page: 'service', serviceId: service.id })}
                  className="mt-6 pt-4 border-t border-[#E5EAF1] inline-flex items-center justify-between w-full text-sm font-semibold text-[#14213D] group-hover:text-[#0E7A6E]"
                >
                  <span>{t(UI_COPY.home.openService, lang)}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* ROI CALCULATOR (Local Authority System PDF) */}
      <section className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#0E7A6E]">
            {lang === 'fr' ? 'Simulateur local' : lang === 'es' ? 'Calculadora local' : 'ROI Estimator'}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]">
            {t(UI_COPY.home.roiTitle, lang)}
          </h2>
          <p className="mt-3 text-base text-[#64748B]">{t(UI_COPY.home.roiSub, lang)}</p>
        </div>

        <RoiCalculator lang={lang} />
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white border-y border-[#E5EAF1]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-20">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]">
            {t(UI_COPY.home.howTitle, lang)}
          </h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {UI_COPY.home.howSteps.map((st) => (
              <div key={st.step} className="pt-4 border-t border-[#14213D]/15">
                <span className="font-mono-data text-sm font-bold text-[#16B8A6]">{st.step}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#14213D]">{t(st.title, lang)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{t(st.desc, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <section className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#0E7A6E]">{t(UI_COPY.nav.pricing, lang)}</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]">
              {lang === 'fr' ? 'Des tarifs transparents et évolutifs' : lang === 'es' ? 'Precios claros y escalables' : 'Transparent, scalable pricing'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex rounded-xl bg-white border border-[#E5EAF1] p-1">
              {(['monthly', 'quarterly', 'annual'] as const).map((cycle) => (
                <button
                  key={cycle}
                  type="button"
                  onClick={() => setBilling(cycle)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    billing === cycle ? 'bg-[#14213D] text-white' : 'text-[#475569] hover:text-[#14213D]'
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

            <div className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#E5EAF1] px-3 py-1.5 text-xs">
              <span className="text-[#64748B]">
                {lang === 'fr' ? 'Fiches' : lang === 'es' ? 'Locales' : 'Locations'}
              </span>
              <button type="button" onClick={() => setLocations((v) => Math.max(1, v - 1))} className="h-6 w-6 rounded bg-[#F7F9FC] font-bold text-[#14213D]">-</button>
              <span className="font-mono-data font-bold text-[#14213D] w-5 text-center">{locations}</span>
              <button type="button" onClick={() => setLocations((v) => Math.min(25, v + 1))} className="h-6 w-6 rounded bg-[#F7F9FC] font-bold text-[#14213D]">+</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRICING_TIERS.map((tier) => {
            const base = tier[billing];
            const perUnit = Math.round(base * discountFactor);
            return (
              <div
                key={tier.id}
                className={`rounded-2xl p-6 flex flex-col justify-between border ${
                  tier.highlight
                    ? 'bg-[#14213D] text-white border-[#14213D] shadow-lg'
                    : 'bg-white text-[#202B3C] border-[#E5EAF1]'
                }`}
              >
                <div>
                  <h3 className={`font-display text-lg font-bold ${tier.highlight ? 'text-white' : 'text-[#14213D]'}`}>
                    {t(tier.name, lang)}
                  </h3>
                  <p className={`mt-1 text-xs ${tier.highlight ? 'text-slate-300' : 'text-[#64748B]'}`}>
                    {t(tier.audience, lang)}
                  </p>
                  <div className="mt-5 flex items-baseline gap-1 tabular-nums">
                    <span className="font-display text-3xl font-extrabold">${perUnit}</span>
                    <span className={`text-xs ${tier.highlight ? 'text-slate-300' : 'text-[#64748B]'}`}>
                      {lang === 'fr' ? '/mois' : lang === 'es' ? '/mes' : '/mo'}
                    </span>
                  </div>
                  <p className={`mt-1 text-[11px] ${tier.highlight ? 'text-slate-400' : 'text-[#64748B]'}`}>
                    {tier.keywords} {lang === 'fr' ? 'mots-clés' : lang === 'es' ? 'palabras clave' : 'keywords'} · {tier.audits}
                  </p>

                  <ul className={`mt-5 space-y-2.5 text-xs ${tier.highlight ? 'text-slate-200' : 'text-[#334155]'}`}>
                    {tier.features.map((f) => (
                      <li key={f.en} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-[#16B8A6] shrink-0 mt-0.5" />
                        <span>{t(f, lang)}</span>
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
                  className={`mt-6 w-full rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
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

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => go({ page: 'pricing' })}
            className="text-sm font-semibold text-[#14213D] hover:text-[#0E7A6E] inline-flex items-center gap-1.5"
          >
            <span>
              {lang === 'fr' ? 'Voir le tableau comparatif complet' : lang === 'es' ? 'Ver tabla comparativa completa' : 'View full plan comparison'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* ILLUSTRATIVE TESTIMONIALS */}
      <section className="bg-white border-y border-[#E5EAF1]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#14213D]">
              {t(UI_COPY.home.testimonialsTitle, lang)}
            </h2>
            <p className="mt-2 text-xs text-[#64748B]">{t(UI_COPY.home.testimonialsDisclaimer, lang)}</p>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {UI_COPY.home.testimonials.map((item) => (
              <blockquote key={item.meta.en} className="rounded-2xl border border-[#E5EAF1] bg-[#F7F9FC] p-6 flex flex-col justify-between">
                <p className="text-sm leading-relaxed text-[#202B3C]">“{t(item.quote, lang)}”</p>
                <footer className="mt-5 pt-4 border-t border-[#E5EAF1] text-xs">
                  <p className="font-semibold text-[#14213D]">{t(item.author, lang)}</p>
                  <p className="text-[#64748B] mt-0.5">{t(item.meta, lang)}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 sm:px-6 py-20">
        <h2 className="font-display text-3xl font-bold tracking-tight text-[#14213D] text-center">
          {t(UI_COPY.home.faqTitle, lang)}
        </h2>
        <div className="mt-10 divide-y divide-[#E5EAF1] border-y border-[#E5EAF1]">
          {UI_COPY.home.faqs.map((faq, idx) => (
            <div key={faq.q.en} className="py-4">
              <button
                type="button"
                onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
                className="flex w-full items-center justify-between gap-4 text-left font-semibold text-[#14213D] text-sm sm:text-base"
                aria-expanded={openFaq === idx}
              >
                <span>{t(faq.q, lang)}</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#64748B] shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`}
                />
              </button>
              {openFaq === idx && (
                <p className="mt-3 text-sm leading-relaxed text-[#64748B] pr-6">{t(faq.a, lang)}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#0B1426] text-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white max-w-2xl mx-auto">
            {t(UI_COPY.home.finalCtaTitle, lang)}
          </h2>
          <p className="mt-4 text-base text-slate-300 max-w-xl mx-auto">
            {t(UI_COPY.home.finalCtaSub, lang)}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-6 py-3 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
            >
              <span>{t(UI_COPY.home.finalCtaBtn, lang)}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go({ page: 'pricing' })}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <span>{t(UI_COPY.nav.pricing, lang)}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
