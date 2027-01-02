import { useState } from 'react';
import { ArrowRight, Check, Minus, Plus, PlugZap } from 'lucide-react';
import type { CheckoutSelection, Lang, RouteState } from '../types/site';
import { PRICING_TIERS, WEBSITE_PLANS } from '../data/contentData';
import { PRICING_FAQS } from '../data/pricingOverviewData';
import { CRM_CHAPTERS, CRM_INTEGRATION_PARTNERS } from '../data/crmServicesGuideData';
import { CRM_ARTICLE_SLUG_BY_SERVICE_NUM } from '../data/crmBlogArticles';
import { t } from '../data/translations';
import { CrmProPricingSection } from '../components/CrmProPricingSection';
import { SystemProPricingSection } from '../components/SystemProPricingSection';
import { FeatureInfoTooltip } from '../components/FeatureInfoTooltip';
import { RevealBlock, SectionBackdrop, SectionOrnament } from '../components/SectionMotion';

interface PricingPageProps {
  lang: Lang;
  onNavigate: (r: RouteState) => void;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
}

type LocalSeoBilling = 'monthly' | 'quarterly' | 'annual';

const FREE_TOOL_ITEMS = [
  {
    id: 'qr',
    title: { en: 'Dynamic QR Codes', fr: 'Codes QR dynamiques', es: 'Códigos QR dinámicos' },
    desc: {
      en: 'Editable links for Google reviews, menus, and flyers with live scan counts.',
      fr: 'Liens modifiables pour avis Google, menus et flyers avec suivi des scans.',
      es: 'Enlaces editables para reseñas Google, menús y folletos con conteo de escaneos.',
    },
    route: { page: 'service', serviceId: 'qr-codes' } as RouteState,
  },
  {
    id: 'card-scanner',
    title: { en: 'Card Scanner (OCR + AI)', fr: 'Scanner de cartes (OCR + IA)', es: 'Escáner de tarjetas (OCR + IA)' },
    desc: {
      en: 'Extract name, phone, email, address, website, WhatsApp, and socials in seconds.',
      fr: 'Extrayez nom, téléphone, e-mail, adresse, site, WhatsApp et réseaux en secondes.',
      es: 'Extrae nombre, teléfono, email, dirección, web, WhatsApp y redes en segundos.',
    },
    route: { page: 'service', serviceId: 'card-scanner' } as RouteState,
  },
  {
    id: 'vcard',
    title: { en: 'Digital vCard', fr: 'Carte vCard digitale', es: 'vCard digital' },
    desc: {
      en: 'Share your contact details instantly with .vcf export and paired QR code.',
      fr: 'Partagez vos coordonnées en un scan avec export .vcf et QR code associé.',
      es: 'Comparte tu contacto al instante con exportación .vcf y código QR.',
    },
    route: { page: 'service', serviceId: 'vcard' } as RouteState,
  },
  {
    id: 'seo-tools',
    title: { en: '9 Free Local SEO Tools', fr: '9 outils SEO locaux gratuits', es: '9 herramientas SEO gratis' },
    desc: {
      en: 'Browser-based utilities for schema checks, review links, snippets, and audits.',
      fr: 'Utilitaires immédiats dans le navigateur pour liens d’avis, balises et audits.',
      es: 'Utilidades rápidas en el navegador para enlaces de reseñas, Schema y auditorías.',
    },
    route: { page: 'tools' } as RouteState,
  },
  {
    id: 'logo-studio',
    title: {
      en: 'Logo, Palettes & Brand Identity',
      fr: 'Logo, palettes & identité visuelle',
      es: 'Logo, paletas e identidad visual',
    },
    desc: {
      en: '60+ logos, 68 60/30/10 color palettes, 16 mockups & free SVG/PNG/PDF exports.',
      fr: '60+ logos, 68 palettes 60/30/10, 16 mockups et exports SVG/PNG/PDF gratuits.',
      es: '60+ logos, 68 paletas 60/30/10, 16 mockups y exportación SVG/PNG/PDF gratis.',
    },
    route: { page: 'tools', toolId: 'logo-studio' } as RouteState,
  },
  {
    id: 'email-signature',
    featured: true,
    badge: { en: 'New · Free · $0', fr: 'Nouveau · Gratuit · 0 $', es: 'Nuevo · Gratis · $0' },
    title: {
      en: 'Email Signature Studio',
      fr: 'Studio Signatures E-mail',
      es: 'Estudio de Firmas de Correo',
    },
    desc: {
      en: '21 templates (incl. Seal, Portrait Arch, Horizon, Brand Mark & Masthead), 11 fonts (Instrument Serif, Playfair Display, Dancing Script), Google review button, dark/inbox preview & 1-click HTML copy for Gmail, Outlook & Apple Mail.',
      fr: '21 modèles (dont Sceau, Portrait Arche, Horizon, Marque logo & Masthead), 11 polices (Instrument Serif, Playfair Display, Dancing Script), bouton avis Google, aperçu sombre/boîte de réception et copie HTML en 1 clic pour Gmail, Outlook et Apple Mail.',
      es: '21 plantillas (incl. Sello, Retrato Arco, Horizonte, Marca y Masthead), 11 fuentes (Instrument Serif, Playfair Display, Dancing Script), botón de reseña Google, vista previa oscura y copia HTML para Gmail, Outlook y Apple Mail.',
    },
    route: { page: 'tools', toolId: 'email-signature' } as RouteState,
  },
  {
    id: 'gbp-audit',
    title: { en: 'Initial GBP Audit & Preview', fr: 'Audit initial Google Business', es: 'Auditoría inicial Google Business' },
    desc: {
      en: 'Baseline Google Business Profile check plus interactive workspace preview.',
      fr: 'État des lieux de votre fiche Google Business et aperçu interactif du portail.',
      es: 'Revisión inicial de tu ficha de Google Business y vista previa interactiva.',
    },
    route: { page: 'service', serviceId: 'local-seo-gmb' } as RouteState,
  },
];

export function PricingPage({ lang, onNavigate, onOpenAuth }: PricingPageProps) {
  const [seoBilling, setSeoBilling] = useState<LocalSeoBilling>('annual');
  const [locations, setLocations] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const totalServices = CRM_CHAPTERS.reduce((sum, ch) => sum + ch.services.length, 0);
  const growthTier = PRICING_TIERS.find((tier) => tier.id === 'growth') ?? PRICING_TIERS[1];
  const freeTier = PRICING_TIERS.find((tier) => tier.id === 'free') ?? PRICING_TIERS[0];

  const discountFactor = locations >= 11 ? 0.65 : locations >= 6 ? 0.72 : locations >= 2 ? 0.85 : 1;
  const discountLabel =
    locations >= 11 ? '-35%' : locations >= 6 ? '-28%' : locations >= 2 ? '-15%' : '';

  const growthPerLocTotal = Math.round(growthTier[seoBilling] * discountFactor);
  const growthEquivMonthly =
    seoBilling === 'quarterly'
      ? Math.round(growthPerLocTotal / 3)
      : seoBilling === 'annual'
      ? Math.round(growthPerLocTotal / 12)
      : growthPerLocTotal;
  const growthGrandTotal = growthPerLocTotal * locations;

  const formatPrice = (amount: number) =>
    lang === 'fr' ? `${amount.toLocaleString('fr-FR')} $` : `$${amount.toLocaleString('en-US')}`;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const navigateTo = (route: RouteState) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const summaryPillars = [
    {
      num: '01',
      target: 'pricing-seo',
      title: { en: 'Local SEO & Reviews', fr: 'SEO local & avis', es: 'SEO local y reseñas' },
      price: {
        en: 'From $127 / mo',
        fr: 'Dès 127 $ / mois',
        es: 'Desde $127 / mes',
      },
      detail: {
        en: '116-factor audit, 49-pt geo-grid, SMS reviews & 24/7 protection.',
        fr: 'Audit 116 facteurs, grille 49 pts, avis SMS & protection 24/7.',
        es: 'Auditoría 116 factores, mapa 49 pts, reseñas SMS y protección.',
      },
      accent: '#16B8A6',
    },
    {
      num: '02',
      target: 'pricing-websites',
      title: { en: 'Websites (SEO / GEO / AEO)', fr: 'Sites web (SEO / GEO / AEO)', es: 'Sitios web (SEO / GEO / AEO)' },
      price: {
        en: 'From $139 / mo',
        fr: 'Dès 139 $ / mois',
        es: 'Desde $139 / mes',
      },
      detail: {
        en: '15, 20 or 40-page conversion sites. Zero setup fee, 48h edits.',
        fr: 'Sites 15, 20 ou 40 pages. 0 $ d’installation, retouches 48h.',
        es: 'Webs de 15, 20 o 40 páginas. Sin cuota de alta, cambios 48h.',
      },
      accent: '#618EFF',
    },
    {
      num: '03',
      target: 'service-pricing',
      title: { en: 'CRM & AI Tools (PRO)', fr: 'CRM & outils IA (PRO)', es: 'CRM y herramientas IA (PRO)' },
      price: {
        en: '$119 – $149 / mo',
        fr: '119 – 149 $ / mois',
        es: '$119 – $149 / mes',
      },
      detail: {
        en: '25 services + ServiceTitan, Jobber, Housecall Pro, Gingr & more.',
        fr: '25 services + ServiceTitan, Jobber, Housecall Pro, Gingr & plus.',
        es: '25 servicios + ServiceTitan, Jobber, Housecall Pro, Gingr y más.',
      },
      accent: '#2DD4BF',
    },
    {
      num: 'PRO',
      target: 'pricing-system-pro',
      title: { en: 'System Pro Bundle', fr: 'Offre System Pro', es: 'Plan System Pro' },
      price: {
        en: 'From $237 / mo',
        fr: 'Dès 237 $ / mois',
        es: 'Desde $237 / mes',
      },
      detail: {
        en: 'All-in-one: SEO PRO + Website PRO SEO + CRM PRO ($297 mo / $249 3-mo / $237 12-mo).',
        fr: 'Tout-en-un : SEO PRO + Site PRO SEO + CRM PRO (297 $ / 249 $ 3 mois / 237 $ 12 mois).',
        es: 'Todo en uno: SEO PRO + Web PRO SEO + CRM PRO ($297 / $249 3m / $237 12m).',
      },
      accent: '#F4B942',
    },
  ];

  return (
    <div className="bg-[#F7F9FC] dark:bg-black text-[#202B3C] dark:text-slate-100">
      {/* 1. UNIFIED PRICING OVERVIEW HERO */}
      <section className="relative overflow-hidden bg-[#070E1C] text-white py-16 lg:py-20 border-b border-white/10">
        <SectionBackdrop variant="dark" withBeams />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <SectionOrnament visible align="center" dark />
            <h1
              className="font-display font-extrabold tracking-tight text-white text-balance"
              style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)' }}
            >
              {lang === 'fr'
                ? 'Tarifs clairs pour nos trois pôles et notre Offre System Pro tout-en-un.'
                : lang === 'es'
                ? 'Precios claros para nuestros tres pilares y el plan System Pro todo en uno.'
                : 'Clear pricing for our three pillars and all-in-one System Pro bundle.'}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
              {lang === 'fr'
                ? 'Comparez nos formules SEO local & avis, Sites web SEO/GEO/AEO, CRM & outils IA, ou regroupez tout dans l’Offre System Pro (297 $/mois · 249 $ sur 3 mois · 237 $ sur 12 mois).'
                : lang === 'es'
                ? 'Compara nuestros planes de SEO local, Sitios web SEO/GEO/AEO, CRM e IA, o agrupa todo en System Pro ($297/mes · $249 a 3 meses · $237 a 12 meses).'
                : 'Compare Local SEO & Reviews, SEO/GEO/AEO Websites, and CRM & AI Tools — or bundle everything with System Pro ($297/mo · $249 3-mo · $237 12-mo).'}
            </p>
          </div>

          {/* 4-Column Headline Pricing Strip + Free Tools Anchor */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {summaryPillars.map((pillar) => (
              <button
                key={pillar.num}
                type="button"
                onClick={() => scrollTo(pillar.target)}
                className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#0C1526]/90 p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16B8A6]/60"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                  style={{ backgroundColor: pillar.accent }}
                />
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-data text-xs font-semibold text-slate-400">
                    {pillar.num}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="mt-3 font-display text-lg font-bold text-white">
                  {t(pillar.title, lang)}
                </h2>
                <p
                  className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tabular-nums"
                  style={{ color: pillar.accent }}
                >
                  {t(pillar.price, lang)}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {t(pillar.detail, lang)}
                </p>
              </button>
            ))}
          </div>

          {/* Quiet Free Tools & Checkout/Billing Links Below the Pillars */}
          <div className="mt-6 flex flex-col items-center gap-3 text-center">
            <button
              type="button"
              onClick={() => scrollTo('pricing-tools')}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-[#2DD4BF] transition-colors"
            >
              <span>
                {lang === 'fr'
                  ? 'Ou commencez avec nos outils gratuits (0 $ · Signatures e-mail, Logo & 68 palettes, QR, Scanner, vCard, 9 outils SEO)'
                  : lang === 'es'
                  ? 'O empieza con nuestras herramientas gratuitas ($0 · Firmas de correo, Logo y 68 paletas, QR, Escáner, vCard, 9 utilidades SEO)'
                  : 'Or start with free tools ($0 · Email Signatures, Logo Studio, Dynamic QR, Card Scanner, vCard, 9 SEO utilities)'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400">
              <button
                type="button"
                onClick={() => navigateTo({ page: 'checkout', planId: 'system-pro', billing: 'annual' })}
                className="hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-[#2DD4BF] transition-colors"
              >
                {lang === 'fr'
                  ? 'Ouvrir la page de paiement (Stripe · PayPal · Wise · Google Pay)'
                  : lang === 'es'
                  ? 'Abrir página de pago (Stripe · PayPal · Wise · Google Pay)'
                  : 'Open Checkout Preview (Stripe · PayPal · Wise · Google Pay)'}
              </button>
              <button
                type="button"
                onClick={() => navigateTo({ page: 'billing' })}
                className="hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-[#2DD4BF] transition-colors"
              >
                {lang === 'fr'
                  ? 'Accéder à la facturation et aux factures'
                  : lang === 'es'
                  ? 'Ir a facturación y facturas'
                  : 'Go to Billing & Invoices'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FLAGSHIP ALL-IN-ONE BUNDLE — OFFRE SYSTEM PRO */}
      <SystemProPricingSection lang={lang} onOpenAuth={onOpenAuth} />

      {/* 2. PILLAR 01 — SEO LOCAL & AVIS */}
      <section
        id="pricing-seo"
        className="relative overflow-hidden bg-white dark:bg-[#05080D] border-b border-[#E5EAF1] dark:border-[#1d232d] py-16 lg:py-24 scroll-mt-16"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5EAF1] dark:border-white/10">
            <div className="max-w-2xl">
              <p className="font-mono-data text-xs font-bold tracking-wide text-[#0E7A6E] dark:text-[#2DD4BF]">
                01. {lang === 'fr' ? 'SEO local & avis Google' : lang === 'es' ? 'SEO local y reseñas' : 'Local SEO & Reviews'}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1426] dark:text-white text-balance">
                {lang === 'fr'
                  ? 'Positionnez vos fiches sur Google Maps et récoltez plus d’avis 5★.'
                  : lang === 'es'
                  ? 'Posiciona tus fichas en Google Maps y suma más reseñas 5★.'
                  : 'Rank higher on Google Maps and automate 5★ reviews.'}
              </h2>
            </div>

            {/* Billing & Locations Controls */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="inline-flex rounded-xl bg-[#F1F5F9] dark:bg-[#0B0F16] border border-[#E5EAF1] dark:border-[#1f2735] p-1">
                {(['monthly', 'quarterly', 'annual'] as const).map((cycle) => (
                  <button
                    key={cycle}
                    type="button"
                    onClick={() => setSeoBilling(cycle)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      seoBilling === cycle
                        ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                        : 'text-[#475569] dark:text-slate-300 hover:text-[#0B1426] dark:hover:text-white'
                    }`}
                  >
                    {cycle === 'monthly'
                      ? lang === 'fr' ? 'Mensuel' : lang === 'es' ? 'Mensual' : 'Monthly'
                      : cycle === 'quarterly'
                      ? lang === 'fr' ? '3 mois' : lang === 'es' ? 'Trimestral' : 'Quarterly'
                      : lang === 'fr' ? 'Annuel' : lang === 'es' ? 'Anual' : 'Annual'}
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-2 rounded-xl bg-[#F1F5F9] dark:bg-[#0B0F16] border border-[#E5EAF1] dark:border-[#1f2735] px-3.5 py-2 text-xs">
                <span className="text-[#475569] dark:text-slate-300">
                  {lang === 'fr' ? 'Fiches :' : lang === 'es' ? 'Locales:' : 'Locations:'}
                </span>
                <button
                  type="button"
                  aria-label={lang === 'fr' ? 'Retirer une fiche' : lang === 'es' ? 'Quitar local' : 'Decrease locations'}
                  onClick={() => setLocations((v) => Math.max(1, v - 1))}
                  className="h-6 w-6 rounded bg-white dark:bg-white/10 text-[#0B1426] dark:text-white hover:bg-[#E2E8F0] dark:hover:bg-white/20 font-bold"
                >
                  -
                </button>
                <span className="font-mono-data font-bold w-5 text-center tabular-nums text-[#0B1426] dark:text-white">
                  {locations}
                </span>
                <button
                  type="button"
                  aria-label={lang === 'fr' ? 'Ajouter une fiche' : lang === 'es' ? 'Añadir local' : 'Increase locations'}
                  onClick={() => setLocations((v) => Math.min(30, v + 1))}
                  className="h-6 w-6 rounded bg-white dark:bg-white/10 text-[#0B1426] dark:text-white hover:bg-[#E2E8F0] dark:hover:bg-white/20 font-bold"
                >
                  +
                </button>
                {discountLabel && (
                  <span className="font-mono-data font-bold text-[#0E7A6E] dark:text-[#F4B942]">
                    {discountLabel}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Free Entry Card */}
            <RevealBlock variant="depth" className="lg:col-span-4">
              <div className="h-full rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-[#F7F9FC] dark:bg-[#0B0F16] p-7 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[#0B1426] dark:text-white">
                    {t(freeTier.name, lang)}
                  </h3>
                  <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                    {t(freeTier.audience, lang)}
                  </p>
                  <div className="mt-6 flex items-baseline gap-1.5 tabular-nums">
                    <span className="font-display text-5xl font-extrabold text-[#0B1426] dark:text-white">
                      {formatPrice(0)}
                    </span>
                    <span className="text-xs text-[#64748B] dark:text-slate-400">
                      {lang === 'fr' ? '/ mois' : lang === 'es' ? '/ mes' : '/ mo'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#64748B] dark:text-slate-400">
                    {lang === 'fr'
                      ? 'Sans carte bancaire · idéal pour démarrer.'
                      : lang === 'es'
                      ? 'Sin tarjeta · ideal para empezar.'
                      : 'No credit card required · instant access.'}
                  </p>

                  <ul className="mt-6 space-y-2.5 text-xs sm:text-sm text-[#334155] dark:text-slate-300">
                    {freeTier.features.map((f) => (
                      <li key={f.en} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{t(f, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenAuth('signup', { source: 'saas-plan', planId: 'free', billing: 'monthly' })}
                  className="mt-8 w-full rounded-xl bg-[#14213D] dark:bg-[#16B8A6]/15 px-5 py-3 text-xs sm:text-sm font-semibold text-white dark:text-[#2DD4BF] hover:bg-[#1c2d52] dark:hover:bg-[#16B8A6]/25 transition-colors whitespace-nowrap"
                >
                  {t(freeTier.cta, lang)}
                </button>
              </div>
            </RevealBlock>

            {/* Flagship Growth Local SEO & Reviews Card */}
            <RevealBlock variant="depth" delayMs={80} className="lg:col-span-8">
              <div className="relative h-full overflow-hidden rounded-2xl border border-[#16B8A6]/45 bg-[#0B1426] text-white p-7 sm:p-8 flex flex-col justify-between shadow-lg">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]"
                />
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                        {t(growthTier.name, lang)} · {lang === 'fr' ? 'SEO local & avis' : lang === 'es' ? 'SEO local y reseñas' : 'Local SEO & Reviews'}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-slate-300">
                        {t(growthTier.audience, lang)}
                      </p>
                    </div>
                    <div className="sm:text-right tabular-nums shrink-0">
                      <div className="flex sm:justify-end items-baseline gap-1.5">
                        <span className="font-display text-4xl sm:text-5xl font-extrabold text-white">
                          {formatPrice(growthEquivMonthly)}
                        </span>
                        <span className="text-xs text-slate-300">
                          {lang === 'fr' ? '/fiche/mois' : lang === 'es' ? '/local/mes' : '/loc/mo'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-300">
                        {seoBilling === 'monthly'
                          ? lang === 'fr'
                            ? 'Facturation mensuelle · 169 $/fiche/mois.'
                            : lang === 'es'
                            ? 'Mensual · $169/local/mes.'
                            : 'Monthly billing · $169/loc/mo.'
                          : seoBilling === 'quarterly'
                          ? lang === 'fr'
                            ? `Facturé ${formatPrice(growthPerLocTotal)} / trim. (139 $/mois).`
                            : lang === 'es'
                            ? `Facturado ${formatPrice(growthPerLocTotal)} / trim. ($139/mes).`
                            : `Billed ${formatPrice(growthPerLocTotal)} / quarter ($139/mo).`
                          : lang === 'fr'
                          ? `Facturé ${formatPrice(growthPerLocTotal)} / an (127 $/mois).`
                          : lang === 'es'
                          ? `Facturado ${formatPrice(growthPerLocTotal)} / año ($127/mes).`
                          : `Billed ${formatPrice(growthPerLocTotal)} / year ($127/mo).`}
                      </p>
                      {locations > 1 && (
                        <p className="mt-1 text-xs font-semibold text-[#2DD4BF]">
                          Total : {formatPrice(growthGrandTotal)}{' '}
                          {seoBilling === 'annual'
                            ? lang === 'fr' ? '/ an' : lang === 'es' ? '/ año' : '/ yr'
                            : seoBilling === 'quarterly'
                            ? '/ trim.'
                            : lang === 'fr' ? '/ mois' : lang === 'es' ? '/ mes' : '/ mo'}{' '}
                          ({locations}×)
                        </p>
                      )}
                    </div>
                  </div>

                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm text-slate-200">
                    {growthTier.features.slice(0, 12).map((f) => (
                      <li key={f.en} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="inline-flex flex-wrap items-center gap-1.5 leading-snug">
                          <span>{t(f, lang)}</span>
                          {f.info && (
                            <FeatureInfoTooltip text={t(f.info, lang)} label={t(f, lang)} dark />
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => navigateTo({ page: 'service', serviceId: 'local-seo-gmb' })}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2DD4BF] hover:text-white transition-colors whitespace-nowrap"
                  >
                    <span>
                      {lang === 'fr' ? 'Voir le détail SEO local & avis' : lang === 'es' ? 'Ver detalle SEO local' : 'See Local SEO details'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenAuth('signup', { source: 'saas-plan', planId: 'growth', billing: seoBilling })
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-6 py-3 text-xs sm:text-sm font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap"
                  >
                    <span>{t(growthTier.cta, lang)}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 3. PILLAR 02 — WEB SITES (SEO / GEO / AEO) */}
      <section
        id="pricing-websites"
        className="bg-[#F7F9FC] dark:bg-black border-b border-[#E5EAF1] dark:border-[#1d232d] py-16 lg:py-24 scroll-mt-16"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5EAF1] dark:border-white/10">
            <div className="max-w-2xl">
              <p className="font-mono-data text-xs font-bold tracking-wide text-[#618EFF]">
                02. {lang === 'fr' ? 'Sites web orientés conversion' : lang === 'es' ? 'Sitios web para convertir' : 'Conversion Websites'}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1426] dark:text-white text-balance">
                {lang === 'fr'
                  ? 'Sites web SEO, GEO & AEO sans frais de création.'
                  : lang === 'es'
                  ? 'Webs SEO, GEO y AEO sin cuota de alta.'
                  : 'SEO, GEO & AEO websites with zero setup fees.'}
              </h2>
              <p className="mt-2 text-sm text-[#475569] dark:text-slate-300">
                {lang === 'fr'
                  ? 'Paiement mensuel simple, retouches illimitées sous 48h ouvrables et propriété complète après 24 mois (ou rachat direct).'
                  : lang === 'es'
                  ? 'Cuota mensual simple, revisiones ilimitadas en 48h y propiedad completa a los 24 meses (o compra directa).'
                  : 'Simple monthly billing, unlimited edits within 48 business hours, and full ownership after 24 months (or buy outright).'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo({ page: 'service', serviceId: 'websites' })}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline shrink-0 whitespace-nowrap"
            >
              <span>{lang === 'fr' ? 'Découvrir WEB SITES' : lang === 'es' ? 'Ver WEB SITES' : 'Explore WEB SITES'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {WEBSITE_PLANS.map((plan, idx) => (
              <RevealBlock key={plan.id} variant="depth" delayMs={idx * 70}>
                <article
                  className={`relative h-full overflow-hidden rounded-2xl p-7 flex flex-col justify-between border transition-all duration-200 hover:-translate-y-0.5 ${
                    plan.highlight
                      ? 'bg-[#0B1426] dark:bg-[#0c1d21] text-white border-[#618EFF]/55 dark:border-[#16B8A6]/60 shadow-lg'
                      : 'bg-white dark:bg-[#0B0F16] text-[#0B1426] dark:text-slate-100 border-[#E5EAF1] dark:border-[#1f2735]'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px]"
                    style={{ backgroundColor: plan.highlight ? '#618EFF' : '#16B8A6' }}
                  />
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className={`font-display text-2xl font-extrabold ${plan.highlight ? 'text-white' : 'text-[#0B1426] dark:text-white'}`}>
                        {t(plan.name, lang)}
                      </h3>
                      <span className={`font-mono-data text-xs ${plan.highlight ? 'text-slate-300' : 'text-[#64748B] dark:text-slate-400'}`}>
                        {t(plan.pages, lang)}
                      </span>
                    </div>
                    <p className={`mt-1.5 text-xs ${plan.highlight ? 'text-slate-300' : 'text-[#475569] dark:text-slate-400'}`}>
                      {t(plan.tagline, lang)}
                    </p>

                    <div className="mt-6 tabular-nums">
                      <div className="flex items-baseline gap-1.5">
                        <span className={`font-display text-4xl sm:text-5xl font-extrabold ${plan.highlight ? 'text-white' : 'text-[#0B1426] dark:text-white'}`}>
                          {formatPrice(plan.monthly)}
                        </span>
                        <span className={`text-xs ${plan.highlight ? 'text-slate-300' : 'text-[#64748B] dark:text-slate-400'}`}>
                          {lang === 'fr' ? '/ mois' : lang === 'es' ? '/ mes' : '/ mo'}
                        </span>
                      </div>
                      <p className={`mt-1.5 text-xs ${plan.highlight ? 'text-slate-300' : 'text-[#64748B] dark:text-slate-400'}`}>
                        {lang === 'fr'
                          ? `Ou achat unique ${formatPrice(plan.buyout)} (économie ${formatPrice(plan.savings)})`
                          : lang === 'es'
                          ? `O compra única ${formatPrice(plan.buyout)} (ahorro ${formatPrice(plan.savings)})`
                          : `Or buy outright for ${formatPrice(plan.buyout)} (save ${formatPrice(plan.savings)})`}
                      </p>
                    </div>

                    <ul className={`mt-6 space-y-2.5 text-xs sm:text-sm ${plan.highlight ? 'text-slate-200' : 'text-[#334155] dark:text-slate-300'}`}>
                      {plan.features.map((f) => (
                        <li key={f.en} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{t(f, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenAuth('signup', { source: 'website-plan', planId: plan.id, billing: 'monthly' })
                    }
                    className={`mt-8 w-full rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      plan.highlight
                        ? 'bg-[#16B8A6] text-[#0B1426] hover:bg-[#19ccb8]'
                        : 'bg-[#14213D] dark:bg-[#16B8A6]/15 text-white dark:text-[#2DD4BF] hover:bg-[#1c2d52] dark:hover:bg-[#16B8A6]/25'
                    }`}
                  >
                    {t(plan.cta, lang)}
                  </button>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PILLAR 03 — CRM & AI TOOLS (SINGLE PRO OFFER: $149 / $126 / $119 + 25 SERVICES + INTEGRATIONS) */}
      <CrmProPricingSection lang={lang} onOpenAuth={onOpenAuth} />

      {/* 5. INCLUDED FIELD-SERVICE & BOOKING INTEGRATIONS */}
      <section className="relative overflow-hidden bg-white dark:bg-[#05080D] border-b border-[#E5EAF1] dark:border-[#1d232d] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <RevealBlock variant="slide-right">
            <div className="max-w-2xl mb-10">
              <p className="font-mono-data text-xs font-bold tracking-wide text-[#0E7A6E] dark:text-[#2DD4BF] flex items-center gap-2">
                <PlugZap className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'fr'
                    ? 'Intégrations incluses dans PRO'
                    : lang === 'es'
                    ? 'Integraciones incluidas en PRO'
                    : 'Integrations Included in PRO'}
                </span>
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1426] dark:text-white">
                {lang === 'fr'
                  ? 'Compatible avec ServiceTitan, Jobber, Housecall Pro, Gingr & plus.'
                  : lang === 'es'
                  ? 'Compatible con ServiceTitan, Jobber, Housecall Pro, Gingr y más.'
                  : 'Connect ServiceTitan, Jobber, Housecall Pro, Gingr & more.'}
              </h2>
            </div>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CRM_INTEGRATION_PARTNERS.map((partner) => (
              <article
                key={partner.id}
                className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-[#F7F9FC] dark:bg-[#0B0F16] p-5 flex flex-col justify-between"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                  style={{ backgroundColor: partner.accent }}
                />
                <div>
                  <p className="text-[11px] font-semibold" style={{ color: partner.accent }}>
                    {t(partner.category, lang)}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#0B1426] dark:text-white">
                    {partner.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-slate-300">
                    {t(partner.summary, lang)}
                  </p>
                </div>
              </article>
            ))}

            <article className="relative overflow-hidden rounded-2xl border border-dashed border-[#16B8A6]/50 bg-[#0B1426] text-white p-5 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-semibold text-[#2DD4BF]">
                  {lang === 'fr' ? 'API & Webhooks' : lang === 'es' ? 'API y Webhooks' : 'API & Webhooks'}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-extrabold text-white">
                  {lang === 'fr' ? 'Et bien d’autres' : lang === 'es' ? 'Y muchos más' : 'And many more'}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {lang === 'fr'
                    ? 'Reliez vos autres logiciels de planning, devis ou facturation pour déclencher SMS et avis 5★.'
                    : lang === 'es'
                    ? 'Conecta otros programas de agenda o facturación para activar SMS y reseñas 5★.'
                    : 'Connect additional scheduling, quoting, or invoicing software to automate SMS and 5★ reviews.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const slug = CRM_ARTICLE_SLUG_BY_SERVICE_NUM['integrations'];
                  navigateTo(slug ? { page: 'blog', articleSlug: slug } : { page: 'service', serviceId: 'crm' });
                }}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2DD4BF] hover:text-white transition-colors"
              >
                <span>{lang === 'fr' ? 'Lire le guide' : lang === 'es' ? 'Leer la guía' : 'Read guide'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 6. FREE TOOLS & UTILITIES ($0) */}
      <section
        id="pricing-tools"
        className="bg-[#F7F9FC] dark:bg-black border-b border-[#E5EAF1] dark:border-[#1d232d] py-16 lg:py-20 scroll-mt-16"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5EAF1] dark:border-white/10">
            <div className="max-w-2xl">
              <p className="font-mono-data text-xs font-bold tracking-wide text-[#0E7A6E] dark:text-[#2DD4BF]">
                04. {lang === 'fr' ? 'Outils gratuits' : lang === 'es' ? 'Herramientas gratuitas' : 'Free Tools'} · {formatPrice(0)}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1426] dark:text-white">
                {lang === 'fr'
                  ? 'Testez nos outils essentiels sans carte bancaire.'
                  : lang === 'es'
                  ? 'Prueba nuestras herramientas esenciales sin tarjeta.'
                  : 'Use essential local tools with no credit card.'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateTo({ page: 'tools' })}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline shrink-0 whitespace-nowrap"
            >
              <span>{lang === 'fr' ? 'Ouvrir les outils gratuits' : lang === 'es' ? 'Abrir herramientas' : 'Open free tools'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FREE_TOOL_ITEMS.map((item) => {
              const isFeatured = 'featured' in item && Boolean(item.featured);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.route)}
                  className={`group relative overflow-hidden text-left rounded-2xl border p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16B8A6]/60 ${
                    isFeatured
                      ? 'sm:col-span-2 lg:col-span-2 border-[#16B8A6]/50 bg-[#0B1426] text-white'
                      : 'border-[#E5EAF1] dark:border-[#1f2735] bg-white dark:bg-[#0B0F16]'
                  }`}
                >
                  {isFeatured && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#16B8A6]"
                    />
                  )}
                  <div>
                    <p
                      className={`font-mono-data text-xs font-semibold ${
                        isFeatured ? 'text-[#2DD4BF]' : 'text-[#0E7A6E] dark:text-[#2DD4BF]'
                      }`}
                    >
                      {'badge' in item && item.badge
                        ? t(item.badge, lang)
                        : lang === 'fr'
                        ? 'Gratuit · 0 $'
                        : lang === 'es'
                        ? 'Gratis · $0'
                        : 'Free · $0'}
                    </p>
                    <h3
                      className={`mt-2 font-display text-base font-bold transition-colors ${
                        isFeatured
                          ? 'text-lg text-white group-hover:text-[#2DD4BF]'
                          : 'text-[#0B1426] dark:text-white group-hover:text-[#0E7A6E] dark:group-hover:text-[#2DD4BF]'
                      }`}
                    >
                      {t(item.title, lang)}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isFeatured ? 'text-slate-300' : 'text-[#475569] dark:text-slate-300'
                      }`}
                    >
                      {t(item.desc, lang)}
                    </p>
                  </div>
                  <span
                    className={`mt-5 inline-flex items-center gap-1.5 text-xs font-semibold ${
                      isFeatured
                        ? 'text-[#2DD4BF] group-hover:text-white'
                        : 'text-[#0B1426] dark:text-slate-200 group-hover:text-[#0E7A6E] dark:group-hover:text-[#2DD4BF]'
                    }`}
                  >
                    <span>
                      {isFeatured
                        ? lang === 'fr'
                          ? 'Créer ma signature gratuite'
                          : lang === 'es'
                          ? 'Crear mi firma gratis'
                          : 'Create free signature'
                        : lang === 'fr'
                        ? 'Accéder'
                        : lang === 'es'
                        ? 'Abrir'
                        : 'Open'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. COMPLETE 25-SERVICE BREAKDOWN WITH SEO GUIDE LINKS */}
      <section className="bg-white dark:bg-[#05080D] border-b border-[#E5EAF1] dark:border-[#1d232d] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1426] dark:text-white">
                {lang === 'fr'
                  ? `Les ${totalServices} services CRM & IA en détail.`
                  : lang === 'es'
                  ? `Los ${totalServices} servicios CRM e IA en detalle.`
                  : `All ${totalServices} CRM & AI services in detail.`}
              </h2>
              <p className="mt-2 text-sm text-[#475569] dark:text-slate-300">
                {lang === 'fr'
                  ? 'Cliquez sur n’importe quel service pour consulter son guide complet optimisé SEO.'
                  : lang === 'es'
                  ? 'Pulsa cualquier servicio para abrir su guía SEO completa.'
                  : 'Open any service below to read its dedicated SEO guide.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo({ page: 'service', serviceId: 'crm' })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline shrink-0 whitespace-nowrap"
            >
              <span>{lang === 'fr' ? 'Explorer CRM & TOOLS' : lang === 'es' ? 'Ver CRM & TOOLS' : 'Explore CRM & TOOLS'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CRM_CHAPTERS.map((chapter) => (
              <div
                key={chapter.id}
                className="rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-[#F7F9FC] dark:bg-[#0B0F16] p-6"
              >
                <p
                  className="font-mono-data text-xs font-bold tracking-wide"
                  style={{ color: chapter.accent }}
                >
                  {chapter.order}. {t(chapter.navLabel, lang)}
                </p>
                <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                  {t(chapter.hook, lang)}
                </p>
                <ul className="mt-4 divide-y divide-[#E5EAF1] dark:divide-white/10">
                  {chapter.services.map((srv) => {
                    const slug = CRM_ARTICLE_SLUG_BY_SERVICE_NUM[srv.num];
                    return (
                      <li key={srv.num} className="py-2.5 flex items-center justify-between gap-3">
                        <div className="flex items-start gap-2 min-w-0 text-xs sm:text-sm text-[#14213D] dark:text-slate-100">
                          <Check
                            className="h-4 w-4 shrink-0 mt-0.5"
                            style={{ color: chapter.accent }}
                            aria-hidden="true"
                          />
                          <span className="truncate">
                            <span className="font-mono-data text-[11px] text-[#64748B] dark:text-slate-400 mr-1.5">
                              {srv.num}
                            </span>
                            {t(srv.title, lang)}
                          </span>
                        </div>
                        {slug && (
                          <button
                            type="button"
                            onClick={() => navigateTo({ page: 'blog', articleSlug: slug })}
                            className="shrink-0 text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline whitespace-nowrap"
                          >
                            {lang === 'fr' ? 'Guide' : lang === 'es' ? 'Guía' : 'Guide'}
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TAILORED FAQ ACCORDION */}
      <section className="bg-[#F7F9FC] dark:bg-black py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0B1426] dark:text-white">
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

      {/* 9. CLOSING CTA */}
      <section className="bg-[#F7F9FC] dark:bg-black pb-20 px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1160px] rounded-3xl bg-[#0B1426] dark:bg-[#0c1d21] border border-[#14213D] dark:border-[#18383d] px-6 py-14 sm:px-12 sm:py-16 text-center text-white relative overflow-hidden">
          <SectionBackdrop variant="dark" withBeams />
          <div className="relative max-w-2xl mx-auto">
            <SectionOrnament visible align="center" dark />
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
              {lang === 'fr'
                ? 'Choisissez le rythme adapté à votre activité.'
                : lang === 'es'
                ? 'Elige el ritmo ideal para tu negocio.'
                : 'Choose the right growth setup for your business.'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {lang === 'fr'
                ? 'Démarrez gratuitement, boostez votre visibilité Google Maps, commandez un site SEO/GEO/AEO ou activez la suite CRM PRO complète.'
                : lang === 'es'
                ? 'Empieza gratis, impulsa tu visibilidad en Maps, lanza tu web SEO/GEO/AEO o activa el plan CRM PRO completo.'
                : 'Start free, grow your Google Maps visibility, launch a conversion website, or activate the full PRO CRM suite.'}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenAuth('signup', { source: 'saas-plan', planId: 'system-pro', billing: 'annual' })
                }
                className="rounded-full bg-[#F4B942] px-6 py-3 text-sm font-bold text-[#0B1426] hover:bg-[#f7c861] transition-colors whitespace-nowrap"
              >
                {lang === 'fr' ? 'Choisir l’Offre System Pro' : lang === 'es' ? 'Elegir System Pro' : 'Choose System Pro'}
              </button>
              <button
                type="button"
                onClick={() => navigateTo({ page: 'blog' })}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <span>{lang === 'fr' ? 'Lire les guides SEO' : lang === 'es' ? 'Ver guías SEO' : 'Read SEO Guides'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
