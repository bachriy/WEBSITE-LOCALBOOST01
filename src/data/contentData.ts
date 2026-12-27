import type { LegalPageId, LocalizedText, ServiceId } from '../types/site';

export interface PricingFeature extends LocalizedText {
  info?: LocalizedText;
}

export interface PricingTier {
  id: 'free' | 'growth' | 'pro';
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
  features: PricingFeature[];
  cta: LocalizedText;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: { en: 'Free', fr: 'Gratuit', es: 'Gratis' },
    audience: {
      en: 'Test LocalBoost free tools & preview',
      fr: 'Tester les outils gratuits & aperçu',
      es: 'Probar herramientas gratuitas y vista previa',
    },
    monthly: 0,
    quarterly: 0,
    annual: 0,
    locations: '1',
    keywords: '5',
    audits: '1 / mo',
    aiCredits: '25',
    features: [
      { en: 'Dynamic QR Codes', fr: 'Codes QR dynamiques', es: 'Códigos QR dinámicos' },
      { en: 'Digital vCard', fr: 'vCard digitale', es: 'vCard digital' },
      {
        en: '8 free tools for your local business',
        fr: '8 outils gratuits pour votre activité locale',
        es: '8 herramientas gratuitas para tu negocio local',
      },
      {
        en: 'Initial Google Business Profile audit',
        fr: 'Audit initial fiche Google Business',
        es: 'Auditoría inicial de tu ficha Google Business',
      },
      {
        en: 'Interactive client portal preview',
        fr: 'Aperçu portail client interactif',
        es: 'Vista previa interactiva del portal cliente',
      },
      {
        en: 'No credit card required',
        fr: 'Aucune carte bancaire requise',
        es: 'Sin tarjeta de crédito',
      },
    ],
    cta: { en: 'Start Free', fr: 'Commencer gratuitement', es: 'Empezar gratis' },
  },
  {
    id: 'growth',
    name: { en: 'Growth', fr: 'Growth', es: 'Growth' },
    audience: {
      en: 'Our most popular local growth plan',
      fr: 'Notre formule locale la plus choisie',
      es: 'El plan favorito para crecer en local',
    },
    monthly: 169,
    quarterly: 417,
    annual: 1524,
    locations: '1–3',
    keywords: '75',
    audits: 'Unlimited',
    aiCredits: '2,000',
    highlight: true,
    features: [
      {
        en: 'GMB profile creation',
        fr: 'Création de fiche GMB',
        es: 'Creación de ficha GMB',
        info: {
          en: 'Guided creation and verification setup for a new Google Business Profile tailored to your local category.',
          fr: 'Création guidée et préparation de la validation de votre nouvelle fiche Google Business selon votre activité locale.',
          es: 'Creación guiada y configuración de verificación para tu nueva ficha de Google Business según tu sector.',
        },
      },
      {
        en: '116-factor audit & weekly fixes',
        fr: 'Audit 116 facteurs & correctifs hebdo',
        es: 'Auditoría de 116 factores y mejoras semanales',
        info: {
          en: 'Automated weekly checks covering categories, hours, attributes, media, NAP consistency, and local ranking signals.',
          fr: 'Vérifications hebdomadaires automatisées des catégories, horaires, attributs, médias, cohérence NAP et signaux locaux.',
          es: 'Revisiones semanales automáticas de categorías, horarios, atributos, fotos, coherencia NAP y señales locales.',
        },
      },
      {
        en: '49-point local geo-grid + custom radius',
        fr: 'Grille géographique locale 49 points + rayon personnalisé',
        es: 'Mapa geo-local de 49 puntos + radio personalizado',
        info: {
          en: 'Track your exact Google Maps position street by street across a 49-point grid with an adjustable distance radius.',
          fr: 'Suivez votre position exacte sur Google Maps rue par rue sur une grille de 49 points avec rayon réglable.',
          es: 'Controla tu posición exacta en Google Maps calle por calle en una cuadrícula de 49 puntos con radio ajustable.',
        },
      },
      {
        en: 'GMB profile optimization',
        fr: 'Optimisation complète de la fiche GMB',
        es: 'Optimización completa de la ficha GMB',
        info: {
          en: 'Structured optimization of your description, services, primary/secondary categories, Q&A, and booking links.',
          fr: 'Optimisation structurée de la description, des services, des catégories, des questions/réponses et des liens.',
          es: 'Optimización estructurada de tu descripción, servicios, categorías, preguntas frecuentes y enlaces de reserva.',
        },
      },
      {
        en: '5-star review requests (SMS/email) — 300/mo',
        fr: 'Demandes d’avis 5 étoiles (SMS/e-mail) — 300/mois',
        es: 'Solicitudes de reseñas 5 estrellas (SMS/email) — 300/mes',
        info: {
          en: 'Automated polite invitations sent via SMS or email right after a visit or job to grow your Google rating steadily.',
          fr: 'Invitations automatiques envoyées par SMS ou e-mail après chaque intervention pour booster votre note Google.',
          es: 'Invitaciones automáticas enviadas por SMS o email tras cada servicio para aumentar tu valoración en Google.',
        },
      },
      {
        en: 'Past-customer review reactivation (SMS/email) — 300/mo',
        fr: 'Relance avis anciens clients (SMS/e-mail) — 300/mois',
        es: 'Reactivación de reseñas clientes previos (SMS/email) — 300/mes',
        info: {
          en: 'Re-engage your existing customer list in smooth batches to turn past satisfied visits into fresh Google reviews.',
          fr: 'Relancez progressivement vos anciens clients satisfaits pour transformer vos visites passées en nouveaux avis.',
          es: 'Reactiva tu lista de clientes anteriores en lotes graduales para conseguir nuevas reseñas recientes.',
        },
      },
      {
        en: 'Missed-call SMS recovery & alerts',
        fr: 'Rappel SMS sur appel manqué & alertes',
        es: 'SMS por llamada perdida y alertas',
        info: {
          en: 'Instantly texts back missed callers so urgent local leads stay engaged instead of calling a competitor.',
          fr: 'Envoie instantanément un SMS aux appelants manqués afin de retenir vos prospects avant qu’ils n’appellent un concurrent.',
          es: 'Envía un SMS al instante cuando pierdes una llamada para no perder clientes frente a la competencia.',
        },
      },
      {
        en: 'Google Posts: generation, scheduling & auto-publishing — 3/week',
        fr: 'Google Posts : génération, planification & publication auto — 3/semaine',
        es: 'Google Posts: creación, programación y publicación auto — 3/semana',
        info: {
          en: 'AI-drafted local updates, offers, and service posts scheduled and published automatically 3 times per week.',
          fr: 'Publications locales, offres et actualités rédigées, planifiées et publiées automatiquement 3 fois par semaine.',
          es: 'Publicaciones locales y ofertas creadas, programadas y publicadas automáticamente 3 veces por semana.',
        },
      },
      {
        en: 'Google Photos updates: photos & video clips — 3/week',
        fr: 'Google Photos : ajout de photos & clips vidéo — 3/semaine',
        es: 'Google Photos: añade fotos y clips de vídeo — 3/semana',
        info: {
          en: 'Keep your Google Maps gallery fresh with regular photo and short video uploads (3 per week) to lift trust and clicks.',
          fr: 'Maintenez votre galerie Google Maps active avec 3 ajouts de photos ou courtes vidéos par semaine pour rassurer vos clients.',
          es: 'Mantén tu galería de Google Maps activa con 3 fotos o vídeos cortos por semana para generar más confianza.',
        },
      },
      {
        en: 'Review replies: drafted in your tone, auto-send',
        fr: 'Réponses aux avis : rédigées à votre ton, envoi automatique',
        es: 'Respuestas a reseñas: tu tono, envío automático',
        info: {
          en: 'Personalized replies crafted in your brand voice with optional automatic sending for new Google reviews.',
          fr: 'Réponses personnalisées adaptées au ton de votre entreprise avec option d’envoi automatique pour chaque nouvel avis.',
          es: 'Respuestas personalizadas con el tono de tu negocio y envío automático opcional para cada nueva reseña.',
        },
      },
      {
        en: 'AI visibility: ChatGPT, Claude, Perplexity & Gemini',
        fr: 'Visibilité IA : ChatGPT, Claude, Perplexity & Gemini',
        es: 'Visibilidad IA: ChatGPT, Claude, Perplexity y Gemini',
        info: {
          en: 'Monitor whether AI assistants recommend your business when local customers ask for your services.',
          fr: 'Suivez la présence de votre entreprise dans les recommandations de ChatGPT, Claude, Perplexity et Gemini.',
          es: 'Comprueba si los asistentes de IA recomiendan tu negocio cuando los clientes buscan tus servicios.',
        },
      },
      {
        en: 'Google Maps & Google Search ranking tracking',
        fr: 'Suivi des positions Google Maps & Recherche Google',
        es: 'Seguimiento en Google Maps y Búsqueda de Google',
        info: {
          en: 'Track your target local keywords across both Google Maps local packs and organic Google Search results.',
          fr: 'Suivez l’évolution de vos mots-clés locaux à la fois sur Google Maps et dans les résultats de recherche Google.',
          es: 'Sigue la evolución de tus palabras clave locales en Google Maps y en los resultados de búsqueda.',
        },
      },
      {
        en: 'Live performance statistics',
        fr: 'Statistiques de performance en direct',
        es: 'Estadísticas de rendimiento en vivo',
        info: {
          en: 'Unified metrics for profile views, calls, direction requests, website clicks, and review growth.',
          fr: 'Tableau de bord clair des vues de fiche, appels, demandes d’itinéraire, clics vers le site et croissance des avis.',
          es: 'Métricas claras de visualizaciones, llamadas, solicitudes de cómo llegar, clics y evolución de reseñas.',
        },
      },
      {
        en: 'Competitor activity tracking',
        fr: 'Suivi en direct des actions concurrentes',
        es: 'Seguimiento de actividad de competidores',
        info: {
          en: 'Monitor nearby competitors’ review velocity, category changes, and local ranking shifts side by side.',
          fr: 'Observez le rythme d’avis, les catégories et l’évolution de vos principaux concurrents locaux.',
          es: 'Supervisa el ritmo de reseñas, categorías y movimientos de ranking de tus competidores cercanos.',
        },
      },
      {
        en: 'Review response support',
        fr: 'Accompagnement réponses aux avis',
        es: 'Soporte para respuestas a reseñas',
        info: {
          en: 'Guidance and ready-to-use templates for handling delicate feedback and keeping a professional reputation.',
          fr: 'Conseils et modèles prêts à l’emploi pour gérer les avis délicats et préserver votre réputation.',
          es: 'Guías y plantillas listas para gestionar reseñas delicadas y cuidar tu reputación local.',
        },
      },
      {
        en: 'Add or remove locations anytime',
        fr: 'Ajouter ou retirer des fiches à tout moment',
        es: 'Añade o retira ubicaciones cuando quieras',
        info: {
          en: 'Scale your plan flexibly as you open or pause business locations with no long-term lock-in.',
          fr: 'Ajustez librement le nombre de fiches actives selon l’évolution de votre activité, sans engagement figé.',
          es: 'Ajusta el número de ubicaciones activas según tus necesidades y sin permanencia rígida.',
        },
      },
      {
        en: 'Cancel anytime',
        fr: 'Résiliation à tout moment',
        es: 'Cancela en cualquier momento',
        info: {
          en: 'Pause or cancel your subscription prior to the next renewal cycle directly from your workspace.',
          fr: 'Suspendez ou résiliez votre abonnement avant le prochain renouvellement directement depuis votre espace.',
          es: 'Pausa o cancela tu suscripción antes del siguiente ciclo de renovación desde tu panel.',
        },
      },
      {
        en: '24/7 GMB profile protection & WhatsApp alerts',
        fr: 'Protection fiche GMB 24/7 & alertes WhatsApp',
        es: 'Protección ficha GMB 24/7 y alertas WhatsApp',
        info: {
          en: 'Continuous monitoring that alerts you via WhatsApp if unauthorized edits affect your hours, phone, or address.',
          fr: 'Surveillance continue avec alerte WhatsApp immédiate en cas de modification suspecte de vos horaires, téléphone ou adresse.',
          es: 'Monitorización continua con alertas por WhatsApp ante cambios no autorizados en horarios, teléfono o dirección.',
        },
      },
      {
        en: 'Affiliate & referral program info',
        fr: 'Infos programme affiliation & parrainage',
        es: 'Info programa de afiliados y referidos',
        info: {
          en: 'Access partner guidelines and shareable referral links directly from your account dashboard.',
          fr: 'Accédez aux conditions partenaires et à vos liens de parrainage directement depuis votre tableau de bord.',
          es: 'Accede a las condiciones de afiliación y tus enlaces de recomendación desde tu cuenta.',
        },
      },
      {
        en: 'Local citations management',
        fr: 'Gestion des citations locales',
        es: 'Gestión de citaciones locales',
        info: {
          en: 'Track and keep your business name, address, and phone consistent across key local directories.',
          fr: 'Suivez et maintenez la cohérence de votre nom, adresse et téléphone sur les annuaires locaux clés.',
          es: 'Controla y mantén coherentes tu nombre, dirección y teléfono en los directorios locales clave.',
        },
      },
      {
        en: 'Report manager',
        fr: 'Gestionnaire de rapports',
        es: 'Gestor de informes',
        info: {
          en: 'Generate clear, shareable monthly progress reports for your team or stakeholders.',
          fr: 'Générez des rapports mensuels clairs et partageables pour suivre vos progrès.',
          es: 'Genera informes mensuales claros y compartibles para tu equipo o clientes.',
        },
      },
      {
        en: 'Review manager',
        fr: 'Gestionnaire des avis',
        es: 'Gestor de reseñas',
        info: {
          en: 'Centralized inbox to read, filter, reply to, and showcase all your customer reviews in one place.',
          fr: 'Boîte centralisée pour lire, filtrer, répondre et valoriser tous vos avis clients au même endroit.',
          es: 'Bandeja centralizada para leer, filtrar, responder y destacar todas tus reseñas en un solo lugar.',
        },
      },
      {
        en: '120 directory boosts after 12 months',
        fr: '120 boosts annuaires après 12 mois',
        es: '120 impulsos en directorios a los 12 meses',
      },
    ],
    cta: { en: 'Choose Growth', fr: 'Choisir Growth', es: 'Elegir Growth' },
  },
  {
    id: 'pro',
    name: { en: 'Pro', fr: 'Pro', es: 'Pro' },
    audience: {
      en: 'For agencies & multi-location brands',
      fr: 'Pour agences & réseaux multi-sites',
      es: 'Para agencias y marcas multi-sede',
    },
    monthly: 237,
    quarterly: 597,
    annual: 2268,
    locations: '5+',
    keywords: '250+',
    audits: 'Unlimited',
    aiCredits: '10,000',
    features: [
      {
        en: 'Everything included in Growth',
        fr: 'Tout ce qui est inclus dans « Growth »',
        es: 'Todo lo incluido en Growth',
        info: {
          en: 'Includes every Google Business Profile, review automation, geo-grid, AI visibility, and 24/7 protection feature from Growth.',
          fr: 'Inclut toutes les fonctionnalités fiche Google, avis automatisés, grille géo-locale, visibilité IA et protection 24/7 de l’offre Growth.',
          es: 'Incluye todas las funciones de perfil Google, reseñas automáticas, mapa geo, visibilidad IA y protección 24/7 del plan Growth.',
        },
      },
      {
        en: 'Websites',
        fr: 'Sites web',
        es: 'Sitios web',
        info: {
          en: 'Launch a fast, SEO/GEO/AEO-ready local business website connected directly to your reviews and quote forms.',
          fr: 'Lancez un site web local rapide, prêt pour SEO/GEO/AEO et relié directement à vos avis et formulaires devis.',
          es: 'Lanza una web local rápida, lista para SEO/GEO/AEO y conectada a tus reseñas y presupuestos.',
        },
      },
      {
        en: 'Schema markup generator',
        fr: 'Générateur de balises Schema',
        es: 'Generador de etiquetas Schema',
        info: {
          en: 'Build valid JSON-LD structured data for LocalBusiness, Services, and Reviews to help Google and AI understand your business.',
          fr: 'Créez des données structurées JSON-LD (LocalBusiness, Services, Avis) pour Google et les moteurs IA.',
          es: 'Genera datos estructurados JSON-LD válidos para que Google e IA entiendan mejor tu negocio.',
        },
      },
      {
        en: 'Website review widgets',
        fr: 'Widgets d’avis pour sites web',
        es: 'Widgets de reseñas para sitios web',
        info: {
          en: 'Embed live Google 5-star review carousels and trust badges directly on your website pages.',
          fr: 'Intégrez facilement des carrousels d’avis Google 5 étoiles et badges de confiance sur votre site.',
          es: 'Inserta carruseles de reseñas 5 estrellas e insignias de confianza directamente en tu web.',
        },
      },
      {
        en: 'Review-to-social publishing',
        fr: 'Publication d’avis sur les réseaux sociaux',
        es: 'Publicación de reseñas en redes sociales',
        info: {
          en: 'Automatically transform your best 5-star reviews into polished branded visuals ready for social sharing.',
          fr: 'Transformez automatiquement vos meilleurs avis 5 étoiles en visuels prêts à publier sur vos réseaux.',
          es: 'Convierte automáticamente tus mejores reseñas en imágenes listas para compartir en redes sociales.',
        },
      },
      {
        en: 'CRM & tools',
        fr: 'CRM et outils',
        es: 'CRM y herramientas',
        info: {
          en: 'Centralized local CRM with caller lookup, lead pipeline, maps routing, card scanner, and review workflows.',
          fr: 'CRM local complet avec fiches appelants, suivi des leads, itinéraires Maps, scanner de cartes et relances avis.',
          es: 'CRM local centralizado con registro de llamadas, embudo de clientes, mapas, escáner y reseñas.',
        },
      },
      {
        en: 'Smart tasks',
        fr: 'Tâches intelligentes',
        es: 'Tareas inteligentes',
        info: {
          en: 'Prioritized weekly action checklists that show the highest-impact steps to improve local visibility.',
          fr: 'Listes d’actions hebdomadaires priorisées indiquant les tâches ayant le plus fort impact sur votre visibilité locale.',
          es: 'Listas semanales priorizadas con las acciones de mayor impacto para tu visibilidad local.',
        },
      },
      {
        en: 'Automatic directory submissions',
        fr: 'Inscription automatique dans les annuaires',
        es: 'Inscripción automática en directorios',
        info: {
          en: 'LocalBoost progressively boosts your presence across top local directories (20 at 1 month, 45 at 3 months, 120 at 12 months), with regular updates and checks to strengthen your Google Maps and AI visibility.',
          fr: 'LocalBoost augmente progressivement votre présence sur les meilleurs annuaires locaux (20 à 1 mois, 45 à 3 mois, 120 à 12 mois), avec des mises à jour et des vérifications régulières pour renforcer votre visibilité sur Google Maps et les IA.',
          es: 'LocalBoost impulsa progresivamente tu presencia en los mejores directorios locales (20 al 1.er mes, 45 a los 3 meses, 120 a los 12 meses), con actualizaciones y comprobaciones periódicas para reforzar tu visibilidad en Google Maps e IA.',
        },
      },
      {
        en: 'Ongoing annual verification checks',
        fr: 'Vérifications continues sur une base annuelle',
        es: 'Verificaciones continuas anuales',
        info: {
          en: 'LocalBoost compares your phone number and address against published directory records and flags discrepancies.',
          fr: 'LocalBoost compare votre numéro de téléphone et votre adresse avec les informations enregistrées sur les annuaires et signale tout écart.',
          es: 'LocalBoost compara tu número de teléfono y dirección con los datos publicados en directorios y avisa de discrepancias.',
        },
      },
      {
        en: 'AI voice receptionist & call summaries',
        fr: 'Accueil vocal par IA et résumés d’appels',
        es: 'Recepción de voz por IA y resúmenes de llamadas',
        info: {
          en: 'Natural 24/7 multilingual AI voice greeting that answers callers, captures details, and delivers instant call summaries.',
          fr: 'Accueil vocal IA multilingue disponible 24/7 pour répondre aux appelants, noter les demandes et envoyer des résumés d’appels instantanés.',
          es: 'Recepción telefónica IA multilingüe 24/7 que atiende llamadas, recoge datos y genera resúmenes instantáneos.',
        },
      },
    ],
    cta: { en: 'Choose Pro', fr: 'Choisir Pro', es: 'Elegir Pro' },
  },
];

export interface WebsitePlan {
  id: string;
  name: LocalizedText;
  tagline: LocalizedText;
  pages: LocalizedText;
  monthly: number;
  buyout: number;
  savings: number;
  highlight?: boolean;
  features: LocalizedText[];
  cta: LocalizedText;
}

export const WEBSITE_PLANS: WebsitePlan[] = [
  {
    id: 'web-essential',
    name: { en: 'Essential', fr: 'Essentiel', es: 'Esencial' },
    pages: { en: '15-page conversion site', fr: 'Site conversion 15 pages', es: 'Web de 15 páginas' },
    tagline: {
      en: 'A $2,499+ website paid monthly with zero setup fee.',
      fr: 'Un site à 2 499 $+ payable au mois, 0 $ d’installation.',
      es: 'Una web de $2,499+ pagada al mes sin cuota de alta.',
    },
    monthly: 139,
    buyout: 2499,
    savings: 837,
    features: [
      { en: '15-page website built to convert visitors', fr: 'Site 15 pages pensé pour convertir', es: 'Web de 15 páginas hecha para convertir' },
      { en: 'Click-to-call, quote button & lead form', fr: 'Clic-appel, bouton devis & formulaire', es: 'Llamada directa, presupuesto y formulario' },
      { en: 'SEO, GEO & AEO foundations from day 1', fr: 'Bases SEO, GEO & AEO dès le 1er jour', es: 'Bases SEO, GEO y AEO desde el día 1' },
      { en: 'Hosting, SSL security & Search Console', fr: 'Hébergement, SSL & Search Console inclus', es: 'Hosting, SSL y Search Console incluidos' },
      { en: 'Unlimited revisions within 48 business hours', fr: 'Retouches illimitées sous 48h ouvrables', es: 'Cambios ilimitados en 48h laborables' },
      { en: 'Owned after 24 months (or buy outright)', fr: 'Acquis après 24 mois (ou achat unique)', es: 'Propiedad a los 24 meses (o compra)' },
    ],
    cta: { en: 'Choose Essential', fr: 'Choisir Essentiel', es: 'Elegir Esencial' },
  },
  {
    id: 'web-pro',
    name: { en: 'PRO SEO', fr: 'PRO SEO', es: 'PRO SEO' },
    pages: { en: '20-page SEO/GEO/AEO site', fr: 'Site SEO/GEO/AEO 20 pages', es: 'Web SEO/GEO/AEO 20 páginas' },
    tagline: {
      en: 'Our most popular 20-page site built to rank & book jobs.',
      fr: 'Notre site 20 pages le plus choisi pour dominer localement.',
      es: 'Nuestra web favorita de 20 páginas para posicionar y vender.',
    },
    monthly: 189,
    buyout: 3299,
    savings: 1237,
    highlight: true,
    features: [
      { en: 'Everything in Essential, plus:', fr: 'Tout ce qui est dans Essentiel, plus :', es: 'Todo lo de Esencial, más:' },
      { en: '20-page site for services & nearby cities', fr: '20 pages services & villes avoisinantes', es: '20 páginas de servicios y ciudades' },
      { en: 'CRM lead routing & automated SMS alerts', fr: 'Envoi direct CRM & alertes SMS leads', es: 'Leads al CRM y alertas SMS automáticas' },
      { en: 'AI Design Style Transfer & review widget', fr: 'AI Design Style Transfer & widget avis', es: 'AI Design Style Transfer y widget reseñas' },
      { en: 'Analytics dashboard & WhatsApp chat', fr: 'Tableau analytics & lien WhatsApp direct', es: 'Panel analítico y botón WhatsApp' },
      { en: 'Priority edits within 2 business days', fr: 'Modifications prioritaires sous 48h', es: 'Ediciones prioritarias en 2 días' },
    ],
    cta: { en: 'Choose PRO SEO', fr: 'Choisir PRO SEO', es: 'Elegir PRO SEO' },
  },
  {
    id: 'web-3d',
    name: { en: 'Signature 3D', fr: 'Signature 3D', es: 'Signature 3D' },
    pages: { en: '40-page multi-city & 3D site', fr: 'Site multi-villes & 3D 40 pages', es: 'Web multi-zona y 3D 40 páginas' },
    tagline: {
      en: 'A flagship $4,419+ multi-city website built to dominate.',
      fr: 'Un site vitrine 40 pages à 4 419 $+ avec 3D légère.',
      es: 'Una web insignia de 40 páginas lista para liderar tu zona.',
    },
    monthly: 249,
    buyout: 4419,
    savings: 1557,
    features: [
      { en: 'Everything in PRO SEO, plus:', fr: 'Tout ce qui est dans PRO SEO, plus :', es: 'Todo lo de PRO SEO, más:' },
      { en: '40 local service & city landing pages', fr: '40 pages locales services & villes', es: '40 páginas locales de servicios y zonas' },
      { en: 'Lightweight interactive 3D hero accents', fr: 'Effets 3D interactifs légers & rapides', es: 'Detalles 3D interactivos y ligeros' },
      { en: 'Keyword-targeted local copywriting', fr: 'Rédaction locale ciblée mots-clés', es: 'Redacción local enfocada en SEO' },
      { en: 'Full AI voice & CRM workflow integration', fr: 'Intégration complète IA vocale & CRM', es: 'Integración completa voz IA y CRM' },
      { en: 'Dedicated project manager & priority support', fr: 'Chef de projet dédié & support prioritaire', es: 'Gestor dedicado y soporte prioritario' },
    ],
    cta: { en: 'Choose Signature 3D', fr: 'Choisir Signature 3D', es: 'Elegir Signature 3D' },
  },
];

export interface SolutionItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  recommended: LocalizedText[];
  focusServices: ServiceId[];
}

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: 'home-services',
    title: { en: 'Plumbers & HVAC', fr: 'Plombiers & Chauffagistes', es: 'Fontanería y Climatización' },
    subtitle: { en: 'Emergency & scheduled home calls', fr: 'Dépannages & chantiers locaux', es: 'Urgencias y trabajos locales' },
    description: {
      en: 'Show up first when homeowners search nearby, catch every urgent ring with instant missed-call SMS, and turn completed visits into 5-star Google reviews.',
      fr: 'Apparaissez en tête sur Google Maps, récupérez les appels urgents par SMS automatique et transformez chaque intervention en avis 5 étoiles.',
      es: 'Aparece primero en Google Maps, recupera llamadas urgentes por SMS y convierte cada visita en reseñas 5 estrellas.',
    },
    recommended: [
      { en: 'Instant missed-call text-back while on site', fr: 'SMS automatique dès un appel manqué', es: 'SMS automático ante llamadas perdidas' },
      { en: 'Service-area geo-grid ranking tracking', fr: 'Suivi de positions rue par rue', es: 'Seguimiento de posiciones por zona' },
      { en: 'Simple mobile CRM & quote follow-ups', fr: 'CRM mobile & relances de devis', es: 'CRM móvil y seguimiento de presupuestos' },
    ],
    focusServices: ['local-seo-gmb', 'ai-communication', 'crm'],
  },
  {
    id: 'dental-health',
    title: { en: 'Dental & Medical Clinics', fr: 'Cabinets Dentaires & Santé', es: 'Clínicas Dentales y Salud' },
    subtitle: { en: 'Trust, reviews & bookings', fr: 'Confiance, avis & rendez-vous', es: 'Confianza, reseñas y citas' },
    description: {
      en: 'Make it effortless for new patients to find your clinic, verify strong reviews, and book consultations directly from Google Maps.',
      fr: 'Facilitez la découverte de votre cabinet, renforcez votre réputation et simplifiez la prise de rendez-vous en ligne.',
      es: 'Facilita que nuevos pacientes encuentren tu clínica, confíen en tus reseñas y reserven cita.',
    },
    recommended: [
      { en: 'Reception desk QR review stand', fr: 'Chevalet QR avis à l’accueil', es: 'Soporte QR de reseñas en recepción' },
      { en: 'Warm empathetic AI review replies', fr: 'Réponses empathiques aux avis patients', es: 'Respuestas amables a reseñas' },
      { en: 'Fast accessible clinic website', fr: 'Site web médical rapide et clair', es: 'Web clínica rápida y accesible' },
    ],
    focusServices: ['local-seo-gmb', 'websites', 'qr-codes'],
  },
  {
    id: 'restaurants',
    title: { en: 'Restaurants & Cafés', fr: 'Restaurants & Cafés', es: 'Restaurantes y Cafeterías' },
    subtitle: { en: 'Menus, foot traffic & ratings', fr: 'Menus QR, trafic & note Google', es: 'Menús QR, tráfico y reseñas' },
    description: {
      en: 'Keep menus always up to date with dynamic QR codes, share weekly photos on Google Maps, and capture diner reviews before guests leave the table.',
      fr: 'Gardez vos menus à jour par QR code dynamique, publiez des photos chaque semaine et récoltez des avis dès la fin du repas.',
      es: 'Mantén tu menú siempre al día con QR dinámicos y consigue reseñas antes de que los clientes salgan.',
    },
    recommended: [
      { en: 'Dynamic table QR menu & Wi-Fi codes', fr: 'QR codes dynamiques menu & Wi-Fi', es: 'QR dinámicos de menú y Wi-Fi' },
      { en: '5★ review to Instagram/Google post studio', fr: 'Transformation avis 5★ en visuel social', es: 'Convierte reseñas 5★ en posts' },
      { en: 'Consistent hours & Google Posts updates', fr: 'Horaires & posts Google toujours à jour', es: 'Horarios y publicaciones actualizadas' },
    ],
    focusServices: ['qr-codes', 'local-seo-gmb', 'vcard'],
  },
  {
    id: 'salons-beauty',
    title: { en: 'Salons & Barbershops', fr: 'Salons & Coiffure', es: 'Salones y Barberías' },
    subtitle: { en: 'Repeat visits & social proof', fr: 'Fidélisation & preuve sociale', es: 'Fidelización y prueba social' },
    description: {
      en: 'Turn happy chair visits into Instagram followers, Google reviews, and recurring appointments with zero extra admin.',
      fr: 'Transformez chaque passage en avis Google, abonnés Instagram et prochains rendez-vous sans effort.',
      es: 'Convierte cada visita en seguidores, reseñas de Google y nuevas citas sin esfuerzo.',
    },
    recommended: [
      { en: 'Mirror-side review & booking QR codes', fr: 'QR codes miroir avis & réservation', es: 'QR de reseñas y reservas' },
      { en: 'Automated review reminders', fr: 'Rappels automatiques d’avis', es: 'Recordatorios automáticos' },
      { en: 'Stylist digital vCards', fr: 'Cartes vCard digitales équipe', es: 'vCards digitales del equipo' },
    ],
    focusServices: ['qr-codes', 'vcard', 'local-seo-gmb'],
  },
  {
    id: 'electricians',
    title: { en: 'Electricians & Roofers', fr: 'Électriciens & Couvreurs', es: 'Electricistas y Reformas' },
    subtitle: { en: 'High-ticket local quotes', fr: 'Devis locaux à forte valeur', es: 'Presupuestos locales de alto valor' },
    description: {
      en: 'Capture high-intent project leads with a structured quote site, instant business card scanning, and steady quote follow-up reminders.',
      fr: 'Captez des chantiers qualifiés grâce à un site de devis, le scan de cartes de visite et des relances organisées.',
      es: 'Capta proyectos cualificados con una web de presupuestos, escáner de tarjetas y seguimiento organizado.',
    },
    recommended: [
      { en: 'One-click business card scanner to CRM', fr: 'Scan de cartes de visite vers CRM', es: 'Escáner de tarjetas al CRM' },
      { en: 'Conversion-focused quote website', fr: 'Site web axé demandes de devis', es: 'Web enfocada en presupuestos' },
      { en: 'Before/after Google Maps photo cadence', fr: 'Publication régulière de photos chantiers', es: 'Fotos antes/después en Google Maps' },
    ],
    focusServices: ['websites', 'card-scanner', 'crm'],
  },
  {
    id: 'auto-services',
    title: { en: 'Auto Repair & Detailing', fr: 'Garages & Auto', es: 'Talleres y Automoción' },
    subtitle: { en: 'Calls, quotes & repeat service', fr: 'Appels, devis & entretien', es: 'Llamadas, presupuestos y visitas' },
    description: {
      en: 'Stay visible for urgent repairs nearby, answer calls even when the bay is loud, and bring past drivers back with friendly campaigns.',
      fr: 'Restez visible pour les réparations urgentes, ne manquez aucun appel et relancez vos anciens clients.',
      es: 'Destaca para reparaciones cercanas, atiende llamadas siempre y reactiva clientes anteriores.',
    },
    recommended: [
      { en: 'AI voice call handling & summaries', fr: 'Accueil téléphonique IA & résumés', es: 'Atención de llamadas con IA' },
      { en: 'Past-customer review campaigns', fr: 'Campagnes avis anciens clients', es: 'Campañas de reseñas a clientes' },
      { en: 'Simple customer vehicle history CRM', fr: 'Suivi clients simple dans le CRM', es: 'CRM sencillo de clientes' },
    ],
    focusServices: ['ai-communication', 'local-seo-gmb', 'crm'],
  },
  {
    id: 'real-estate',
    title: { en: 'Real Estate & Advisors', fr: 'Immobilier & Conseillers', es: 'Inmobiliarias y Asesores' },
    subtitle: { en: 'Personal branding & vCards', fr: 'Image de marque & vCards', es: 'Marca personal y vCards' },
    description: {
      en: 'Share polished digital business cards at open houses, scan prospect cards on the go, and rank locally for neighborhood searches.',
      fr: 'Partagez des cartes vCard élégantes en visite, scannez vos contacts terrain et dominez les recherches de quartier.',
      es: 'Comparte vCards elegantes en visitas, escanea contactos y posiciona tu agencia localmente.',
    },
    recommended: [
      { en: 'Branded editorial digital vCards', fr: 'Cartes de visite digitales éditoriales', es: 'vCards digitales profesionales' },
      { en: 'Business card OCR straight to CRM', fr: 'OCR cartes de visite vers CRM', es: 'OCR de tarjetas hacia el CRM' },
      { en: 'Neighborhood SEO landing pages', fr: 'Pages SEO locales par quartier', es: 'Páginas SEO por barrio' },
    ],
    focusServices: ['vcard', 'card-scanner', 'websites'],
  },
  {
    id: 'agencies',
    title: { en: 'Local Agencies & Networks', fr: 'Agences & Réseaux Multi-Sites', es: 'Agencias y Redes Multi-Sede' },
    subtitle: { en: 'Scale across client locations', fr: 'Gérez plusieurs établissements', es: 'Gestiona múltiples clientes' },
    description: {
      en: 'Manage multiple business profiles, website templates, review streams, and client portals from one calm control center.',
      fr: 'Pilotez plusieurs fiches Google, sites web, flux d’avis et portails clients depuis une console unifiée.',
      es: 'Administra múltiples perfiles, webs, reseñas y portales de cliente desde un solo panel.',
    },
    recommended: [
      { en: 'Multi-location volume pricing', fr: 'Tarifs dégressifs multi-fiches', es: 'Descuentos por volumen multi-sede' },
      { en: 'Reusable AI website templates', fr: 'Modèles de sites web réutilizables', es: 'Plantillas web reutilizables' },
      { en: 'Client-friendly reporting portal', fr: 'Portail client simple et clair', es: 'Portal de resultados para clientes' },
    ],
    focusServices: ['local-seo-gmb', 'websites', 'crm'],
  },
];

export interface LegalDoc {
  title: LocalizedText;
  summary: LocalizedText;
  sections: Array<{ heading: LocalizedText; body: LocalizedText }>;
}

export const LEGAL_DOCS: Record<Exclude<LegalPageId, 'contact'>, LegalDoc> = {
  privacy: {
    title: { en: 'Privacy Policy', fr: 'Politique de confidentialité', es: 'Política de privacidad' },
    summary: {
      en: 'How LocalBoost handles local preview data, user preferences, and authentication.',
      fr: 'Comment LocalBoost traite vos données locales, préférences et connexions.',
      es: 'Cómo LocalBoost gestiona los datos de vista previa, preferencias y cuentas.',
    },
    sections: [
      {
        heading: { en: 'Data storage in preview mode', fr: 'Stockage en mode aperçu', es: 'Almacenamiento en vista previa' },
        body: {
          en: 'Workspace records created inside this preview environment (such as CRM contacts, QR codes, vCards, and drafts) are stored locally in your browser unless connected to a production database.',
          fr: 'Les données créées dans cet aperçu (contacts CRM, QR codes, vCards, brouillons) sont enregistrées localement dans votre navigateur.',
          es: 'Los datos creados en esta vista previa se guardan localmente en tu navegador.',
        },
      },
      {
        heading: { en: 'Account authentication', fr: 'Authentification', es: 'Autenticación' },
        body: {
          en: 'Local sign-in credentials are salted and hashed server-side using scrypt and protected with HTTP-only session cookies.',
          fr: 'Les identifiants locaux sont hachés côté serveur avec scrypt et protégés par cookie HTTP-only.',
          es: 'Las credenciales locales se protegen con hash scrypt y cookies HTTP-only.',
        },
      },
    ],
  },
  terms: {
    title: { en: 'Terms & Conditions', fr: 'Conditions générales', es: 'Términos y condiciones' },
    summary: {
      en: 'Usage terms for the LocalBoost platform and local preview tools.',
      fr: 'Conditions d’utilisation de la plateforme LocalBoost.',
      es: 'Condiciones de uso de la plataforma LocalBoost.',
    },
    sections: [
      {
        heading: { en: 'Preview environment', fr: 'Environnement de démonstration', es: 'Entorno de demostración' },
        body: {
          en: 'No real payments or live billing charges are executed in this preview deployment. Pricing tables are displayed for planning and comparison.',
          fr: 'Aucun paiement réel n’est effectué dans cet aperçu. Les tarifs sont affichés à titre informatif.',
          es: 'No se procesan pagos reales en este entorno de vista previa.',
        },
      },
    ],
  },
  cookies: {
    title: { en: 'Cookie Policy', fr: 'Politique de cookies', es: 'Política de cookies' },
    summary: {
      en: 'Only essential session, theme, and preference cookies or storage keys are used by default.',
      fr: 'Seuls les stockages essentiels de session, thème et langue sont utilisés par défaut.',
      es: 'Solo se utilizan cookies y almacenamiento esencial de sesión, tema e idioma.',
    },
    sections: [
      {
        heading: { en: 'Managing preferences', fr: 'Gestion des préférences', es: 'Gestión de preferencias' },
        body: {
          en: 'You can update or reset your cookie preferences anytime using the Cookie Preferences link in the footer.',
          fr: 'Vous pouvez modifier vos préférences à tout moment via le lien dédié en pied de page.',
          es: 'Puedes cambiar tus preferencias en cualquier momento desde el pie de página.',
        },
      },
    ],
  },
  gdpr: {
    title: { en: 'GDPR Compliance', fr: 'Conformité RGPD', es: 'Cumplimiento RGPD' },
    summary: {
      en: 'Respect for privacy-by-design, minimal data collection, and easy data clearing.',
      fr: 'Respect du principe de minimisation des données et maîtrise complète par l’utilisateur.',
      es: 'Respeto por la privacidad desde el diseño y control total de tus datos.',
    },
    sections: [
      {
        heading: { en: 'Your rights', fr: 'Vos droits', es: 'Tus derechos' },
        body: {
          en: 'You can inspect, export, or delete local workspace records at any time from your browser settings or CRM controls.',
          fr: 'Vous pouvez consulter, exporter ou effacer vos données locales à tout moment.',
          es: 'Puedes consultar, exportar o eliminar tus datos locales en cualquier momento.',
        },
      },
    ],
  },
  refunds: {
    title: { en: 'Refund Policy', fr: 'Politique de remboursement', es: 'Política de reembolsos' },
    summary: {
      en: 'Clear, no-surprise billing guidance for when live subscriptions are activated.',
      fr: 'Conditions transparentes pour les abonnements actifs.',
      es: 'Condiciones claras para suscripciones activas.',
    },
    sections: [
      {
        heading: { en: 'Flexible cancellation', fr: 'Résiliation flexible', es: 'Cancelación flexible' },
        body: {
          en: 'Subscriptions can be upgraded, downgraded, or canceled prior to the next renewal cycle. No live charges occur in preview mode.',
          fr: 'Les abonnements sont modifiables ou résiliables avant chaque renouvellement.',
          es: 'Las suscripciones pueden cancelarse antes de la próxima renovación.',
        },
      },
    ],
  },
  disclaimer: {
    title: { en: 'Disclaimer', fr: 'Avertissement', es: 'Aviso legal' },
    summary: {
      en: 'Ranking outcomes depend on local competition, business category, and consistency.',
      fr: 'Les résultats SEO locaux dépendent de votre marché et de votre régularité.',
      es: 'Los resultados locales dependen del sector, competencia y constancia.',
    },
    sections: [
      {
        heading: { en: 'Illustrative examples', fr: 'Exemples illustratifs', es: 'Ejemplos ilustrativos' },
        body: {
          en: 'Dashboard metrics, monthly trend previews, and scenario cards are illustrative examples to demonstrate platform workflows.',
          fr: 'Les métriques de démonstration et scénarios sont fournis à titre illustratif.',
          es: 'Las métricas de demostración se muestran con fines ilustrativos.',
        },
      },
    ],
  },
};
