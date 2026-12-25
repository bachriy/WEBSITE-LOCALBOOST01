import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Globe,
  IdCard,
  MapPin,
  PhoneCall,
  QrCode,
  Quote,
  ScanLine,
  Sparkles,
  Users,
} from 'lucide-react';
import type { CheckoutSelection, Lang, RouteState, ServiceId } from '../types/site';
import { SERVICES_DATA } from '../data/servicesData';
import { UI_COPY, t } from '../data/translations';
import { RoiCalculator } from './InteractiveMockups';
import {
  AnimatedSplitTitle,
  SectionBackdrop,
  SectionOrnament,
  useRevealOnScroll,
} from './SectionMotion';

const SERVICE_ICONS: Record<ServiceId, typeof MapPin> = {
  'local-seo-gmb': MapPin,
  websites: Globe,
  'ai-communication': PhoneCall,
  crm: Users,
  'card-scanner': ScanLine,
  'qr-codes': QrCode,
  vcard: IdCard,
};

const CARD_ACCENTS = [
  {
    bar: 'from-[#16B8A6] via-[#2DD4BF] to-[#3B6BFF]',
    badge:
      'border-[#16B8A6]/35 bg-[#E6F9F6] text-[#0E7A6E] dark:border-[#16B8A6]/45 dark:bg-[#092422] dark:text-[#2DD4BF] shadow-[0_0_20px_rgba(22,184,166,0.2)]',
    glow: 'bg-[#16B8A6]/15',
    hoverBorder: 'hover:border-[#16B8A6]/60 dark:hover:border-[#2DD4BF]/55',
  },
  {
    bar: 'from-[#3B6BFF] via-[#618EFF] to-[#16B8A6]',
    badge:
      'border-[#3B6BFF]/35 bg-[#EEF2FF] text-[#3B6BFF] dark:border-[#618EFF]/45 dark:bg-[#101C36] dark:text-[#7BA3FF] shadow-[0_0_20px_rgba(59,107,255,0.2)]',
    glow: 'bg-[#3B6BFF]/15',
    hoverBorder: 'hover:border-[#3B6BFF]/55 dark:hover:border-[#618EFF]/55',
  },
  {
    bar: 'from-[#F4B942] via-[#16B8A6] to-[#618EFF]',
    badge:
      'border-[#F4B942]/45 bg-[#FEF8E8] text-[#B45309] dark:border-[#F4B942]/45 dark:bg-[#231B0B] dark:text-[#F4B942] shadow-[0_0_20px_rgba(244,185,66,0.2)]',
    glow: 'bg-[#F4B942]/14',
    hoverBorder: 'hover:border-[#F4B942]/60 dark:hover:border-[#F4B942]/55',
  },
];

interface CoreServicesSectionProps {
  lang: Lang;
  onNavigate: (r: RouteState) => void;
}

export function CoreServicesSection({ lang, onNavigate }: CoreServicesSectionProps) {
  const { ref, visible } = useRevealOnScroll(0.12);
  const go = (r: RouteState) => {
    onNavigate(r);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const titleParts =
    lang === 'fr'
      ? { before: 'Sept services dédiés aux', highlight: 'services à domicile et pros locaux' }
      : lang === 'es'
      ? { before: 'Siete servicios dedicados a', highlight: 'servicios del hogar y locales' }
      : { before: 'Seven dedicated services built for', highlight: 'home services & local pros' };

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#F7F9FC]">
      <SectionBackdrop variant="canvas" />
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <SectionOrnament
              visible={visible}
              kicker={
                lang === 'fr'
                  ? 'Architecture modulaire'
                  : lang === 'es'
                  ? 'Arquitectura modular'
                  : 'Modular Service Suite'
              }
            />
            <AnimatedSplitTitle
              before={titleParts.before}
              highlight={titleParts.highlight}
              visible={visible}
            />
            <p
              className={`mt-3 text-base text-[#64748B] leading-relaxed transition-all duration-700 delay-150 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              }`}
            >
              {t(UI_COPY.home.servicesSub, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => go({ page: 'features' })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:text-[#16B8A6] dark:hover:text-[#2DD4BF] whitespace-nowrap shrink-0 transition-colors"
          >
            {t(UI_COPY.hero.secondaryCta, lang)}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          style={{ perspective: '1400px' }}
        >
          {SERVICES_DATA.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id];
            const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];
            const delayMs = 80 + idx * 120;

            return (
              <div
                key={service.id}
                style={{ animationDelay: `${delayMs}ms` }}
                className={`group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(20,33,61,0.12)] dark:hover:shadow-[0_22px_55px_rgba(0,0,0,0.65)] ${accent.hoverBorder} ${
                  visible ? 'lb-depth-emerge' : 'opacity-0'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                >
                  <div
                    className={`h-full w-full bg-gradient-to-r ${accent.bar} opacity-75 group-hover:opacity-100 transition-opacity`}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full ${accent.glow} blur-3xl opacity-55 group-hover:opacity-100 transition-opacity duration-300`}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-4 font-display text-5xl font-extrabold tracking-tight text-[#14213D]/[0.05] dark:text-white/[0.06] select-none"
                >
                  {service.order}
                </span>

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${accent.badge}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#14213D] dark:text-white">
                    {t(service.navLabel, lang)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-slate-300">
                    {t(service.subheadline, lang)}
                  </p>
                  <ul className="mt-5 space-y-2 text-xs text-[#334155] dark:text-slate-300">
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
                  className="relative mt-6 pt-4 border-t border-[#E5EAF1] dark:border-[#1D232D] inline-flex items-center justify-between w-full text-sm font-semibold text-[#14213D] dark:text-slate-100 group-hover:text-[#0E7A6E] dark:group-hover:text-[#2DD4BF] transition-colors"
                >
                  <span>{t(UI_COPY.home.openService, lang)}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function RoiSection({ lang }: { lang: Lang }) {
  const { ref, visible } = useRevealOnScroll(0.18);

  const titleParts =
    lang === 'fr'
      ? { before: 'Que vous apporteraient', highlight: 'deux nouveaux clients par mois ?' }
      : lang === 'es'
      ? { before: '¿Qué significarían', highlight: 'dos clientes nuevos al mes?' }
      : { before: 'What would', highlight: 'two extra local clients', after: 'per month mean for you?' };

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#F7F9FC]">
      <SectionBackdrop variant="canvas" />
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl mb-10">
          <SectionOrnament
            visible={visible}
            kicker={
              lang === 'fr'
                ? 'Simulateur local'
                : lang === 'es'
                ? 'Calculadora local'
                : 'ROI Estimator'
            }
          />
          <AnimatedSplitTitle
            before={titleParts.before}
            highlight={titleParts.highlight}
            after={titleParts.after}
            visible={visible}
          />
          <p
            className={`mt-3 text-base text-[#64748B] transition-all duration-700 delay-150 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            {t(UI_COPY.home.roiSub, lang)}
          </p>
        </div>

        <div
          style={{ perspective: '1400px' }}
        >
          <div
            style={{ animationDelay: '180ms' }}
            className={visible ? 'lb-depth-emerge' : 'opacity-0'}
          >
            <RoiCalculator lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection({ lang }: { lang: Lang }) {
  const { ref, visible } = useRevealOnScroll(0.18);

  const titleParts =
    lang === 'fr'
      ? { before: 'Scénarios d’impact', highlight: 'illustratifs' }
      : lang === 'es'
      ? { before: 'Escenarios ilustrativos', highlight: 'de impacto' }
      : { before: 'Illustrative', highlight: 'customer outcomes' };

  return (
    <section ref={ref} className="relative overflow-hidden bg-white border-y border-[#E5EAF1]">
      <SectionBackdrop variant="white" withBeams />
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <SectionOrnament visible={visible} />
          <AnimatedSplitTitle
            before={titleParts.before}
            highlight={titleParts.highlight}
            visible={visible}
          />
          <p className="mt-2.5 text-xs text-[#64748B]">{t(UI_COPY.home.testimonialsDisclaimer, lang)}</p>
        </div>
        <div
          className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6"
          style={{ perspective: '1400px' }}
        >
          {UI_COPY.home.testimonials.map((item, idx) => {
            const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];
            const delayMs = 120 + idx * 190;
            return (
              <blockquote
                key={item.meta.en}
                style={{ animationDelay: `${delayMs}ms` }}
                className={`group relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-[#F7F9FC] dark:bg-[#0B0F16] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(20,33,61,0.12)] dark:hover:shadow-[0_22px_55px_rgba(0,0,0,0.65)] ${accent.hoverBorder} ${
                  visible ? 'lb-depth-emerge' : 'opacity-0'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                >
                  <div className={`h-full w-full bg-gradient-to-r ${accent.bar} opacity-75`} />
                </div>
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full ${accent.glow} blur-3xl opacity-55`}
                />
                <div className="relative">
                  <span
                    className={`mb-4 inline-grid h-9 w-9 place-items-center rounded-xl border ${accent.badge}`}
                  >
                    <Quote className="h-4 w-4" />
                  </span>
                  <p className="text-sm leading-relaxed text-[#202B3C] dark:text-slate-200">
                    “{t(item.quote, lang)}”
                  </p>
                </div>
                <footer className="relative mt-5 pt-4 border-t border-[#E5EAF1] dark:border-[#1D232D] text-xs">
                  <p className="font-semibold text-[#14213D] dark:text-white">{t(item.author, lang)}</p>
                  <p className="text-[#64748B] dark:text-slate-400 mt-0.5">{t(item.meta, lang)}</p>
                </footer>
              </blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ lang }: { lang: Lang }) {
  const { ref, visible } = useRevealOnScroll(0.16);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const titleParts =
    lang === 'fr'
      ? { before: 'Questions', highlight: 'fréquentes' }
      : lang === 'es'
      ? { before: 'Preguntas', highlight: 'frecuentes' }
      : { before: 'Frequently asked', highlight: 'questions' };

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#F7F9FC]">
      <SectionBackdrop variant="canvas" />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-6 py-20">
        <div className="text-center">
          <SectionOrnament visible={visible} align="center" />
          <AnimatedSplitTitle
            before={titleParts.before}
            highlight={titleParts.highlight}
            visible={visible}
          />
        </div>
        <div
          className="mt-10 space-y-3"
          style={{ perspective: '1400px' }}
        >
          {UI_COPY.home.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            const delayMs = 80 + idx * 80;
            return (
              <div
                key={faq.q.en}
                style={{ animationDelay: `${delayMs}ms` }}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'border-[#16B8A6]/45 bg-white dark:bg-[#0B0F16] shadow-[0_14px_34px_rgba(20,33,61,0.08)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.45)]'
                    : 'border-[#E5EAF1] dark:border-[#1D232D] bg-white/80 dark:bg-[#0B0F16]/80 hover:border-[#16B8A6]/35'
                } ${visible ? 'lb-depth-emerge' : 'opacity-0'}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[#14213D] dark:text-white text-sm sm:text-base"
                  aria-expanded={isOpen}
                >
                  <span>{t(faq.q, lang)}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'rotate-180 text-[#16B8A6]'
                        : 'text-[#64748B]'
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="px-5 pb-4 -mt-1 text-sm leading-relaxed text-[#64748B] dark:text-slate-300 animate-fade-up">
                    {t(faq.a, lang)}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface FinalCtaSectionProps {
  lang: Lang;
  onNavigate: (r: RouteState) => void;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
}

export function FinalCtaSection({
  lang,
  onNavigate,
  onOpenAuth,
}: FinalCtaSectionProps) {
  const { ref, visible } = useRevealOnScroll(0.2);

  const titleParts =
    lang === 'fr'
      ? { before: 'Prêt à développer votre', highlight: 'visibilité locale ?' }
      : lang === 'es'
      ? { before: '¿Listo para aumentar tu', highlight: 'visibilidad local?' }
      : { before: 'Ready to grow your', highlight: 'local visibility?' };

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#0B1426] text-white border-t border-white/10"
    >
      <SectionBackdrop variant="dark" withBeams />
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-22 text-center">
        <SectionOrnament visible={visible} align="center" dark />
        <div className="max-w-2xl mx-auto">
          <AnimatedSplitTitle
            before={titleParts.before}
            highlight={titleParts.highlight}
            visible={visible}
            dark
          />
        </div>
        <p
          className={`mt-4 text-base text-slate-300 max-w-xl mx-auto transition-all duration-700 delay-150 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          {t(UI_COPY.home.finalCtaSub, lang)}
        </p>
        <div
          className={`mt-8 flex flex-wrap justify-center gap-4 transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-6 py-3 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-all hover:-translate-y-0.5 shadow-[0_0_28px_rgba(22,184,166,0.3)]"
          >
            <Sparkles className="h-4 w-4" />
            <span>{t(UI_COPY.home.finalCtaBtn, lang)}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigate({ page: 'pricing' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
          >
            <span>{t(UI_COPY.nav.pricing, lang)}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
