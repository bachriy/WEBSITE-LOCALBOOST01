import { useState } from 'react';
import { ArrowRight, Check, Layers, Globe2, MapPin, Wrench } from 'lucide-react';
import type { CheckoutSelection, Lang } from '../types/site';
import { t } from '../data/translations';
import { RevealBlock, SectionBackdrop } from './SectionMotion';

interface SystemProPricingSectionProps {
  lang: Lang;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
}

type SystemProBilling = 'monthly' | 'quarterly' | 'annual';

const SYSTEM_PRO_PRICING: Record<
  SystemProBilling,
  {
    monthlyRate: number;
    totalAmount: number;
    saveVsMonthly: { en: string; fr: string; es: string } | null;
    saveVsStandalone: { en: string; fr: string; es: string };
  }
> = {
  monthly: {
    monthlyRate: 297,
    totalAmount: 297,
    saveVsMonthly: null,
    saveVsStandalone: {
      en: 'Save $210/mo vs. separate plans ($507/mo value)',
      fr: 'Économisez 210 $/mois vs offres séparées (valeur 507 $/mois)',
      es: 'Ahorra $210/mes frente a planes separados (valor $507/mes)',
    },
  },
  quarterly: {
    monthlyRate: 249,
    totalAmount: 747,
    saveVsMonthly: {
      en: 'Save $144 / 3 mo vs. monthly (-16%)',
      fr: 'Économisez 144 $ / 3 mois vs mensuel (-16 %)',
      es: 'Ahorra $144 / 3 meses vs mensual (-16%)',
    },
    saveVsStandalone: {
      en: '$507/mo standalone value · save $258/mo',
      fr: 'Valeur séparée 507 $/mois · économisez 258 $/mois',
      es: 'Valor separado $507/mes · ahorra $258/mes',
    },
  },
  annual: {
    monthlyRate: 237,
    totalAmount: 2844,
    saveVsMonthly: {
      en: 'Save $720 / yr vs. monthly (-20%)',
      fr: 'Économisez 720 $ / an vs mensuel (-20 %)',
      es: 'Ahorra $720 / año vs mensual (-20%)',
    },
    saveVsStandalone: {
      en: '$507/mo standalone value · save $270/mo',
      fr: 'Valeur séparée 507 $/mois · économisez 270 $/mois',
      es: 'Valor separado $507/mes · ahorra $270/mes',
    },
  },
};

const BUNDLED_PILLARS = [
  {
    id: 'seo-pro',
    icon: MapPin,
    accent: '#16B8A6',
    tag: {
      en: 'Included · PRO plan ($169/mo value)',
      fr: 'Inclus · Offre PRO (valeur 169 $/mois)',
      es: 'Incluido · Plan PRO (valor $169/mes)',
    },
    title: {
      en: 'Local SEO & Reviews',
      fr: 'SEO Local & Avis',
      es: 'SEO Local y Reseñas',
    },
    items: [
      {
        en: '116-factor weekly audit & full GBP optimization',
        fr: 'Audit 116 facteurs hebdo & optimisation fiche Google',
        es: 'Auditoría 116 factores y optimización GMB',
      },
      {
        en: '49-point local geo-grid + custom scan radius',
        fr: 'Grille géo-locale 49 points + rayon personnalisé',
        es: 'Mapa geo-local de 49 puntos + radio personalizado',
      },
      {
        en: '5★ review requests & reactivation (300/mo each)',
        fr: 'Demandes d’avis 5★ & relance anciens clients (300/mois)',
        es: 'Reseñas 5★ y reactivación (300/mes)',
      },
      {
        en: 'Google Posts & Photos (3/wk) + 24/7 WhatsApp protection',
        fr: 'Google Posts & Photos (3/sem.) + protection GMB 24/7',
        es: 'Posts y Fotos (3/sem.) + protección GMB 24/7',
      },
    ],
  },
  {
    id: 'web-pro-seo',
    icon: Globe2,
    accent: '#618EFF',
    tag: {
      en: 'Included · PRO SEO plan ($189/mo value)',
      fr: 'Inclus · Offre PRO SEO (valeur 189 $/mois)',
      es: 'Incluido · Plan PRO SEO (valor $189/mes)',
    },
    title: {
      en: 'Websites (20 pages)',
      fr: 'Sites Web (20 pages)',
      es: 'Sitios Web (20 páginas)',
    },
    items: [
      {
        en: '20-page SEO, GEO & AEO site · zero setup fee',
        fr: 'Site 20 pages SEO, GEO & AEO · 0 $ d’installation',
        es: 'Web de 20 páginas SEO/GEO/AEO · sin cuota de alta',
      },
      {
        en: 'Direct CRM lead routing & instant SMS alerts',
        fr: 'Envoi direct des leads au CRM & alertes SMS',
        es: 'Leads directos al CRM y alertas SMS',
      },
      {
        en: 'AI Design Style Transfer, review widget & WhatsApp chat',
        fr: 'AI Design Style Transfer, widget avis & chat WhatsApp',
        es: 'AI Design Style Transfer, widget reseñas y WhatsApp',
      },
      {
        en: 'Hosting, SSL & priority edits within 48 business hours',
        fr: 'Hébergement, SSL & retouches prioritaires sous 48h',
        es: 'Hosting, SSL y cambios prioritarios en 48h',
      },
    ],
  },
  {
    id: 'crm-pro',
    icon: Layers,
    accent: '#F4B942',
    tag: {
      en: 'Included · PRO plan ($149/mo value)',
      fr: 'Inclus · Offre PRO (valeur 149 $/mois)',
      es: 'Incluido · Plan PRO (valor $149/mes)',
    },
    title: {
      en: 'CRM & AI Tools (25 services)',
      fr: 'CRM & Outils IA (25 services)',
      es: 'CRM y Herramientas IA (25 servicios)',
    },
    items: [
      {
        en: 'ServiceTitan, Jobber, Housecall Pro, Gingr & more',
        fr: 'ServiceTitan, Jobber, Housecall Pro, Gingr & plus',
        es: 'ServiceTitan, Jobber, Housecall Pro, Gingr y más',
      },
      {
        en: 'Voice AI Studio (8 voices 24 kHz) & missed-call SMS',
        fr: 'Voice AI Studio (8 voix 24 kHz) & SMS appel manqué',
        es: 'Voice AI Studio (8 voces 24 kHz) y SMS llamada perdida',
      },
      {
        en: '5★ Review → Social Post HD + monthly social planner',
        fr: 'Avis 5★ → Post social HD + planning mensuel',
        es: 'Reseña 5★ → Post HD + calendario social',
      },
      {
        en: 'Real-time mobile/PC sync, offline mode & PWA',
        fr: 'Synchro temps réel mobile/PC, hors ligne & PWA',
        es: 'Sync en tiempo real, offline y PWA',
      },
    ],
  },
  {
    id: 'free-tools',
    icon: Wrench,
    accent: '#2DD4BF',
    tag: {
      en: 'Included · Every utility unlocked',
      fr: 'Inclus · Tous les outils débloqués',
      es: 'Incluido · Todas las utilidades activas',
    },
    title: {
      en: 'Free Growth Toolkit',
      fr: 'Suite d’outils essentiels',
      es: 'Suite de herramientas',
    },
    items: [
      {
        en: 'Dynamic QR Codes (17 presets + logo + stats)',
        fr: 'Codes QR dynamiques (17 modèles + logo + stats)',
        es: 'Códigos QR dinámicos (17 modelos + logo + stats)',
      },
      {
        en: 'Business Card Scanner (OCR + AI, zero photo storage)',
        fr: 'Scanner de cartes (OCR + IA, zéro photo stockée)',
        es: 'Escáner de tarjetas (OCR + IA, cero fotos guardadas)',
      },
      {
        en: 'Digital vCard creator with .vcf & QR export',
        fr: 'Créateur vCard digitale avec export .vcf & QR',
        es: 'Creador vCard digital con exportación .vcf y QR',
      },
      {
        en: 'Logo & Brand Studio (60+ logos, 68 palettes, 16 mockups)',
        fr: 'Logo & Brand Studio (60+ logos, 68 palettes, 16 mockups)',
        es: 'Logo & Brand Studio (60+ logos, 68 paletas, 16 mockups)',
      },
      {
        en: 'Email Signature Studio (21 templates, 11 fonts, Gmail/Outlook/Apple)',
        fr: 'Studio Signatures E-mail (21 modèles, 11 polices, Gmail/Outlook/Apple)',
        es: 'Estudio de Firmas (21 plantillas, 11 fuentes, Gmail/Outlook/Apple)',
      },
    ],
  },
];

export function SystemProPricingSection({ lang, onOpenAuth }: SystemProPricingSectionProps) {
  const [billing, setBilling] = useState<SystemProBilling>('annual');
  const active = SYSTEM_PRO_PRICING[billing];

  const cycleLabel = (cycle: SystemProBilling) => {
    if (cycle === 'monthly') {
      return lang === 'fr' ? 'Mensuel' : lang === 'es' ? 'Mensual' : 'Monthly';
    }
    if (cycle === 'quarterly') {
      return lang === 'fr' ? '3 mois' : lang === 'es' ? '3 meses' : '3 months';
    }
    return lang === 'fr' ? '12 mois' : lang === 'es' ? '12 meses' : '12 months';
  };

  const formatRate = (amount: number) =>
    lang === 'fr' ? `${amount.toLocaleString('fr-FR')} $` : `$${amount.toLocaleString('en-US')}`;

  const billingSummaryNote = () => {
    if (billing === 'monthly') {
      return lang === 'fr'
        ? 'Facturé chaque mois · sans engagement longue durée.'
        : lang === 'es'
        ? 'Facturación mensual · sin permanencia.'
        : 'Billed monthly · flexible month-to-month access.';
    }
    if (billing === 'quarterly') {
      return lang === 'fr'
        ? `Soit ${formatRate(active.totalAmount)} facturés tous les 3 mois (249 $/mois).`
        : lang === 'es'
        ? `${formatRate(active.totalAmount)} facturados cada 3 meses ($249/mes).`
        : `Billed ${formatRate(active.totalAmount)} every 3 months ($249/mo).`;
    }
    return lang === 'fr'
      ? `Soit ${formatRate(active.totalAmount)} facturés pour 12 mois (237 $/mois).`
      : lang === 'es'
      ? `${formatRate(active.totalAmount)} facturados por 12 meses ($237/mes).`
      : `Billed ${formatRate(active.totalAmount)} annually ($237/mo).`;
  };

  return (
    <section
      id="pricing-system-pro"
      className="relative overflow-hidden bg-[#050B16] text-white py-16 lg:py-22 border-b border-white/10 scroll-mt-16"
    >
      <SectionBackdrop variant="dark" withBeams />
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <RevealBlock variant="slide-right">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
            <div className="max-w-2xl">
              <p className="font-mono-data text-xs font-bold tracking-wide text-[#F4B942]">
                {lang === 'fr'
                  ? 'PACK TOUT-EN-UN · TOUTES NOS OFFRES RÉUNIES'
                  : lang === 'es'
                  ? 'PACK TODO EN UNO · TODOS LOS PLANES REUNIDOS'
                  : 'ALL-IN-ONE BUNDLE · EVERY OFFER COMBINED'}
              </p>
              <h2
                className="mt-2 font-display font-extrabold tracking-tight text-white text-balance"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)' }}
              >
                {lang === 'fr'
                  ? 'Offre System Pro'
                  : lang === 'es'
                  ? 'Plan System Pro'
                  : 'System Pro Bundle'}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                {lang === 'fr'
                  ? 'Une seule formule qui regroupe toutes les autres : l’offre PRO de SEO Local & Avis, l’offre PRO SEO de Sites Web (20 pages), la suite CRM & Outils IA PRO (25 services) et tous les outils gratuits.'
                  : lang === 'es'
                  ? 'Una sola suscripción que reúne todas las ofertas: plan PRO de SEO Local y Reseñas, plan PRO SEO de Sitios Web (20 páginas), suite CRM e IA PRO (25 servicios) y herramientas gratuitas.'
                  : 'One unified subscription combining Local SEO & Reviews PRO, Websites PRO SEO (20 pages), CRM & AI Tools PRO (25 services), and every free tool.'}
              </p>
            </div>

            {/* Billing Switcher */}
            <div
              role="tablist"
              aria-label={
                lang === 'fr'
                  ? 'Durée d’engagement Offre System Pro'
                  : lang === 'es'
                  ? 'Periodo de facturación System Pro'
                  : 'System Pro billing cycle'
              }
              className="inline-flex shrink-0 rounded-xl bg-white/10 border border-white/15 p-1"
            >
              {(['monthly', 'quarterly', 'annual'] as const).map((cycle) => {
                const selected = billing === cycle;
                return (
                  <button
                    key={cycle}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setBilling(cycle)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      selected
                        ? 'bg-[#F4B942] text-[#0B1426]'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    {cycleLabel(cycle)}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealBlock>

        <RevealBlock variant="depth" delayMs={80} className="mt-9">
          <div className="relative overflow-hidden rounded-3xl border border-[#F4B942]/45 bg-[#0C1526] shadow-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#F4B942] via-[#16B8A6] to-[#618EFF]"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Pricing & CTA Column */}
              <div className="lg:col-span-4 p-7 sm:p-9 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between gap-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                      {lang === 'fr' ? 'Offre System Pro' : lang === 'es' ? 'System Pro' : 'System Pro'}
                    </h3>
                  </div>

                  <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                    {t(active.saveVsStandalone, lang)}
                  </p>

                  <div className="mt-6 tabular-nums">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base line-through text-slate-400">
                        {formatRate(507)}
                      </span>
                      <span className="font-display text-5xl sm:text-6xl font-extrabold text-white">
                        {formatRate(active.monthlyRate)}
                      </span>
                      <span className="text-sm font-medium text-slate-300">
                        {lang === 'fr' ? '/ mois' : lang === 'es' ? '/ mes' : '/ mo'}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-slate-300">{billingSummaryNote()}</p>
                    {active.saveVsMonthly && (
                      <p className="mt-1.5 text-xs font-semibold text-[#F4B942]">
                        {t(active.saveVsMonthly, lang)}
                      </p>
                    )}
                  </div>

                  {/* Clickable 3-Tier Cycle Breakdown */}
                  <div className="mt-7 divide-y divide-white/10 border-y border-white/10 text-xs">
                    {(['monthly', 'quarterly', 'annual'] as const).map((cycle) => {
                      const row = SYSTEM_PRO_PRICING[cycle];
                      const isCurrent = billing === cycle;
                      return (
                        <button
                          key={cycle}
                          type="button"
                          onClick={() => setBilling(cycle)}
                          className={`w-full flex items-center justify-between py-3 px-2 text-left transition-colors ${
                            isCurrent
                              ? 'text-[#F4B942] font-semibold'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          <span>{cycleLabel(cycle)}</span>
                          <span className="font-mono-data tabular-nums">
                            {formatRate(row.monthlyRate)}
                            {lang === 'fr' ? ' / mois' : lang === 'es' ? ' / mes' : ' / mo'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenAuth('signup', {
                        source: 'saas-plan',
                        planId: 'system-pro',
                        billing,
                      })
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F4B942] px-6 py-3.5 text-sm font-bold text-[#0B1426] hover:bg-[#f7c861] transition-colors"
                  >
                    <span>
                      {lang === 'fr'
                        ? 'Choisir l’Offre System Pro'
                        : lang === 'es'
                        ? 'Elegir System Pro'
                        : 'Choose System Pro'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <p className="text-[11px] text-center text-slate-400">
                    {lang === 'fr'
                      ? '0 $ d’installation site web · résiliation flexible.'
                      : lang === 'es'
                      ? '$0 de alta web · cancelación flexible.'
                      : '$0 website setup fee · flexible cancellation.'}
                  </p>
                </div>
              </div>

              {/* Right Column: 4 Bundled Pillars */}
              <div className="lg:col-span-8 p-7 sm:p-9 bg-[#08101E]/60">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-5">
                  {lang === 'fr'
                    ? 'Toutes les offres incluses dans l’Offre System Pro'
                    : lang === 'es'
                    ? 'Todo lo incluido en el Plan System Pro'
                    : 'Everything bundled inside System Pro'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {BUNDLED_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <div
                        key={pillar.id}
                        className="rounded-2xl border border-white/10 bg-[#0C1526]/90 p-5 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10"
                              style={{ color: pillar.accent }}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <p
                                className="text-[11px] font-semibold truncate"
                                style={{ color: pillar.accent }}
                              >
                                {t(pillar.tag, lang)}
                              </p>
                              <h4 className="font-display text-base font-bold text-white leading-tight">
                                {t(pillar.title, lang)}
                              </h4>
                            </div>
                          </div>

                          <ul className="mt-4 space-y-2 text-xs text-slate-200">
                            {pillar.items.map((item) => (
                              <li key={item.en} className="flex items-start gap-2">
                                <Check
                                  className="h-3.5 w-3.5 shrink-0 mt-0.5"
                                  style={{ color: pillar.accent }}
                                  aria-hidden="true"
                                />
                                <span className="leading-snug">{t(item, lang)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
