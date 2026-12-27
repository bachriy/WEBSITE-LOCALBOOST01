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
      { en: 'Digital vCard', fr: 'vCard digitale', es: 'vCard digital' },
      { en: '8 free tools for your local business', fr: '8 outils gratuits pour votre activité locale', es: '8 herramientas gratuitas para tu negocio local' },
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
    title: { en: 'Pro', fr: 'Pro', es: 'Pro' },
    priceDisplay: { en: '$237 / mo', fr: '237 $ / mois', es: '$237 / mes' },
    priceNote: {
      en: 'Quarterly $199/mo · Annual $189/mo ($2,268/yr).',
      fr: 'Trimestriel 199 $/mois · Annuel 189 $/mois (2 268 $/an).',
      es: 'Trimestral $199/mes · Anual $189/mes ($2,268/año).',
    },
    features: [
      { en: 'Everything included in Growth', fr: 'Tout ce qui est inclus dans Growth', es: 'Todo lo incluido en Growth' },
      { en: 'Websites & Schema markup generator', fr: 'Sites web & générateur de balises Schema', es: 'Sitios web y generador Schema' },
      { en: 'Website review widgets & social publishing', fr: 'Widgets d’avis & publication réseaux sociaux', es: 'Widgets de reseñas y redes sociales' },
      { en: 'CRM & tools + smart tasks', fr: 'CRM et outils + tâches intelligentes', es: 'CRM y herramientas + tareas inteligentes' },
      { en: 'Automatic directory submissions & annual checks', fr: 'Annuaires automatiques & vérifications annuelles', es: 'Directorios automáticos y revisiones anuales' },
      { en: 'AI voice receptionist & call summaries', fr: 'Accueil vocal par IA et résumés d’appels', es: 'Recepción de voz IA y resúmenes' },
    ],
    cta: { en: 'Choose Pro', fr: 'Choisir Pro', es: 'Elegir Pro' },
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
    title: { en: 'Pro', fr: 'Pro', es: 'Pro' },
    priceHeadline: { en: '$237 / mo · $199 qtr · $189 yr', fr: '237 $ / mois · 199 $ trim. · 189 $ an', es: '$237 / mes · $199 trim. · $189 año' },
    priceBullets: [
      { en: 'Includes everything in Growth', fr: 'Inclut tout le forfait Growth', es: 'Incluye todo el plan Growth' },
      { en: 'Automatic directory submissions (20/45/120)', fr: 'Annuaires automatiques (20/45/120)', es: 'Directorios automáticos (20/45/120)' },
      { en: 'AI voice receptionist & call summaries', fr: 'Accueil vocal IA & résumés d’appels', es: 'Recepción IA y resúmenes' },
    ],
    bestFor: {
      en: 'Growing teams and multi-location brands needing websites, CRM & AI voice.',
      fr: 'Équipes ambitieuses et multi-sites cherchant site web, CRM et accueil IA.',
      es: 'Equipos y marcas multi-sede que necesitan web, CRM y voz IA.',
    },
    primaryCta: { en: 'Choose Pro', fr: 'Choisir Pro', es: 'Elegir Pro' },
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
  { label: { en: '8 free local SEO tools', fr: '8 outils SEO locaux gratuits', es: '8 herramientas SEO gratis' }, seo: true, websites: true, growthBundle: true, pro: true },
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
    q: { en: 'What are the exact plans and prices now?', fr: 'Quels sont les forfaits et tarifs exacts ?', es: '¿Cuáles son los planes y precios exactos?' },
    a: {
      en: 'There are three plans: Free ($0/mo), Growth ($169/mo monthly, $139/mo quarterly [$417], or $127/mo annual [$1,524]), and Pro ($237/mo monthly, $199/mo quarterly [$597], or $189/mo annual [$2,268]).',
      fr: 'Il existe trois forfaits : Gratuit (0 $/mois), Growth (169 $/mois mensuel, 139 $/mois trimestriel [417 $] ou 127 $/mois annuel [1 524 $]) et Pro (237 $/mois mensuel, 199 $/mois trimestriel [597 $] ou 189 $/mois annuel [2 268 $]).',
      es: 'Hay tres planes: Gratis ($0/mes), Growth ($169/mes mensual, $139/mes trimestral [$417] o $127/mes anual [$1,524]) y Pro ($237/mes mensual, $199/mes trimestral [$597] o $189/mes anual [$2,268]).',
    },
  },
  {
    q: { en: 'Does Growth include everything from the old Starter plan?', fr: 'Le forfait Growth inclut-il tout l’ancien Starter ?', es: '¿El plan Growth incluye todo el antiguo Starter?' },
    a: {
      en: 'Yes. Every single former Starter feature is now part of Growth — including GMB creation & optimization, 116-factor weekly audit, 49-point geo-grid + custom radius, 300/mo reviews & reactivation, 3/wk Google Posts & Photos, AI visibility, competitor tracking, and 24/7 GMB WhatsApp protection.',
      fr: 'Oui. Toutes les fonctionnalités de l’ancien Starter sont intégrées dans Growth : création et optimisation GMB, audit 116 facteurs hebdo, grille 49 points + rayon personnalisé, 300 demandes d’avis et 300 relances/mois, 3 Google Posts et Photos/semaine, visibilité IA, suivi concurrents et protection GMB 24/7 WhatsApp.',
      es: 'Sí. Todas las funciones del antiguo Starter están en Growth: creación y optimización GMB, auditoría semanal de 116 factores, mapa geo de 49 puntos + radio, 300 reseñas y 300 reactivaciones/mes, 3 Google Posts y Fotos/semana, visibilidad IA y protección WhatsApp 24/7.',
    },
  },
  {
    q: { en: 'What is added when upgrading from Growth to Pro?', fr: 'Qu’apporte le passage de Growth à Pro ?', es: '¿Qué añade pasar de Growth a Pro?' },
    a: {
      en: 'Pro includes everything in Growth plus WEB SITES, Schema markup generator, website review widgets, review-to-social publishing, CRM & TOOLS, smart tasks, automatic directory submissions (20 → 45 → 120), ongoing annual verification checks, and 24/7 AI voice receptionist with call summaries.',
      fr: 'Pro inclut tout Growth plus WEB SITES, générateur de balises Schema, widgets d’avis pour sites web, publication d’avis sur les réseaux sociaux, CRM & TOOLS, tâches intelligentes, inscription automatique dans les annuaires (20 → 45 → 120), vérifications continues annuelles et accueil vocal IA 24/7 avec résumés d’appels.',
      es: 'Pro incluye todo Growth más WEB SITES, generador Schema, widgets de reseñas, publicación en redes sociales, CRM & TOOLS, tareas inteligentes, directorios automáticos (20 → 45 → 120), verificaciones anuales continuas y recepción de voz IA 24/7 con resúmenes.',
    },
  },
  {
    q: { en: 'Do I need a credit card for the Free plan?', fr: 'Faut-il une carte bancaire pour le forfait Gratuit ?', es: '¿Se necesita tarjeta para el plan Gratis?' },
    a: {
      en: 'No. Free gives instant access to Dynamic QR Codes, Digital vCard, 8 free local SEO tools, an initial Google Business Profile audit, and the interactive client portal preview with zero credit card required.',
      fr: 'Non. Le forfait Gratuit donne un accès immédiat aux codes QR dynamiques, à la vCard digitale, aux 8 outils SEO locaux gratuits, à l’audit initial Google Business et à l’aperçu interactif du portail client sans carte bancaire.',
      es: 'No. El plan Gratis ofrece acceso inmediato a códigos QR dinámicos, vCard digital, 8 herramientas SEO gratis, auditoría inicial de Google Business y vista previa del portal cliente sin tarjeta.',
    },
  },
  {
    q: { en: 'How do automatic directory submissions and annual checks work?', fr: 'Comment fonctionnent les annuaires automatiques et vérifications annuelles ?', es: '¿Cómo funcionan los directorios automáticos y las revisiones anuales?' },
    a: {
      en: 'LocalBoost progressively boosts your listing across 20 directories at 1 month, 45 at 3 months, and 120 at 12 months. Ongoing annual checks compare your live phone number and address against published directory records and flag any mismatch.',
      fr: 'LocalBoost renforce progressivement votre présence sur 20 annuaires à 1 mois, 45 à 3 mois et 120 à 12 mois. Les vérifications annuelles comparent ensuite votre téléphone et adresse avec les données enregistrées et signalent tout écart.',
      es: 'LocalBoost impulsa tu presencia en 20 directorios al mes 1, 45 a los 3 meses y 120 a los 12 meses. Las revisiones anuales comparan tu teléfono y dirección con los registros publicados para detectar discrepancias.',
    },
  },
  {
    q: { en: 'Can I get a standalone WEB SITES package without Pro?', fr: 'Puis-je choisir une formule WEB SITES séparément ?', es: '¿Puedo contratar WEB SITES por separado?' },
    a: {
      en: 'Yes. Standalone WEB SITES plans start at $139/mo (Essential 15 pages), $189/mo (PRO SEO 20 pages), and $249/mo (Signature 3D 40 pages) with zero setup fee, unlimited revisions in 48 business hours, and full ownership after 24 months or via direct buyout.',
      fr: 'Oui. Les sites seuls démarrent à 139 $/mois (Essentiel 15 pages), 189 $/mois (PRO SEO 20 pages) et 249 $/mois (Signature 3D 40 pages) avec 0 $ de frais d’installation, retouches sous 48h ouvrables et propriété acquise après 24 mois ou achat unique.',
      es: 'Sí. Los planes WEB SITES independientes empiezan en $139/mes (Esencial 15 págs.), $189/mes (PRO SEO 20 págs.) y $249/mes (Signature 3D 40 págs.) sin alta, cambios en 48h y propiedad a los 24 meses.',
    },
  },
  {
    q: { en: 'Can I add or remove locations anytime?', fr: 'Puis-je ajouter ou retirer des fiches à tout moment ?', es: '¿Puedo añadir o quitar ubicaciones cuando quiera?' },
    a: {
      en: 'Yes. Scale your active business locations up or down flexibly with zero long-term contract.',
      fr: 'Oui. Ajustez librement le nombre de fiches actives selon votre croissance, sans engagement longue durée.',
      es: 'Sí. Ajusta tus ubicaciones activas con total flexibilidad y sin permanencia.',
    },
  },
  {
    q: { en: 'How do cancellation and switching billing cycles work?', fr: 'Comment fonctionnent la résiliation et le changement de facturation ?', es: '¿Cómo funcionan la cancelación y el cambio de ciclo?' },
    a: {
      en: 'You can switch between monthly, quarterly, and annual billing or cancel prior to your next renewal directly inside your workspace. No real billing charges occur in this local preview environment.',
      fr: 'Vous pouvez passer librement du mensuel au trimestriel ou à l’annuel, ou résilier avant le prochain renouvellement depuis votre espace. Aucun paiement réel n’est déclenché dans cet environnement d’aperçu.',
      es: 'Puedes cambiar entre facturación mensual, trimestral o anual, o cancelar antes de la renovación desde tu panel. No se realizan cobros reales en este entorno de vista previa.',
    },
  },
];
