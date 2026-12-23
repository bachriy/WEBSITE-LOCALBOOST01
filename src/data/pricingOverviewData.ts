import type { CheckoutSelection, LocalizedText, ServiceId } from '../types/site';

export interface OverviewPackageCard {
  id: 'seo' | 'websites' | 'growth-bundle' | 'pro';
  anchorId: string;
  quote: LocalizedText;
  title: LocalizedText;
  priceDisplay: LocalizedText;
  priceNote: LocalizedText;
  features: LocalizedText[];
  cta: LocalizedText;
  detailLabel: LocalizedText;
  highlight?: boolean;
  popularTag?: LocalizedText;
  selection: CheckoutSelection;
}

export interface PackageBreakdownPanel {
  title: LocalizedText;
  items: LocalizedText[];
  tone?: 'white' | 'subtle';
}

export interface PackageBreakdownSection {
  id: string;
  kicker: LocalizedText;
  title: LocalizedText;
  intro: LocalizedText;
  priceHeadline: LocalizedText;
  priceBullets: LocalizedText[];
  bestFor: LocalizedText;
  primaryCta: LocalizedText;
  secondaryCta: LocalizedText;
  secondaryRoute: { type: 'service'; serviceId: ServiceId } | { type: 'tools' };
  selection: CheckoutSelection;
  panels: PackageBreakdownPanel[];
  timeline: Array<{ step: LocalizedText; desc: LocalizedText }>;
  bandTone: 'tinted' | 'canvas';
}

export interface ComparisonMatrixRow {
  label: LocalizedText;
  seo: string | boolean;
  websites: string | boolean;
  growthBundle: string | boolean;
  pro: string | boolean;
}

export interface BusinessScenarioCard {
  sector: LocalizedText;
  headline: LocalizedText;
  highlight: LocalizedText;
  summary: LocalizedText;
  outcomeLabel: LocalizedText;
  tone: 'light' | 'navy' | 'teal' | 'soft';
}

export const OVERVIEW_PACKAGES: OverviewPackageCard[] = [
  {
    id: 'seo',
    anchorId: 'detail-seo',
    quote: {
      en: '“I want stronger Maps visibility & more reviews”',
      fr: '« Je veux plus de visibilité & d’avis 5 étoiles »',
      es: '“Quiero más visibilidad en Maps y más reseñas”',
    },
    title: {
      en: 'Local SEO & Reviews',
      fr: 'Local SEO & Avis',
      es: 'SEO Local y Reseñas',
    },
    priceDisplay: {
      en: 'From $97/mo',
      fr: 'Dès $97/mois',
      es: 'Desde $97/mes',
    },
    priceNote: {
      en: 'Starter $97 · Growth $124 · Pro $169. Quarterly (-15%) and annual (-20%) available. 30-day money-back guarantee.',
      fr: 'Starter 97 $ · Growth 124 $ · Pro 169 $. Trimestriel (-15 %) et annuel (-20 %) disponibles. Garantie 30 jours.',
      es: 'Starter $97 · Growth $124 · Pro $169. Trimestral (-15 %) y anual (-20 %). Garantía de 30 días.',
    },
    features: [
      { en: 'GBP creation & 116+ factor audit with fixes', fr: 'Création & audit GMB +116 facteurs avec corrections', es: 'Creación y auditoría GMB +116 factores' },
      { en: '7/7 Google Maps tracking & directory syndication', fr: 'Suivi Maps 7/7j & soumission aux annuaires', es: 'Seguimiento Maps 7/7 y directorios' },
      { en: 'Automated Google Posts, photos & AI review replies', fr: 'Google Posts, photos & réponses IA aux avis', es: 'Posts, fotos y respuestas IA a reseñas' },
      { en: 'AI Agent (100 to 500 messages/mo by plan)', fr: 'Agent IA (100 à 500 messages/mois selon forfait)', es: 'Agente IA (100 a 500 mensajes/mes)' },
      { en: 'Review requests & past-customer campaigns (Growth/Pro)', fr: 'Demandes d’avis & campagnes anciens clients (Growth/Pro)', es: 'Solicitudes de reseñas y campañas (Growth/Pro)' },
      { en: '24/7 profile protection & WhatsApp alerts', fr: 'Protection 24/7 & alertes WhatsApp', es: 'Protección 24/7 y alertas WhatsApp' },
      { en: 'Weekly report via Email or WhatsApp', fr: 'Rapport hebdomadaire par e-mail ou WhatsApp', es: 'Informe semanal por email o WhatsApp' },
    ],
    cta: { en: 'Start Starter', fr: 'Choisir Starter', es: 'Elegir Starter' },
    detailLabel: {
      en: 'Every detail on Local SEO & Reviews',
      fr: 'Tout le détail sur Local SEO & Avis',
      es: 'Todo el detalle sobre SEO Local y Reseñas',
    },
    selection: { source: 'saas-plan', planId: 'starter', billing: 'monthly' },
  },
  {
    id: 'websites',
    anchorId: 'detail-websites',
    quote: {
      en: '“I need a website that turns visits into calls”',
      fr: '« J’ai besoin d’un site qui convertit »',
      es: '“Necesito una web que convierta visitas en llamadas”',
    },
    title: {
      en: 'Websites PRO & 3D',
      fr: 'Sites Web PRO & 3D',
      es: 'Webs PRO y 3D',
    },
    priceDisplay: {
      en: 'From $139/mo',
      fr: 'Dès $139/mois',
      es: 'Desde $139/mes',
    },
    priceNote: {
      en: 'No setup fee · 30-day money-back guarantee · Price locked · Owned after 24 months or buy outright.',
      fr: 'Sans frais de mise en place · Garantie 30 jours · Tarif bloqué · Acquis après 24 mois ou achat direct.',
      es: 'Sin coste inicial · Garantía de 30 días · Precio fijo · Propia tras 24 meses o compra directa.',
    },
    features: [
      { en: 'Custom site with your photos, colors & reviews', fr: 'Site sur mesure avec vos photos, couleurs & avis', es: 'Web a medida con tus fotos, colores y reseñas' },
      { en: 'Built for SEO, GEO & AEO (Google & AI answers)', fr: 'Conçu pour SEO, GEO & AEO (Google & IA)', es: 'Preparada para SEO, GEO y AEO (Google e IA)' },
      { en: '20, 30 or 40 pages for your services & cities', fr: '20, 30 ou 40 pages services et villes', es: '20, 30 o 40 páginas de servicios y ciudades' },
      { en: 'Quote button, click-to-call & lead forms', fr: 'Bouton devis, appel en 1 clic & formulaires', es: 'Botón de presupuesto, clic para llamar y formularios' },
      { en: 'Unlimited revisions within 2 business days', fr: 'Révisions illimitées sous 2 jours ouvrables', es: 'Revisiones ilimitadas en 2 días laborables' },
      { en: 'Chatbot & AI voice setup (Standard & Scale/3D)', fr: 'Chatbot & accueil vocal IA (Standard & Scale/3D)', es: 'Chatbot y voz IA (Standard y Scale/3D)' },
      { en: 'Hosting, security & analytics included', fr: 'Hébergement, sécurité & statistiques inclus', es: 'Alojamiento, seguridad y analítica incluidos' },
    ],
    cta: { en: 'Choose a Website', fr: 'Choisir un site', es: 'Elegir una web' },
    detailLabel: {
      en: 'Every detail on Websites',
      fr: 'Tout le détail sur Sites Web',
      es: 'Todo el detalle sobre Webs',
    },
    selection: { source: 'website-plan', planId: 'web-standard', billing: 'monthly' },
  },
  {
    id: 'growth-bundle',
    anchorId: 'detail-growth-bundle',
    quote: {
      en: '“I want the full local system run together”',
      fr: '« Je veux tout le système clé en main »',
      es: '“Quiero todo el sistema funcionando junto”',
    },
    popularTag: { en: 'Most popular', fr: 'Le plus populaire', es: 'Más popular' },
    title: {
      en: 'Growth + Website',
      fr: 'Growth + Site Web',
      es: 'Growth + Web',
    },
    priceDisplay: {
      en: '$283/mo',
      fr: '$283/mois',
      es: '$283/mes',
    },
    priceNote: {
      en: 'Growth ($124/mo) + Website Standard ($159/mo). No setup fee · 30-day money-back guarantee.',
      fr: 'Growth (124 $/mois) + Site Web Standard (159 $/mois). Sans frais de création · Garantie 30 jours.',
      es: 'Growth ($124/mes) + Web Standard ($159/mes). Sin coste inicial · Garantía de 30 días.',
    },
    features: [
      { en: 'Everything in Local SEO & Reviews (Growth)', fr: 'Tout Local SEO & Avis (formule Growth)', es: 'Todo SEO Local y Reseñas (plan Growth)' },
      { en: '30-page website worth $3,816 (SEO, GEO & AEO)', fr: 'Site web 30 pages (valeur 3 816 $, SEO/GEO/AEO)', es: 'Web de 30 páginas valorada en $3,816' },
      { en: 'Active competitor monitoring & 4 AI engines', fr: 'Veille concurrentielle & visibilité 4 moteurs IA', es: 'Vigilancia activa y visibilidad en 4 motores IA' },
      { en: 'AI voice receptionist, call tracking & missed-call SMS', fr: 'Accueil vocal IA, suivi d’appels & SMS appel manqué', es: 'Recepcionista IA, seguimiento y SMS llamada perdida' },
      { en: '50 review requests & 50 past-customer campaigns/mo', fr: '50 demandes d’avis & 50 campagnes anciens clients/mois', es: '50 solicitudes de reseña y 50 campañas/mes' },
      { en: 'CRM, social DM inbox & live call lead capture', fr: 'CRM, messagerie DM & saisie client en appel', es: 'CRM, bandeja DM y captura durante llamada' },
      { en: 'Chatbot integration & automated lead SMS alerts', fr: 'Chatbot intégré & alertes SMS nouveaux prospects', es: 'Chatbot integrado y alertas SMS de prospectos' },
      { en: 'Weekly report via Email & WhatsApp', fr: 'Rapport hebdomadaire par e-mail & WhatsApp', es: 'Informe semanal por email y WhatsApp' },
    ],
    cta: { en: 'Start Growth + Web', fr: 'Choisir Growth + Web', es: 'Elegir Growth + Web' },
    detailLabel: {
      en: 'Every detail on Growth + Web',
      fr: 'Tout le détail sur Growth + Web',
      es: 'Todo el detalle sobre Growth + Web',
    },
    highlight: true,
    selection: {
      source: 'general',
      label: 'Growth + Website Standard ($283/mo)',
    },
  },
  {
    id: 'pro',
    anchorId: 'detail-pro',
    quote: {
      en: '“I want full automation across my business”',
      fr: '« Je veux maximiser ma présence locale »',
      es: '“Quiero máxima automatización a escala”',
    },
    title: {
      en: 'Pro Multi-Site & CRM',
      fr: 'Pro Multi-Sites & CRM',
      es: 'Pro Multi-Sede y CRM',
    },
    priceDisplay: {
      en: '$169/mo',
      fr: '$169/mois',
      es: '$169/mes',
    },
    priceNote: {
      en: 'Per location · Volume discounts from 2 locations (-15% to -35%) · Add a Scale/3D site ($259/mo) anytime.',
      fr: 'Par fiche · Tarifs dégressifs dès 2 fiches (-15 % à -35 %) · Site Scale/3D (259 $/mois) en option.',
      es: 'Por local · Descuentos desde 2 locales (-15 % a -35 %) · Web Scale/3D ($259/mes) opcional.',
    },
    features: [
      { en: 'Everything in Growth', fr: 'Tout ce qui est dans Growth', es: 'Todo lo incluido en Growth' },
      { en: 'AI Agent – 500 messages/mo', fr: 'Agent IA – 500 messages/mois', es: 'Agente IA – 500 mensajes/mes' },
      { en: 'AI voice cloning & email automation', fr: 'Clonage vocal IA & automatisation e-mails', es: 'Clonación de voz IA y automatización email' },
      { en: '100 branded review requests/mo (logo/image)', fr: '100 demandes d’avis personnalisées (logo/image)/mois', es: '100 solicitudes personalizadas (logo/imagen)/mes' },
      { en: '100 past-customer campaigns/mo', fr: '100 campagnes anciens clients/mois', es: '100 campañas a antiguos clientes/mes' },
      { en: 'Review-to-social post conversion & scheduler', fr: 'Conversion avis → posts & planificateur social', es: 'Conversión de reseñas a posts y programador' },
      { en: 'Multi-location coordination & priority support', fr: 'Pilotage multi-sites & assistance prioritaire', es: 'Gestión multi-sede y soporte prioritario' },
    ],
    cta: { en: 'Choose Pro', fr: 'Choisir Pro', es: 'Elegir Pro' },
    detailLabel: {
      en: 'Every detail on Pro',
      fr: 'Tout le détail sur Pro',
      es: 'Todo el detalle sobre Pro',
    },
    selection: { source: 'saas-plan', planId: 'agency', billing: 'monthly' },
  },
];

export const PLATFORM_HIGHLIGHTS: Array<{ value: LocalizedText; label: LocalizedText; detail: LocalizedText }> = [
  {
    value: { en: '116+ factors', fr: '116+ facteurs', es: '116+ factores' },
    label: { en: 'Local SEO & GBP audit', fr: 'Audit SEO local & GMB', es: 'Auditoría SEO local' },
    detail: { en: 'Actionable checks & fixes', fr: 'Vérifications & corrections', es: 'Revisiones y correcciones' },
  },
  {
    value: { en: '4 AI engines', fr: '4 moteurs IA', es: '4 motores IA' },
    label: { en: 'AI visibility tracking', fr: 'Suivi de visibilité IA', es: 'Seguimiento en IA' },
    detail: { en: 'Google, ChatGPT, Claude & Perplexity', fr: 'Google, ChatGPT, Claude & Perplexity', es: 'Google, ChatGPT, Claude y Perplexity' },
  },
  {
    value: { en: '30 days', fr: '30 jours', es: '30 días' },
    label: { en: 'Money-back guarantee', fr: 'Garantie remboursement', es: 'Garantía de reembolso' },
    detail: { en: 'No cancellation penalty', fr: 'Sans pénalité de résiliation', es: 'Sin penalización por cancelar' },
  },
  {
    value: { en: '20–40 pages', fr: '20 à 40 pages', es: '20–40 páginas' },
    label: { en: 'Custom conversion sites', fr: 'Sites orientés conversion', es: 'Webs orientadas a conversión' },
    detail: { en: 'SEO, GEO & AEO ready from day 1', fr: 'Prêts SEO, GEO & AEO dès le 1er jour', es: 'Listas para SEO, GEO y AEO' },
  },
];

export const PACKAGE_BREAKDOWNS: PackageBreakdownSection[] = [
  {
    id: 'detail-seo',
    kicker: { en: 'Visibility & Reputation', fr: 'Visibilité & Réputation', es: 'Visibilidad y Reputación' },
    title: { en: 'Local SEO & Reviews', fr: 'Local SEO & Avis', es: 'SEO Local y Reseñas' },
    intro: {
      en: 'Keep your Google Business Profile active every week, monitor your local rankings 7/7, and turn finished visits into consistent 5-star reviews with automated follow-ups and AI replies.',
      fr: 'Gardez votre fiche Google active chaque semaine, suivez vos positions locales 7/7j et transformez chaque prestation en avis 5 étoiles grâce aux relances automatiques et aux réponses IA.',
      es: 'Mantén tu perfil de Google activo cada semana, sigue tu posición 7/7 y convierte cada trabajo en reseñas de 5 estrellas con seguimiento y respuestas IA.',
    },
    priceHeadline: { en: 'From $97/mo', fr: 'Dès $97/mois', es: 'Desde $97/mes' },
    priceBullets: [
      { en: 'Starter $97 · Growth $124 · Pro $169/mo', fr: 'Starter 97 $ · Growth 124 $ · Pro 169 $/mois', es: 'Starter $97 · Growth $124 · Pro $169/mes' },
      { en: 'Save 15% quarterly or 20% annually', fr: '-15 % en trimestriel, -20 % en annuel', es: '-15 % trimestral, -20 % anual' },
      { en: '30-day money-back guarantee', fr: 'Garantie satisfait ou remboursé 30 jours', es: 'Garantía de reembolso de 30 días' },
    ],
    bestFor: {
      en: 'Local businesses that already have a website and want steady Google Maps rankings, profile protection, and automated reviews.',
      fr: 'Les entreprises locales qui disposent déjà d’un site et veulent progresser sur Google Maps, protéger leur fiche et récolter des avis régulièrement.',
      es: 'Negocios locales que ya tienen web y buscan posicionar mejor en Google Maps, proteger su ficha y conseguir reseñas constantes.',
    },
    primaryCta: { en: 'Start Starter', fr: 'Choisir Starter', es: 'Elegir Starter' },
    secondaryCta: { en: 'See Local SEO & Reviews', fr: 'Voir la page SEO Local', es: 'Ver SEO Local y Reseñas' },
    secondaryRoute: { type: 'service', serviceId: 'local-seo-gmb' },
    selection: { source: 'saas-plan', planId: 'starter', billing: 'monthly' },
    bandTone: 'tinted',
    panels: [
      {
        title: { en: 'What is included', fr: 'Ce qui est inclus', es: 'Qué incluye' },
        tone: 'white',
        items: [
          { en: 'GBP profile creation & 116+ factor audit with fixes', fr: 'Création de fiche GMB & audit +116 facteurs avec corrections', es: 'Creación GMB y auditoría +116 factores con correcciones' },
          { en: '10 directories at launch, then +2 new directories/week', fr: '10 annuaires au démarrage, puis +2 nouveaux/semaine', es: '10 directorios al inicio y +2 nuevos/semana' },
          { en: '7/7 Google Maps rank tracking', fr: 'Suivi quotidien 7/7j sur Google Maps', es: 'Seguimiento diario 7/7 en Google Maps' },
          { en: 'Automated Google Posts & fresh photos', fr: 'Google Posts & photos automatiques', es: 'Google Posts y fotos automáticas' },
          { en: 'AI-drafted replies to customer reviews', fr: 'Réponses IA aux avis clients', es: 'Respuestas IA a las reseñas' },
          { en: '24/7 protection, WhatsApp alerts & weekly reports', fr: 'Protection 24/7, alertes WhatsApp & rapport hebdo', es: 'Protección 24/7, alertas WhatsApp e informe semanal' },
        ],
      },
      {
        title: { en: 'Added in Growth & Pro', fr: 'Ajouté dans Growth & Pro', es: 'Añadido en Growth y Pro' },
        tone: 'subtle',
        items: [
          { en: 'Competitor monitoring & AI visibility on 4 engines', fr: 'Veille concurrentielle & visibilité sur 4 moteurs IA', es: 'Vigilancia competitiva y visibilidad en 4 motores IA' },
          { en: '50 to 100 Google review requests & past-customer campaigns/mo', fr: '50 à 100 demandes d’avis & campagnes anciens clients/mois', es: '50 a 100 solicitudes de reseña y campañas/mes' },
          { en: 'Review reminders, new-review alerts & review-to-social posts', fr: 'Rappels, alertes nouveaux avis & conversion en posts sociaux', es: 'Recordatorios, alertas y conversión a posts sociales' },
          { en: 'Branded custom requests & social media scheduler (Pro)', fr: 'Demandes personnalisées & planificateur social (Pro)', es: 'Solicitudes personalizadas y programador social (Pro)' },
        ],
      },
    ],
    timeline: [
      {
        step: { en: 'Day 1', fr: 'Jour 1', es: 'Día 1' },
        desc: { en: 'GBP audit, priority fixes & tracking setup', fr: 'Audit GMB, corrections prioritaires & suivi Maps', es: 'Auditoría GMB, correcciones y seguimiento' },
      },
      {
        step: { en: 'Week 1', fr: 'Semaine 1', es: 'Semana 1' },
        desc: { en: 'First directories, posts & review replies live', fr: 'Premiers annuaires, posts & réponses IA actifs', es: 'Primeros directorios, posts y respuestas activos' },
      },
      {
        step: { en: 'Ongoing', fr: 'En continu', es: 'Continuo' },
        desc: { en: 'Weekly reports, alerts & review momentum', fr: 'Rapports hebdo, alertes & flux régulier d’avis', es: 'Informes semanales, alertas y nuevas reseñas' },
      },
    ],
  },
  {
    id: 'detail-websites',
    kicker: { en: 'A site built to convert', fr: 'Un site conçu pour convertir', es: 'Una web pensada para convertir' },
    title: { en: 'Websites PRO & 3D', fr: 'Sites Web PRO & 3D', es: 'Webs PRO y 3D' },
    intro: {
      en: 'A custom website structured around your services and target cities, with quote buttons and click-to-call on every page. Pay monthly with hosting and unlimited changes included.',
      fr: 'Un site sur mesure structuré autour de vos services et villes cibles, avec devis et appel en 1 clic sur chaque page. Paiement mensuel avec hébergement et modifications illimitées inclus.',
      es: 'Una web a medida pensada para tus servicios y ciudades, con botón de presupuesto y llamada en cada página. Pago mensual con hosting y cambios ilimitados.',
    },
    priceHeadline: { en: 'From $139/mo', fr: 'Dès $139/mois', es: 'Desde $139/mes' },
    priceBullets: [
      { en: 'No setup fee · Price locked', fr: 'Sans frais de mise en place · Tarif bloqué', es: 'Sin coste inicial · Precio fijo' },
      { en: '30-day money-back guarantee', fr: 'Garantie remboursement 30 jours', es: 'Garantía de reembolso de 30 días' },
      { en: 'Owned after 24 months or buy outright', fr: 'Acquis après 24 mois ou achat direct', es: 'Propia tras 24 meses o compra directa' },
    ],
    bestFor: {
      en: 'Businesses whose current site is outdated, slow on mobile, hard to find on Google, or failing to turn visitors into qualified leads.',
      fr: 'Les entreprises dont le site actuel est ancien, lent sur mobile, peu visible sur Google ou convertit mal ses visiteurs en demandes.',
      es: 'Negocios cuya web actual es antigua, lenta en móvil, poco visible en Google o no convierte visitas en clientes.',
    },
    primaryCta: { en: 'Choose a Website', fr: 'Choisir un site', es: 'Elegir una web' },
    secondaryCta: { en: 'See Website Plans & Designs', fr: 'Voir modèles & formules web', es: 'Ver diseños y planes web' },
    secondaryRoute: { type: 'service', serviceId: 'websites' },
    selection: { source: 'website-plan', planId: 'web-standard', billing: 'monthly' },
    bandTone: 'canvas',
    panels: [
      {
        title: { en: 'What is included', fr: 'Ce qui est inclus', es: 'Qué incluye' },
        tone: 'subtle',
        items: [
          { en: 'Custom design with your photos, colors & reviews', fr: 'Design sur mesure avec vos photos, couleurs & avis', es: 'Diseño a medida con tus fotos, colores y reseñas' },
          { en: 'Built for SEO, GEO & AEO (Google & AI assistants)', fr: 'Architecture SEO, GEO & AEO (Google & IA)', es: 'Arquitectura SEO, GEO y AEO (Google e IA)' },
          { en: '20, 30 or 40 pages for services & cities', fr: '20, 30 ou 40 pages services & villes', es: '20, 30 o 40 páginas de servicios y ciudades' },
          { en: 'Quote button, click-to-call & lead forms', fr: 'Bouton devis, appel en 1 clic & formulaires', es: 'Botón de presupuesto, llamada directa y formularios' },
          { en: 'Unlimited updates completed within 2 business days', fr: 'Modifications illimitées sous 2 jours ouvrables', es: 'Cambios ilimitados en 2 días laborables' },
          { en: 'Hosting, security & analytics dashboard included', fr: 'Hébergement, sécurité & statistiques inclus', es: 'Alojamiento, seguridad y estadísticas incluidos' },
        ],
      },
      {
        title: { en: 'Three sizes', fr: 'Trois tailles de sites', es: 'Tres tamaños' },
        tone: 'subtle',
        items: [
          { en: 'Starter — $139/mo: 20 pages ($2,665 buy outright)', fr: 'Starter — 139 $/mois : 20 pages (achat direct 2 665 $)', es: 'Starter — $139/mes: 20 páginas ($2,665 compra directa)' },
          { en: 'Standard — $159/mo: 30 pages, CRM forms, SMS alerts, chatbot & AI voice ($3,000 buy outright)', fr: 'Standard — 159 $/mois : 30 pages, formulaires CRM, alertes SMS, chatbot & IA vocale (achat direct 3 000 $)', es: 'Standard — $159/mes: 30 páginas, CRM, alertas SMS, chatbot y voz IA ($3,000 compra directa)' },
          { en: 'Scale / 3D — $259/mo: 40 pages, optional 3D & priority support ($4,659 buy outright)', fr: 'Scale / 3D — 259 $/mois : 40 pages, option 3D & support prioritaire (achat direct 4 659 $)', es: 'Scale / 3D — $259/mes: 40 páginas, 3D opcional y soporte prioritario ($4,659 compra directa)' },
          { en: 'After 24 months: optional hosting-only at $95/mo', fr: 'Après 24 mois : hébergement seul optionnel à 95 $/mois', es: 'Tras 24 meses: solo alojamiento opcional por $95/mes' },
        ],
      },
    ],
    timeline: [
      {
        step: { en: 'Kickoff', fr: 'Lancement', es: 'Inicio' },
        desc: { en: 'We gather your services, cities, photos & branding', fr: 'Collecte de vos services, villes, photos & identité', es: 'Recogemos servicios, ciudades, fotos y marca' },
      },
      {
        step: { en: 'Build', fr: 'Création', es: 'Diseño' },
        desc: { en: 'First interactive draft ready for your feedback', fr: 'Première version prête pour vos retours', es: 'Primera versión lista para tu revisión' },
      },
      {
        step: { en: 'Launch', fr: 'Mise en ligne', es: 'Lanzamiento' },
        desc: { en: 'Site goes live with tracking & lead capture active', fr: 'Site en ligne avec suivi et capture de prospects', es: 'Web en vivo con seguimiento y captación activa' },
      },
    ],
  },
  {
    id: 'detail-growth-bundle',
    kicker: { en: 'The complete local system', fr: 'Le système local complet', es: 'El sistema local completo' },
    title: { en: 'Growth + Website', fr: 'Growth + Site Web', es: 'Growth + Web' },
    intro: {
      en: 'Combine your 30-page conversion website with the full Growth visibility, reviews, AI voice receptionist, missed-call SMS, and CRM suite — working together under one platform.',
      fr: 'Associez votre site 30 pages orienté conversion à la suite Growth complète (visibilité Maps, avis, IA vocale, SMS appel manqué et CRM) — tout fonctionne ensemble dans une seule plateforme.',
      es: 'Combina tu web de 30 páginas con todo el plan Growth: visibilidad en Maps, reseñas, recepcionista de voz IA, SMS de llamada perdida y CRM.',
    },
    priceHeadline: { en: '$283/mo', fr: '$283/mois', es: '$283/mes' },
    priceBullets: [
      { en: 'Growth ($124/mo) + Website Standard ($159/mo)', fr: 'Growth (124 $/mois) + Site Standard (159 $/mois)', es: 'Growth ($124/mes) + Web Standard ($159/mes)' },
      { en: 'No setup fee · Monthly flexibility', fr: 'Sans frais de création · Facturation mensuelle', es: 'Sin coste inicial · Facturación mensual' },
      { en: '30-day money-back guarantee', fr: 'Garantie remboursement 30 jours', es: 'Garantía de reembolso de 30 días' },
    ],
    bestFor: {
      en: 'Local owners who want their website, Google profile, reviews, missed calls, and CRM connected into one cohesive system.',
      fr: 'Les dirigeants locaux qui veulent un site web, une fiche Google, des avis, un accueil d’appels IA et un CRM parfaitement connectés.',
      es: 'Empresarios locales que quieren su web, perfil de Google, reseñas, llamadas e inbox CRM conectados en un solo sistema.',
    },
    primaryCta: { en: 'Start Growth + Web', fr: 'Choisir Growth + Web', es: 'Elegir Growth + Web' },
    secondaryCta: { en: 'Explore AI Voice & Calls', fr: 'Voir IA Vocale & Appels', es: 'Ver IA de Voz y Llamadas' },
    secondaryRoute: { type: 'service', serviceId: 'ai-communication' },
    selection: { source: 'general', label: 'Growth + Website Standard ($283/mo)' },
    bandTone: 'tinted',
    panels: [
      {
        title: { en: 'Every week', fr: 'Chaque semaine', es: 'Cada semana' },
        tone: 'white',
        items: [
          { en: 'Fresh Google Posts & photos published automatically', fr: 'Google Posts & nouvelles photos publiés automatiquement', es: 'Google Posts y fotos nuevas publicadas automáticamente' },
          { en: 'AI replies to customer reviews & WhatsApp alerts', fr: 'Réponses IA aux avis & alertes WhatsApp', es: 'Respuestas IA a reseñas y alertas WhatsApp' },
          { en: 'Missed calls recovered via instant SMS & call tracking', fr: 'Appels manqués rappelés par SMS & suivi des appels', es: 'Llamadas perdidas recuperadas por SMS y seguimiento' },
          { en: 'Weekly performance report via Email/WhatsApp', fr: 'Rapport hebdomadaire par e-mail / WhatsApp', es: 'Informe semanal por email / WhatsApp' },
        ],
      },
      {
        title: { en: 'Built for you at the start', fr: 'Mis en place dès le démarrage', es: 'Configurado desde el inicio' },
        tone: 'white',
        items: [
          { en: '30-page website worth $3,816 (SEO, GEO & AEO)', fr: 'Site web 30 pages (valeur 3 816 $, SEO/GEO/AEO)', es: 'Web de 30 páginas valorada en $3,816' },
          { en: '116+ factor GBP audit & priority corrections', fr: 'Audit GMB +116 facteurs & corrections prioritaires', es: 'Auditoría GMB +116 factores y correcciones' },
          { en: 'AI voice receptionist, chatbot & CRM lead sync', fr: 'Accueil vocal IA, chatbot & synchro prospects CRM', es: 'Recepcionista vocal IA, chatbot y sincronización CRM' },
          { en: 'Review requests (50/mo) & past-customer campaigns (50/mo)', fr: 'Demandes d’avis (50/mois) & campagnes anciens clients (50/mois)', es: 'Solicitudes de reseñas (50/mes) y campañas (50/mes)' },
        ],
      },
    ],
    timeline: [
      {
        step: { en: 'Days 1 to 7', fr: 'Jours 1 à 7', es: 'Días 1 a 7' },
        desc: { en: 'GBP audit, priority fixes & website kickoff', fr: 'Audit GMB, corrections & lancement du site web', es: 'Auditoría GMB, correcciones e inicio de web' },
      },
      {
        step: { en: 'Weeks 2 to 3', fr: 'Semaines 2 à 3', es: 'Semanas 2 a 3' },
        desc: { en: 'Website live, AI voice & CRM inbox connected', fr: 'Site en ligne, IA vocale & CRM connectés', es: 'Web activa, voz IA y CRM conectados' },
      },
      {
        step: { en: 'Every week after', fr: 'Chaque semaine', es: 'Cada semana' },
        desc: { en: 'Posts, reviews, SMS recovery & reporting run smoothly', fr: 'Posts, avis, rappels SMS & rapports en continu', es: 'Posts, reseñas, SMS e informes en continuo' },
      },
    ],
  },
  {
    id: 'detail-pro',
    kicker: { en: 'Advanced automation & multi-site', fr: 'Automatisation avancée & multi-sites', es: 'Automatización avanzada y multi-sede' },
    title: { en: 'Pro Multi-Site & CRM', fr: 'Pro Multi-Sites & CRM', es: 'Pro Multi-Sede y CRM' },
    intro: {
      en: 'Everything in Growth plus expanded AI message credits, AI voice cloning, email automation, branded review requests, higher campaign limits, and a social media scheduler.',
      fr: 'Tout ce qui est dans Growth avec davantage de crédits IA, le clonage vocal, l’automatisation e-mails, les demandes personnalisées, des volumes doublés et le planificateur réseaux sociaux.',
      es: 'Todo lo incluido en Growth más 500 mensajes IA, clonación de voz, automatización de correo, solicitudes personalizadas y programador de redes.',
    },
    priceHeadline: { en: '$169/mo', fr: '$169/mois', es: '$169/mes' },
    priceBullets: [
      { en: 'Per location · -15% (2–5), -28% (6–10), -35% (11+)', fr: 'Par fiche · -15 % (2–5), -28 % (6–10), -35 % (11+)', es: 'Por local · -15 % (2–5), -28 % (6–10), -35 % (11+)' },
      { en: 'Quarterly ($430) & Annual ($1,622) options', fr: 'Options trimestrielle (430 $) & annuelle (1 622 $)', es: 'Opciones trimestral ($430) y anual ($1,622)' },
      { en: '30-day money-back guarantee', fr: 'Garantie remboursement 30 jours', es: 'Garantía de reembolso de 30 días' },
    ],
    bestFor: {
      en: 'Growing teams, clinics, franchises, and multi-location operators who want maximum local reach, custom branding, and automated follow-ups.',
      fr: 'Les équipes en croissance, cliniques, réseaux et entreprises multi-sites qui veulent maximiser leur visibilité locale et automatiser leurs relances.',
      es: 'Equipos en crecimiento, clínicas y marcas multi-sede que buscan máxima visibilidad local y seguimiento automatizado.',
    },
    primaryCta: { en: 'Choose Pro', fr: 'Choisir Pro', es: 'Elegir Pro' },
    secondaryCta: { en: 'Explore CRM & Tools', fr: 'Voir CRM & TOOLS', es: 'Ver CRM y Herramientas' },
    secondaryRoute: { type: 'service', serviceId: 'crm' },
    selection: { source: 'saas-plan', planId: 'agency', billing: 'monthly' },
    bandTone: 'canvas',
    panels: [
      {
        title: { en: 'Everything in Growth, plus', fr: 'Tout Growth, plus', es: 'Todo Growth, más' },
        tone: 'subtle',
        items: [
          { en: 'AI Agent – 500 messages/mo', fr: 'Agent IA – 500 messages/mois', es: 'Agente IA – 500 mensajes/mes' },
          { en: 'AI voice cloning & automated email sequences', fr: 'Clonage vocal IA & automatisation e-mails', es: 'Clonación de voz IA y automatización email' },
          { en: '100 branded Google review requests/mo (logo/image)', fr: '100 demandes d’avis personnalisées (logo/image)/mois', es: '100 solicitudes de reseñas con logo/imagen al mes' },
          { en: '100 past-customer campaigns/mo', fr: '100 campagnes anciens clients/mois', es: '100 campañas a antiguos clientes/mes' },
          { en: 'Review-to-social post conversion & scheduler', fr: 'Conversion avis → posts & planificateur social', es: 'Conversión de reseñas y programador de redes' },
        ],
      },
      {
        title: { en: 'Good to know', fr: 'Bon à savoir', es: 'Conviene saber' },
        tone: 'subtle',
        items: [
          { en: 'Pair optionally with Scale / 3D Website (40 pages, $259/mo)', fr: 'Associable au Site Scale / 3D (40 pages, 259 $/mois)', es: 'Combinable con Web Scale / 3D (40 páginas, $259/mes)' },
          { en: 'Google controls profile approval & local ranking volatility', fr: 'Google reste souverain sur la validation des fiches et classements', es: 'Google controla la aprobación de perfiles y el ranking' },
          { en: 'Free SEO tools, QR Codes & Digital vCards are always included', fr: 'Les 8 outils SEO, QR Codes & vCards restent toujours gratuits', es: 'Las 8 herramientas SEO, QR y vCards están siempre incluidos' },
        ],
      },
    ],
    timeline: [
      {
        step: { en: 'Kickoff', fr: 'Lancement', es: 'Inicio' },
        desc: { en: 'Locations onboarding, brand assets & AI voice setup', fr: 'Intégration des fiches, charte graphique & voix IA', es: 'Alta de sedes, marca y configuración de voz IA' },
      },
      {
        step: { en: 'First weeks', fr: 'Premières semaines', es: 'Primeras semanas' },
        desc: { en: 'Automated email, branded reviews & scheduler active', fr: 'E-mails auto, demandes personnalisées & planning actifs', es: 'Emails auto, reseñas con marca y programador activos' },
      },
      {
        step: { en: 'Every month', fr: 'Chaque mois', es: 'Cada mes' },
        desc: { en: 'Multi-location reporting & ongoing optimization', fr: 'Rapports multi-sites & optimisation continue', es: 'Informes multi-sede y optimización continua' },
      },
    ],
  },
];

export const COMPARISON_MATRIX: ComparisonMatrixRow[] = [
  {
    label: { en: 'GBP creation & 116+ factor audit', fr: 'Création & audit GMB +116 facteurs', es: 'Creación y auditoría GMB +116 factores' },
    seo: true, websites: false, growthBundle: true, pro: true,
  },
  {
    label: { en: '7/7 Google Maps tracking & directories', fr: 'Suivi Maps 7/7j & annuaires', es: 'Seguimiento Maps 7/7 y directorios' },
    seo: true, websites: false, growthBundle: true, pro: true,
  },
  {
    label: { en: 'Automated Google Posts & photos', fr: 'Google Posts & photos automatiques', es: 'Google Posts y fotos automáticas' },
    seo: true, websites: false, growthBundle: true, pro: true,
  },
  {
    label: { en: 'AI replies to customer reviews', fr: 'Réponses IA aux avis clients', es: 'Respuestas IA a reseñas' },
    seo: true, websites: false, growthBundle: true, pro: true,
  },
  {
    label: { en: 'AI Agent messages / month', fr: 'Messages Agent IA / mois', es: 'Mensajes Agente IA / mes' },
    seo: '100–500', websites: false, growthBundle: '300', pro: '500',
  },
  {
    label: { en: 'Custom SEO, GEO & AEO website', fr: 'Site web SEO, GEO & AEO sur mesure', es: 'Web SEO, GEO y AEO a medida' },
    seo: false, websites: '20–40 pages', growthBundle: '30 pages', pro: 'Optional ($259)',
  },
  {
    label: { en: 'Unlimited website edits (2 business days)', fr: 'Modifications site illimitées (48h ouvrées)', es: 'Cambios web ilimitados (2 días lab.)' },
    seo: false, websites: true, growthBundle: true, pro: 'With Web plan',
  },
  {
    label: { en: 'CRM & lead capture inbox', fr: 'CRM & boîte de réception prospects', es: 'CRM y bandeja de prospectos' },
    seo: 'Growth / Pro', websites: 'Standard / Scale', growthBundle: true, pro: true,
  },
  {
    label: { en: 'AI visibility across 4 engines', fr: 'Visibilité IA sur 4 moteurs', es: 'Visibilidad IA en 4 motores' },
    seo: 'Growth / Pro', websites: false, growthBundle: true, pro: true,
  },
  {
    label: { en: 'AI voice receptionist & call tracking', fr: 'Accueil vocal IA & suivi d’appels', es: 'Recepcionista IA y seguimiento' },
    seo: 'Growth / Pro', websites: 'Standard / Scale', growthBundle: true, pro: true,
  },
  {
    label: { en: 'Missed-call auto SMS & social DM inbox', fr: 'SMS appel manqué & messagerie DM', es: 'SMS llamada perdida y DM sociales' },
    seo: 'Growth / Pro', websites: false, growthBundle: true, pro: true,
  },
  {
    label: { en: 'Google review requests & reminders', fr: 'Demandes d’avis Google & rappels', es: 'Solicitudes y recordatorios de reseñas' },
    seo: '50–100 (G/P)', websites: false, growthBundle: '50 / mo', pro: '100 / mo (branded)',
  },
  {
    label: { en: 'Past-customer campaigns', fr: 'Campagnes anciens clients', es: 'Campañas a antiguos clientes' },
    seo: '50–100 (G/P)', websites: false, growthBundle: '50 / mo', pro: '100 / mo',
  },
  {
    label: { en: 'AI voice cloning & email automation', fr: 'Clonage vocal IA & automatisation e-mails', es: 'Clonación de voz IA y email auto' },
    seo: 'Pro only', websites: false, growthBundle: false, pro: true,
  },
  {
    label: { en: 'Review-to-social & social scheduler', fr: 'Avis → posts & planificateur social', es: 'Reseñas a posts y programador' },
    seo: 'Pro only', websites: false, growthBundle: 'Post conversion', pro: true,
  },
  {
    label: { en: 'Free SEO tools, QR Codes & Digital vCard', fr: '8 outils SEO, QR Codes & vCard gratuits', es: '8 herramientas SEO, QR y vCard gratis' },
    seo: true, websites: true, growthBundle: true, pro: true,
  },
];

export const BUSINESS_SCENARIOS: BusinessScenarioCard[] = [
  {
    sector: { en: 'Home Services', fr: 'Services à domicile', es: 'Servicios a domicilio' },
    headline: {
      en: 'Stop losing urgent calls while on a job site',
      fr: 'Ne perdez plus d’appels urgents en intervention',
      es: 'No pierdas llamadas urgentes durante un trabajo',
    },
    highlight: {
      en: 'Missed-call SMS + AI voice + 30-page site',
      fr: 'SMS appel manqué + IA vocale + site 30 pages',
      es: 'SMS llamada perdida + voz IA + web 30 págs',
    },
    summary: {
      en: 'When a plumber or electrician cannot pick up, LocalBoost replies by SMS in seconds, captures the request into the CRM, and sends a review request once the job is finished.',
      fr: 'Quand un artisan ne peut pas décrocher, LocalBoost répond par SMS en quelques secondes, enregistre la demande dans le CRM et envoie une demande d’avis une fois le chantier terminé.',
      es: 'Cuando no puedes contestar, LocalBoost envía un SMS al instante, registra el trabajo en el CRM y pide una reseña al finalizar.',
    },
    outcomeLabel: { en: 'Best fit: Growth + Website', fr: 'Recommandé : Growth + Site Web', es: 'Recomendado: Growth + Web' },
    tone: 'light',
  },
  {
    sector: { en: 'Salons & Barbers', fr: 'Salons & Barbiers', es: 'Salones y Barberías' },
    headline: {
      en: 'Steady 5-star reviews right from the counter',
      fr: 'Des avis 5 étoiles réguliers depuis le comptoir',
      es: 'Reseñas constantes desde el mostrador',
    },
    highlight: {
      en: 'Free QR stands + AI review replies',
      fr: 'QR Codes gratuits + réponses IA aux avis',
      es: 'QR gratis + respuestas IA a reseñas',
    },
    summary: {
      en: 'Pair printable Dynamic QR review stands with automated Google Posts, fresh photos, and polite AI replies so your salon stays ahead in local map searches.',
      fr: 'Associez nos supports QR d’avis gratuits à des Google Posts réguliers, des photos récentes et des réponses IA soignées pour garder une longueur d’avance sur Maps.',
      es: 'Combina soportes QR de reseñas con Google Posts automáticos y respuestas IA para destacar en búsquedas locales.',
    },
    outcomeLabel: { en: 'Best fit: Starter or Growth', fr: 'Recommandé : Starter ou Growth', es: 'Recomendado: Starter o Growth' },
    tone: 'navy',
  },
  {
    sector: { en: 'Restaurants & Cafés', fr: 'Restaurants & Cafés', es: 'Restaurantes y Cafés' },
    headline: {
      en: 'Turn reviews into social content every week',
      fr: 'Transformez vos avis en posts sociaux chaque semaine',
      es: 'Convierte reseñas en posts cada semana',
    },
    highlight: {
      en: 'Review-to-social + menu QR + Maps 7/7',
      fr: 'Avis → réseaux sociaux + QR menu + Maps 7/7',
      es: 'Reseñas a redes + QR menú + Maps 7/7',
    },
    summary: {
      en: 'Keep opening hours, seasonal menus, and photos fresh while automatically turning top guest feedback into ready-to-share social posts.',
      fr: 'Gardez horaires, cartes saisonnières et photos à jour tout en convertissant automatiquement vos meilleurs avis en visuels prêts à publier.',
      es: 'Mantén horarios y fotos al día mientras transformas las mejores reseñas en contenido listo para publicar.',
    },
    outcomeLabel: { en: 'Best fit: Growth + Website', fr: 'Recommandé : Growth + Site Web', es: 'Recomendado: Growth + Web' },
    tone: 'teal',
  },
  {
    sector: { en: 'Multi-Location Teams', fr: 'Réseaux Multi-Sites', es: 'Marcas Multi-Sede' },
    headline: {
      en: 'Scale consistent visibility across every city',
      fr: 'Pilotez chaque établissement depuis un seul espace',
      es: 'Coordina cada sucursal desde un único panel',
    },
    highlight: {
      en: 'Volume discounts up to -35% + Pro tools',
      fr: 'Tarifs dégressifs jusqu’à -35 % + outils Pro',
      es: 'Descuentos hasta -35 % + funciones Pro',
    },
    summary: {
      en: 'Coordinate branded review requests, email automation, AI voice cloning, and weekly reporting across multiple locations with unified CRM visibility.',
      fr: 'Centralisez demandes d’avis personnalisées, automatisation e-mails, clonage vocal IA et rapports hebdomadaires sur l’ensemble de vos établissements.',
      es: 'Centraliza solicitudes personalizadas, emails automáticos, voz IA e informes semanales en todas tus ubicaciones.',
    },
    outcomeLabel: { en: 'Best fit: Pro Multi-Site', fr: 'Recommandé : Pro Multi-Sites', es: 'Recomendado: Pro Multi-Sede' },
    tone: 'soft',
  },
];

export const PRICING_FAQS: Array<{ q: LocalizedText; a: LocalizedText }> = [
  {
    q: {
      en: 'Can I start small and move up later?',
      fr: 'Puis-je commencer petit et évoluer plus tard ?',
      es: '¿Puedo empezar pequeño y ampliar después?',
    },
    a: {
      en: 'Yes. You can begin with the 8 free SEO tools, QR Codes, and vCards, start on Starter ($97/mo) or a standalone website ($139/mo), and upgrade to Growth, Pro, or the full bundle anytime.',
      fr: 'Oui. Vous pouvez démarrer avec les 8 outils SEO, QR Codes et vCards gratuits, puis choisir Starter (97 $/mois) ou un site seul (139 $/mois) et évoluer vers Growth ou Pro à tout moment.',
      es: 'Sí. Puedes empezar con las herramientas gratuitas, elegir Starter ($97/mes) o una web ($139/mes), y pasar a Growth o Pro en cualquier momento.',
    },
  },
  {
    q: {
      en: 'Which package do most local businesses pick?',
      fr: 'Quelle formule choisissent la plupart des entreprises locales ?',
      es: '¿Qué paquete eligen la mayoría de negocios locales?',
    },
    a: {
      en: 'Growth + Website ($283/mo) is our most complete option because it brings your 30-page conversion site, Google profile optimization, reviews, AI voice answering, missed-call SMS, and CRM together.',
      fr: 'Growth + Site Web (283 $/mois) est la formule la plus complète : elle réunit votre site 30 pages, l’optimisation Google, les avis, l’accueil vocal IA, le SMS appel manqué et le CRM.',
      es: 'Growth + Web ($283/mes) es la opción más completa al unir tu web de 30 páginas, perfil de Google, reseñas, voz IA, SMS y CRM.',
    },
  },
  {
    q: {
      en: 'How do Starter, Growth, and Pro billing cycles work?',
      fr: 'Comment fonctionnent les tarifs Starter, Growth et Pro selon la durée ?',
      es: '¿Cómo funcionan los ciclos de facturación de Starter, Growth y Pro?',
    },
    a: {
      en: 'Monthly plans are $97 (Starter), $124 (Growth), and $169 (Pro). Quarterly billing saves 15% ($247 / $316 / $430 per quarter) and annual billing saves 20% ($929 / $1,190 / $1,622 per year). Multi-location discounts also apply automatically starting at 2 locations.',
      fr: 'En mensuel : 97 $ (Starter), 124 $ (Growth) et 169 $ (Pro). En trimestriel (-15 %) : 247 $ / 316 $ / 430 $. En annuel (-20 %) : 929 $ / 1 190 $ / 1 622 $. Des remises multi-sites s’appliquent dès 2 fiches.',
      es: 'Mensual: $97 (Starter), $124 (Growth) y $169 (Pro). Trimestral (-15 %): $247 / $316 / $430. Anual (-20 %): $929 / $1,190 / $1,622. Descuentos multi-sede desde 2 locales.',
    },
  },
  {
    q: {
      en: 'Do I own my website?',
      fr: 'Suis-je propriétaire de mon site web ?',
      es: '¿Soy dueño de mi sitio web?',
    },
    a: {
      en: 'Yes. Every monthly website payment counts toward owning your site. After 24 months it is fully yours (with optional hosting-only at $95/mo), or you can buy it outright anytime ($2,665 / $3,000 / $4,659).',
      fr: 'Oui. Chaque mensualité compte pour l’acquisition de votre site. Il vous appartient pleinement après 24 mois (hébergement seul optionnel à 95 $/mois), ou vous pouvez l’acheter directement (2 665 $ / 3 000 $ / 4 659 $).',
      es: 'Sí. Cada pago mensual cuenta para tu propiedad. Tras 24 meses es tuya (alojamiento opcional por $95/mes) o puedes comprarla directamente ($2,665 / $3,000 / $4,659).',
    },
  },
  {
    q: {
      en: 'Is there a contract or cancellation fee?',
      fr: 'Y a-t-il un engagement ou des frais de résiliation ?',
      es: '¿Hay permanencia o coste por cancelar?',
    },
    a: {
      en: 'No long-term lock-in on monthly plans, and every eligible package is backed by a 30-day money-back guarantee. Note: no live payment processing is enabled in this preview build.',
      fr: 'Aucun engagement long sur les formules mensuelles, et une garantie satisfait ou remboursé de 30 jours sur les offres éligibles. Note : aucun paiement réel n’est actif dans cet aperçu.',
      es: 'Sin permanencia en planes mensuales y garantía de 30 días en planes elegibles. Nota: esta vista previa no procesa pagos reales.',
    },
  },
  {
    q: {
      en: 'Are the Free SEO tools, QR Codes, and Digital vCard really free?',
      fr: 'Les outils SEO, Codes QR et cartes vCard sont-ils vraiment gratuits ?',
      es: '¿Las herramientas SEO, QR y vCard son realmente gratis?',
    },
    a: {
      en: 'Yes. All 8 browser-side Local SEO tools, Dynamic QR Code studio, and Digital vCard creator live inside our Free Tools hub with zero subscription required.',
      fr: 'Oui. Les 8 outils SEO locaux, le studio Codes QR dynamiques et le créateur de cartes vCard digitales sont disponibles gratuitement dans la rubrique Outils gratuits.',
      es: 'Sí. Las 8 herramientas SEO locales, códigos QR dinámicos y vCard digital están disponibles gratis en Herramientas gratuitas.',
    },
  },
];
