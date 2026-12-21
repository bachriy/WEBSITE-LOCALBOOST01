import type { LegalPageId, LocalizedText } from '../types/site';
import { ASSETS } from './assets';

export interface SolutionItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  recommended: LocalizedText[];
  focusServices: string[];
}

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: 'home-services',
    title: { en: 'Home Services', fr: 'Services à domicile', es: 'Servicios a domicilio' },
    subtitle: {
      en: 'HVAC, plumbing, electrical, roofing, cleaning & landscaping',
      fr: 'Plomberie, chauffage/clim, électricité, toiture, ménage & jardinage',
      es: 'Fontanería, climatización, electricidad, techos, limpieza y jardinería',
    },
    description: {
      en: 'Capture high-intent homeowners calling from Google Maps, reply to missed job calls in under 15 seconds via SMS, collect 5-star reviews right after each visit, and manage estimates inside one simple CRM.',
      fr: 'Captez les demandes urgentes de particuliers sur Google Maps, rappelez automatiquement par SMS les appels manqués pendant vos interventions, collectez des avis 5 étoiles après chaque chantier et suivez vos devis dans un CRM clair.',
      es: 'Capta solicitudes urgentes en Google Maps, responde llamadas perdidas por SMS en segundos, consigue reseñas tras cada trabajo y gestiona presupuestos en un CRM simple.',
    },
    recommended: [
      { en: 'Service-area GBP optimization & 49-point geo-grid', fr: 'Optimisation fiche Google zone d’intervention & grille 49 pts', es: 'Optimización por zona de servicio y mapa 49 pts' },
      { en: '24/7 AI call answering & missed-call SMS for field crews', fr: 'IA vocale 24h/24 & SMS appel manqué sur le terrain', es: 'IA de voz 24/7 y SMS llamada perdida en campo' },
      { en: 'Simple job-request CRM, quotes & post-visit review requests', fr: 'CRM devis/interventions & demandes d’avis après chantier', es: 'CRM de trabajos, presupuestos y reseñas' },
    ],
    focusServices: ['local-seo-gmb', 'ai-communication', 'crm'],
  },
  {
    id: 'local-businesses',
    title: { en: 'Local Businesses', fr: 'Commerces locaux', es: 'Negocios locales' },
    subtitle: { en: 'Home services, barbers, salons, cafés & clinics', fr: 'Services à domicile, barbiers, salons, cafés & cliniques', es: 'Servicios del hogar, barberías, salones y clínicas' },
    description: {
      en: 'Simple daily tools to move into the Google Maps top 3, answer missed calls while serving clients or on a job site, and build steady 5-star review momentum.',
      fr: 'Des outils simples pour entrer dans le top 3 Google Maps, ne plus rater d’appels en intervention ou en prestation et générer des avis 5 étoiles chaque semaine.',
      es: 'Herramientas simples para llegar al top 3 de Google Maps, no perder llamadas y conseguir reseñas cada semana.',
    },
    recommended: [
      { en: 'Weekly GBP optimization & review automation', fr: 'Gestion fiche Google et avis automatiques', es: 'Perfil de Google y reseñas automáticas' },
      { en: 'Missed-call text back & free QR counter stands', fr: 'SMS appel manqué et supports QR gratuits', es: 'SMS llamada perdida y soportes QR gratis' },
      { en: 'Mobile-first quote & booking website', fr: 'Site web conçu pour devis et réservations', es: 'Web optimizada para presupuestos y reservas' },
    ],
    focusServices: ['local-seo-gmb', 'ai-communication', 'qr-codes'],
  },
  {
    id: 'seo-agencies',
    title: { en: 'SEO Agencies', fr: 'Agences SEO', es: 'Agencias SEO' },
    subtitle: { en: 'Scale client reporting & fulfillment', fr: 'Industrialisez vos audits et suivis clients', es: 'Escala auditorías e informes de clientes' },
    description: {
      en: 'Run 116-factor local SEO audits, deploy geo-grid ranking maps, prospect undervalued leads, and manage client profiles under tiered volume pricing.',
      fr: 'Réalisez des audits 116 facteurs, partagez vos grilles de classement, prospectez efficacement et gérez vos clients avec des tarifs dégressifs.',
      es: 'Lanza auditorías de 116 factores, mapas de ranking y prospección bajo precios por volumen.',
    },
    recommended: [
      { en: 'Prospecting diagnostic tool', fr: 'Outil de prospection locale', es: 'Herramienta de prospección' },
      { en: '49-point geo-grid & AI engine tracking', fr: 'Grille 49 points & suivi moteurs IA', es: 'Mapa de 49 puntos y seguimiento IA' },
      { en: 'Weekly/monthly shareable reports', fr: 'Rapports hebdo/mensuels partageables', es: 'Informes compartibles' },
    ],
    focusServices: ['local-seo-gmb', 'crm', 'websites'],
  },
  {
    id: 'marketing-consultants',
    title: { en: 'Marketing Consultants', fr: 'Consultants marketing', es: 'Consultores de marketing' },
    subtitle: { en: 'Turn audits into retained retainers', fr: 'Transformez vos audits en contrats récurrents', es: 'Convierte auditorías en ingresos recurrentes' },
    description: {
      en: 'Pair clear visual audit scorecards with AI card scanning at networking events and automated CRM follow-up sequences.',
      fr: 'Associez des audits visuels clairs au scanner de cartes IA lors de vos événements et à des relances CRM propres.',
      es: 'Combina auditorías visuales con escáner de tarjetas IA y seguimiento CRM automático.',
    },
    recommended: [
      { en: 'AI business card scanner to CRM', fr: 'Scanner de cartes IA vers CRM', es: 'Escáner de tarjetas al CRM' },
      { en: 'Competitor gap comparisons', fr: 'Comparatifs concurrents visuels', es: 'Comparativas competitivas' },
      { en: 'ROI calculator demos on calls', fr: 'Démos ROI en rendez-vous client', es: 'Calculadoras ROI en llamadas' },
    ],
    focusServices: ['card-scanner', 'crm', 'local-seo-gmb'],
  },
  {
    id: 'multi-location',
    title: { en: 'Multi-location Brands', fr: 'Entreprises multi-sites', es: 'Marcas multiubicación' },
    subtitle: { en: 'Consistent authority across every city', fr: 'Autorité homogène sur tout votre réseau', es: 'Autoridad coherente en cada ciudad' },
    description: {
      en: 'One profile only covers a limited radius around its street address. Coordinate verified locations, unified review replies, and call routing from one cockpit.',
      fr: 'Une fiche unique ne couvre qu’un rayon limité autour de son adresse. Pilotez chaque établissement, vos avis et vos appels depuis une console centrale.',
      es: 'Coordina múltiples perfiles, reseñas, páginas locales y llamadas desde un panel unificado.',
    },
    recommended: [
      { en: 'Multi-pin city coverage grids', fr: 'Grilles de couverture multi-quartiers', es: 'Cobertura de mapas por ciudad' },
      { en: 'Centralized call tracking numbers', fr: 'Suivi d’appels multi-agences', es: 'Seguimiento de llamadas por sede' },
      { en: 'Standardized QR packs per store', fr: 'Packs QR normalisés par point de vente', es: 'Packs QR por sucursal' },
    ],
    focusServices: ['local-seo-gmb', 'ai-communication', 'crm'],
  },
  {
    id: 'restaurants-cafes',
    title: { en: 'Restaurants & Cafés', fr: 'Restaurants & Cafés', es: 'Restaurantes y Cafeterías' },
    subtitle: { en: 'Fill tables with visual search & reviews', fr: 'Remplissez vos tables via Maps et avis', es: 'Llena mesas con búsquedas y reseñas' },
    description: {
      en: 'Showcase fresh dish photography, menu QR codes, fast weekend table booking, and steady 5-star Google reviews that beat aggregator platforms.',
      fr: 'Mettez en avant vos photos récentes, codes QR menus/avis sur table, réservations directes et avis Google réguliers.',
      es: 'Destaca fotos recientes, códigos QR de menú y reseñas para llenar reservas directas.',
    },
    recommended: [
      { en: 'Tabletop review & menu QR codes', fr: 'QR codes avis et carte sur table', es: 'QR en mesa para menú y reseñas' },
      { en: 'AI photo quality recommendations', fr: 'Analyse qualité des photos par IA', es: 'Recomendaciones de fotos IA' },
      { en: 'Review-to-Instagram Story sharing', fr: 'Avis transformés en stories', es: 'Reseñas a stories sociales' },
    ],
    focusServices: ['qr-codes', 'local-seo-gmb', 'websites'],
  },
  {
    id: 'hotels-tourism',
    title: { en: 'Hotels & Tourism', fr: 'Hôtels & Tourisme', es: 'Hoteles y Turismo' },
    subtitle: { en: 'Multilingual discovery & direct bookings', fr: 'Visibilité multilingue & réservations directes', es: 'Descubrimiento multilingüe y reservas' },
    description: {
      en: 'Reach international travelers across English, French, and Spanish searches and AI travel assistants while monitoring multilingual review sentiment.',
      fr: 'Touchez les voyageurs internationaux en anglais, français et espagnol sur Google et dans les recommandations d’assistants IA.',
      es: 'Capta viajeros internacionales en inglés, francés y español tanto en Google como en motores IA.',
    },
    recommended: [
      { en: 'AI visibility prompts in 3 languages', fr: 'Tests visibilité IA en 3 langues', es: 'Prompts IA en 3 idiomas' },
      { en: 'Automated multilingual review replies', fr: 'Réponses avis multilingues IA', es: 'Respuestas multilingües' },
      { en: 'Direct booking conversion pages', fr: 'Pages orientées réservation directe', es: 'Páginas de reserva directa' },
    ],
    focusServices: ['local-seo-gmb', 'websites', 'ai-communication'],
  },
  {
    id: 'professional-services',
    title: { en: 'Professional Services', fr: 'Services professionnels', es: 'Servicios profesionales' },
    subtitle: { en: 'Salons, law, accounting, health & trades', fr: 'Beauté, santé, droit, conseil & bâtiment', es: 'Belleza, salud, legal y reformas' },
    description: {
      en: 'Build undeniable trust before the first call with complete service pages, policy-compliant review handling, and instant missed-call follow-up.',
      fr: 'Inspirez confiance avant le premier appel grâce à un site clair, un suivi rigoureux des avis négatifs et un rappel SMS immédiat.',
      es: 'Genera confianza antes de la primera llamada con páginas de servicio sólidas y gestión de reseñas.',
    },
    recommended: [
      { en: 'Negative review dispute workflow', fr: 'Contestation des avis non conformes', es: 'Gestión de reseñas negativas' },
      { en: 'Voice AI overflow answering', fr: 'Accueil téléphonique IA en débordement', es: 'IA de voz fuera de horario' },
      { en: 'CRM quote & appointment pipeline', fr: 'Pipeline CRM devis et rendez-vous', es: 'Pipeline CRM de presupuestos' },
    ],
    focusServices: ['ai-communication', 'crm', 'websites'],
  },
  {
    id: 'retail-stores',
    title: { en: 'Retail Stores', fr: 'Boutiques & Commerces', es: 'Tiendas minoristas' },
    subtitle: { en: 'Convert nearby searches into foot traffic', fr: 'Transformez les recherches en visites boutique', es: 'Convierte búsquedas en visitas físicas' },
    description: {
      en: 'Keep opening hours, seasonal promos, products, and storefront photography updated every week so local shoppers walk straight to your door.',
      fr: 'Gardez vos horaires, offres saisonnières, produits et photos vitrine à jour chaque semaine pour attirer le trafic local.',
      es: 'Mantén horarios, ofertas y fotos actualizadas cada semana para atraer tráfico a tu tienda.',
    },
    recommended: [
      { en: 'Weekly Google Posts for promos', fr: 'Posts Google hebdomadaires promos', es: 'Posts semanales de promociones' },
      { en: 'In-store QR checkout displays', fr: 'Présentoirs QR en caisse', es: 'Soportes QR en mostrador' },
      { en: 'Local competitor alert tracking', fr: 'Alertes mouvements concurrents', es: 'Alertas de competencia local' },
    ],
    focusServices: ['local-seo-gmb', 'qr-codes', 'card-scanner'],
  },
];

export interface PricingTier {
  id: string;
  name: LocalizedText;
  audience: LocalizedText;
  monthly: number;
  quarterly: number;
  annual: number;
  locations: string;
  keywords: string;
  audits: string;
  aiCredits: string;
  highlight?: boolean;
  cta: LocalizedText;
  features: LocalizedText[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: { en: 'Free', fr: 'Gratuit', es: 'Gratis' },
    audience: { en: 'Explore local visibility', fr: 'Découvrir votre visibilité', es: 'Explorar visibilidad local' },
    monthly: 0,
    quarterly: 0,
    annual: 0,
    locations: '1',
    keywords: '3',
    audits: '1 / mo',
    aiCredits: '20',
    cta: { en: 'Start Free', fr: 'Démarrer gratuitement', es: 'Empezar gratis' },
    features: [
      { en: 'Basic GBP checklist preview', fr: 'Aperçu checklist fiche Google', es: 'Checklist básica de perfil' },
      { en: 'Access to all 8 Free SEO Tools', fr: 'Accès aux 8 outils SEO gratuits', es: 'Acceso a las 8 herramientas' },
      { en: '1 demo geo-grid snapshot', fr: '1 aperçu grille géographique', es: '1 vista previa de mapa' },
      { en: 'Free Dynamic QR Codes & Digital vCards', fr: 'Codes QR dynamiques & cartes vCard gratuits', es: 'Códigos QR dinámicos y vCards gratis' },
    ],
  },
  {
    id: 'starter',
    name: { en: 'Starter', fr: 'Starter', es: 'Starter' },
    audience: { en: 'Home services, salons & local trades', fr: 'Services à domicile, salons & artisans', es: 'Servicios del hogar, salones y locales' },
    monthly: 39,
    quarterly: 32,
    annual: 24,
    locations: '1',
    keywords: '10',
    audits: '4 / mo',
    aiCredits: '150',
    cta: { en: 'Choose Starter', fr: 'Choisir Starter', es: 'Elegir Starter' },
    features: [
      { en: '116-factor Local SEO audit', fr: 'Audit SEO local 116 facteurs', es: 'Auditoría de 116 factores' },
      { en: 'Weekly Google Posts scheduler', fr: 'Planification Google Posts hebdo', es: 'Planificador Google Posts' },
      { en: 'Automated AI review replies', fr: 'Réponses IA aux avis clients', es: 'Respuestas IA a reseñas' },
      { en: 'Basic CRM & lead capture inbox', fr: 'CRM simple & suivi des prospects', es: 'CRM básico y seguimiento de leads' },
    ],
  },
  {
    id: 'professional',
    name: { en: 'Professional', fr: 'Professionnel', es: 'Profesional' },
    audience: { en: 'Growing local service teams', fr: 'Entreprises locales en croissance', es: 'Equipos locales en crecimiento' },
    monthly: 99,
    quarterly: 84,
    annual: 69,
    locations: 'Up to 3',
    keywords: '40',
    audits: 'Unlimited',
    aiCredits: '600',
    highlight: true,
    cta: { en: 'Start Professional', fr: 'Choisir Professionnel', es: 'Elegir Profesional' },
    features: [
      { en: 'Everything in Starter', fr: 'Tout ce qui est dans Starter', es: 'Todo lo de Starter' },
      { en: 'AI visibility across 4 engines', fr: 'Visibilité IA sur 4 moteurs', es: 'Visibilidad en 4 motores IA' },
      { en: 'Missed-call SMS & unified DMs', fr: 'SMS appel manqué & inbox DM', es: 'SMS llamada perdida y DMs' },
      { en: 'Review reactivation + card scanner', fr: 'Réactivation avis + scanner cartes', es: 'Reactivación + escáner IA' },
      { en: 'Competitor change monitoring', fr: 'Veille concurrentielle active', es: 'Alertas de competencia' },
    ],
  },
  {
    id: 'agency',
    name: { en: 'Agency', fr: 'Agence', es: 'Agencia' },
    audience: { en: 'Agencies & multi-location brands', fr: 'Agences & réseaux multi-sites', es: 'Agencias y marcas multiubicación' },
    monthly: 249,
    quarterly: 215,
    annual: 179,
    locations: '10+',
    keywords: '200+',
    audits: 'Unlimited',
    aiCredits: '2,500',
    cta: { en: 'Contact for Agency', fr: 'Demander l’offre Agence', es: 'Solicitar plan Agencia' },
    features: [
      { en: 'Everything in Professional', fr: 'Tout ce qui est dans Professionnel', es: 'Todo lo de Profesional' },
      { en: 'Local prospecting diagnostic tool', fr: 'Outil de prospection client', es: 'Herramienta de prospección' },
      { en: 'White-label shareable reports', fr: 'Rapports marque blanche partageables', es: 'Informes en marca blanca' },
      { en: 'Multi-location call attribution', fr: 'Attribution d’appels multi-sites', es: 'Atribución de llamadas' },
      { en: 'Priority onboarding & API-ready hooks', fr: 'Intégration prioritaire & API ready', es: 'Onboarding prioritario' },
    ],
  },
];

export const WEBSITE_PLANS = [
  {
    id: 'web-starter',
    name: { en: 'Starter Site', fr: 'Site Starter', es: 'Web Starter' },
    pages: { en: '15 SEO-structured pages', fr: '15 pages structurées SEO', es: '15 páginas SEO' },
    monthly: 149,
    buyout: 2995,
    features: [
      { en: 'Instant quote, click-to-call & lead form', fr: 'Devis instantané, appel direct et formulaire', es: 'Presupuesto, llamada directa y formulario' },
      { en: 'Day-1 local SEO & city pages', fr: 'Socle SEO local dès le premier jour', es: 'SEO local desde el primer día' },
      { en: 'Unlimited revisions within 48 business hours', fr: 'Révisions illimitées en 48h ouvrables', es: 'Revisiones ilimitadas en 48h' },
    ],
  },
  {
    id: 'web-standard',
    name: { en: 'Standard Site', fr: 'Site Standard', es: 'Web Standard' },
    pages: { en: '20 SEO-structured pages', fr: '20 pages structurées SEO', es: '20 páginas SEO' },
    monthly: 179,
    buyout: 3500,
    highlight: true,
    features: [
      { en: 'Everything in Starter Site', fr: 'Tout ce qui est dans Starter', es: 'Todo lo de Starter' },
      { en: 'Direct CRM form & lead routing', fr: 'Connexion directe au CRM', es: 'Integración directa CRM' },
      { en: 'Automated SMS new-lead alerts', fr: 'Alertes SMS automatiques par prospect', es: 'Alertas SMS de nuevos leads' },
      { en: 'Live 5-star review widgets', fr: 'Widgets d’avis 5 étoiles intégrés', es: 'Widgets de reseñas en vivo' },
    ],
  },
  {
    id: 'web-scale',
    name: { en: 'Scale / 3D Site', fr: 'Site Scale / 3D', es: 'Web Scale / 3D' },
    pages: { en: '40 SEO-structured pages', fr: '40 pages structurées SEO', es: '40 páginas SEO' },
    monthly: 299,
    buyout: 4995,
    features: [
      { en: 'Everything in Standard Site', fr: 'Tout ce qui est dans Standard', es: 'Todo lo de Standard' },
      { en: 'Optional interactive 3D showcase sections', fr: 'Modules visuels 3D interactifs optionnels', es: 'Secciones 3D interactivas opcionales' },
      { en: 'Full multi-city keyword content plan', fr: 'Couverture multi-villes & mots-clés', es: 'Contenido multi-ciudad SEO' },
      { en: 'Priority support & analytics dashboard', fr: 'Support prioritaire & tableau analytique', es: 'Soporte prioritario y analítica' },
    ],
  },
];

export interface BlogArticle {
  slug: string;
  category: LocalizedText;
  readTime: string;
  date: string;
  image: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  toc: LocalizedText[];
  body: LocalizedText[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'google-maps-top-3-checklist-2026',
    category: { en: 'Local SEO Guides', fr: 'Guides SEO local', es: 'Guías SEO Local' },
    readTime: '6 min',
    date: '2026-12-10',
    image: ASSETS.blogStreetfront,
    title: {
      en: 'How to structure your Google Business Profile to reach the neighborhood Top 3',
      fr: 'Comment structurer votre fiche Google pour atteindre le Top 3 de votre quartier',
      es: 'Cómo estructurar tu perfil de Google para entrar en el Top 3 local',
    },
    excerpt: {
      en: 'A practical framework covering primary categories, weekly posts, photo cadence, review velocity, and service consistency.',
      fr: 'Une méthode concrète couvrant la catégorie principale, le rythme des posts, les photos, la vélocité des avis et la cohérence NAP.',
      es: 'Una guía práctica sobre categoría principal, posts semanales, fotos y ritmo de reseñas.',
    },
    toc: [
      { en: '1. Audit your primary & secondary categories', fr: '1. Auditer vos catégories principale et secondaires', es: '1. Audita tus categorías' },
      { en: '2. Keep activity signals fresh every week', fr: '2. Maintenir des signaux d’activité chaque semaine', es: '2. Mantén señales semanales' },
      { en: '3. Track rankings street by street', fr: '3. Suivre les positions quartier par quartier', es: '3. Sigue el mapa por zonas' },
    ],
    body: [
      {
        en: 'Most local businesses treat their Google Business Profile like a static directory listing. Yet Google prioritizes profiles that clearly demonstrate relevance, active management, and consistent customer feedback.',
        fr: 'La majorité des commerces configurent leur fiche Google une seule fois puis n’y touchent plus. Pourtant, Google valorise les profils actifs, complets et régulièrement alimentés en avis récents.',
        es: 'La mayoría de los negocios configuran su perfil una vez y lo olvidan. Google premia perfiles activos, actualizados y con reseñas constantes.',
      },
      {
        en: 'Start by auditing your primary category against the top three competitors in your target neighborhood. Add accurate services, products, attributes, and direct answers to the questions prospects actually ask before calling.',
        fr: 'Commencez par comparer votre catégorie principale aux trois premiers concurrents de votre secteur. Complétez ensuite vos services, produits, attributs, horaires exacts et questions-réponses.',
        es: 'Compara tu categoría principal con los tres primeros competidores y completa servicios, productos, atributos y preguntas frecuentes.',
      },
      {
        en: 'Finally, replace single-point ranking checks with a 49-point geo-grid. Knowing where you rank 2 km away reveals whether additional service pages or secondary location coverage is needed.',
        fr: 'Enfin, remplacez le suivi sur un seul point par une grille géographique à 49 points. Cela permet d’identifier immédiatement les quartiers à renforcer.',
        es: 'Sustituye las comprobaciones aisladas por una cuadrícula geográfica de 49 puntos para detectar zonas débiles.',
      },
    ],
  },
  {
    slug: 'ai-search-visibility-local-businesses',
    category: { en: 'AI Search Optimization', fr: 'Visibilité IA', es: 'Optimización IA' },
    readTime: '5 min',
    date: '2026-12-04',
    image: ASSETS.heroStorefront,
    title: {
      en: 'Preparing your home service or local business to be recommended by AI assistants',
      fr: 'Préparer votre entreprise de services à domicile ou commerce à être recommandé par les IA',
      es: 'Prepara tu empresa de servicios a domicilio o negocio local para la IA',
    },
    excerpt: {
      en: 'Why structured service pages, consistent citations, and detailed customer reviews influence ChatGPT, Claude, Perplexity, and Gemini recommendations.',
      fr: 'Pourquoi des pages services claires, des citations cohérentes et des avis détaillés influencent les recommandations de ChatGPT, Claude, Perplexity et Gemini.',
      es: 'Por qué las páginas claras, citaciones coherentes y reseñas detalladas influyen en las respuestas de IA.',
    },
    toc: [
      { en: '1. Structured facts beat vague slogans', fr: '1. Les faits structurés battent les slogans vagues', es: '1. Hechos estructurados' },
      { en: '2. Reviews written in natural service language', fr: '2. Des avis décrivant précisément vos prestations', es: '2. Reseñas descriptivas' },
      { en: '3. LocalBusiness JSON-LD schema', fr: '3. Le balisage LocalBusiness JSON-LD', es: '3. Esquema JSON-LD local' },
    ],
    body: [
      {
        en: 'When homeowners or local buyers ask an AI assistant for the best plumber, HVAC pro, electrician, dentist, or barber nearby, the system synthesizes structured web data, directory consistency, and customer review context.',
        fr: 'Lorsqu’un particulier demande à une IA le meilleur plombier, chauffagiste, électricien, barbier ou salon près de chez lui, elle synthétise les données structurées de votre site, vos annuaires locaux et vos avis clients.',
        es: 'Cuando los clientes preguntan a una IA por el mejor fontanero, técnico HVAC, electricista o negocio cercano, el modelo combina datos estructurados, consistencia en directorios y reseñas.',
      },
      {
        en: 'Publishing dedicated service pages with explicit pricing ranges, neighborhoods served, FAQs, and clean JSON-LD markup makes it far easier for search and AI systems to cite your business accurately.',
        fr: 'Publier des pages dédiées par service et ville, avec FAQ claires et schéma LocalBusiness propre, facilite directement la compréhension et la recommandation par les moteurs IA.',
        es: 'Crear páginas específicas por servicio y barrio con preguntas frecuentes y JSON-LD mejora la citación en buscadores e IA.',
      },
    ],
  },
  {
    slug: 'automated-review-reactivation-playbook',
    category: { en: 'Reviews Management', fr: 'Gestion des avis', es: 'Gestión de reseñas' },
    readTime: '4 min',
    date: '2026-11-28',
    image: ASSETS.qrStand,
    title: {
      en: 'Turning past happy clients into steady 5-star Google reviews without pressure',
      fr: 'Transformer vos anciens clients satisfaits en avis 5 étoiles sans insister',
      es: 'Convierte clientes satisfechos en reseñas de 5 estrellas con naturalidad',
    },
    excerpt: {
      en: 'Combine countertop QR stands, personalized image invitations, and respectful follow-up timing to keep review velocity healthy.',
      fr: 'Combinez supports QR au comptoir, demandes personnalisées et relances mesurées pour maintenir un rythme naturel d’avis.',
      es: 'Combina códigos QR en mostrador, imágenes personalizadas y seguimientos discretos.',
    },
    toc: [
      { en: '1. Ask at peak satisfaction', fr: '1. Solliciter au bon moment', es: '1. Pide en el momento óptimo' },
      { en: '2. Pair SMS with tabletop QR stands', fr: '2. Associer SMS et QR comptoir', es: '2. Combina SMS y QR' },
      { en: '3. Reply thoughtfully to every review', fr: '3. Répondre à chaque avis', es: '3. Responde a todas las reseñas' },
    ],
    body: [
      {
        en: 'Consistency beats sudden bursts. A steady stream of authentic weekly reviews signals reliability to both prospective customers and Google Maps ranking systems.',
        fr: 'La régularité l’emporte toujours sur les pics ponctuels. Un flux constant d’avis authentiques rassure les nouveaux clients et soutient durablement votre positionnement.',
        es: 'La constancia supera los picos puntuales. Un flujo regular de reseñas auténticas genera confianza y mejora el ranking.',
      },
      {
        en: 'Use smart follow-ups that automatically stop once a customer clicks or leaves feedback, and handle critical reviews calmly while disputing policy violations.',
        fr: 'Mettez en place des relances intelligentes qui s’arrêtent automatiquement dès qu’un client interagit, et répondez calmement aux avis critiques tout en contestant les abus.',
        es: 'Activa seguimientos que se detienen cuando el cliente ya respondió y gestiona las críticas con serenidad.',
      },
    ],
  },
  {
    slug: 'missed-call-text-back-roi',
    category: { en: 'AI Communication', fr: 'Communication IA', es: 'Comunicación IA' },
    readTime: '4 min',
    date: '2026-11-19',
    image: ASSETS.aiVoiceDesk,
    title: {
      en: 'Why missed-call text back is the fastest win for local service businesses',
      fr: 'Pourquoi le rappel SMS d’appel manqué est le gain le plus rapide en local',
      es: 'Por qué el SMS por llamada perdida es la mejora más rápida',
    },
    excerpt: {
      en: 'When callers hit voicemail, most simply dial the next listing on Google Maps. Here is how an automatic 15-second SMS keeps the booking.',
      fr: 'Face au répondeur, un client rappelle souvent le concurrent suivant. Voyez comment un SMS automatique en 15 secondes sauve la réservation.',
      es: 'Cuando saltan al buzón, la mayoría llama al siguiente resultado en Maps. Así un SMS rápido salva la cita.',
    },
    toc: [
      { en: '1. The cost of busy hands', fr: '1. Le coût réel des appels manqués', es: '1. El coste de no contestar' },
      { en: '2. Crafting a calm first SMS', fr: '2. Rédiger un premier SMS utile', es: '2. Cómo redactar el SMS' },
    ],
    body: [
      {
        en: 'Plumbers, HVAC technicians, electricians, roofers, cleaners, barbers, and clinicians cannot safely pick up every call mid-job. Yet immediate response speed strongly shapes who wins the customer.',
        fr: 'Plombiers, techniciens chauffage/clim, électriciens, couvreurs, équipes de nettoyage, barbiers et praticiens ne peuvent pas décrocher en plein chantier ou soin. Pourtant, la rapidité de réponse détermine souvent qui remporte le client.',
        es: 'Fontaneros, técnicos HVAC, electricistas, limpieza, peluqueros y clínicas no pueden contestar mientras trabajan. La velocidad de respuesta decide quién gana al cliente.',
      },
      {
        en: 'Connecting missed calls to a polite automated text and Voice AI overflow captures caller intent inside your CRM automatically so you call back prepared.',
        fr: 'Relier les appels manqués à un SMS courtois et à l’IA vocale permet de centraliser chaque demande dans le CRM et de rappeler sereinement.',
        es: 'Conectar llamadas perdidas con SMS y voz IA guarda la solicitud en tu CRM al instante.',
      },
    ],
  },
  {
    slug: 'home-services-local-seo-leads-playbook',
    category: { en: 'Home Services Growth', fr: 'Services à domicile', es: 'Servicios a domicilio' },
    readTime: '5 min',
    date: '2026-12-16',
    image: ASSETS.blogStreetfront,
    title: {
      en: 'How home service pros turn Google Maps & CRM follow-up into steady booked jobs',
      fr: 'Comment les entreprises de services à domicile transforment Google Maps et le CRM en chantiers réguliers',
      es: 'Cómo las empresas de servicios a domicilio convierten Google Maps y el CRM en trabajos constantes',
    },
    excerpt: {
      en: 'A practical system for HVAC, plumbing, electrical, roofing, cleaning, and landscaping teams to win emergency calls and repeat maintenance clients.',
      fr: 'Une méthode concrète pour la plomberie, climatisation, électricité, toiture, ménage et jardinage afin de capter les urgences et fidéliser les contrats d’entretien.',
      es: 'Un sistema práctico para fontanería, climatización, electricidad, techos, limpieza y jardinería.',
    },
    toc: [
      { en: '1. Map your real service areas', fr: '1. Couvrir vos vraies zones d’intervention', es: '1. Mapea tus zonas de servicio' },
      { en: '2. Turn missed field calls into instant SMS leads', fr: '2. Convertir les appels manqués en SMS qualifiés', es: '2. Convierte llamadas perdidas en SMS' },
      { en: '3. Request reviews the moment the job wraps', fr: '3. Demander un avis dès la fin de l’intervention', es: '3. Pide reseñas al terminar el trabajo' },
    ],
    body: [
      {
        en: 'Homeowners rarely browse ten websites when a pipe bursts, an AC stops cooling, or a roof leaks. They call one of the top three Google Maps listings with strong recent reviews and fast answers.',
        fr: 'Face à une fuite d’eau, une panne de climatisation ou une toiture à vérifier, un particulier compare rarement dix sites : il appelle l’un des trois premiers professionnels sur Google Maps disposant d’avis récents et réactifs.',
        es: 'Ante una avería urgente, los propietarios llaman a uno de los tres primeros resultados de Google Maps con reseñas recientes y respuesta rápida.',
      },
      {
        en: 'By pairing service-area SEO pages, instant missed-call text back, a simple estimate pipeline in your CRM, and free vCard QR codes on technician uniforms and invoices, every finished job fuels the next referral.',
        fr: 'En combinant des pages locales par zone, le rappel SMS automatique, un pipeline devis clair dans le CRM et des QR codes vCard gratuits sur vos devis ou véhicules, chaque intervention réussie alimente la suivante.',
        es: 'Al combinar páginas por zona, SMS automático, un CRM de presupuestos y QR vCard gratis en facturas y vehículos, cada trabajo genera el siguiente.',
      },
    ],
  },
];

export interface LegalDocument {
  id: LegalPageId;
  title: LocalizedText;
  summary: LocalizedText;
  sections: Array<{ heading: LocalizedText; body: LocalizedText }>;
}

export const LEGAL_DOCS: Record<Exclude<LegalPageId, 'contact'>, LegalDocument> = {
  privacy: {
    id: 'privacy',
    title: { en: 'Privacy Policy', fr: 'Politique de confidentialité', es: 'Política de privacidad' },
    summary: {
      en: 'Template requiring legal review and company details before production launch.',
      fr: 'Modèle à vérifier juridiquement et compléter avec vos informations légales avant publication.',
      es: 'Plantilla que requiere revisión legal y datos de empresa antes de publicar.',
    },
    sections: [
      {
        heading: { en: '1. Data Controller', fr: '1. Responsable du traitement', es: '1. Responsable del tratamiento' },
        body: {
          en: '[COMPANY_LEGAL_NAME] · [REGISTERED_ADDRESS] · [COUNTRY] · Registration: [REG_NUMBER] · Contact: [PRIVACY_EMAIL].',
          fr: '[NOM_LÉGAL_ENTREPRISE] · [ADRESSE_COMPLÈTE] · [PAYS] · Immatriculation : [NUMÉRO_REGISTRE] · Contact : [EMAIL_DPO].',
          es: '[RAZÓN_SOCIAL] · [DIRECCIÓN_FISCAL] · [PAÍS] · Registro: [NÚMERO] · Contacto: [EMAIL_PRIVACIDAD].',
        },
      },
      {
        heading: { en: '2. Information Collected', fr: '2. Données collectées', es: '2. Datos recopilados' },
        body: {
          en: 'We process contact details submitted voluntarily through forms, account credentials once enabled, and browser preferences such as selected language and cookie consent choices.',
          fr: 'Nous traitons uniquement les coordonnées transmises volontairement via formulaire, les préférences de langue et vos choix de consentement cookies.',
          es: 'Procesamos los datos enviados voluntariamente mediante formularios, idioma seleccionado y preferencias de cookies.',
        },
      },
      {
        heading: { en: '3. Third-Party APIs & Security', fr: '3. APIs tierces & sécurité', es: '3. APIs de terceros y seguridad' },
        body: {
          en: 'All private API keys (Google Business Profile, Maps, AI providers, telephony, and payment processors) are kept strictly server-side once integrated.',
          fr: 'Toutes les clés API privées (Google Business Profile, Maps, IA, téléphonie et paiement) sont conservées strictement côté serveur lors de leur activation.',
          es: 'Todas las claves API privadas se mantienen exclusivamente en el servidor.',
        },
      },
    ],
  },
  terms: {
    id: 'terms',
    title: { en: 'Terms and Conditions', fr: 'Conditions générales d’utilisation', es: 'Términos y condiciones' },
    summary: {
      en: 'Editable placeholder terms — consult counsel before activating billing.',
      fr: 'Conditions provisoires à valider par votre conseil juridique avant activation des paiements.',
      es: 'Términos provisionales — revisa con asesoría legal antes de activar pagos.',
    },
    sections: [
      {
        heading: { en: '1. Platform Scope', fr: '1. Objet de la plateforme', es: '1. Objeto del servicio' },
        body: {
          en: 'LocalBoost provides software tools and managed services for local search visibility, review workflows, websites, AI communication, CRM, business card scanning, and dynamic QR codes.',
          fr: 'LocalBoost fournit des outils SaaS et services associés pour le référencement local, les avis clients, la création de sites web, la communication IA, le CRM, le scanner de cartes et les codes QR.',
          es: 'LocalBoost ofrece herramientas SaaS y servicios de visibilidad local, reseñas, webs, comunicación IA, CRM, escáner y códigos QR.',
        },
      },
      {
        heading: { en: '2. Ownership & Cancellation', fr: '2. Propriété & résiliation', es: '2. Propiedad y cancelación' },
        body: {
          en: 'Customers retain ownership of their Google Business Profile and submitted business assets. Subscriptions may be cancelled according to the active plan billing cycle defined by [COMPANY_LEGAL_NAME].',
          fr: 'Chaque client conserve la pleine propriété de sa fiche Google Business Profile et de ses contenus. Les conditions de résiliation sont régies par le cycle d’abonnement de [NOM_LÉGAL_ENTREPRISE].',
          es: 'Los clientes conservan la propiedad de su perfil de Google y activos. La cancelación sigue las condiciones de [RAZÓN_SOCIAL].',
        },
      },
    ],
  },
  cookies: {
    id: 'cookies',
    title: { en: 'Cookie Policy', fr: 'Politique relative aux cookies', es: 'Política de cookies' },
    summary: {
      en: 'Manage Necessary, Analytics, Marketing, and Preferences categories anytime.',
      fr: 'Gérez à tout moment les catégories Nécessaires, Analytique, Marketing et Préférences.',
      es: 'Gestiona las categorías Necesarias, Analítica, Marketing y Preferencias.',
    },
    sections: [
      {
        heading: { en: 'Categories Used', fr: 'Catégories utilisées', es: 'Categorías utilizadas' },
        body: {
          en: 'Necessary cookies remember your language and consent choices locally. Analytics, Marketing, and Preferences categories remain disabled unless explicitly enabled by the visitor.',
          fr: 'Les cookies nécessaires mémorisent votre langue et votre choix de consentement. Les catégories Analytique, Marketing et Préférences restent désactivées sans accord explicite.',
          es: 'Las cookies necesarias guardan el idioma y el consentimiento. El resto permanece desactivado sin permiso explícito.',
        },
      },
    ],
  },
  gdpr: {
    id: 'gdpr',
    title: { en: 'GDPR & Data Protection', fr: 'RGPD & Protection des données', es: 'RGPD y Protección de Datos' },
    summary: {
      en: 'Framework for EU/EEA access, rectification, portability, and deletion rights.',
      fr: 'Cadre de conformité pour les droits d’accès, rectification, portabilité et suppression.',
      es: 'Marco para derechos de acceso, rectificación, portabilidad y eliminación.',
    },
    sections: [
      {
        heading: { en: 'Your Rights', fr: 'Vos droits', es: 'Tus derechos' },
        body: {
          en: 'Under GDPR, data subjects may request access, correction, export, or erasure by emailing [DATA_CONTROLLER_EMAIL]. Include your legal entity details prior to launch.',
          fr: 'Conformément au RGPD, vous pouvez demander l’accès, la rectification, l’export ou la suppression de vos données à [EMAIL_DPO]. Complétez les mentions légales avant la mise en ligne.',
          es: 'Puedes ejercer tus derechos escribiendo a [EMAIL_DPO]. Completa los datos legales antes de publicar.',
        },
      },
    ],
  },
  refunds: {
    id: 'refunds',
    title: { en: 'Refund & Cancellation Policy', fr: 'Politique de remboursement et résiliation', es: 'Política de reembolsos' },
    summary: {
      en: 'Specify exact payment processor and refund window before activating Stripe.',
      fr: 'Précisez vos délais de remboursement et modalités avant d’activer Stripe.',
      es: 'Define los plazos de reembolso antes de activar la pasarela de pago.',
    },
    sections: [
      {
        heading: { en: 'Billing Terms', fr: 'Conditions de facturation', es: 'Condiciones de cobro' },
        body: {
          en: '[REFUND_WINDOW_TERMS] — No live payments are processed in this preview application. Connect an authorized Stripe or WooCommerce gateway before enabling checkout.',
          fr: '[CONDITIONS_REMBOURSEMENT] — Aucun paiement réel n’est traité dans cet aperçu. Connectez un prestataire certifié (Stripe / WooCommerce) avant l’ouverture commerciale.',
          es: '[TÉRMINOS_REEMBOLSO] — Esta vista previa no procesa pagos reales.',
        },
      },
    ],
  },
  disclaimer: {
    id: 'disclaimer',
    title: { en: 'Disclaimer', fr: 'Avertissement légal', es: 'Aviso legal' },
    summary: {
      en: 'Transparency notice regarding demonstration metrics and third-party trademarks.',
      fr: 'Mention de transparence concernant les données de démonstration et marques tierces.',
      es: 'Aviso de transparencia sobre datos de demostración y marcas de terceros.',
    },
    sections: [
      {
        heading: { en: 'Demonstration Mode Notice', fr: 'Mode démonstration', es: 'Modo demostración' },
        body: {
          en: 'All sample metrics, geo-grid rankings, review counts, and dashboard previews shown prior to connecting verified API credentials are illustrative demonstration data only. Google, ChatGPT, Claude, Perplexity, and Gemini are trademarks of their respective owners.',
          fr: 'Toutes les statistiques, grilles de classement, nombres d’avis et aperçus de tableau de bord affichés avant connexion d’API réelles sont des données de démonstration illustratives. Google, ChatGPT, Claude, Perplexity et Gemini appartiennent à leurs propriétaires respectifs.',
          es: 'Las métricas y paneles mostrados antes de conectar APIs reales son exclusivamente de demostración. Las marcas mencionadas pertenecen a sus respectivos propietarios.',
        },
      },
    ],
  },
};
