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
    eyebrow: { en: '', fr: '', es: '' },
    headline: {
      en: 'Get Found First on Google Maps & Turn Searches Into Booked Jobs.',
      fr: 'Soyez premier sur Google Maps et transformez vos recherches en clients.',
      es: 'Aparece primero en Google Maps y convierte búsquedas en clientes.',
    },
    subheadline: {
      en: 'LocalBoost brings together managed Google Business Profile optimization, automated 5-star reviews, conversion websites, AI voice reception, CRM & tools, QR codes, and digital vCards.',
      fr: 'LocalBoost réunit l’optimisation Google Business Profile, l’automatisation des avis 5 étoiles, les sites web orientés conversion, l’IA vocale, le CRM & outils, les QR codes et les vCards.',
      es: 'LocalBoost reúne optimización de Google Business Profile, reseñas 5 estrellas automáticas, sitios web, IA de voz, CRM y herramientas, códigos QR y vCards.',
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
          en: 'Street-by-street visibility tracking across your service area.',
          fr: 'Suivi de visibilité rue par rue dans votre zone locale.',
          es: 'Visibilidad calle por calle en tu zona de servicio.',
        },
      },
      {
        value: '24/7',
        label: { en: 'Profile protection & AI', fr: 'Protection fiche & IA', es: 'Protección perfil e IA' },
        detail: {
          en: 'Alerts for unauthorized edits, missed-call SMS, and AI visibility.',
          fr: 'Alertes sur modifications suspectes, SMS appel manqué et suivi IA.',
          es: 'Alertas por cambios no autorizados, SMS automático e IA.',
        },
      },
    ],
  },
  home: {
    servicesSub: {
      en: 'Every service runs inside one workspace — start with what you need and expand anytime.',
      fr: 'Chaque service fonctionne dans un espace unique — commencez par l’essentiel et ajoutez des modules à tout moment.',
      es: 'Cada servicio funciona en un único panel — empieza por lo esencial y amplía cuando quieras.',
    },
    openService: { en: 'Explore service', fr: 'Découvrir le service', es: 'Descubrir servicio' },
    flywheelTitle: {
      en: 'How LocalBoost turns visibility into booked jobs',
      fr: 'Comment LocalBoost transforme votre visibilité en clients',
      es: 'Cómo LocalBoost convierte visibilidad en clientes',
    },
    flywheelSub: {
      en: 'Three simple levers working together every week.',
      fr: 'Trois leviers simples qui travaillent ensemble chaque semaine.',
      es: 'Tres palancas simples que trabajan juntas cada semana.',
    },
    pillars: [
      {
        num: '01',
        title: { en: 'Be found first', fr: 'Être trouvé en premier', es: 'Aparece primero' },
        desc: {
          en: 'Fix your Google Business Profile, track a 49-point geo-grid, and stay consistent across local directories.',
          fr: 'Optimisez votre fiche Google, suivez votre grille 49 points et restez cohérent sur les annuaires locaux.',
          es: 'Optimiza tu ficha Google, sigue el mapa de 49 puntos y mantén coherencia en directorios.',
        },
      },
      {
        num: '02',
        title: { en: 'Win trust faster', fr: 'Gagner la confiance vite', es: 'Gana confianza rápido' },
        desc: {
          en: 'Collect fresh 5-star reviews by SMS, email, and QR codes, and answer every customer in your brand tone.',
          fr: 'Collectez des avis 5 étoiles par SMS, e-mail et QR code et répondez vite à chaque client.',
          es: 'Consigue reseñas 5 estrellas por SMS, email y QR y responde con el tono de tu negocio.',
        },
      },
      {
        num: '03',
        title: { en: 'Convert every lead', fr: 'Convertir chaque appel', es: 'Convierte cada contacto' },
        desc: {
          en: 'Catch missed calls with instant SMS, greet callers 24/7 with AI voice, and track quotes in one calm CRM.',
          fr: 'Récupérez les appels manqués par SMS, accueillez 24/7 avec l’IA vocale et suivez vos devis dans un CRM simple.',
          es: 'Recupera llamadas perdidas por SMS, atiende 24/7 con voz IA y gestiona tus presupuestos en un CRM claro.',
        },
      },
    ],
    managedSeoBanner: {
      en: 'Everything your local business needs to manage, optimize, and grow on Google Maps and AI search.',
      fr: 'Tout ce dont votre entreprise locale a besoin pour gérer, optimiser et développer sa visibilité sur Google Maps et les IA.',
      es: 'Todo lo que tu negocio local necesita para gestionar, optimizar y crecer en Google Maps y búsqueda IA.',
    },
    managedSeoTabs: [
      { id: 'manage' as const, label: { en: 'Manage', fr: 'Gérer', es: 'Gestionar' } },
      { id: 'optimize' as const, label: { en: 'Optimize', fr: 'Optimiser', es: 'Optimizar' } },
      { id: 'grow' as const, label: { en: 'Grow', fr: 'Développer', es: 'Crecer' } },
    ],
    roiSub: {
      en: 'Estimate the annual impact of capturing just a few extra local jobs per month.',
      fr: 'Estimez l’impact annuel de quelques clients locaux supplémentaires chaque mois.',
      es: 'Estima el impacto anual de captar algunos clientes locales extra cada mes.',
    },
    testimonialsDisclaimer: {
      en: 'Illustrative scenarios showing how local businesses apply these workflows.',
      fr: 'Scénarios illustratifs présentant l’usage concret de ces outils.',
      es: 'Escenarios ilustrativos de cómo los negocios locales aplican estos flujos.',
    },
    testimonials: [
      {
        quote: {
          en: 'Automated SMS review invites right after each service call turned quiet weeks into steady 5-star feedback.',
          fr: 'Les demandes d’avis par SMS juste après chaque intervention ont rendu notre flux d’avis 5 étoiles régulier.',
          es: 'Las invitaciones SMS tras cada servicio convirtieron semanas tranquilas en reseñas 5 estrellas constantes.',
        },
        author: { en: 'Martin Plumbing', fr: 'Plomberie Martin', es: 'Fontanería Martín' },
        meta: { en: 'Home Services · Illustrative', fr: 'Artisanat · Illustratif', es: 'Servicios · Ilustrativo' },
      },
      {
        quote: {
          en: 'Instant missed-call text-back kept urgent patients engaged while our front desk was busy on another line.',
          fr: 'Le rappel SMS immédiat sur appel manqué a permis de garder les demandes urgentes lorsque le standard était occupé.',
          es: 'El SMS inmediato ante llamadas perdidas mantuvo a los pacientes interesados cuando la recepción estaba ocupada.',
        },
        author: { en: 'ClearSmile Dental', fr: 'Cabinet ClearSmile', es: 'Clínica ClearSmile' },
        meta: { en: 'Dental Clinic · Illustrative', fr: 'Santé · Illustratif', es: 'Salud · Ilustrativo' },
      },
      {
        quote: {
          en: 'Dynamic QR menus and table review stands saved reprinting costs and lifted our local visibility across the neighborhood.',
          fr: 'Les menus QR dynamiques et chevalets d’avis ont évité les réimpressions et renforcé notre visibilité locale.',
          es: 'Los menús QR dinámicos y soportes de reseña ahorraron reimpresiones y mejoraron nuestra visibilidad local.',
        },
        author: { en: 'Bistro du Port', fr: 'Bistro du Port', es: 'Bistro del Puerto' },
        meta: { en: 'Restaurant · Illustrative', fr: 'Restauration · Illustratif', es: 'Restaurante · Ilustrativo' },
      },
    ],
    faqs: [
      {
        q: { en: 'What plans are available?', fr: 'Quels forfaits sont proposés ?', es: '¿Qué planes están disponibles?' },
        a: {
          en: 'We offer three clear plans: Free, Growth (with full Google Business Profile optimization, geo-grid, reviews & protection), and Pro (adding Websites, Schema, widgets, CRM & tools, directory automation, and AI voice).',
          fr: 'Nous proposons trois formules claires : Gratuit, Growth (optimisation complète Google Business, grille géo-locale, avis et protection 24/7) et Pro (Sites web, Schema, widgets, CRM et outils, annuaires automatiques et accueil vocal IA).',
          es: 'Ofrecemos tres planes claros: Gratis, Growth (optimización completa de Google Business, mapa geo, reseñas y protección 24/7) y Pro (Sitios web, Schema, widgets, CRM y herramientas, directorios automáticos y voz IA).',
        },
      },
      {
        q: { en: 'Can I cancel or change my plan anytime?', fr: 'Puis-je changer ou résilier à tout moment ?', es: '¿Puedo cambiar o cancelar cuando quiera?' },
        a: {
          en: 'Yes. You can add or remove locations and cancel before the next billing renewal with zero lock-in.',
          fr: 'Oui. Vous pouvez ajouter ou retirer des fiches et résilier avant le prochain renouvellement, sans engagement.',
          es: 'Sí. Puedes añadir o quitar ubicaciones y cancelar antes de la próxima renovación sin permanencia.',
        },
      },
      {
        q: { en: 'Are the QR code and vCard tools really free?', fr: 'Les outils QR code et vCard sont-ils vraiment gratuits ?', es: '¿Las herramientas QR y vCard son realmente gratis?' },
        a: {
          en: 'Yes. Our Free plan includes dynamic QR codes, digital vCards, 8 local business utilities, and an initial Google Business Profile audit with no credit card required.',
          fr: 'Oui. L’offre Gratuite inclut les codes QR dynamiques, la vCard digitale, 8 outils gratuits et un audit initial Google Business sans carte bancaire.',
          es: 'Sí. El plan Gratis incluye códigos QR dinámicos, vCard digital, 8 herramientas gratuitas y una auditoría inicial sin tarjeta.',
        },
      },
      {
        q: { en: 'How do automatic directory submissions work?', fr: 'Comment fonctionne l’inscription automatique dans les annuaires ?', es: '¿Cómo funciona la inscripción automática en directorios?' },
        a: {
          en: 'LocalBoost progressively boosts your presence across top local directories (20 at 1 month, 45 at 3 months, 120 at 12 months), with regular updates and verification checks.',
          fr: 'LocalBoost renforce progressivement votre présence sur les meilleurs annuaires locaux (20 à 1 mois, 45 à 3 mois, 120 à 12 mois) avec mises à jour et vérifications régulières.',
          es: 'LocalBoost impulsa tu presencia en los mejores directorios locales (20 al mes 1, 45 a los 3 meses, 120 a los 12 meses) con actualizaciones y revisiones regulares.',
        },
      },
    ],
    finalCtaSub: {
      en: 'Start with our free local tools or pick Growth or Pro to put your Google Maps visibility on autopilot.',
      fr: 'Démarrez avec nos outils gratuits ou choisissez Growth ou Pro pour automatiser votre visibilité Google Maps.',
      es: 'Empieza con nuestras herramientas gratuitas o elige Growth o Pro para automatizar tu visibilidad en Google Maps.',
    },
    finalCtaBtn: { en: 'Create free account', fr: 'Créer un compte gratuit', es: 'Crear cuenta gratis' },
  },
  footer: {
    desc: {
      en: 'All-in-one local SEO, reviews, conversion websites, AI voice reception, and CRM tools for local businesses.',
      fr: 'La suite tout-en-un de SEO local, avis Google, sites web, accueil vocal IA et CRM pour entreprises locales.',
      es: 'La suite todo en uno de SEO local, reseñas, sitios web, voz IA y CRM para negocios locales.',
    },
    colServices: { en: 'Services', fr: 'Services', es: 'Servicios' },
    colPlatform: { en: 'Platform', fr: 'Plateforme', es: 'Plataforma' },
    colLegal: { en: 'Legal', fr: 'Légal', es: 'Legal' },
    cookiePrefs: { en: 'Cookie Preferences', fr: 'Préférences cookies', es: 'Preferencias de cookies' },
    rights: { en: 'All rights reserved.', fr: 'Tous droits réservés.', es: 'Todos los derechos reservados.' },
    demoFooter: {
      en: 'Local preview environment — no real billing occurs.',
      fr: 'Environnement d’aperçu local — aucun paiement réel.',
      es: 'Entorno de vista previa local — sin cobros reales.',
    },
  },
};
