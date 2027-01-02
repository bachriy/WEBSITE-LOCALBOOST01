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
      en: 'LocalBoost brings together managed Google Business Profile optimization, automated 5-star reviews, conversion websites, AI voice reception, CRM & tools, card scanning, QR codes, digital vCards, our Email Signature Studio, and our Logo & Brand Studio.',
      fr: 'LocalBoost réunit l’optimisation Google Business Profile, l’automatisation des avis 5 étoiles, les sites web orientés conversion, l’IA vocale, le CRM & outils, le scanner de cartes, les QR codes, les vCards, le Studio Signatures E-mail et le Studio Logo & Identité.',
      es: 'LocalBoost reúne optimización de Google Business Profile, reseñas 5 estrellas automáticas, sitios web, IA de voz, CRM y herramientas, escáner de tarjetas, códigos QR, vCards, el Estudio de Firmas de Correo y el Estudio de Logo e Identidad.',
    },
    searchPlaceholder: {
      en: 'Enter your business name & city (e.g. Martin Plumbing Austin)',
      fr: 'Nom de votre établissement & ville (ex. Plomberie Martin Lyon)',
      es: 'Nombre de tu negocio y ciudad (ej. Fontanería Martín Madrid)',
    },
    searchCta: { en: 'Free Audit', fr: 'Audit gratuit', es: 'Auditoría gratis' },
    secondaryCta: { en: 'Explore all features', fr: 'Voir toutes les fonctionnalités', es: 'Explorar funciones' },
    demoNote: {
      en: 'No credit card required · Try SEO, QR code, card scanner, vCard, Email Signatures & Logo Studio free.',
      fr: 'Aucune carte requise · Testez gratuitement SEO, QR, scanner, vCard, Signatures e-mail et Logo Studio.',
      es: 'Sin tarjeta de crédito · Prueba gratis SEO, QR, escáner, vCard, Firmas de correo y Logo Studio.',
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
        q: { en: 'What plans and prices are available?', fr: 'Quels forfaits et tarifs sont proposés ?', es: '¿Qué planes y precios están disponibles?' },
        a: {
          en: 'We offer one simple all-inclusive PRO plan covering all 25 CRM & AI services plus integrations with ServiceTitan, Jobber, Housecall Pro, Gingr & more: $149/mo monthly, $126/mo on a 3-month commitment ($378/qtr), or $119/mo annual ($1,428/yr).',
          fr: 'Nous proposons une offre unique PRO tout compris réunissant les 25 services CRM & IA et les intégrations ServiceTitan, Jobber, Housecall Pro, Gingr et bien d’autres : 149 $/mois (mensuel), 126 $/mois (engagement 3 mois, soit 378 $/trim.) ou 119 $/mois (annuel, soit 1 428 $/an).',
          es: 'Ofrecemos un único plan PRO todo incluido con los 25 servicios CRM e IA más ServiceTitan, Jobber, Housecall Pro, Gingr y más: $149/mes mensual, $126/mes (3 meses, $378/trim.) o $119/mes anual ($1,428/año).',
        },
      },
      {
        q: { en: 'What happened to the former Starter plan?', fr: 'Qu’est devenu l’ancien forfait Starter ?', es: '¿Qué pasó con el antiguo plan Starter?' },
        a: {
          en: 'Everything previously included in Starter has been moved directly into our Growth plan — including GMB creation and optimization, 116-factor weekly audits, 49-point geo-grids, review automation, Google Posts/Photos, AI visibility, and 24/7 WhatsApp protection.',
          fr: 'Tout ce qui était inclus dans l’ancien forfait Starter a été transféré intégralement dans le forfait Growth : création et optimisation de fiche GMB, audit 116 facteurs, grille 49 points, avis automatisés, Google Posts/Photos, visibilité IA et protection WhatsApp 24/7.',
          es: 'Todo lo incluido en el antiguo plan Starter se trasladó al plan Growth: creación y optimización GMB, auditoría semanal de 116 factores, mapa geo de 49 puntos, reseñas automáticas, Google Posts/Fotos, visibilidad IA y protección WhatsApp 24/7.',
        },
      },
      {
        q: { en: 'What is included in the Free plan?', fr: 'Que comprend exactement le forfait Gratuit ?', es: '¿Qué incluye exactamente el plan Gratis?' },
        a: {
          en: 'Dynamic QR codes, the Business Card Scanner (OCR + AI), digital vCards, the Email Signature Studio (21 templates, 11 fonts including Instrument Serif, Playfair Display & Dancing Script, HTML export for Gmail, Outlook & Apple Mail), the Logo & Brand Studio (60+ logos, 68 color palettes & 16 mockups), 9 free local SEO tools, an initial Google Business Profile audit, and an interactive client portal preview — with no credit card required.',
          fr: 'Les codes QR dynamiques, le scanner de cartes de visite (OCR + IA), la vCard digitale, le Studio Signatures E-mail (21 modèles, 11 polices dont Instrument Serif, Playfair Display et Dancing Script, export HTML Gmail/Outlook/Apple Mail), le Studio Logo & Identité Visuelle (60+ logos, 68 palettes de couleurs et 16 mockups), 9 outils SEO gratuits, un audit initial de votre fiche Google Business et un aperçu interactif du portail client — sans carte bancaire.',
          es: 'Códigos QR dinámicos, el escáner de tarjetas (OCR + IA), vCard digital, el Estudio de Firmas de Correo (21 plantillas, 11 fuentes como Instrument Serif, Playfair Display y Dancing Script, exportación HTML para Gmail, Outlook y Apple Mail), el Estudio de Logo e Identidad Visual (60+ logos, 68 paletas y 16 mockups), 9 herramientas SEO gratis, auditoría inicial de tu ficha Google Business y vista previa interactiva del portal cliente — sin tarjeta de crédito.',
        },
      },
      {
        q: { en: 'How do the 116-factor audit and 49-point geo-grid work?', fr: 'Comment fonctionnent l’audit 116 facteurs et la grille 49 points ?', es: '¿Cómo funcionan la auditoría de 116 factores y el mapa de 49 puntos?' },
        a: {
          en: 'Every week, LocalBoost checks 116 local ranking signals (categories, hours, attributes, media, NAP consistency) and maps your exact Google Maps position street by street across a 49-point grid with a custom adjustable radius.',
          fr: 'Chaque semaine, LocalBoost contrôle 116 critères locaux (catégories, horaires, attributs, médias, cohérence NAP) et cartographie votre position exacte sur Google Maps rue par rue via une grille de 49 points à rayon personnalisé.',
          es: 'Cada semana LocalBoost analiza 116 señales locales (categorías, horarios, atributos, medios, NAP) y muestra tu posición real en Google Maps calle por calle en una cuadrícula de 49 puntos con radio ajustable.',
        },
      },
      {
        q: { en: 'How many review requests, Google Posts, and Photos are included?', fr: 'Combien de demandes d’avis, Google Posts et Photos sont inclus ?', es: '¿Cuántas reseñas, Google Posts y Fotos se incluyen?' },
        a: {
          en: 'Growth includes 300 automated 5-star review requests/mo, 300 past-customer reactivation invites/mo (SMS/email), 3 auto-published Google Posts/week, and 3 photo or video clip uploads/week — plus brand-tone review replies with optional auto-send.',
          fr: 'Growth inclut 300 demandes d’avis 5 étoiles/mois, 300 relances d’anciens clients/mois (SMS/e-mail), 3 Google Posts publiés automatiquement/semaine et 3 ajouts de photos ou clips vidéo/semaine — avec réponses aux avis adaptées à votre ton.',
          es: 'Growth incluye 300 solicitudes de reseñas 5 estrellas/mes, 300 reactivaciones de clientes/mes (SMS/email), 3 Google Posts automáticos/semana y 3 fotos o vídeos/semana — además de respuestas personalizadas con tu tono.',
        },
      },
      {
        q: { en: 'Do you track visibility in ChatGPT, Claude, Perplexity, and Gemini?', fr: 'Suivez-vous la visibilité sur ChatGPT, Claude, Perplexity et Gemini ?', es: '¿Miden la visibilidad en ChatGPT, Claude, Perplexity y Gemini?' },
        a: {
          en: 'Yes. Both Growth and Pro monitor whether major AI assistants recommend your business when local customers ask for your services, and highlight the citations, reviews, and schema signals needed to improve.',
          fr: 'Oui. Growth et Pro suivent la présence de votre entreprise dans les recommandations de ChatGPT, Claude, Perplexity et Gemini et vous indiquent les signaux (avis, annuaires, balises Schema) à renforcer.',
          es: 'Sí. Growth y Pro monitorizan si los principales asistentes IA recomiendan tu negocio en tu zona e indican qué señales (reseñas, directorios y Schema) reforzar.',
        },
      },
      {
        q: { en: 'How does 24/7 GMB profile protection work?', fr: 'Comment fonctionne la protection de fiche GMB 24/7 ?', es: '¿Cómo funciona la protección de ficha GMB 24/7?' },
        a: {
          en: 'We monitor your Google Business Profile nonstop for unauthorized edits to your phone number, opening hours, or address and alert you immediately via WhatsApp so you can correct issues fast.',
          fr: 'Nous surveillons votre fiche Google Business en continu afin de détecter toute modification non autorisée (téléphone, horaires, adresse) et vous envoyons une alerte WhatsApp immédiate pour corriger vite.',
          es: 'Vigilamos tu ficha de Google Business sin pausa ante cambios no autorizados en teléfono, horarios o dirección y te avisamos al instante por WhatsApp para corregirlo rápido.',
        },
      },
      {
        q: { en: 'How do automatic directory submissions and annual verification work?', fr: 'Comment fonctionnent les annuaires automatiques et les vérifications annuelles ?', es: '¿Cómo funcionan los directorios automáticos y las verificaciones anuales?' },
        a: {
          en: 'In Pro, LocalBoost progressively boosts your presence across top local directories (20 at 1 month, 45 at 3 months, 120 at 12 months) and continuously compares your phone number and address against published records to flag any discrepancy.',
          fr: 'Dans Pro, LocalBoost inscrit progressivement votre entreprise sur les meilleurs annuaires locaux (20 à 1 mois, 45 à 3 mois, 120 à 12 mois) et compare régulièrement votre téléphone et adresse avec les données publiées pour signaler tout écart.',
          es: 'En Pro, LocalBoost impulsa progresivamente tu presencia en los mejores directorios locales (20 al mes 1, 45 a los 3 meses, 120 a los 12 meses) y compara continuamente tu teléfono y dirección con los datos publicados.',
        },
      },
      {
        q: { en: 'What extra features come with the Pro plan?', fr: 'Quelles fonctionnalités supplémentaires inclut le forfait Pro ?', es: '¿Qué funciones adicionales incluye el plan Pro?' },
        a: {
          en: 'Pro includes everything in Growth plus WEB SITES, the Schema markup generator, website review widgets, review-to-social publishing, CRM & TOOLS (with card scanner), smart tasks, automatic directory submissions, ongoing annual verification checks, and the 24/7 AI voice receptionist with call summaries.',
          fr: 'Pro inclut tout Growth plus les sites web (WEB SITES), le générateur de balises Schema, les widgets d’avis pour sites web, la publication d’avis sur les réseaux sociaux, CRM & TOOLS (avec scanner de cartes), les tâches intelligentes, les annuaires automatiques, les vérifications annuelles et l’accueil vocal IA avec résumés d’appels.',
          es: 'Pro incluye todo Growth más sitios web (WEB SITES), generador Schema, widgets de reseñas, publicación de reseñas en redes sociales, CRM & TOOLS (con escáner), tareas inteligentes, directorios automáticos, verificaciones anuales y recepción de voz IA con resúmenes.',
        },
      },
      {
        q: { en: 'Can I add or remove locations and cancel anytime?', fr: 'Puis-je ajouter ou retirer des fiches et résilier à tout moment ?', es: '¿Puedo añadir o retirar ubicaciones y cancelar cuando quiera?' },
        a: {
          en: 'Yes. You can scale locations up or down anytime and pause or cancel your subscription prior to the next renewal cycle directly from your workspace with zero long-term lock-in.',
          fr: 'Oui. Ajustez librement le nombre de fiches selon votre activité et suspendez ou résiliez votre abonnement avant le prochain renouvellement directement depuis votre espace, sans engagement.',
          es: 'Sí. Ajusta el número de ubicaciones cuando lo necesites y pausa o cancela tu suscripción antes del siguiente ciclo de renovación sin permanencia.',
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
      en: 'All-in-one local SEO, reviews, conversion websites, AI voice reception, CRM tools, QR codes, vCards, Email Signatures, and Logo & Brand Studio for local businesses.',
      fr: 'La suite tout-en-un de SEO local, avis Google, sites web, accueil vocal IA, CRM, QR codes, vCards, Signatures e-mail et Logo & Identité pour entreprises locales.',
      es: 'La suite todo en uno de SEO local, reseñas, sitios web, voz IA, CRM, códigos QR, vCards, Firmas de correo y Estudio de Logo para negocios locales.',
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
