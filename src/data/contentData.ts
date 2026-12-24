import type { LegalPageId, LocalizedText } from '../types/site';
import { BLOG_ARTICLES_PART_1 } from './blogArticlesPart1';
import { BLOG_ARTICLES_PART_2 } from './blogArticlesPart2';
import { BLOG_ARTICLES_CRM } from './blogArticlesCrm';
import { BLOG_ARTICLES_GROWTH } from './blogArticlesGrowth';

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
    focusServices: ['local-seo-gmb', 'ai-communication', 'websites'],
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
      en: 'Pair clear visual audit scorecards with digital vCards at networking events and automated CRM follow-up sequences.',
      fr: 'Associez des audits visuels clairs à vos cartes vCard lors de vos événements et à des relances CRM propres.',
      es: 'Combina auditorías visuales con tarjetas vCard y seguimiento CRM automático.',
    },
    recommended: [
      { en: 'Digital vCard & QR networking', fr: 'Carte vCard & QR de mise en relation', es: 'Tarjeta vCard y QR para eventos' },
      { en: 'Competitor gap comparisons', fr: 'Comparatifs concurrents visuels', es: 'Comparativas competitivas' },
      { en: 'ROI calculator demos on calls', fr: 'Démos ROI en rendez-vous client', es: 'Calculadoras ROI en llamadas' },
    ],
    focusServices: ['websites', 'crm', 'local-seo-gmb'],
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
    focusServices: ['websites', 'local-seo-gmb', 'ai-communication'],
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
    focusServices: ['local-seo-gmb', 'crm', 'websites'],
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
    name: { en: 'Free', fr: 'Free', es: 'Free' },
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
    audience: {
      en: 'Build a stronger local presence and help more customers discover your business.',
      fr: 'Renforcez votre présence locale et aidez davantage de clients à découvrir votre entreprise.',
      es: 'Refuerza tu presencia local y ayuda a más clientes a descubrir tu negocio.',
    },
    monthly: 97,
    quarterly: 247,
    annual: 929,
    locations: '1',
    keywords: '10',
    audits: '4 / mo',
    aiCredits: '100',
    cta: { en: 'Choose Starter', fr: 'Choisir Starter', es: 'Elegir Starter' },
    features: [
      { en: 'GBP profile creation', fr: 'Création de fiche GMB', es: 'Creación de ficha GMB' },
      { en: '116+ factor GBP audit & fixes', fr: 'Audit GMB +116 facteurs & corrections', es: 'Auditoría GMB +116 factores y correcciones' },
      { en: 'AI Agent – 100 messages/mo', fr: 'Agent IA – 100 messages/mois', es: 'Agente IA – 100 mensajes/mes' },
      { en: '7/7 Google Maps tracking', fr: 'Suivi 7/7j Maps', es: 'Seguimiento 7/7 en Maps' },
      { en: '10 directories at launch, then +2/week', fr: '10 annuaires inclus au démarrage, puis +2/sem', es: '10 directorios al inicio y +2/sem' },
      { en: 'Automated Google Posts & photos', fr: 'Google Posts & photos automatiques', es: 'Google Posts y fotos automáticas' },
      { en: 'AI replies to customer reviews', fr: 'Réponses IA aux avis clients', es: 'Respuestas IA a reseñas' },
      { en: '24/7 protection & WhatsApp alerts', fr: 'Protection 24/7 & alertes WhatsApp', es: 'Protección 24/7 y alertas WhatsApp' },
      { en: 'Weekly report via Email/WhatsApp', fr: 'Rapport hebdomadaire via E-mail/WhatsApp', es: 'Informe semanal por Email/WhatsApp' },
    ],
  },
  {
    id: 'professional',
    name: { en: 'Growth', fr: 'Growth', es: 'Growth' },
    audience: {
      en: 'Boost your local visibility, stand out from competitors, and attract more potential customers.',
      fr: 'Développez votre visibilité locale, démarquez-vous de vos concurrents et attirez davantage de clients potentiels.',
      es: 'Impulsa tu visibilidad local, destaca frente a la competencia y atrae más clientes potenciales.',
    },
    monthly: 124,
    quarterly: 316,
    annual: 1190,
    locations: 'Up to 3',
    keywords: '40',
    audits: 'Unlimited',
    aiCredits: '300',
    highlight: true,
    cta: { en: 'Start Growth', fr: 'Choisir Growth', es: 'Elegir Growth' },
    features: [
      { en: 'Everything in Starter', fr: 'Tout ce qui est dans Starter', es: 'Todo lo de Starter' },
      { en: 'AI Agent – 300 messages/mo', fr: 'Agent IA – 300 messages/mois', es: 'Agente IA – 300 mensajes/mes' },
      { en: 'Active competitor monitoring', fr: 'Veille concurrentielle active', es: 'Vigilancia activa de competencia' },
      { en: 'AI visibility across 4 engines', fr: 'Visibilité IA sur 4 moteurs', es: 'Visibilidad IA en 4 motores' },
      { en: 'AI voice receptionist', fr: 'Réceptionniste vocal IA', es: 'Recepcionista de voz IA' },
      { en: 'Call tracking', fr: 'Suivi des appels (Call Tracking)', es: 'Seguimiento de llamadas (Call Tracking)' },
      { en: 'Missed-call auto SMS', fr: 'SMS automatique appels manqués', es: 'SMS automático de llamadas perdidas' },
      { en: 'Social media DM inbox', fr: 'Messagerie réseaux sociaux (DM)', es: 'Bandeja de mensajes sociales (DM)' },
      { en: 'Google review requests – 50/mo', fr: 'Demandes d’avis Google – 50/mois', es: 'Solicitudes de reseñas Google – 50/mes' },
      { en: 'Review follow-up reminders', fr: 'Rappels pour avis', es: 'Recordatorios de reseñas' },
      { en: 'Past-customer campaigns – 50/mo', fr: 'Campagnes anciens clients – 50/mois', es: 'Campañas a antiguos clientes – 50/mes' },
      { en: 'Review-to-social post conversion', fr: 'Conversion avis → posts réseaux sociaux', es: 'Conversión de reseñas → posts sociales' },
      { en: 'New review alerts', fr: 'Notifications nouveaux avis', es: 'Notificaciones de nuevas reseñas' },
      { en: 'Phone & desktop sync', fr: 'Synchro téléphone / ordinateur', es: 'Sincronización móvil / ordenador' },
      { en: 'Live client capture during calls', fr: 'Saisie client pendant un appel', es: 'Registro de cliente durante la llamada' },
      { en: 'CRM & lead capture inbox', fr: 'CRM & boîte de réception prospects', es: 'CRM y bandeja de prospectos' },
    ],
  },
  {
    id: 'agency',
    name: { en: 'Pro', fr: 'Pro', es: 'Pro' },
    audience: {
      en: 'Maximize your local presence with advanced optimization and a stronger competitive edge.',
      fr: 'Maximisez votre présence locale grâce à une optimisation avancée et un avantage concurrentiel décisif.',
      es: 'Maximiza tu presencia local con optimización avanzada y una ventaja competitiva más sólida.',
    },
    monthly: 169,
    quarterly: 430,
    annual: 1622,
    locations: '10+',
    keywords: '200+',
    audits: 'Unlimited',
    aiCredits: '500',
    cta: { en: 'Choose Pro', fr: 'Choisir Pro', es: 'Elegir Pro' },
    features: [
      { en: 'Everything in Growth', fr: 'Tout ce qui est dans Growth', es: 'Todo lo de Growth' },
      { en: 'AI Agent – 500 messages/mo', fr: 'Agent IA – 500 messages/mois', es: 'Agente IA – 500 mensajes/mes' },
      { en: 'AI voice cloning', fr: 'Clonage vocal IA', es: 'Clonación de voz IA' },
      { en: 'Email automation', fr: 'Automatisation e-mails', es: 'Automatización de correos' },
      { en: 'Google review requests – 100/mo', fr: 'Demandes d’avis Google – 100/mois', es: 'Solicitudes de reseñas Google – 100/mes' },
      { en: 'Branded custom requests (logo/image)', fr: 'Demandes personnalisées (logo/image)', es: 'Solicitudes personalizadas (logo/imagen)' },
      { en: 'Past-customer campaigns – 100/mo', fr: 'Campagnes anciens clients – 100/mois', es: 'Campañas a antiguos clientes – 100/mes' },
      { en: 'Review-to-social post conversion', fr: 'Conversion avis → posts réseaux sociaux', es: 'Conversión de reseñas → posts sociales' },
      { en: 'Social media scheduler', fr: 'Planificateur réseaux sociaux', es: 'Programador de redes sociales' },
    ],
  },
];

export interface WebsitePlanItem {
  id: string;
  name: LocalizedText;
  tagline: LocalizedText;
  pages: LocalizedText;
  monthly: number;
  buyout: number;
  savings: number;
  highlight?: boolean;
  cta: LocalizedText;
  features: LocalizedText[];
}

export const WEBSITE_PLANS: WebsitePlanItem[] = [
  {
    id: 'web-starter',
    name: { en: 'Starter', fr: 'Starter', es: 'Starter' },
    tagline: {
      en: 'A $3,336 website, paid monthly with no setup fee.',
      fr: 'Un site à 3 336 $, payable au mois sans frais de mise en place.',
      es: 'Una web de $3,336, pagada al mes sin coste de inicio.',
    },
    pages: { en: '20 conversion-ready pages', fr: '20 pages conçues pour convertir', es: '20 páginas orientadas a conversión' },
    monthly: 139,
    buyout: 2665,
    savings: 671,
    cta: { en: 'Choose Starter', fr: 'Choisir Starter', es: 'Elegir Starter' },
    features: [
      { en: '20-page site built to book jobs: instant quote button, click-to-call & contact form above the fold', fr: 'Site de 20 pages conçu pour convertir : devis instantané, clic-pour-appeler et formulaire visibles dès le haut de page', es: 'Web de 20 páginas: presupuesto instantáneo, clic para llamar y formulario visible al entrar' },
      { en: 'Built for SEO, GEO & AEO from day 1 — structured for Google, ChatGPT & AI answers', fr: 'Conçu pour le SEO, le GEO et l’AEO dès le départ — prêt pour Google, ChatGPT et les réponses IA', es: 'Preparada para SEO, GEO y AEO desde el día 1 — Google, ChatGPT y asistentes IA' },
      { en: 'Custom polished identity that looks like the established leader in your city', fr: 'Image haut de gamme et sur mesure qui positionne votre entreprise comme la référence locale', es: 'Identidad premium que te posiciona como la empresa de referencia en tu ciudad' },
      { en: 'Unlimited revisions completed within 2 business days', fr: 'Révisions illimitées effectuées sous deux jours ouvrables', es: 'Revisiones ilimitadas completadas en 2 días laborables' },
    ],
  },
  {
    id: 'web-standard',
    name: { en: 'Standard', fr: 'Standard', es: 'Standard' },
    tagline: {
      en: 'A $3,816 website, paid monthly. Most popular.',
      fr: 'Un site à 3 816 $, payable au mois. Le plus populaire.',
      es: 'Una web de $3,816, pagada al mes. La más elegida.',
    },
    pages: { en: '30 service & city pages', fr: '30 pages services & villes', es: '30 páginas de servicios y ciudades' },
    monthly: 159,
    buyout: 3000,
    savings: 816,
    highlight: true,
    cta: { en: 'Choose Standard', fr: 'Choisir Standard', es: 'Elegir Standard' },
    features: [
      { en: 'Everything in Starter, plus:', fr: 'Tout le contenu Starter, plus :', es: 'Todo lo incluido en Starter, más:' },
      { en: '30-page architecture covering more local services and surrounding cities', fr: 'Architecture de 30 pages pour couvrir davantage de services et de villes voisines', es: 'Arquitectura de 30 páginas para cubrir más servicios y ciudades cercanas' },
      { en: 'Embed your CRM / quotation software forms or sync leads automatically', fr: 'Intégrez les formulaires de devis de votre CRM ou envoyez automatiquement chaque prospect', es: 'Integra formularios de presupuesto de tu CRM o sincroniza cada lead automáticamente' },
      { en: 'Automated SMS new-lead alerts so you reach prospects while they are still browsing', fr: 'Alertes SMS automatisées pour contacter vos nouveaux prospects dès leur demande', es: 'Alertas SMS automáticas para responder a los prospectos al instante' },
      { en: 'Custom chatbot integration to answer customer questions 24/7', fr: 'Intégration d’un chatbot personnalisé pour répondre aux clients', es: 'Integración de un chatbot personalizado para responder a los clientes' },
      { en: 'AI voice solution setup to answer inbound calls, handle appointment booking, and log client data into your CRM', fr: 'Mise en place d’une solution vocale basée sur l’IA pour répondre aux appels entrants, gérer la prise de rendez-vous et saisir les données des clients dans votre CRM', es: 'Implementación de una solución de voz con IA para atender llamadas entrantes, gestionar citas y registrar los datos en tu CRM' },
    ],
  },
  {
    id: 'web-scale',
    name: { en: 'Scale / 3D', fr: 'Scale / 3D', es: 'Scale / 3D' },
    tagline: {
      en: 'A $6,216 multi-city powerhouse with optional 3D.',
      fr: 'Un site à 6 216 $ conçu pour dominer votre zone (option 3D).',
      es: 'Una web de $6,216 pensada para liderar tu zona (opción 3D).',
    },
    pages: { en: '40 SEO, GEO & AEO pages', fr: '40 pages SEO, GEO & AEO', es: '40 páginas SEO, GEO y AEO' },
    monthly: 259,
    buyout: 4659,
    savings: 1557,
    cta: { en: 'Choose Scale / 3D', fr: 'Choisir Scale / 3D', es: 'Elegir Scale / 3D' },
    features: [
      { en: 'Everything in Standard, plus:', fr: 'Tout le contenu Standard, plus :', es: 'Todo lo incluido en Standard, más:' },
      { en: '40 dedicated pages to own every core service and target city in your region', fr: '40 pages dédiées pour couvrir chaque service clé et chaque ville de votre marché', es: '40 páginas dedicadas para cubrir cada servicio y ciudad clave de tu región' },
      { en: 'Optional interactive 3D hero & showcase elements optimized for fast mobile loading', fr: 'Expériences visuelles 3D interactives optionnelles sans ralentir le mobile', es: 'Elementos 3D interactivos opcionales optimizados para carga móvil rápida' },
      { en: 'Keyword-targeted copywriting & priority dedicated support', fr: 'Contenu ciblé par mots-clés et assistance prioritaire dédiée', es: 'Contenido redactado para palabras clave y soporte prioritario' },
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
  ...BLOG_ARTICLES_GROWTH,
  ...BLOG_ARTICLES_CRM,
  ...BLOG_ARTICLES_PART_1,
  ...BLOG_ARTICLES_PART_2,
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
      en: '30-day money-back guarantee on eligible plans, with simple cancellation and no hidden lock-in.',
      fr: 'Garantie satisfait ou remboursé de 30 jours sur les formules éligibles, avec résiliation simple et sans engagement caché.',
      es: 'Garantía de reembolso de 30 días en los planes elegibles, con cancelación sencilla y sin permanencia.',
    },
    sections: [
      {
        heading: {
          en: '30-Day Money-Back Guarantee',
          fr: 'Garantie de remboursement sous 30 jours',
          es: 'Garantía de reembolso de 30 días',
        },
        body: {
          en: 'You may request a full refund within 30 calendar days of your initial subscription or website plan payment if the service does not meet your expectations. Once approved, refunds are issued back to the original payment method without cancellation penalties.',
          fr: 'Vous pouvez demander un remboursement intégral dans un délai de 30 jours calendaires suivant votre premier paiement d’abonnement ou de formule web si le service ne répond pas à vos attentes. Une fois la demande validée, le remboursement est effectué sur le moyen de paiement initial, sans frais ni pénalité de résiliation.',
          es: 'Puedes solicitar un reembolso completo dentro de los 30 días naturales siguientes al primer pago de tu suscripción o plan web si el servicio no cumple tus expectativas. Una vez aprobada, la devolución se realiza en el mismo método de pago sin penalizaciones.',
        },
      },
      {
        heading: {
          en: 'How to Request a Refund & Billing Terms',
          fr: 'Modalités de demande et facturation',
          es: 'Cómo solicitar un reembolso y facturación',
        },
        body: {
          en: 'To request a refund within the 30-day window or cancel a monthly subscription, contact our support team with your account email and order reference. No live payments are processed in this preview application; connect an authorized Stripe or WooCommerce gateway before enabling live checkout.',
          fr: 'Pour exercer votre droit au remboursement sous 30 jours ou résilier un abonnement mensuel, contactez notre équipe support en indiquant l’e-mail de votre compte et votre référence de commande. Aucun paiement réel n’est traité dans cet aperçu : connectez un prestataire certifié (Stripe / WooCommerce) avant l’ouverture commerciale.',
          es: 'Para solicitar tu reembolso en el plazo de 30 días o cancelar tu suscripción mensual, contacta con soporte indicando tu correo y referencia de pedido. Esta vista previa no procesa pagos reales hasta conectar Stripe o WooCommerce.',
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
