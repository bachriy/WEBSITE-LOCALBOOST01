import type { Lang, LocalizedText } from '../types/site';

export function t(value: LocalizedText, lang: Lang): string {
  return value[lang] || value.en;
}

export const UI_COPY = {
  nav: {
    services: { en: 'Services', fr: 'Services', es: 'Servicios' },
    features: { en: 'Features', fr: 'Fonctionnalités', es: 'Funciones' },
    solutions: { en: 'Solutions', fr: 'Solutions', es: 'Soluciones' },
    pricing: { en: 'Pricing', fr: 'Tarifs', es: 'Precios' },
    tools: { en: 'Free Tools', fr: 'Outils gratuits', es: 'Herramientas' },
    blog: { en: 'Blog', fr: 'Blog', es: 'Blog' },
    darkMode: { en: 'Dark mode', fr: 'Mode sombre', es: 'Modo oscuro' },
    lightMode: { en: 'Light mode', fr: 'Mode clair', es: 'Modo claro' },
  },
  hero: {
    ratingBadge: { en: '4.9 / 5 Local Growth Suite', fr: '4.9 / 5 Suite Croissance Locale', es: '4.9 / 5 Suite de Crecimiento Local' },
    ratingBadgeAria: { en: 'Rated 4.9 out of 5', fr: 'Noté 4,9 sur 5', es: 'Valorado 4.9 de 5' },
    eyebrow: {
      en: 'Local SEO · Google Maps · Reviews · AI Voice · CRM',
      fr: 'SEO Local · Google Maps · Avis · IA Vocale · CRM',
      es: 'SEO Local · Google Maps · Reseñas · IA de Voz · CRM',
    },
    headline: {
      en: 'Get Found First on Google Maps & Turn Searches Into Booked Jobs.',
      fr: 'Soyez premier sur Google Maps et transformez vos recherches en clients.',
      es: 'Aparece primero en Google Maps y convierte búsquedas en clientes.',
    },
    subheadline: {
      en: 'LocalBoost brings together managed Google Business Profile optimization, automated 5-star reviews, conversion websites, AI voice reception, field CRM, QR codes, and digital vCards.',
      fr: 'LocalBoost réunit l’optimisation Google Business Profile, l’automatisation des avis 5 étoiles, les sites web orientés conversion, l’IA vocale, le CRM, les QR codes et les vCards.',
      es: 'LocalBoost reúne optimización de Google Business Profile, reseñas 5 estrellas automáticas, sitios web, IA de voz, CRM, códigos QR y vCards.',
    },
    searchPlaceholder: {
      en: 'Enter your business name & city (e.g. Martin Plumbing Austin)',
      fr: 'Nom de votre établissement & ville (ex. Plomberie Martin Lyon)',
      es: 'Nombre de tu negocio y ciudad (ej. Fontanería Martín Madrid)',
    },
    searchCta: { en: 'Free Audit', fr: 'Audit gratuit', es: 'Auditoría gratis' },
    secondaryCta: { en: 'Explore all features', fr: 'Voir toutes les fonctionnalités', es: 'Explorar funciones' },
    demoNote: {
      en: 'No credit card required · Try live local SEO, QR code & vCard tools free.',
      fr: 'Aucune carte requise · Testez gratuitement les outils SEO, QR et vCard.',
      es: 'Sin tarjeta de crédito · Prueba gratis las herramientas SEO, QR y vCard.',
    },
    proofLabels: [
      {
        value: '116',
        label: { en: 'Local ranking checks', fr: 'Facteurs locaux audités', es: 'Factores locales auditados' },
        detail: {
          en: 'Across Google Maps, categories, NAP, reviews, and citations.',
          fr: 'Google Maps, catégories, NAP, avis et annuaires locaux.',
          es: 'Google Maps, categorías, NAP, reseñas y directorios.',
        },
      },
      {
        value: '49',
        label: { en: 'Geo-grid scan points', fr: 'Points de grille géo-locale', es: 'Puntos de escaneo geo' },
        detail: {
          en: 'See street-by-street visibility around every service area.',
          fr: 'Visualisez votre visibilité rue par rue autour de votre zone.',
          es: 'Visualiza tu visibilidad calle por calle en tu zona.',
        },
      },
      {
        value: '24/7',
        label: { en: 'AI call & SMS coverage', fr: 'Couverture appels & SMS IA', es: 'Cobertura llamadas y SMS IA' },
        detail: {
          en: 'Recover missed calls instantly with warm automated text replies.',
          fr: 'Récupérez chaque appel manqué instantanément par SMS.',
          es: 'Recupera llamadas perdidas al instante por SMS.',
        },
      },
      {
        value: '3×',
        label: { en: 'Faster review momentum', fr: 'Collecte d’avis accélérée', es: 'Más reseñas en menos tiempo' },
        detail: {
          en: 'One-tap Google review links via SMS, WhatsApp, email, and QR stands.',
          fr: 'Liens d’avis Google en 1 clic par SMS, WhatsApp, email et QR.',
          es: 'Enlaces de reseñas en 1 clic por SMS, WhatsApp, email y QR.',
        },
      },
    ],
  },
  home: {
    flywheelTitle: {
      en: 'Three pillars that compound your local revenue',
      fr: 'Trois piliers qui accélèrent votre chiffre d’affaires local',
      es: 'Tres pilares que multiplican tus ingresos locales',
    },
    flywheelSub: {
      en: 'Rank higher on Google Maps, build unbeatable social proof, and convert every call and visit into a booked customer.',
      fr: 'Grimpez sur Google Maps, bâtissez une réputation solide et convertissez chaque appel en intervention confirmée.',
      es: 'Posiciónate en Google Maps, refuerza tu reputación y convierte cada llamada en un trabajo reservado.',
    },
    pillars: [
      {
        num: '01',
        title: { en: 'Get Found', fr: 'Soyez visible', es: 'Hazte visible' },
        desc: {
          en: 'Appear in the Google Map Pack for high-intent local searches with optimized categories, posts, and local citations.',
          fr: 'Apparaissez dans le pack local Google grâce à des catégories, posts et citations optimisés.',
          es: 'Aparece en el Map Pack de Google con categorías, publicaciones y citas locales optimizadas.',
        },
        metric: { en: 'Map Pack + AI Search', fr: 'Map Pack + Recherche IA', es: 'Map Pack + Búsqueda IA' },
      },
      {
        num: '02',
        title: { en: 'Build Trust', fr: 'Inspirez confiance', es: 'Genera confianza' },
        desc: {
          en: 'Automate polite review invites via SMS, WhatsApp, and QR codes, and answer every customer review quickly.',
          fr: 'Automatisez vos demandes d’avis par SMS, WhatsApp et QR code, et répondez rapidement à chaque retour.',
          es: 'Automatiza solicitudes de reseñas por SMS, WhatsApp y QR, y responde rápido a cada opinión.',
        },
        metric: { en: 'Automated 5★ Reviews', fr: 'Avis 5★ automatisés', es: 'Reseñas 5★ automáticas' },
      },
      {
        num: '03',
        title: { en: 'Win Bookings', fr: 'Convertissez', es: 'Cierra reservas' },
        desc: {
          en: 'Capture missed calls with instant SMS, launch conversion-ready sites, and follow up quotes in one calm CRM.',
          fr: 'Récupérez les appels manqués par SMS, déployez un site performant et suivez vos devis depuis un CRM simple.',
          es: 'Recupera llamadas perdidas por SMS, lanza una web rápida y sigue presupuestos en un CRM sencillo.',
        },
        metric: { en: 'Calls, Quotes & CRM', fr: 'Appels, Devis & CRM', es: 'Llamadas, Presupuestos y CRM' },
      },
    ],
    managedSeoBanner: {
      en: 'Managed Google Business Profile & Local SEO',
      fr: 'Gestion Google Business Profile & SEO Local',
      es: 'Gestión de Google Business Profile y SEO Local',
    },
    managedSeoTabs: [
      { id: 'manage', label: { en: 'Manage', fr: 'Gérer', es: 'Gestionar' } },
      { id: 'optimize', label: { en: 'Optimize', fr: 'Optimiser', es: 'Optimizar' } },
      { id: 'grow', label: { en: 'Grow', fr: 'Développer', es: 'Crecer' } },
    ],
    servicesSub: {
      en: 'Every service integrates seamlessly inside one shared workspace — start with what you need and add more anytime.',
      fr: 'Chaque service fonctionne dans un espace unique — commencez par l’essentiel et ajoutez des modules à tout moment.',
      es: 'Cada servicio se integra en un mismo panel — empieza con lo esencial y añade módulos cuando quieras.',
    },
    openService: { en: 'Explore service', fr: 'Découvrir le service', es: 'Explorar servicio' },
    roiSub: {
      en: 'Estimate how even a modest boost in local calls and reviews impacts your annual revenue.',
      fr: 'Estimez l’impact de quelques nouveaux appels et clients locaux par mois sur votre chiffre d’affaires.',
      es: 'Calcula cómo unos pocos clientes locales extra al mes impactan tu facturación anual.',
    },
    testimonialsDisclaimer: {
      en: 'Illustrative scenarios showing typical local-business workflows powered by LocalBoost.',
      fr: 'Scénarios illustratifs montrant des cas d’usage typiques accompagnés par LocalBoost.',
      es: 'Escenarios ilustrativos de flujos habituales para negocios locales con LocalBoost.',
    },
    testimonials: [
      {
        quote: {
          en: 'Our missed-call text-back recovered five urgent plumbing calls in the first week while our team was on site.',
          fr: 'Le SMS automatique sur appel manqué a sauvé cinq demandes urgentes dès la première semaine pendant nos chantiers.',
          es: 'El SMS automático ante llamadas perdidas recuperó cinco urgencias la primera semana mientras estábamos en obra.',
        },
        author: { en: 'Local Plumbing Team', fr: 'Équipe Plomberie Locale', es: 'Equipo de Fontanería Local' },
        meta: { en: 'Home Services · Illustrative Scenario', fr: 'Services à domicile · Scénario illustratif', es: 'Servicios del hogar · Escenario ilustrativo' },
      },
      {
        quote: {
          en: 'Putting our LocalBoost QR review stand at reception turned happy visits into steady Google feedback every week.',
          fr: 'Le chevalet QR avis à l’accueil a transformé nos clients satisfaits en un flux régulier d’avis Google chaque semaine.',
          es: 'Colocar el soporte QR de reseñas en recepción convirtió las visitas en valoraciones constantes en Google.',
        },
        author: { en: 'Neighborhood Dental Clinic', fr: 'Cabinet Dentaire de Quartier', es: 'Clínica Dental Local' },
        meta: { en: 'Healthcare · Illustrative Scenario', fr: 'Santé · Scénario illustratif', es: 'Salud · Escenario ilustrativo' },
      },
      {
        quote: {
          en: 'Managing Google Posts, customer cards, quotes, and reviews from one screen saved hours of weekly admin.',
          fr: 'Piloter les posts Google, fiches clients, devis et avis depuis un seul écran nous fait gagner des heures chaque semaine.',
          es: 'Gestionar posts de Google, clientes, presupuestos y reseñas en una sola pantalla nos ahorra horas cada semana.',
        },
        author: { en: 'Multi-Crew HVAC Specialist', fr: 'Spécialiste CVC Multi-Équipes', es: 'Especialista en Climatización' },
        meta: { en: 'HVAC & Trades · Illustrative Scenario', fr: 'Climatisation · Scénario illustratif', es: 'Climatización · Escenario ilustrativo' },
      },
    ],
    faqs: [
      {
        q: {
          en: 'Do I need technical skills to use LocalBoost?',
          fr: 'Faut-il des compétences techniques pour utiliser LocalBoost ?',
          es: '¿Necesito conocimientos técnicos para usar LocalBoost?',
        },
        a: {
          en: 'No. Every tool is guided and built for busy local business owners, with clear checklists and one-click sharing.',
          fr: 'Non. Chaque outil est pensé pour les artisans et commerçants avec des checklists simples et des actions en un clic.',
          es: 'No. Cada herramienta está pensada para negocios locales con guías sencillas y acciones en un clic.',
        },
      },
      {
        q: {
          en: 'Can I start for free without a credit card?',
          fr: 'Puis-je démarrer gratuitement sans carte bancaire ?',
          es: '¿Puedo empezar gratis sin tarjeta de crédito?',
        },
        a: {
          en: 'Yes. Create a free account and use the local SEO checklist, QR code studio, vCard builder, and preview workspace immediately.',
          fr: 'Oui. Créez un compte gratuit pour utiliser les outils SEO, QR codes, vCards et l’espace aperçu immédiatement.',
          es: 'Sí. Crea una cuenta gratuita para usar las herramientas SEO, códigos QR, vCards y la vista previa.',
        },
      },
      {
        q: {
          en: 'Does LocalBoost support multiple languages?',
          fr: 'LocalBoost est-il disponible en plusieurs langues ?',
          es: '¿LocalBoost está disponible en varios idiomas?',
        },
        a: {
          en: 'Yes. The entire interface, client portal, websites, QR landing previews, and review tools support English, French, and Spanish.',
          fr: 'Oui. Toute l’interface, le portail client, les sites et les outils d’avis fonctionnent en français, anglais et espagnol.',
          es: 'Sí. Toda la interfaz, el portal cliente, las webs y herramientas están disponibles en español, inglés y francés.',
        },
      },
      {
        q: {
          en: 'Can I switch plans or add more locations later?',
          fr: 'Puis-je changer de formule ou ajouter des fiches plus tard ?',
          es: '¿Puedo cambiar de plan o añadir más sedes después?',
        },
        a: {
          en: 'Yes. Plans scale smoothly with multi-location volume discounts whenever you open new locations or add service teams.',
          fr: 'Oui. Les forfaits évoluent avec des remises multi-établissements dès que vous ajoutez de nouvelles zones ou équipes.',
          es: 'Sí. Los planes escalan con descuentos por volumen cuando añades nuevas ubicaciones o equipos.',
        },
      },
    ],
    finalCtaSub: {
      en: 'Launch your local visibility stack in minutes — start free and upgrade only when you are ready.',
      fr: 'Lancez votre présence locale en quelques minutes — démarrez gratuitement et évoluez à votre rythme.',
      es: 'Activa tu visibilidad local en minutos — empieza gratis y mejora cuando lo necesites.',
    },
    finalCtaBtn: { en: 'Start Free Account', fr: 'Créer un compte gratuit', es: 'Crear cuenta gratis' },
  },
  footer: {
    desc: {
      en: 'The all-in-one local SEO, reputation, website, AI voice, CRM, QR code, and digital vCard platform for local service businesses.',
      fr: 'La plateforme complète de SEO local, e-réputation, sites web, IA vocale, CRM, QR codes et vCards pour les professionnels locaux.',
      es: 'La plataforma integral de SEO local, reputación, webs, IA de voz, CRM, códigos QR y vCards para negocios locales.',
    },
    colServices: { en: 'Services', fr: 'Services', es: 'Servicios' },
    colPlatform: { en: 'Platform', fr: 'Plateforme', es: 'Plataforma' },
    colLegal: { en: 'Legal & Support', fr: 'Légal & Support', es: 'Legal y Soporte' },
    cookiePrefs: { en: 'Cookie Preferences', fr: 'Préférences cookies', es: 'Preferencias de cookies' },
    rights: { en: 'All rights reserved.', fr: 'Tous droits réservés.', es: 'Todos los derechos reservados.' },
    demoFooter: {
      en: 'Local preview environment — live billing disabled.',
      fr: 'Environnement d’aperçu local — facturation désactivée.',
      es: 'Entorno de vista previa local — facturación desactivada.',
    },
  },
} as const;
