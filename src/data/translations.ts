import type { Lang } from '../types/site';

export const UI_COPY = {
  nav: {
    services: { en: 'Services', fr: 'Services', es: 'Servicios' },
    features: { en: 'Features', fr: 'Fonctionnalités', es: 'Funciones' },
    solutions: { en: 'Solutions', fr: 'Solutions', es: 'Soluciones' },
    pricing: { en: 'Pricing', fr: 'Tarifs', es: 'Precios' },
    tools: { en: 'Free Tools', fr: 'Outils gratuits', es: 'Herramientas' },
    blog: { en: 'Blog', fr: 'Blog', es: 'Blog' },
    login: { en: 'Login', fr: 'Connexion', es: 'Iniciar sesión' },
    startFree: { en: 'Start Free', fr: 'Essai gratuit', es: 'Empezar gratis' },
    allServices: { en: 'Explore all 4 services', fr: 'Découvrir les 4 services', es: 'Ver los 4 servicios' },
    demoPreview: { en: 'Preview App', fr: 'Aperçu App', es: 'Vista previa App' },
    darkMode: { en: 'Black screen', fr: 'Écran noir', es: 'Pantalla negra' },
    lightMode: { en: 'Light mode', fr: 'Mode clair', es: 'Modo claro' },
  },
  hero: {
    eyebrow: {
      en: '',
      fr: '',
      es: '',
    },
    ratingBadge: {
      en: '4.9 out of 5',
      fr: '4,9 sur 5',
      es: '4,9 de 5',
    },
    ratingBadgeAria: {
      en: 'Rated 4.9 out of 5 stars',
      fr: 'Noté 4,9 sur 5 étoiles',
      es: 'Valorado 4,9 de 5 estrellas',
    },
    headline: {
      en: 'Dominate Local Search. Get Found Everywhere.',
      fr: 'Dominez la recherche locale. Soyez trouvé partout.',
      es: 'Domina la búsqueda local. Aparece en todas partes.',
    },
    subheadline: {
      en: 'Built for home services and local businesses. Quickly boost your visibility on Google Maps, Google Search, ChatGPT, Claude, Perplexity, and Gemini, automate 5-star reviews, launch high-converting websites, answer missed calls with AI, and run your CRM from one calm workspace.',
      fr: 'Conçu pour les entreprises de services à domicile et commerces locaux. Améliorer rapidement votre visibilité dans Google Maps, Google Search, ChatGPT, Claude, Perplexity et Gemini, automatisez vos avis 5 étoiles, lancez un site orienté devis et réservations, gérez vos appels par IA et pilotez votre CRM depuis une seule plateforme.',
      es: 'Diseñado para servicios a domicilio y negocios locales. Mejora rápidamente tu visibilidad en Google Maps, Google Search, ChatGPT, Claude, Perplexity y Gemini, automatiza reseñas de 5 estrellas, lanza webs que convierten, atiende llamadas con IA y gestiona tu CRM desde una sola plataforma.',
    },
    searchPlaceholder: {
      en: 'Enter your business name or Google Maps URL...',
      fr: 'Nom de votre établissement ou lien Google Maps...',
      es: 'Nombre de tu negocio o enlace de Google Maps...',
    },
    searchCta: {
      en: 'Run Free Scan',
      fr: 'Analyser gratuitement',
      es: 'Analizar gratis',
    },
    secondaryCta: {
      en: 'Explore Features',
      fr: 'Voir les fonctionnalités',
      es: 'Explorar funciones',
    },
    demoNote: {
      en: 'Interactive preview uses demonstration data until your accounts are connected.',
      fr: 'Aperçu interactif basé sur des données de démonstration avant connexion de vos comptes.',
      es: 'Vista previa interactiva con datos de demostración antes de conectar tus cuentas.',
    },
    proofLabels: [
      {
        value: '10,983',
        label: {
          en: 'Locations modeled (demo)',
          fr: 'Établissements modélisés (démo)',
          es: 'Ubicaciones modelo (demo)',
        },
        detail: {
          en: 'Simulated multi-city sample shown before live accounts connect',
          fr: 'Jeu d’exemple multi-villes affiché avant connexion de vos comptes',
          es: 'Muestra simulada multiciudad antes de conectar cuentas reales',
        },
      },
      {
        value: '116',
        label: {
          en: 'Local SEO audit factors',
          fr: 'Facteurs d’audit SEO local',
          es: 'Factores de auditoría SEO',
        },
        detail: {
          en: 'Profile info, categories, hours, photos, reviews & local citations',
          fr: 'Fiche, catégories, horaires, photos, avis et citations locales',
          es: 'Perfil, categorías, horarios, fotos, reseñas y citas locales',
        },
      },
      {
        value: '4',
        label: {
          en: 'AI search engines tracked',
          fr: 'Moteurs IA suivis',
          es: 'Motores IA monitorizados',
        },
        detail: {
          en: 'Brand visibility checks across ChatGPT, Claude, Perplexity & Gemini',
          fr: 'Présence vérifiée sur ChatGPT, Claude, Perplexity et Gemini',
          es: 'Visibilidad en ChatGPT, Claude, Perplexity y Gemini',
        },
      },
      {
        value: '48h',
        label: {
          en: 'Website revision SLA',
          fr: 'Délai de retouche site web',
          es: 'Plazo de revisión web',
        },
        detail: {
          en: 'Committed turnaround for edits and updates on managed sites',
          fr: 'Délai garanti pour les mises à jour sur les sites clients gérés',
          es: 'Plazo garantizado para cambios y mejoras en sitios gestionados',
        },
      },
    ],
  },
  home: {
    managedSeoBanner: {
      en: 'Entrust your local SEO to our dedicated team, who handle everything to manage, optimize, and grow your visibility on Google and attract more customers.',
      fr: 'Confiez votre SEO local à notre équipe spécialisée, qui prend tout en charge pour gérer, optimiser et développer votre visibilité sur Google et attirer davantage de clients.',
      es: 'Confía tu SEO local a nuestro equipo especializado, que se encarga de todo para gestionar, optimizar y hacer crecer tu visibilidad en Google y atraer más clientes.',
    },
    managedSeoTabs: [
      { id: 'manage' as const, label: { en: 'Manage', fr: 'Gérez', es: 'Gestiona' } },
      { id: 'optimize' as const, label: { en: 'Optimize', fr: 'Optimisez', es: 'Optimiza' } },
      { id: 'grow' as const, label: { en: 'Grow', fr: 'Développez', es: 'Haz crecer' } },
    ],
    flywheelKicker: { en: '', fr: '', es: '' },
    flywheelTitle: {
      en: 'When someone needs your service, Google checks three things.',
      fr: 'Quand un client cherche vos services, Google vérifie trois choses.',
      es: 'Cuando alguien busca tu servicio, Google comprueba tres cosas.',
    },
    flywheelSub: {
      en: 'Win one and results stall. Run all three together — visibility, reviews, and conversion — and every booked client feeds the next.',
      fr: 'N’en corriger qu’une laisse le téléphone silencieux. Faites tourner les trois ensemble : visibilité, confiance et conversion.',
      es: 'Arreglar solo una frena los resultados. Activa las tres juntas: visibilidad, confianza y conversión.',
    },
    pillars: [
      {
        num: '01',
        title: { en: 'Get Found', fr: 'Être trouvé', es: 'Ser encontrado' },
        desc: {
          en: 'Your Google Business Profile rebuilt and managed weekly — posts, fresh photos, categories, services, and geo-grid rank tracking.',
          fr: 'Votre fiche Google optimisée en profondeur et animée chaque semaine : posts, photos, catégories, services et carte de classement.',
          es: 'Tu perfil de Google reconstruido y gestionado cada semana: publicaciones, fotos, categorías, servicios y mapa de rankings.',
        },
      },
      {
        num: '02',
        title: { en: 'Get Trusted', fr: 'Obtenir la confiance', es: 'Generar confianza' },
        desc: {
          en: 'Automated 5-star review collection, personalized image requests, AI replies in your tone, negative review handling, and social sharing.',
          fr: 'Collecte automatisée d’avis 5 étoiles, demandes visuelles personnalisées, réponses IA naturelles et partage sur vos réseaux.',
          es: 'Recopilación automática de reseñas 5 estrellas, solicitudes visuales personalizadas, respuestas IA y difusión social.',
        },
      },
      {
        num: '03',
        title: { en: 'Get Booked', fr: 'Convertir en réservations', es: 'Convertir en reservas' },
        desc: {
          en: 'High-converting PRO & 3D websites paired with AI voice answering, missed-call text back, and a unified local CRM.',
          fr: 'Sites PRO & 3D pensés pour la prise de rendez-vous, IA vocale, rappel SMS d’appel manqué et CRM centralisé.',
          es: 'Webs PRO y 3D creadas para reservar, IA de voz, SMS por llamada perdida y CRM unificado.',
        },
      },
    ],
    servicesTitle: {
      en: 'Seven dedicated services built for home services & local pros',
      fr: 'Sept services dédiés aux services à domicile et pros locaux',
      es: 'Siete servicios dedicados a servicios del hogar y locales',
    },
    servicesSub: {
      en: 'Designed for home services (HVAC, plumbing, electrical, roofing, cleaning, landscaping), salons, barbers, clinics, restaurants, agencies, and multi-location brands. Open any service for its full specification.',
      fr: 'Conçus pour les entreprises de services à domicile (plomberie, climatisation, électricité, toiture, nettoyage, jardinage), salons, barbiers, cliniques, restaurants, agences et marques multi-sites.',
      es: 'Diseñados para servicios a domicilio (fontanería, climatización, electricidad, limpieza, jardinería), barberías, peluquerías, clínicas, restaurantes y agencias.',
    },
    openService: { en: 'View Service Page', fr: 'Voir la page service', es: 'Ver página del servicio' },
    audienceTitle: {
      en: 'Ready for every business competing to be chosen nearby',
      fr: 'Pensé pour chaque activité qui veut être choisie localement',
      es: 'Pensado para cada negocio que quiere destacar en su zona',
    },
    audienceSub: {
      en: 'Single storefront, growing agency, or multi-branch network — LocalBoost adapts cleanly to your daily workflow.',
      fr: 'Commerce indépendant, agence multi-clients ou réseau d’enseignes : LocalBoost s’ajuste à votre rythme et à vos objectifs.',
      es: 'Comercio independiente, agencia o red de sucursales: LocalBoost se adapta a tu forma de trabajar cada día.',
    },
    audiences: [
      {
        title: { en: 'Home Services & Local Businesses', fr: 'Services à domicile & commerces', es: 'Servicios del hogar y locales' },
        desc: {
          en: 'HVAC, plumbing, electrical, roofing, cleaning, landscaping, barbers, salons, and clinics. See if homeowners and nearby buyers find you first on Google Maps and AI answers.',
          fr: 'Plomberie, chauffage/clim, électricité, toiture, ménage, jardinage, salons, barbiers et cliniques. Vérifiez si les clients proches vous trouvent en premier sur Google Maps et les IA.',
          es: 'Fontanería, climatización, electricidad, techos, limpieza, jardinería, salones y clínicas. Comprueba si te encuentran primero en Google Maps e IA.',
        },
        points: [
          { en: 'Simple weekly visibility summary', fr: 'Synthèse hebdomadaire claire', es: 'Resumen semanal claro' },
          { en: 'Missed-call SMS & review automation', fr: 'SMS appel manqué et avis auto', es: 'SMS llamada perdida y reseñas' },
          { en: 'No technical setup required', fr: 'Aucune compétence technique requise', es: 'Sin configuración técnica' },
        ],
      },
      {
        title: { en: 'SEO & Marketing Agencies', fr: 'Agences SEO & marketing', es: 'Agencias SEO y marketing' },
        desc: {
          en: 'Manage dozens of client locations from a single console with white-label audit reports, rank grids, and prospecting tools.',
          fr: 'Pilotez des dizaines de fiches clients depuis une seule console avec audits en marque blanche et outil de prospection.',
          es: 'Gestiona decenas de clientes desde un panel con informes en marca blanca, mapas de ranking y prospección.',
        },
        points: [
          { en: '116-factor client audit generator', fr: 'Générateur d’audit 116 facteurs', es: 'Auditoría de 116 factores' },
          { en: 'Shareable competitor benchmarks', fr: 'Benchmarks concurrentiels partageables', es: 'Comparativas compartibles' },
          { en: 'Volume-tiered per-location pricing', fr: 'Tarifs dégressifs par établissement', es: 'Precios por volumen' },
        ],
      },
      {
        title: { en: 'Multi-Location Brands', fr: 'Marques multi-sites', es: 'Marcas multiubicación' },
        desc: {
          en: 'Standardize Google Business Profiles, brand tone, reviews, QR stands, and local landing pages across every neighborhood.',
          fr: 'Harmonisez vos fiches Google, avis, codes QR, réponses IA et pages locales sur l’ensemble de votre réseau.',
          es: 'Estandariza perfiles de Google, reseñas, códigos QR y páginas locales en todas tus sucursales.',
        },
        points: [
          { en: 'Centralized multi-pin ranking map', fr: 'Carte multi-points centralisée', es: 'Mapa multipunto centralizado' },
          { en: 'Unified CRM & call tracking routing', fr: 'CRM et suivi d’appels unifiés', es: 'CRM y seguimiento unificados' },
          { en: 'Role-ready admin & client access', fr: 'Accès admin et client structurés', es: 'Accesos admin y cliente' },
        ],
      },
    ],
    roiTitle: {
      en: 'What would two extra local clients per month mean for you?',
      fr: 'Que vous apporteraient deux nouveaux clients par mois ?',
      es: '¿Qué significarían dos clientes nuevos al mes para ti?',
    },
    roiSub: {
      en: 'Calculations run locally in your browser to compare owned local rankings against temporary paid ads.',
      fr: 'Ce simulateur fonctionne dans votre navigateur pour comparer un référencement durable aux publicités temporaires.',
      es: 'Cálculos locales en tu navegador para comparar posicionamiento propio frente a anuncios temporales.',
    },
    howTitle: { en: 'How LocalBoost works', fr: 'Comment fonctionne LocalBoost', es: 'Cómo funciona LocalBoost' },
    howSteps: [
      {
        step: '01',
        title: { en: 'Create your account', fr: 'Créez votre compte', es: 'Crea tu cuenta' },
        desc: {
          en: 'Choose a single service or the complete Local Authority System. No long-term lock-in.',
          fr: 'Choisissez un service ciblé ou le système complet. Sans engagement longue durée.',
          es: 'Elige un servicio o el sistema completo. Sin permanencia.',
        },
      },
      {
        step: '02',
        title: { en: 'Connect your business', fr: 'Ajoutez votre établissement', es: 'Añade tu negocio' },
        desc: {
          en: 'Link your Google Business Profile, phone routing, and brand assets in under ten minutes.',
          fr: 'Connectez votre fiche Google, vos numéros et votre identité en moins de dix minutes.',
          es: 'Conecta tu perfil de Google, líneas y marca en menos de diez minutos.',
        },
      },
      {
        step: '03',
        title: { en: 'Select local keywords', fr: 'Choisissez vos mots-clés', es: 'Elige palabras clave' },
        desc: {
          en: 'Pick the services and neighborhoods where customers search for your trade every day.',
          fr: 'Définissez les prestations et quartiers sur lesquels vous voulez arriver dans le top 3.',
          es: 'Selecciona los servicios y barrios donde tus clientes te buscan cada día.',
        },
      },
      {
        step: '04',
        title: { en: 'Track & book more clients', fr: 'Mesurez et convertissez', es: 'Mide y convierte' },
        desc: {
          en: 'Follow rankings, automate reviews, respond to calls and DMs, and receive clear weekly reports.',
          fr: 'Suivez vos positions, collectez des avis, répondez aux appels et suivez vos rapports clairs.',
          es: 'Sigue tus rankings, automatiza reseñas, responde llamadas y revisa informes semanales.',
        },
      },
    ],
    testimonialsTitle: {
      en: 'Illustrative customer outcomes',
      fr: 'Scénarios d’impact illustratifs',
      es: 'Escenarios ilustrativos de impacto',
    },
    testimonialsDisclaimer: {
      en: 'Demonstration examples only — no real customer identities or verified ratings are fabricated prior to launch.',
      fr: 'Exemples de démonstration uniquement — aucun avis réel ni identité client n’est inventé avant le lancement.',
      es: 'Solo ejemplos de demostración — no se inventan identidades ni valoraciones reales antes del lanzamiento.',
    },
    testimonials: [
      {
        quote: {
          en: 'Moving our neighborhood visibility from position #9 into the top 3 doubled inbound haircut bookings without increasing ad spend.',
          fr: 'Passer de la 9e place au top 3 sur notre quartier a doublé les prises de rendez-vous sans augmenter notre budget publicitaire.',
          es: 'Pasar del puesto #9 al top 3 en nuestro barrio duplicó las reservas sin subir el gasto en anuncios.',
        },
        author: { en: 'Demo Profile — Salon Owner', fr: 'Profil démo — Gérant de salon', es: 'Perfil demo — Propietario de salón' },
        meta: { en: 'Scenario: Local Barber Studio', fr: 'Scénario : Salon Barbier Local', es: 'Escenario: Barbería Local' },
      },
      {
        quote: {
          en: 'Missed-call text back recovered inquiries received while our team was with clients, turning voicemail into same-day quotes.',
          fr: 'Le rappel SMS automatique après appel manqué a récupéré les demandes pendant nos prestations en salon.',
          es: 'El SMS tras llamada perdida recuperó consultas mientras el equipo atendía clientes en el local.',
        },
        author: { en: 'Demo Profile — Service Manager', fr: 'Profil démo — Responsable de service', es: 'Perfil demo — Gerente de servicio' },
        meta: { en: 'Scenario: Home Services Team', fr: 'Scénario : Équipe Artisanat', es: 'Escenario: Servicios del Hogar' },
      },
      {
        quote: {
          en: 'Our consultants generate a 116-factor local audit in minutes and share a clear priority roadmap during every discovery call.',
          fr: 'Nos consultants génèrent un audit 116 facteurs en quelques minutes et présentent un plan priorisé clair en rendez-vous.',
          es: 'Nuestros consultores generan auditorías de 116 factores en minutos y presentan prioridades claras.',
        },
        author: { en: 'Demo Profile — Agency Director', fr: 'Profil démo — Directeur d’agence', es: 'Perfil demo — Director de agencia' },
        meta: { en: 'Scenario: Local SEO Agency', fr: 'Scénario : Agence SEO Locale', es: 'Escenario: Agencia SEO Local' },
      },
    ],
    faqTitle: { en: 'Frequently asked questions', fr: 'Questions fréquentes', es: 'Preguntas frecuentes' },
    faqs: [
      {
        q: {
          en: 'Do I own my Google Business Profile and website?',
          fr: 'Est-ce que je reste propriétaire de ma fiche Google et de mon site ?',
          es: '¿Sigo siendo propietario de mi perfil de Google y mi web?',
        },
        a: {
          en: 'Yes. Your Google Business Profile always stays under your ownership and access control. Website ownership terms are clearly stated on our monthly and buyout options.',
          fr: 'Oui. Votre fiche Google Business Profile reste toujours votre propriété exclusive. Les conditions de propriété du site sont transparentes selon la formule choisie.',
          es: 'Sí. Tu perfil de Google Business siempre sigue bajo tu propiedad. Las condiciones de la web se detallan claramente en cada plan.',
        },
      },
      {
        q: {
          en: 'Is LocalBoost compatible with future WordPress and API integrations?',
          fr: 'LocalBoost est-il prêt pour les intégrations API et extensions futures ?',
          es: '¿Está LocalBoost preparado para futuras integraciones API?',
        },
        a: {
          en: 'Yes. The platform separates public marketing pages from operational integrations, keeping API keys strictly server-side for Google Business Profile, Maps, Search Console, OpenAI, Gemini, and Stripe.',
          fr: 'Oui. L’architecture sépare clairement le site vitrine, l’application opérationnelle et les intégrations API sécurisées côté serveur (Google, IA, Stripe).',
          es: 'Sí. La arquitectura separa las páginas públicas, la app operativa y las integraciones API seguras en servidor (Google, IA, Stripe).',
        },
      },
      {
        q: {
          en: 'Are live integrations already connected in this preview?',
          fr: 'Les intégrations externes sont-elles déjà connectées dans cet aperçu ?',
          es: '¿Están conectadas las integraciones externas en esta vista previa?',
        },
        a: {
          en: 'No. External integrations (Google Maps API, GBP API, ChatGPT/Claude/Perplexity/Gemini checks, SMS/Voice, and Stripe billing) require your authorized API credentials before activation. All sample dashboards in this preview are clearly labeled as demonstration data.',
          fr: 'Non. Les intégrations externes (Google Maps, GBP, vérifications IA, SMS/Voix, Stripe) nécessitent vos clés API autorisées. Toutes les données affichées dans cet aperçu sont clairement signalées comme démonstration.',
          es: 'No. Las integraciones externas (Google Maps, GBP, IA, SMS/Voz, Stripe) requieren tus credenciales autorizadas. Los datos mostrados aquí están etiquetados como demostración.',
        },
      },
      {
        q: {
          en: 'Can I start with one service and expand later?',
          fr: 'Puis-je commencer par un seul service puis évoluer ?',
          es: '¿Puedo empezar con un servicio y ampliar después?',
        },
        a: {
          en: 'Yes. Activate Local SEO & Reviews, a PRO Website, AI Call Management, CRM, Card Scanner, or QR Codes individually, or combine them under one unified plan.',
          fr: 'Oui. Activez le SEO local & avis, un site PRO, l’IA vocale, le CRM, le scanner de cartes ou les codes QR individuellement ou dans une offre globale.',
          es: 'Sí. Activa SEO local, web PRO, IA de voz, CRM, escáner de tarjetas o códigos QR por separado o en un solo plan.',
        },
      },
      {
        q: {
          en: 'Which languages are supported?',
          fr: 'Quelles langues sont prises en charge ?',
          es: '¿Qué idiomas están soportados?',
        },
        a: {
          en: 'English is the default language, with complete French and Spanish switching across navigation, services, pricing, tools, resources, and legal pages.',
          fr: 'L’anglais est la langue par défaut, avec bascule complète en français et en espagnol sur tout le site, les services, les tarifs, les outils et les pages légales.',
          es: 'El inglés es el idioma predeterminado, con cambio completo a francés y español en toda la plataforma.',
        },
      },
    ],
    finalCtaTitle: {
      en: 'Ready to grow your local visibility?',
      fr: 'Prêt à développer votre visibilité locale ?',
      es: '¿Listo para aumentar tu visibilidad local?',
    },
    finalCtaSub: {
      en: 'Start with a free local visibility preview or explore the interactive application workspace.',
      fr: 'Lancez un premier diagnostic gratuit ou explorez l’aperçu de la plateforme applicative.',
      es: 'Empieza con una vista previa gratuita o explora el panel interactivo de la aplicación.',
    },
    finalCtaBtn: {
      en: 'Start Your Free Account',
      fr: 'Créer mon compte gratuit',
      es: 'Crear cuenta gratis',
    },
  },
  footer: {
    desc: {
      en: 'An intelligent platform helping local service businesses, agencies, and multi-location brands get found on Google Maps and AI search, earn trust, and convert calls into bookings.',
      fr: 'Une plateforme intelligente aidant les professionnels locaux, agences et marques multi-sites à gagner en visibilité sur Google Maps et les IA, inspirer confiance et convertir chaque contact.',
      es: 'Una plataforma inteligente que ayuda a negocios locales, agencias y marcas multiubicación a destacar en Google Maps e IA, generar confianza y convertir contactos en reservas.',
    },
    colServices: { en: 'Core Services', fr: 'Services clés', es: 'Servicios clave' },
    colPlatform: { en: 'Platform', fr: 'Plateforme', es: 'Plataforma' },
    colLegal: { en: 'Legal & Support', fr: 'Légal & contact', es: 'Legal y contacto' },
    cookiePrefs: { en: 'Cookie Preferences', fr: 'Préférences cookies', es: 'Preferencias de cookies' },
    rights: { en: 'All rights reserved.', fr: 'Tous droits réservés.', es: 'Todos los derechos reservados.' },
    demoFooter: {
      en: 'Brand placeholder · Replace company registration details before publishing.',
      fr: 'Marque provisoire · Complétez vos mentions légales avant la mise en ligne.',
      es: 'Marca provisional · Completa los datos legales antes de publicar.',
    },
  },
} as const;

export function t(obj: { en: string; fr: string; es: string }, lang: Lang): string {
  return obj[lang] ?? obj.en;
}
