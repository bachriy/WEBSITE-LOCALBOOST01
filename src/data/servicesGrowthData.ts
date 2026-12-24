import type { LocalizedText, ServiceFeatureItem, ServiceId } from '../types/site';
import { ASSETS } from './assets';

export const CRM_EXTRA_FEATURES: ServiceFeatureItem[] = [
  {
    group: 'core',
    image: ASSETS.serviceReviewsHero,
    imageAlt: {
      en: 'Smiling local boutique owner happily reading positive customer feedback on a tablet in warm morning light',
      fr: 'Dirigeante de boutique locale souriante lisant de beaux avis clients sur une tablette à la lumière du matin',
      es: 'Propietaria local sonriendo mientras lee reseñas positivas en una tablet por la mañana',
    },
    title: {
      en: 'Reputation Overview & Instant Alerts',
      fr: 'Suivi de réputation & alertes immédiates',
      es: 'Visión de reputación y alertas inmediatas',
    },
    description: {
      en: 'Follow your average rating and newest reviews at a glance — and receive calm alerts right away if a delicate comment arrives so you can protect your good name.',
      fr: 'Suivez votre note moyenne et vos derniers avis en un clin d’œil — et soyez prévenu immédiatement dès qu’un commentaire mérite votre attention pour protéger votre image.',
      es: 'Consulta tu nota media y tus últimos comentarios de un vistazo, con avisos inmediatos ante cualquier opinión delicada.',
    },
    highlights: [
      { en: 'All recent feedback in one clear view', fr: 'Derniers retours réunis clairement', es: 'Comentarios recientes en un solo lugar' },
      { en: 'Step in quickly with tact', fr: 'Réaction rapide et posée garantie', es: 'Reacción rápida y serena' },
    ],
  },
  {
    group: 'core',
    image: ASSETS.serviceReviewsSocialPost,
    imageAlt: {
      en: 'Overhead flatlay of a smartphone, cream thank-you note cards, and espresso on pale oak desk',
      fr: 'Smartphone, cartes de remerciement crème et tasse de café sur un bureau en chêne clair',
      es: 'Smartphone, tarjetas de agradecimiento y café sobre mesa de roble claro',
    },
    title: {
      en: 'Review Requests, Visual Cards & Reminders',
      fr: 'Demandes d’avis, cartes visuelles & relances douces',
      es: 'Solicitudes de reseñas, tarjetas y recordatorios',
    },
    description: {
      en: 'Invite recent and past happy customers effortlessly with personalized cards and polite reminders that stop automatically as soon as someone responds.',
      fr: 'Invitez vos clients récents et anciens avec des cartes visuelles élégantes et des relances courtoises qui s’arrêtent automatiquement dès qu’ils répondent.',
      es: 'Invita a clientes recientes y antiguos con tarjetas cuidadas y recordatorios amables que paran al responder.',
    },
    highlights: [
      { en: 'Personal touch with client name', fr: 'Personnalisées au prénom du client', es: 'Personalizadas con su nombre' },
      { en: 'Past-client reactivation included', fr: 'Réactivation de vos anciens clients incluse', es: 'Reactivación de clientes incluida' },
    ],
  },
  {
    group: 'core',
    image: ASSETS.blogStreetfront,
    imageAlt: {
      en: 'Welcoming local shopfront standing out in golden morning light',
      fr: 'Vitrine locale accueillante mise en valeur par la lumière du matin',
      es: 'Fachada local acogedora destacando al amanecer',
    },
    title: {
      en: 'Warm Replies & 5-Star Social Posts',
      fr: 'Réponses chaleureuses & avis 5★ prêts à partager',
      es: 'Respuestas cercanas y reseñas listas para redes',
    },
    description: {
      en: 'Prepare heartfelt replies in your natural tone in seconds, keep your Google profile lively every week, and turn favorite 5-star reviews into polished square or story visuals.',
      fr: 'Préparez des réponses naturelles en quelques secondes, gardez votre fiche Google vivante chaque semaine et transformez vos plus beaux avis 5 étoiles en visuels prêts à publier.',
      es: 'Redacta respuestas naturales en segundos, cuida tu perfil de Google y convierte tus mejores reseñas en imágenes listas para compartir.',
    },
    highlights: [
      { en: 'Human voice matched to your brand', fr: 'Ton naturel fidèle à votre entreprise', es: 'Tono humano adaptado a tu marca' },
      { en: 'Square & vertical story visuals', fr: 'Formats carré et story haute qualité', es: 'Formatos cuadrado y story' },
    ],
  },
  {
    group: 'core',
    image: ASSETS.serviceMessagingHero,
    imageAlt: {
      en: 'Welcoming local shop owner smiling while answering a customer message on her phone',
      fr: 'Commerçante souriante répondant tranquillement à un message client depuis son téléphone',
      es: 'Propietaria local sonriendo mientras responde un mensaje de cliente en su móvil',
    },
    title: {
      en: 'Unified Social Messages (Instagram & Messenger)',
      fr: 'Messages Instagram & Messenger au même endroit',
      es: 'Mensajes de Instagram y Messenger juntos',
    },
    description: {
      en: 'Stop juggling separate apps between appointments. Every incoming message sits neatly in one calm inbox so you reply faster and win eager customers first.',
      fr: 'Fini de jongler entre plusieurs applications entre deux rendez-vous. Tous vos messages arrivent dans un espace unique pour répondre vite et conclure plus facilement.',
      es: 'Deja de saltar entre aplicaciones: todas tus conversaciones llegan a una bandeja tranquila para responder antes.',
    },
    highlights: [
      { en: 'Unanswered inquiries right on top', fr: 'Demandes en attente visibles d’abord', es: 'Mensajes pendientes siempre primero' },
      { en: 'Friendly saved replies in seconds', fr: 'Réponses prêtes à envoyer en un geste', es: 'Respuestas amables listas al instante' },
    ],
  },
  {
    group: 'core',
    image: ASSETS.serviceEmailFollowup,
    imageAlt: {
      en: 'Sunlit minimalist desk with open laptop and ceramic mug for calm client follow-ups',
      fr: 'Bureau lumineux avec ordinateur ouvert et tasse de café pour suivre vos clients sereinement',
      es: 'Escritorio luminoso con portátil abierto y taza para seguimientos tranquilos',
    },
    title: {
      en: 'Client Follow-Up & Loyalty Emails',
      fr: 'E-mails de suivi & fidélisation client',
      es: 'Correos de seguimiento y fidelización',
    },
    description: {
      en: 'Thank new customers warmly, check back gently on pending quotes, and send helpful seasonal reminders so happy families think of you first year after year.',
      fr: 'Remerciez chaleureusement vos clients, relancez vos devis en attente avec tact et envoyez des rappels utiles de saison pour rester leur premier réflexe.',
      es: 'Agradece a nuevos clientes, acompaña presupuestos pendientes y envía recordatorios útiles de temporada.',
    },
    highlights: [
      { en: 'Warm human wording ready to use', fr: 'Textes simples et chaleureux prêts à adapter', es: 'Textos cercanos listos para adaptar' },
      { en: 'Clear history of every sent email', fr: 'Suivi clair de chaque message envoyé', es: 'Historial claro de cada envío' },
    ],
  },
  {
    group: 'core',
    image: ASSETS.serviceSocialPlannerHero,
    imageAlt: {
      en: 'Local artisan florist framing a fresh bouquet photo on her smartphone in natural daylight',
      fr: 'Fleuriste locale souriante prenant en photo un bouquet frais dans son atelier lumineux',
      es: 'Florista local sonriendo mientras fotografía un ramo fresco en su taller luminoso',
    },
    title: {
      en: 'Monthly Social Content Planner',
      fr: 'Planificateur mensuel de réseaux sociaux',
      es: 'Planificador mensual de redes sociales',
    },
    description: {
      en: 'Prepare a full month of local updates, promotions, tips, and 5-star reviews in one calm half-hour using ready-made ideas tailored to local shops and trades.',
      fr: 'Préparez un mois entier de publications, promotions, conseils et avis 5 étoiles en une pause café grâce à des idées locales prêtes à adapter.',
      es: 'Organiza un mes completo de publicaciones, consejos y reseñas en una sola pausa usando ideas listas.',
    },
    highlights: [
      { en: 'Calendar & filtered list views', fr: 'Vue calendrier ou liste selon vos habitudes', es: 'Vista calendario o lista clara' },
      { en: 'Zero blank-page stress', fr: 'Fini de chercher quoi publier', es: 'Nunca te quedes sin ideas' },
    ],
  },
  {
    group: 'core',
    image: ASSETS.serviceSocialAccounts,
    imageAlt: {
      en: 'Two smiling local business co-owners reviewing their monthly calendar and tablet together',
      fr: 'Deux associés locaux souriants organisant leurs réseaux sociaux autour d’un café',
      es: 'Dos socios locales sonriendo mientras revisan su plan social con un café',
    },
    title: {
      en: 'Social Accounts Hub & Weekly Goals',
      fr: 'Gestion centralisée de tous vos comptes sociaux',
      es: 'Gestión centralizada de cuentas sociales',
    },
    description: {
      en: 'Keep every official business profile — Google, Facebook, Instagram, TikTok, LinkedIn, YouTube, and X — tidy, consistent, and aligned with realistic weekly publishing goals.',
      fr: 'Centralisez tous vos profils officiels (Google, Facebook, Instagram, TikTok, LinkedIn, YouTube, X) avec vos liens, notes utiles et objectifs hebdomadaires simples.',
      es: 'Reúne todos tus perfiles oficiales con enlaces al día, notas y metas semanales realistas.',
    },
    highlights: [
      { en: '7 major networks gathered clearly', fr: '7 grands réseaux réunis au même endroit', es: '7 redes principales organizadas' },
      { en: 'One-click open & copy profile links', fr: 'Accès et copie rapides de vos liens', es: 'Abre o copia tus enlaces en un clic' },
    ],
  },
];

export const CRM_EXTRA_FAQS: Array<{ q: LocalizedText; a: LocalizedText }> = [
  {
    q: {
      en: 'Are review requests, warm replies, alerts, and social visuals included inside the CRM?',
      fr: 'Les demandes d’avis, réponses, alertes et visuels sociaux sont-ils réunis dans le CRM ?',
      es: '¿Las solicitudes de reseñas, respuestas, alertas e imágenes sociales están dentro del CRM?',
    },
    a: {
      en: 'Yes. Every step of your reputation lives right beside your customers — inviting recent and past clients politely, replying warmly, spotting delicate reviews immediately, and turning 5-star praise into ready-to-share posts.',
      fr: 'Oui. Tout votre suivi réputation est réuni directement aux côtés de vos clients : demandes polies, relances douces, anciens clients, réponses chaleureuses, alertes immédiates et transformation d’avis 5 étoiles en visuels.',
      es: 'Sí. Toda tu reputación vive junto a tus clientes: solicitudes amables, recordatorios suaves, respuestas cercanas, alertas e imágenes listas para redes.',
    },
  },
  {
    q: {
      en: 'Can I reply to Instagram, Messenger, and follow-up emails from the same place?',
      fr: 'Puis-je répondre aux messages Instagram, Messenger et envoyer mes e-mails de suivi depuis le même espace ?',
      es: '¿Puedo responder Instagram, Messenger y enviar correos de seguimiento desde el mismo sitio?',
    },
    a: {
      en: 'Yes. Bringing your messages and friendly follow-up emails beside each customer record saves daily app-switching and ensures warm leads never slip away.',
      fr: 'Oui. Regrouper vos messages sociaux et vos e-mails de suivi au même endroit vous évite de jongler entre plusieurs applications et garantit qu’aucune demande ne soit oubliée.',
      es: 'Sí. Reunir mensajes y correos junto a cada cliente evita cambiar de app constantemente y cuida cada oportunidad.',
    },
  },
  {
    q: {
      en: 'Will my social posts and accounts stay organized without daily effort?',
      fr: 'Mes publications et mes comptes sociaux restent-ils faciles à organiser sans effort quotidien ?',
      es: '¿Mis publicaciones y cuentas sociales siguen ordenadas sin esfuerzo diario?',
    },
    a: {
      en: 'Yes. You can gather all seven official profiles in one clean list with realistic weekly goals, and prepare a whole month of simple posts in twenty calm minutes using ready local ideas.',
      fr: 'Oui. Vous centralisez vos 7 réseaux officiels avec un objectif hebdomadaire simple et préparez tout votre mois en vingt minutes au calme grâce à nos idées prêtes à adapter.',
      es: 'Sí. Reúnes tus 7 redes oficiales con metas claras y planificas todo el mes en veinte minutos con ideas listas.',
    },
  },
  {
    q: {
      en: 'Will asking for reviews or sending follow-up emails ever annoy my customers?',
      fr: 'Est-ce que les demandes d’avis ou les e-mails de suivi risquent d’agacer mes clients ?',
      es: '¿Las solicitudes de reseñas o correos pueden molestar a mis clientes?',
    },
    a: {
      en: 'Never. Messages stay short, polite, and grateful — and reminders stop automatically as soon as someone replies, keeping every neighborhood relationship warm and respectful.',
      fr: 'Jamais. Les messages restent courts, polis et bienveillants — et les relances s’arrêtent automatiquement dès qu’un client répond, pour préserver une relation toujours respectueuse.',
      es: 'Nunca. Los mensajes son breves y amables, y los recordatorios paran automáticamente cuando alguien responde.',
    },
  },
];

export const SERVICE_RELATED_ARTICLES: Record<ServiceId, string[]> = {
  'local-seo-gmb': [
    'google-maps-top-3-checklist-2026',
    'ai-search-visibility-local-businesses',
    'automated-review-reactivation-playbook',
  ],
  websites: [
    'ai-search-visibility-local-businesses',
    'google-maps-top-3-checklist-2026',
    'clear-quotes-faster-approvals-and-calmer-invoicing',
  ],
  'ai-communication': [
    'ai-voice-receptionist-24-7-local-businesses',
    'natural-studio-voices-vs-robotic-ivr',
    'choosing-llm-model-voice-ai-cost-control',
  ],
  crm: [
    'replace-sticky-notes-and-scattered-texts-with-calm-crm',
    'smooth-team-scheduling-without-endless-phone-tag',
    'clear-quotes-faster-approvals-and-calmer-invoicing',
    'reputation-5-etoiles-avis-clients',
    'transformer-avis-clients-en-posts',
    'automated-review-reactivation-playbook',
    'repondre-vite-messages-instagram-messenger',
    'emails-suivi-fideliser-clients-locaux',
    'planifier-publications-reseaux-sociaux',
    'garder-comptes-sociaux-coherents',
  ].slice(0, 9),
  'card-scanner': [
    'replace-sticky-notes-and-scattered-texts-with-calm-crm',
    'emails-suivi-fideliser-clients-locaux',
    'smooth-team-scheduling-without-endless-phone-tag',
  ],
  'qr-codes': [
    'automated-review-reactivation-playbook',
    'reputation-5-etoiles-avis-clients',
    'transformer-avis-clients-en-posts',
  ],
  vcard: [
    'replace-sticky-notes-and-scattered-texts-with-calm-crm',
    'garder-comptes-sociaux-coherents',
    'repondre-vite-messages-instagram-messenger',
  ],
};
