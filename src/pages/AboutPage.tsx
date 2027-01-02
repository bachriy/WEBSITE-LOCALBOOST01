import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Globe2,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import type { Lang, RouteState } from '../types/site';
import { t } from '../data/translations';
import { US_LLC_ENTITY } from '../data/billingData';
import { PaymentIconsStrip } from '../components/PaymentMethodIcons';
import { RevealBlock, SectionBackdrop, SectionOrnament } from '../components/SectionMotion';

interface AboutPageProps {
  lang: Lang;
  onNavigate: (r: RouteState) => void;
}

const PILLARS = [
  {
    icon: Compass,
    title: {
      en: 'Built for Real Local Businesses',
      fr: 'Pensé pour les pros locaux',
      es: 'Hecho para negocios locales reales',
    },
    desc: {
      en: 'From plumbers, HVAC techs, and clinics to restaurants and consultants, every workflow eliminates busywork so owners stay focused on customers.',
      fr: 'Plombiers, artisans, cliniques, restaurants ou consultants : chaque outil élimine le superflu pour vous laisser vous concentrer sur vos clients.',
      es: 'Fontaneros, clínicas, restaurantes o consultores: cada flujo elimina tareas repetitivas para que te centres en tus clientes.',
    },
  },
  {
    icon: Layers,
    title: {
      en: 'One Calm Workspace, Nine Services',
      fr: 'Un espace clair, neuf services réunis',
      es: 'Un panel claro, nueve servicios integrados',
    },
    desc: {
      en: 'Instead of juggling disconnected software bills, LocalBoost unifies Google Maps SEO, 5-star reviews, websites, AI voice, CRM, QR codes, vCards, Email Signatures, and Logo Studio.',
      fr: 'Au lieu d’empiler des abonnements dispersés, LocalBoost réunit SEO Google Maps, avis 5 étoiles, sites web, IA vocale, CRM, QR codes, vCards, Signatures e-mail et Logo Studio.',
      es: 'En lugar de pagar herramientas sueltas, LocalBoost une SEO en Google Maps, reseñas, webs, voz IA, CRM, QR, vCards, Firmas de correo y Logo Studio.',
    },
  },
  {
    icon: Sparkles,
    title: {
      en: 'Generous Free Toolkit First',
      fr: 'Des outils gratuits généreux dès le premier jour',
      es: 'Herramientas gratuitas desde el primer día',
    },
    desc: {
      en: 'Every business can start at $0 with dynamic QR codes, card scanning, digital vCards, our 21-template Email Signature Studio, Logo & Brand Studio, and 9 local SEO utilities.',
      fr: 'Chaque entreprise peut démarrer à 0 $ avec nos QR codes dynamiques, le scanner de cartes, la vCard, les 21 modèles de signatures e-mail, le Logo Studio et 9 outils SEO.',
      es: 'Cualquier negocio puede empezar gratis con QR dinámicos, escáner, vCard, 21 plantillas de firmas, Logo Studio y 9 utilidades SEO.',
    },
  },
  {
    icon: ShieldCheck,
    title: {
      en: 'Transparent Pricing & Privacy',
      fr: 'Tarifs transparents & confidentialité',
      es: 'Precios claros y privacidad total',
    },
    desc: {
      en: 'No hidden setup fees, zero long-term lock-in, clear monthly/quarterly/annual plans, and server-side security boundaries for every integration and payment gateway.',
      fr: 'Zéro frais d’installation cachés, aucun blocage longue durée, tarifs mensuels/trimestriels/annuels lisibles et séparation stricte côté serveur pour chaque intégration et passerelle.',
      es: 'Sin costes ocultos, sin permanencia, ciclos claros y máxima seguridad del lado del servidor para cada integración y pasarela de pago.',
    },
  },
];

const STATS = [
  { value: '9', label: { en: 'Integrated services', fr: 'Services intégrés', es: 'Servicios integrados' } },
  { value: '21', label: { en: 'Email signature layouts', fr: 'Modèles de signatures', es: 'Plantillas de firmas' } },
  { value: '68', label: { en: '60/30/10 brand palettes', fr: 'Palettes 60/30/10', es: 'Paletas 60/30/10' } },
  { value: '3', label: { en: 'Languages (EN / FR / ES)', fr: 'Langues (FR / EN / ES)', es: 'Idiomas (ES / EN / FR)' } },
];

export function AboutPage({ lang, onNavigate }: AboutPageProps) {
  const go = (r: RouteState) => {
    onNavigate(r);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F7F9FC] dark:bg-black text-[#202B3C] dark:text-slate-100">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#070E1C] text-white py-20 border-b border-white/10">
        <SectionBackdrop variant="dark" withBeams />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionOrnament visible dark />
            <p className="font-mono-data text-xs font-bold uppercase tracking-wider text-[#2DD4BF] mb-3">
              {lang === 'fr' ? 'À propos de nous' : lang === 'es' ? 'Acerca de nosotros' : 'About Us'}
            </p>
            <h1
              className="font-display font-extrabold tracking-tight text-white text-balance"
              style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)' }}
            >
              {lang === 'fr'
                ? 'Nous aidons les entreprises locales à être trouvées, choisies et recommandées.'
                : lang === 'es'
                ? 'Ayudamos a los negocios locales a ser encontrados, elegidos y recomendados.'
                : 'Helping local businesses get found first, win trust, and book more jobs.'}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {lang === 'fr'
                ? 'LocalBoost est né d’un constat simple : les artisans, commerces et cabinets locaux méritent des outils de visibilité, d’image de marque et de conversion aussi puissants que ceux des grandes enseignes — sans complexité technique.'
                : lang === 'es'
                ? 'LocalBoost nació de una idea simple: los negocios y profesionales locales merecen herramientas de visibilidad, marca y conversión al nivel de las grandes cadenas, sin complicaciones.'
                : 'LocalBoost started from a simple observation: independent service pros, shops, and clinics deserve enterprise-grade visibility, branding, and conversion tools — without agency bloat.'}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => go({ page: 'tools' })}
                className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-5 py-3 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
              >
                <span>{lang === 'fr' ? 'Essayer les outils gratuits' : lang === 'es' ? 'Probar herramientas gratis' : 'Try Free Tools'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go({ page: 'pricing' })}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <span>{lang === 'fr' ? 'Découvrir les tarifs' : lang === 'es' ? 'Ver precios' : 'Explore Pricing'}</span>
              </button>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map((item) => (
              <div
                key={item.label.en}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#2DD4BF] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-300">{t(item.label, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION & PILLARS */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#05080D] border-b border-[#E5EAF1] dark:border-[#1d232d]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1426] dark:text-white">
              {lang === 'fr'
                ? 'Ce qui guide chaque décision produit.'
                : lang === 'es'
                ? 'Lo que guía cada decisión de producto.'
                : 'Principles that guide everything we build.'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
              {lang === 'fr'
                ? 'Des interfaces rapides en français, anglais et espagnol, conçues pour être prises en main en quelques minutes sur ordinateur comme sur mobile.'
                : lang === 'es'
                ? 'Interfaces rápidas en español, inglés y francés, pensadas para usarse en minutos desde el ordenador o el móvil.'
                : 'Fast, multilingual interfaces in English, French, and Spanish designed for real day-to-day teams on desktop and mobile.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <RevealBlock key={pillar.title.en} variant="depth" delayMs={idx * 70}>
                  <article className="h-full rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-[#F7F9FC] dark:bg-[#0B0F16] p-7">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#16B8A6]/35 bg-[#E6F9F6] text-[#0E7A6E] dark:bg-[#092422] dark:text-[#2DD4BF]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#0B1426] dark:text-white">
                      {t(pillar.title, lang)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                      {t(pillar.desc, lang)}
                    </p>
                  </article>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* US LLC ENTITY & PAYMENT TRUST */}
      <section className="py-16 lg:py-20 bg-[#F7F9FC] dark:bg-black border-b border-[#E5EAF1] dark:border-[#1d232d]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <p className="font-mono-data text-xs font-bold uppercase tracking-wider text-[#0E7A6E] dark:text-[#2DD4BF]">
              {lang === 'fr' ? 'Structure & facturation' : lang === 'es' ? 'Entidad y facturación' : 'Entity & Billing'}
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0B1426] dark:text-white">
              {lang === 'fr'
                ? 'Une structure américaine LLC prête pour l’international.'
                : lang === 'es'
                ? 'Una estructura LLC estadounidense lista para clientes globales.'
                : 'A US LLC structure built for global billing.'}
            </h2>
            <p className="text-sm leading-relaxed text-[#475569] dark:text-slate-300">
              {lang === 'fr'
                ? `${US_LLC_ENTITY.legalName} est préparée pour encaisser les abonnements de manière fluide et sécurisée en USD, EUR et GBP via Stripe, PayPal Business, Wise, Google Pay et Apple Pay, avec facturation claire et gestion de l’abonnement à tout moment.`
                : lang === 'es'
                ? `${US_LLC_ENTITY.legalName} está diseñada para cobrar suscripciones en USD, EUR y GBP mediante Stripe, PayPal Business, Wise, Google Pay y Apple Pay, con facturación clara y cancelación sencilla.`
                : `${US_LLC_ENTITY.legalName} is structured to support seamless USD, EUR, and GBP subscriptions through Stripe, PayPal Business, Wise, Google Pay, and Apple Pay — with clear invoicing and self-service billing controls.`}
            </p>
            <ul className="space-y-2.5 pt-2 text-sm text-[#334155] dark:text-slate-300">
              {[
                {
                  en: 'Hosted gateway checkout (card details are never stored by LocalBoost)',
                  fr: 'Paiement hébergé chez la passerelle (aucune donnée de carte stockée par LocalBoost)',
                  es: 'Pago alojado en la pasarela (LocalBoost nunca almacena datos de tarjeta)',
                },
                {
                  en: 'Downloadable / printable invoices with US LLC billing descriptor',
                  fr: 'Factures imprimables et lisibles avec libellé commercial clair',
                  es: 'Facturas imprimibles con descriptor comercial claro',
                },
                {
                  en: 'Multi-currency friendly: USD primary, EUR & GBP ready via Wise & Stripe',
                  fr: 'Multi-devises : USD principal, EUR et GBP compatibles via Wise & Stripe',
                  es: 'Multidivisa: USD principal, EUR y GBP mediante Wise y Stripe',
                },
              ].map((row) => (
                <li key={row.en} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t(row, lang)}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => go({ page: 'checkout', planId: 'system-pro', billing: 'annual' })}
                className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-[#0B1426] hover:bg-[#1c2d52] dark:hover:bg-[#19ccb8] transition-colors"
              >
                <span>{lang === 'fr' ? 'Voir la page de paiement' : lang === 'es' ? 'Ver página de pago' : 'View Checkout'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go({ page: 'billing' })}
                className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#14213D] dark:text-slate-100 hover:border-[#16B8A6] transition-colors"
              >
                <span>{lang === 'fr' ? 'Page facturation' : lang === 'es' ? 'Página de facturación' : 'Billing Portal'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-[#0B1426] text-white p-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#16B8A6]/15 text-[#2DD4BF]">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-white">{US_LLC_ENTITY.legalName}</h3>
                <p className="text-xs text-slate-400">{t(US_LLC_ENTITY.jurisdiction, lang)}</p>
              </div>
            </div>

            <div className="divide-y divide-white/10 text-sm">
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="text-slate-400 flex items-center gap-2">
                  <Globe2 className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                  {lang === 'fr' ? 'Marchés servis' : lang === 'es' ? 'Mercados' : 'Markets served'}
                </span>
                <span className="font-medium text-white text-right">
                  {lang === 'fr' ? 'États-Unis, Europe & International' : lang === 'es' ? 'EE. UU., Europa e Internacional' : 'US, Europe & Global'}
                </span>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="text-slate-400 flex items-center gap-2">
                  <Lock className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                  {lang === 'fr' ? 'Passerelles prévues' : lang === 'es' ? 'Pasarelas' : 'Payment gateways'}
                </span>
                <span className="font-medium text-white text-right">Stripe · PayPal · Wise · G Pay</span>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="text-slate-400 flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                  {lang === 'fr' ? 'Contact facturation' : lang === 'es' ? 'Facturación' : 'Billing contact'}
                </span>
                <span className="font-mono-data text-xs text-[#2DD4BF]">{US_LLC_ENTITY.supportEmail}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 space-y-2.5">
              <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
                {lang === 'fr' ? 'Moyens de paiement pris en charge' : lang === 'es' ? 'Métodos compatibles' : 'Supported payment methods'}
              </p>
              <PaymentIconsStrip />
            </div>
          </div>
        </div>
      </section>

      {/* CTA FOOTER BAND */}
      <section className="py-16 bg-white dark:bg-[#05080D]">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 text-center space-y-4">
          <h2 className="font-display text-3xl font-extrabold text-[#0B1426] dark:text-white">
            {lang === 'fr'
              ? 'Une question sur notre équipe ou nos offres ?'
              : lang === 'es'
              ? '¿Tienes preguntas sobre nuestro equipo o planes?'
              : 'Questions about our team or plans?'}
          </h2>
          <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300">
            {lang === 'fr'
              ? 'Écrivez-nous directement pour un projet multi-sites, un partenariat agence ou des questions de facturation.'
              : lang === 'es'
              ? 'Escríbenos para proyectos multiubicación, agencias o dudas de facturación.'
              : 'Reach out anytime for multi-location deployments, agency partnerships, or billing inquiries.'}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => go({ page: 'legal', legalId: 'contact' })}
              className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-6 py-3 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
            >
              <span>{lang === 'fr' ? 'Nous contacter' : lang === 'es' ? 'Contactar' : 'Contact Us'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
