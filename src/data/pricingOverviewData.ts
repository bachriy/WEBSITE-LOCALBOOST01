import type { CheckoutSelection, LocalizedText, ServiceId } from '../types/site';

export interface OverviewPackage {
  id: string;
  anchorId: string;
  highlight?: boolean;
  popularTag?: LocalizedText;
  quote: LocalizedText;
  title: LocalizedText;
  priceDisplay: LocalizedText;
  priceNote: LocalizedText;
  features: LocalizedText[];
  cta: LocalizedText;
  detailLabel: LocalizedText;
  selection: CheckoutSelection;
}

export const OVERVIEW_PACKAGES: OverviewPackage[] = [
  {
    id: 'pkg-free',
    anchorId: 'pkg-free',
    quote: {
      en: '“I want to test LocalBoost free tools first”',
      fr: '« Je veux tester les outils gratuits d’abord »',
      es: '“Quiero probar las herramientas gratuitas primero”',
    },
    title: { en: 'Free', fr: 'Gratuit', es: 'Gratis' },
    priceDisplay: { en: '$0 / mo', fr: '0 $ / mois', es: '$0 / mes' },
    priceNote: {
      en: 'No credit card required · instant access to free tools.',
      fr: 'Aucune carte bancaire requise · accès immédiat.',
      es: 'Sin tarjeta de crédito · acceso inmediato.',
    },
    features: [
      { en: 'Dynamic QR Codes', fr: 'Codes QR dynamiques', es: 'Códigos QR dinámicos' },
      { en: 'Business Card Scanner (OCR + AI)', fr: 'Scanner de cartes de visite (OCR + IA)', es: 'Escáner de tarjetas (OCR + IA)' },
      { en: 'Digital vCard', fr: 'vCard digitale', es: 'vCard digital' },
      { en: 'Logo & Brand Studio (60+ logos, 68 palettes, 16 mockups)', fr: 'Logo & Identité Visuelle (60+ logos, 68 palettes, 16 mockups)', es: 'Logo e Identidad Visual (60+ logos, 68 paletas, 16 mockups)' },
      { en: 'Email Signature Studio (21 templates, 11 fonts, HTML export)', fr: 'Studio Signatures E-mail (21 modèles, 11 polices, export HTML)', es: 'Estudio de Firmas de Correo (21 plantillas, 11 fuentes, HTML)' },
      { en: '9 free local SEO tools for your business', fr: '9 outils SEO gratuits pour votre activité locale', es: '9 herramientas SEO gratuitas para tu negocio local' },
      { en: 'Initial Google Business Profile audit', fr: 'Audit initial fiche Google Business', es: 'Auditoría inicial de tu ficha Google Business' },
      { en: 'Interactive client portal preview', fr: 'Aperçu portail client interactif', es: 'Vista previa interactiva del portal cliente' },
      { en: 'No credit card required', fr: 'Aucune carte bancaire requise', es: 'Sin tarjeta de crédito' },
    ],
    cta: { en: 'Start Free', fr: 'Commencer gratuitement', es: 'Empezar gratis' },
    detailLabel: { en: 'See Free details', fr: 'Voir le détail Gratuit', es: 'Ver detalles Gratis' },
    selection: { source: 'saas-plan', planId: 'free', billing: 'monthly' },
  },
  {
    id: 'pkg-growth',
    anchorId: 'pkg-growth',
    highlight: true,
    popularTag: { en: 'Most popular', fr: 'Le plus choisi', es: 'Más popular' },
    quote: {
      en: '“I want Google Maps visibility, reviews & protection on autopilot”',
      fr: '« Je veux optimiser Google Maps, avis & protection en continu »',
      es: '“Quiero visibilidad en Google Maps, reseñas y protección continua”',
    },
    title: { en: 'Growth', fr: 'Growth', es: 'Growth' },
    priceDisplay: { en: '$169 / mo', fr: '169 $ / mois', es: '$169 / mes' },
    priceNote: {
      en: 'Quarterly $139/mo · Annual $127/mo ($1,524/yr).',
      fr: 'Trimestriel 139 $/mois · Annuel 127 $/mois (1 524 $/an).',
      es: 'Trimestral $139/mes · Anual $127/mes ($1,524/año).',
    },
    features: [
      { en: 'GMB profile creation & optimization', fr: 'Création & optimisation fiche GMB', es: 'Creación y optimización de ficha GMB' },
      { en: '116-factor audit & weekly fixes', fr: 'Audit 116 facteurs & correctifs hebdo', es: 'Auditoría de 116 factores y mejoras' },
      { en: '49-point geo-grid + custom radius', fr: 'Grille 49 points + rayon personnalisé', es: 'Mapa geo de 49 puntos + radio' },
      { en: '5-star review requests & reactivation (300/mo each)', fr: 'Avis 5 étoiles & relance anciens clients (300/mois)', es: 'Reseñas y reactivación (300/mes)' },
      { en: 'Google Posts & Photos (3/week each)', fr: 'Google Posts & Photos (3/semaine)', es: 'Google Posts y Fotos (3/semana)' },
      { en: 'AI visibility & 24/7 GMB WhatsApp alerts', fr: 'Visibilité IA & protection GMB 24/7 WhatsApp', es: 'Visibilidad IA y alertas WhatsApp 24/7' },
    ],
    cta: { en: 'Choose Growth', fr: 'Choisir Growth', es: 'Elegir Growth' },
    detailLabel: { en: 'Every detail on Growth', fr: 'Tout le détail Growth', es: 'Todos los detalles Growth' },
    selection: { source: 'saas-plan', planId: 'growth', billing: 'annual' },
  },
  {
    id: 'pkg-pro',
    anchorId: 'pkg-pro',
    quote: {
      en: '“I want Growth plus Website, CRM, Directories & AI Voice”',
      fr: '« Je veux Growth + Site web, CRM, Annuaires & IA Vocale »',
      es: '“Quiero Growth más Web, CRM, Directorios y Voz IA”',
    },
    title: { en: 'PRO', fr: 'PRO', es: 'PRO' },
    priceDisplay: { en: '$149 / mo', fr: '149 $ / mois', es: '$149 / mes' },
    priceNote: {
      en: '3-month $126/mo ($378) · Annual $119/mo ($1,428/yr).',
      fr: '3 mois 126 $/mois (378 $) · Annuel 119 $/mois (1 428 $/an).',
      es: '3 meses $126/mes ($378) · Anual $119/mes ($1,428/año).',
    },
    features: [
      { en: 'All 25 CRM, Voice AI, review & social services', fr: 'Les 25 services CRM, IA vocale, avis & social', es: 'Los 25 servicios CRM, voz IA, reseñas y social' },
      { en: 'ServiceTitan, Jobber, Housecall Pro, Gingr & more', fr: 'ServiceTitan, Jobber, Housecall Pro, Gingr & plus', es: 'ServiceTitan, Jobber, Housecall Pro, Gingr y más' },
      { en: 'Real-time mobile/PC sync, offline mode & PWA', fr: 'Synchro temps réel mobile/PC, hors ligne & PWA', es: 'Sync en tiempo real móvil/PC, offline y PWA' },
      { en: '8 studio voices (24 kHz) & missed-call SMS recovery', fr: '8 voix studio (24 kHz) & SMS appels manqués', es: '8 voces de estudio (24 kHz) y SMS llamadas perdidas' },
      { en: 'Automated review reminders, AI replies & HD cards', fr: 'Relances avis, réponses IA & visuels HD', es: 'Recordatorios, respuestas IA y tarjetas HD' },
      { en: 'Social calendar, +7d duplicate & account tracker', fr: 'Calendrier social, duplication +7 j & suivi comptes', es: 'Calendario social, duplicado +7 d y cuentas' },
    ],
    cta: { en: 'Choose PRO', fr: 'Choisir PRO', es: 'Elegir PRO' },
    detailLabel: { en: 'Every detail on Pro', fr: 'Tout le détail Pro', es: 'Todos los detalles Pro' },
    selection: { source: 'saas-plan', planId: 'pro', billing: 'annual' },
  },
  {
    id: 'pkg-websites',
    anchorId: 'pkg-websites',
    quote: {
      en: '“I need a custom site built to generate quotes”',
      fr: '« Il me faut un site conçu pour générer des devis »',
      es: '“Necesito una web diseñada para cerrar trabajos”',
    },
    title: { en: 'WEB SITES', fr: 'WEB SITES', es: 'WEB SITES' },
    priceDisplay: { en: 'From $139/mo', fr: 'Dès $139/mois', es: 'Desde $139/mes' },
    priceNote: {
      en: 'Zero setup fee · yours after 24 months, or buy outright.',
      fr: '0 $ de frais d’installation · acquis après 24 mois ou achat unique.',
      es: 'Sin cuota de alta · tuya a los 24 meses o compra directa.',
    },
    features: [
      { en: '15, 20 or 40-page conversion site', fr: 'Site conversion 15, 20 ou 40 pages', es: 'Web de 15, 20 o 40 páginas' },
      { en: 'SEO, GEO & AEO architecture', fr: 'Architecture SEO, GEO & AEO', es: 'Arquitectura SEO, GEO y AEO' },
      { en: 'Click-to-call, quote form & WhatsApp', fr: 'Clic-appel, devis & WhatsApp', es: 'Llamada directa, formulario y WhatsApp' },
      { en: 'Unlimited revisions within 48h', fr: 'Retouches illimitées sous 48h', es: 'Cambios ilimitados en 48h' },
    ],
    cta: { en: 'Explore WEB SITES', fr: 'Voir WEB SITES', es: 'Ver WEB SITES' },
    detailLabel: { en: 'Every detail on WEB SITES', fr: 'Tout le détail WEB SITES', es: 'Todos los detalles WEB SITES' },
    selection: { source: 'website-plan', planId: 'web-pro', billing: 'monthly' },
  },
  {
    id: 'pkg-system-pro',
    anchorId: 'pricing-system-pro',
    highlight: true,
    popularTag: { en: 'All-in-one bundle', fr: 'Tout-en-un', es: 'Todo en uno' },
    quote: {
      en: '“I want every LocalBoost service in one single plan”',
      fr: '« Je veux toutes les offres LocalBoost réunies dans un seul forfait »',
      es: '“Quiero todos los servicios de LocalBoost en un solo plan”',
    },
    title: { en: 'System Pro', fr: 'Offre System Pro', es: 'Plan System Pro' },
    priceDisplay: { en: '$297 / mo', fr: '297 $ / mois', es: '$297 / mes' },
    priceNote: {
      en: '3-month $249/mo ($747) · 12-month $237/mo ($2,844/yr).',
      fr: '3 mois 249 $/mois (747 $) · 12 mois 237 $/mois (2 844 $/an).',
      es: '3 meses $249/mes ($747) · 12 meses $237/mes ($2,844/año).',
    },
    features: [
      { en: 'Local SEO & Reviews — PRO plan included', fr: 'SEO Local & Avis — Offre PRO incluse', es: 'SEO Local y Reseñas — Plan PRO incluido' },
      { en: 'Websites — PRO SEO plan included (20 pages)', fr: 'Sites Web — Offre PRO SEO incluse (20 pages)', es: 'Sitios Web — Plan PRO SEO incluido (20 páginas)' },
      { en: 'CRM & AI Tools — PRO plan included (25 services)', fr: 'CRM & Outils IA — Offre PRO incluse (25 services)', es: 'CRM y Herramientas IA — Plan PRO incluido (25 servicios)' },
      { en: 'All free tools included (QR, Scanner, vCard, Email Signatures, Logo Studio)', fr: 'Tous les outils gratuits inclus (QR, Scanner, vCard, Signatures e-mail, Logo Studio)', es: 'Todas las herramientas gratis incluidas (QR, Escáner, vCard, Firmas, Logo)' },
    ],
    cta: { en: 'Choose System Pro', fr: 'Choisir Offre System Pro', es: 'Elegir System Pro' },
    detailLabel: { en: 'See System Pro details', fr: 'Voir le détail System Pro', es: 'Ver detalles System Pro' },
    selection: { source: 'saas-plan', planId: 'system-pro', billing: 'annual' },
  },
];

export interface PlatformHighlight {
  value: LocalizedText;
  label: LocalizedText;
  detail: LocalizedText;
}

export const PLATFORM_HIGHLIGHTS: PlatformHighlight[] = [
  {
    value: { en: '116 checks', fr: '116 facteurs', es: '116 factores' },
    label: { en: 'Weekly GBP audit', fr: 'Audit hebdo GBP', es: 'Auditoría semanal' },
    detail: { en: 'Categories, NAP, media & posts', fr: 'Catégories, NAP, médias & posts', es: 'Categorías, NAP, medios y posts' },
  },
  {
    value: { en: '49 pts', fr: '49 points', es: '49 puntos' },
    label: { en: 'Local geo-grid', fr: 'Grille géo-locale', es: 'Mapa geo-local' },
    detail: { en: 'With custom scan radius', fr: 'Avec rayon personnalisé', es: 'Con radio personalizado' },
  },
  {
    value: { en: '20 → 45 → 120', fr: '20 → 45 → 120', es: '20 → 45 → 120' },
    label: { en: 'Directory boosts', fr: 'Boosts annuaires', es: 'Impulsos directorios' },
    detail: { en: '1 mo, 3 mo & 12 mo growth', fr: 'Progression 1, 3 et 12 mois', es: 'Progreso a 1, 3 y 12 meses' },
  },
  {
    value: { en: '24/7', fr: '24/7', es: '24/7' },
    label: { en: 'Protection & AI voice', fr: 'Protection & IA vocale', es: 'Protección y voz IA' },
    detail: { en: 'WhatsApp alerts & summaries', fr: 'Alertes WhatsApp & résumés', es: 'Alertas WhatsApp y resúmenes' },
  },
];

export interface PackageBreakdown {
  id: string;
  bandTone: 'white' | 'tinted';
  title: LocalizedText;
  priceHeadline: LocalizedText;
  priceBullets: LocalizedText[];
  bestFor: LocalizedText;
  primaryCta: LocalizedText;
  secondaryCta: LocalizedText;
  secondaryRoute: { type: 'tools' } | { type: 'service'; serviceId: ServiceId };
  selection: CheckoutSelection;
  intro: LocalizedText;
  panels: Array<{
    title: LocalizedText;
    tone: 'white' | 'soft';
    items: LocalizedText[];
  }>;
  timeline: Array<{ step: LocalizedText; desc: LocalizedText }>;
}

export const PACKAGE_BREAKDOWNS: PackageBreakdown[] = [
  {
    id: 'pkg-growth',
    bandTone: 'tinted',
    title: { en: 'Growth', fr: 'Growth', es: 'Growth' },
    priceHeadline: { en: '$169 / mo · $139 qtr · $127 yr', fr: '169 $ / mois · 139 $ trim. · 127 $ an', es: '$169 / mes · $139 trim. · $127 año' },
    priceBullets: [
      { en: 'All former Starter features included', fr: 'Toutes les fonctions Starter transférées ici', es: 'Todas las funciones Starter incluidas aquí' },
      { en: 'Add or remove locations anytime', fr: 'Ajoutez ou retirez des fiches librement', es: 'Añade o quita ubicaciones cuando quieras' },
      { en: 'Cancel anytime', fr: 'Résiliation à tout moment', es: 'Cancela en cualquier momento' },
    ],
    bestFor: {
      en: 'Local businesses that want steady Google Maps rankings and 5-star reviews.',
      fr: 'Entreprises locales souhaitant dominer Google Maps et automatiser leurs avis.',
      es: 'Negocios locales que buscan subir en Google Maps y conseguir reseñas 5 estrellas.',
    },
    primaryCta: { en: 'Choose Growth', fr: 'Choisir Growth', es: 'Elegir Growth' },
    secondaryCta: { en: 'Explore Local SEO', fr: 'Voir SEO Local', es: 'Ver SEO Local' },
    secondaryRoute: { type: 'service', serviceId: 'local-seo-gmb' },
    selection: { source: 'saas-plan', planId: 'growth', billing: 'annual' },
    intro: {
      en: 'Growth combines profile creation, weekly 116-factor optimization, 49-point geo-grid tracking, review automation, AI visibility, and 24/7 WhatsApp protection.',
      fr: 'Growth réunit création de fiche, audit hebdomadaire 116 facteurs, grille 49 points, avis automatisés, visibilité IA et protection WhatsApp 24/7.',
      es: 'Growth combina creación de ficha, auditoría semanal de 116 factores, mapa de 49 puntos, reseñas automáticas, visibilidad IA y protección WhatsApp 24/7.',
    },
    panels: [
      {
        title: { en: 'Visibility & Reputation', fr: 'Visibilité & Réputation', es: 'Visibilidad y Reputación' },
        tone: 'white',
        items: [
          { en: 'GMB creation & full optimization', fr: 'Création & optimisation fiche GMB', es: 'Creación y optimización GMB' },
          { en: '116-factor audit & weekly fixes', fr: 'Audit 116 facteurs & correctifs hebdo', es: 'Auditoría 116 factores semanal' },
          { en: '5-star review requests (300/mo)', fr: 'Demandes d’avis 5 étoiles (300/mois)', es: 'Reseñas 5 estrellas (300/mes)' },
          { en: 'Past-customer reactivation (300/mo)', fr: 'Relance anciens clients (300/mois)', es: 'Reactivación clientes (300/mes)' },
        ],
      },
      {
        title: { en: 'Automation & Protection', fr: 'Automatisation & Protection', es: 'Automatización y Protección' },
        tone: 'soft',
        items: [
          { en: 'Google Posts & Photos (3/week each)', fr: 'Google Posts & Photos (3/semaine)', es: 'Google Posts y Fotos (3/semana)' },
          { en: 'Missed-call SMS recovery', fr: 'Rappel SMS sur appel manqué', es: 'SMS por llamada perdida' },
          { en: 'AI visibility tracking', fr: 'Suivi visibilité ChatGPT, Claude, Gemini', es: 'Seguimiento visibilidad IA' },
          { en: '24/7 GMB protection & WhatsApp alerts', fr: 'Protection GMB 24/7 & WhatsApp', es: 'Protección GMB 24/7 y WhatsApp' },
        ],
      },
    ],
    timeline: [
      { step: { en: 'Week 1', fr: 'Semaine 1', es: 'Semana 1' }, desc: { en: 'Profile audit & geo-grid baseline.', fr: 'Audit de la fiche & grille géo-locale.', es: 'Auditoría y mapa geo inicial.' } },
      { step: { en: 'Week 2', fr: 'Semaine 2', es: 'Semana 2' }, desc: { en: 'Posts, photos & SMS review flows go live.', fr: 'Lancement posts, photos & SMS avis.', es: 'Activación de posts, fotos y SMS.' } },
      { step: { en: 'Ongoing', fr: 'En continu', es: 'Continuo' }, desc: { en: 'Weekly fixes, stats & protection alerts.', fr: 'Correctifs hebdo, stats & alertes.', es: 'Mejoras semanales y alertas.' } },
    ],
  },
  {
    id: 'pkg-pro',
    bandTone: 'white',
    title: { en: 'PRO', fr: 'PRO', es: 'PRO' },
    priceHeadline: { en: '$149 / mo · $126 3-mo · $119 yr', fr: '149 $ / mois · 126 $ trim. · 119 $ an', es: '$149 / mes · $126 trim. · $119 año' },
    priceBullets: [
      { en: 'All 25 CRM, Voice AI & reputation services', fr: 'Les 25 services CRM, IA vocale & réputation', es: 'Los 25 servicios CRM, voz IA y reputación' },
      { en: 'ServiceTitan, Jobber, Housecall Pro, Gingr & more', fr: 'ServiceTitan, Jobber, Housecall Pro, Gingr & plus', es: 'ServiceTitan, Jobber, Housecall Pro, Gingr y más' },
      { en: 'Real-time sync, offline PWA & cancel anytime', fr: 'Synchro temps réel, PWA hors ligne & sans blocage', es: 'Sync en tiempo real, PWA offline y cancela cuando quieras' },
    ],
    bestFor: {
      en: 'Local pros, trades & multi-location teams wanting one all-inclusive PRO suite.',
      fr: 'Artisans, commerces et équipes locales voulant une seule suite PRO tout compris.',
      es: 'Profesionales locales y equipos que quieren una sola suite PRO todo incluido.',
    },
    primaryCta: { en: 'Choose PRO', fr: 'Choisir PRO', es: 'Elegir PRO' },
    secondaryCta: { en: 'Explore CRM & TOOLS', fr: 'Voir CRM & TOOLS', es: 'Ver CRM & TOOLS' },
    secondaryRoute: { type: 'service', serviceId: 'crm' },
    selection: { source: 'saas-plan', planId: 'pro', billing: 'annual' },
    intro: {
      en: 'Pro adds Websites, Schema generator, review widgets, social review publishing, CRM & tools, smart tasks, annual directory verification, and AI voice.',
      fr: 'Pro ajoute Sites web, générateur Schema, widgets d’avis, publication réseaux, CRM & outils, tâches intelligentes, annuaires vérifiés et IA vocale.',
      es: 'Pro añade Sitios web, Schema, widgets de reseñas, redes sociales, CRM y herramientas, tareas inteligentes, directorios verificados y voz IA.',
    },
    panels: [
      {
        title: { en: 'Web, Content & CRM', fr: 'Web, Contenu & CRM', es: 'Web, Contenido y CRM' },
        tone: 'soft',
        items: [
          { en: 'Websites & Schema markup generator', fr: 'Sites web & balises Schema', es: 'Sitios web y Schema' },
          { en: 'Website review widgets', fr: 'Widgets d’avis pour sites web', es: 'Widgets de reseñas web' },
          { en: 'Review-to-social publishing', fr: 'Publication d’avis sur réseaux sociaux', es: 'Publicación de reseñas en redes' },
          { en: 'CRM & tools + smart tasks', fr: 'CRM et outils + tâches intelligentes', es: 'CRM y herramientas + tareas' },
        ],
      },
      {
        title: { en: 'Directories & AI Voice', fr: 'Annuaires & Accueil IA', es: 'Directorios y Voz IA' },
        tone: 'white',
        items: [
          { en: 'Automatic directory submissions', fr: 'Inscription automatique aux annuaires', es: 'Inscripción automática en directorios' },
          { en: 'Ongoing annual verification checks', fr: 'Vérifications continues annuelles', es: 'Verificaciones continuas anuales' },
          { en: 'AI voice receptionist 24/7', fr: 'Accueil vocal par IA 24/7', es: 'Recepción de voz IA 24/7' },
          { en: 'Instant call summaries', fr: 'Résumés d’appels instantanés', es: 'Resúmenes de llamadas al instante' },
        ],
      },
    ],
    timeline: [
      { step: { en: 'Month 1', fr: 'Mois 1', es: 'Mes 1' }, desc: { en: '20 directory boosts + site & AI voice setup.', fr: '20 annuaires + configuration web & IA vocale.', es: '20 directorios + web y voz IA.' } },
      { step: { en: 'Month 3', fr: 'Mois 3', es: 'Mes 3' }, desc: { en: '45 directory boosts + ongoing NAP checks.', fr: '45 annuaires + vérifications NAP continues.', es: '45 directorios + revisiones NAP.' } },
      { step: { en: 'Month 12', fr: 'Mois 12', es: 'Mes 12' }, desc: { en: '120 directory boosts strengthening Maps & AI.', fr: '120 annuaires consolidant Maps et les IA.', es: '120 directorios reforzando Maps e IA.' } },
    ],
  },
];

export interface MatrixRow {
  label: LocalizedText;
  seo: string | boolean;
  websites: string | boolean;
  growthBundle: string | boolean;
  pro: string | boolean;
}

export const COMPARISON_MATRIX: MatrixRow[] = [
  { label: { en: 'Dynamic QR Codes & vCard', fr: 'Codes QR dynamiques & vCard', es: 'QR dinámicos y vCard' }, seo: true, websites: true, growthBundle: true, pro: true },
  { label: { en: 'Business Card Scanner (OCR + AI)', fr: 'Scanner de cartes (OCR + IA)', es: 'Escáner de tarjetas (OCR + IA)' }, seo: true, websites: true, growthBundle: true, pro: true },
  { label: { en: 'Logo & Brand Studio (60+ logos, 68 palettes)', fr: 'Logo & Identité (60+ logos, 68 palettes)', es: 'Logo e Identidad (60+ logos, 68 paletas)' }, seo: true, websites: true, growthBundle: true, pro: true },
  { label: { en: 'Email Signature Studio (21 templates, 11 fonts)', fr: 'Studio Signatures E-mail (21 modèles, 11 polices)', es: 'Estudio de Firmas (21 plantillas, 11 fuentes)' }, seo: true, websites: true, growthBundle: true, pro: true },
  { label: { en: '9 free local SEO tools', fr: '9 outils SEO locaux gratuits', es: '9 herramientas SEO gratis' }, seo: true, websites: true, growthBundle: true, pro: true },
  { label: { en: '116-factor audit & weekly fixes', fr: 'Audit 116 facteurs & correctifs hebdo', es: 'Auditoría 116 factores' }, seo: true, websites: false, growthBundle: true, pro: true },
  { label: { en: '49-point geo-grid + custom radius', fr: 'Grille 49 points + rayon personnalisé', es: 'Mapa geo 49 puntos' }, seo: true, websites: false, growthBundle: true, pro: true },
  { label: { en: '5-star review requests (300/mo)', fr: 'Demandes d’avis 5 étoiles (300/mois)', es: 'Reseñas 5★ (300/mes)' }, seo: true, websites: false, growthBundle: true, pro: true },
  { label: { en: 'Google Posts & Photos (3/week)', fr: 'Google Posts & Photos (3/semaine)', es: 'Posts y Fotos (3/semana)' }, seo: true, websites: false, growthBundle: true, pro: true },
  { label: { en: '24/7 GMB protection & WhatsApp alerts', fr: 'Protection GMB 24/7 & WhatsApp', es: 'Protección GMB 24/7' }, seo: true, websites: false, growthBundle: true, pro: true },
  { label: { en: 'Websites & Schema generator', fr: 'Sites web & générateur Schema', es: 'Webs y Schema' }, seo: false, websites: true, growthBundle: true, pro: true },
  { label: { en: 'Review widgets & social publishing', fr: 'Widgets d’avis & publication réseaux', es: 'Widgets y redes sociales' }, seo: false, websites: false, growthBundle: true, pro: true },
  { label: { en: 'CRM & tools + smart tasks', fr: 'CRM et outils + tâches intelligentes', es: 'CRM y tareas inteligentes' }, seo: false, websites: false, growthBundle: false, pro: true },
  { label: { en: 'Automatic directory submissions (120)', fr: 'Annuaires automatiques (120)', es: 'Directorios automáticos (120)' }, seo: false, websites: false, growthBundle: false, pro: true },
  { label: { en: 'AI voice receptionist & call summaries', fr: 'Accueil vocal IA & résumés', es: 'Voz IA y resúmenes' }, seo: false, websites: false, growthBundle: false, pro: true },
];

export interface BusinessScenario {
  sector: LocalizedText;
  headline: LocalizedText;
  summary: LocalizedText;
  outcomeLabel: LocalizedText;
  tone: 'navy' | 'teal' | 'soft' | 'white';
}

export const BUSINESS_SCENARIOS: BusinessScenario[] = [
  {
    sector: { en: 'Plumbers & HVAC', fr: 'Plombiers & Chauffagistes', es: 'Fontanería y Climatización' },
    headline: { en: 'Recover every urgent missed call', fr: 'Récupérez chaque appel urgent manqué', es: 'Recupera cada llamada urgente' },
    summary: { en: 'Pair Growth review flows with Pro AI voice & SMS recovery.', fr: 'Associez Growth avis & Pro IA vocale / SMS.', es: 'Combina Growth reseñas con Pro voz IA y SMS.' },
    outcomeLabel: { en: 'Recommended: Pro', fr: 'Conseillé : Pro', es: 'Recomendado: Pro' },
    tone: 'navy',
  },
  {
    sector: { en: 'Restaurants & Cafés', fr: 'Restaurants & Cafés', es: 'Restaurantes y Cafeterías' },
    headline: { en: 'QR menus and weekly photo updates', fr: 'Menus QR & photos hebdomadaires', es: 'Menús QR y fotos semanales' },
    summary: { en: 'Start free with QR codes and grow foot traffic with Growth.', fr: 'Démarrez avec QR gratuits puis accélérez avec Growth.', es: 'Empieza con QR gratis y crece con Growth.' },
    outcomeLabel: { en: 'Recommended: Growth', fr: 'Conseillé : Growth', es: 'Recomendado: Growth' },
    tone: 'teal',
  },
  {
    sector: { en: 'Clinics & Dental', fr: 'Cabinets & Santé', es: 'Clínicas y Salud' },
    headline: { en: 'Trust-first profile & review widgets', fr: 'Fiche Google rassurante & widgets d’avis', es: 'Perfil confiable y widgets' },
    summary: { en: 'Display verified 5-star reviews directly on your website.', fr: 'Affichez vos avis vérifiés directement sur votre site.', es: 'Muestra reseñas verificadas en tu web.' },
    outcomeLabel: { en: 'Recommended: WEB SITES', fr: 'Conseillé : WEB SITES', es: 'Recomendado: WEB SITES' },
    tone: 'soft',
  },
  {
    sector: { en: 'Multi-Location Brands', fr: 'Réseaux Multi-Sites', es: 'Marcas Multi-Sede' },
    headline: { en: 'Directory accuracy across every city', fr: 'Annuaires vérifiés dans chaque ville', es: 'Directorios verificados por ciudad' },
    summary: { en: 'Automatic annual directory checks (20 → 45 → 120).', fr: 'Vérifications annuaires continues (20 → 45 → 120).', es: 'Revisiones anuales (20 → 45 → 120).' },
    outcomeLabel: { en: 'Recommended: Pro', fr: 'Conseillé : Pro', es: 'Recomendado: Pro' },
    tone: 'white',
  },
];

export const PRICING_FAQS: Array<{ q: LocalizedText; a: LocalizedText }> = [
  {
    q: {
      en: 'What is included in the System Pro bundle and how much does it cost?',
      fr: 'Que comprend l’Offre System Pro et quels sont ses tarifs ?',
      es: '¿Qué incluye el plan System Pro y cuáles son sus precios?',
    },
    a: {
      en: 'System Pro combines every LocalBoost offer in one single subscription: the PRO plan for Local SEO & Reviews, the PRO SEO plan for Websites (20 pages SEO/GEO/AEO), the PRO CRM & AI Tools suite (25 services + integrations), and all free tools. Pricing is $297/month billed monthly, $249/month on a 3-month plan ($747/quarter), or $237/month on a 12-month plan ($2,844/year).',
      fr: 'L’Offre System Pro regroupe toutes nos offres dans un seul abonnement : l’offre PRO du service SEO Local & Avis, l’offre PRO SEO du service Sites Web (20 pages SEO/GEO/AEO), l’offre PRO CRM & Outils IA (25 services + intégrations) ainsi que tous les outils gratuits. Tarifs : 297 $/mois en mensuel, 249 $/mois sur 3 mois (747 $/trimestre) ou 237 $/mois sur 12 mois (2 844 $/an).',
      es: 'El plan System Pro agrupa todas las ofertas en una sola suscripción: plan PRO de SEO Local y Reseñas, plan PRO SEO de Sitios Web (20 páginas), suite PRO CRM e IA (25 servicios + integraciones) y herramientas gratuitas. Precios: $297/mes mensual, $249/mes a 3 meses ($747/trimestre) o $237/mes a 12 meses ($2,844/año).',
    },
  },
  {
    q: {
      en: 'What is included in the single PRO plan and how much does it cost?',
      fr: 'Que comprend l’offre unique PRO et quel est son tarif exact ?',
      es: '¿Qué incluye el plan único PRO y cuál es su precio exacto?',
    },
    a: {
      en: 'We keep one clear all-inclusive offer called PRO covering all 25 CRM & AI services plus integrations with ServiceTitan, Jobber, Housecall Pro, Gingr, and more: $149/month billed monthly, $126/month on a 3-month commitment ($378/quarter), or $119/month billed annually ($1,428/year).',
      fr: 'Nous proposons une seule offre claire baptisée PRO réunissant les 25 services CRM & IA ainsi que les intégrations ServiceTitan, Jobber, Housecall Pro, Gingr et bien d’autres : 149 $/mois (mensuel), 126 $/mois (engagement de 3 mois, soit 378 $/trimestre) ou 119 $/mois (abonnement annuel, soit 1 428 $/an).',
      es: 'Mantenemos un único plan todo incluido llamado PRO con los 25 servicios CRM e IA más integraciones con ServiceTitan, Jobber, Housecall Pro, Gingr y más: $149/mes mensual, $126/mes (compromiso de 3 meses, $378/trimestre) o $119/mes anual ($1,428/año).',
    },
  },
  {
    q: {
      en: 'How much do I save with the 3-month or annual commitment?',
      fr: 'Combien économise-t-on avec l’engagement 3 mois ou annuel ?',
      es: '¿Cuánto se ahorra con el compromiso de 3 meses o anual?',
    },
    a: {
      en: 'On the 3-month plan ($126/mo instead of $149/mo) you save $69 per quarter (~15%). On the annual plan ($119/mo instead of $149/mo) you save $360 per year (~20%).',
      fr: 'Avec l’engagement de 3 mois (126 $/mois au lieu de 149 $/mois), vous économisez 69 $ par trimestre (environ 15 %). En abonnement annuel (119 $/mois au lieu de 149 $/mois), vous économisez 360 $ par an (environ 20 %).',
      es: 'Con el plan de 3 meses ($126/mes frente a $149/mes) ahorras $69 por trimestre (~15 %). Con el anual ($119/mes frente a $149/mes) ahorras $360 al año (~20 %).',
    },
  },
  {
    q: {
      en: 'Do you integrate with ServiceTitan, Jobber, Housecall Pro, and Gingr?',
      fr: 'L’offre PRO s’intègre-t-elle avec ServiceTitan, Jobber, Housecall Pro et Gingr ?',
      es: '¿Se integra el plan PRO con ServiceTitan, Jobber, Housecall Pro y Gingr?',
    },
    a: {
      en: 'Yes. ServiceTitan, Jobber, Housecall Pro, Gingr, and many more field-service or booking tools are supported inside PRO to keep customers, completed jobs, SMS follow-ups, and 5-star review invites aligned with zero double entry.',
      fr: 'Oui. Les intégrations ServiceTitan, Jobber, Housecall Pro, Gingr et bien d’autres logiciels métiers sont incluses dans l’offre PRO afin de synchroniser clients, interventions terminées, suivis SMS et demandes d’avis sans double saisie.',
      es: 'Sí. Las integraciones con ServiceTitan, Jobber, Housecall Pro, Gingr y muchas otras plataformas están incluidas en PRO para sincronizar clientes, trabajos y reseñas sin doble entrada.',
    },
  },
  {
    q: {
      en: 'What are the 25 services included in PRO?',
      fr: 'Quels sont les 25 services inclus dans l’offre PRO ?',
      es: '¿Cuáles son los 25 servicios incluidos en PRO?',
    },
    a: {
      en: 'Field & Clients (01–06: PWA/offline sync, OCR+AI scan, Google Maps pin, live call capture, CRM profiles, comm hub), Voice AI & Omnichannel (07–14: phone line, Voice AI Studio with 8 voices, consent-locked cloning, call tracking, missed-call SMS, transcripts, social DMs, email sequences), Reviews & Reputation (15–23: 0–100 score, QR requests, branded cards, D+3/5/7 reminders, past-customer campaigns 1–100/day, 9-point GBP checklist, AI replies, 5★ social graphics, alerts), and Social Planner (24–25: monthly calendar & 7-platform OAuth manager).',
      fr: 'Terrain & Clients (01–06 : synchro PWA/hors ligne, scan OCR+IA, carte Maps, saisie d’appel, fiches CRM, centre de com.), IA Vocale & Omnicanal (07–14 : ligne pro, Voice AI Studio 8 voix, clonage verrouillé, call tracking, SMS appel manqué, transcriptions, DM sociaux, e-mails), Réputation & Avis 5★ (15–23 : score 0–100, QR & demandes, cartes personnalisées, relances J+3/5/7, campagnes anciens clients 1–100/j, checklist GBP 9 points, réponses IA, visuels HD 5★, alertes) et Réseaux Sociaux (24–25 : planning mensuel & 7 comptes OAuth).',
      es: 'Campo y Clientes (01–06), IA de Voz y Omnicanal (07–14: 8 voces 24 kHz, SMS llamada perdida, transcripción, DMs e email), Reputación y Reseñas (15–23: nota 0–100, tarjetas QR HD, recordatorios D+3/5/7, campañas 1–100/día, checklist GBP, respuestas IA y gráficos 5★) y Planificador Social (24–25).',
    },
  },
  {
    q: {
      en: 'Does the CRM work on mobile and offline, and are scanned ID photos stored?',
      fr: 'Le CRM fonctionne-t-il hors ligne et les photos scannées sont-elles stockées ?',
      es: '¿Funciona offline y se guardan las fotos escaneadas?',
    },
    a: {
      en: 'Yes, it installs as a PWA on iPhone, Android, and desktop with real-time sync and offline caching. For scanning, zero photos are ever stored: free local OCR runs on-device and optional AI scanning discards the image immediately while omitting ID numbers.',
      fr: 'Oui, l’application s’installe en PWA sur iPhone, Android et ordinateur avec synchro temps réel et cache hors ligne. Côté confidentialité, zéro photo n’est stockée : l’OCR local reste sur l’appareil et l’IA serveur supprime immédiatement l’image sans extraire les numéros d’identité.',
      es: 'Sí, se instala como PWA con sincronización en tiempo real y caché offline. Además, nunca se almacenan fotos: el OCR local funciona en tu dispositivo y la IA descarta la imagen al instante.',
    },
  },
  {
    q: {
      en: 'Which features work immediately vs. after connecting external APIs?',
      fr: 'Quelles fonctions sont actives immédiatement vs. après branchement API ?',
      es: '¿Qué funciones están activas hoy y cuáles tras conectar API?',
    },
    a: {
      en: 'CRM records, offline PWA, OCR, 8-voice browser previews, review cards, AI replies, HD 5★ graphics, alerts, and the social planner work live today. Carrier virtual numbers, live Meta/WhatsApp webhooks, direct GBP sync, voice cloning, and third-party connectors activate once external API keys are linked.',
      fr: 'Les fiches CRM, la PWA hors ligne, l’OCR, les 8 voix en test navigateur, cartes d’avis, réponses IA, visuels HD 5★, alertes et le planning fonctionnent dès aujourd’hui. La téléphonie opérateur, les webhooks officiels Meta/WhatsApp, la synchro GBP directe, le clonage vocal et les connecteurs externes s’activent au branchement des clés API.',
      es: 'Todo el CRM, PWA offline, OCR, 8 voces de prueba, tarjetas QR, respuestas IA, gráficos 5★, alertas y calendario funcionan hoy; telefonía real, webhooks oficiales y conectores externos se activan al vincular las claves API.',
    },
  },
  {
    q: {
      en: 'Can I switch billing cycles or cancel anytime?',
      fr: 'Puis-je changer de formule de facturation ou résilier librement ?',
      es: '¿Puedo cambiar de ciclo o cancelar cuando quiera?',
    },
    a: {
      en: 'Yes. Switch between monthly ($149), 3-month ($126/mo), and annual ($119/mo) billing or cancel before renewal from your workspace. No live charges occur in this preview environment.',
      fr: 'Oui. Basculez librement entre mensuel (149 $/mois), engagement 3 mois (126 $/mois) et annuel (119 $/mois), ou résiliez avant le renouvellement depuis votre espace. Aucun paiement réel n’est effectué dans cet aperçu.',
      es: 'Sí. Cambia entre mensual ($149), 3 meses ($126/mes) y anual ($119/mes), o cancela antes de renovar. No se realizan cobros reales en esta vista previa.',
    },
  },
];
