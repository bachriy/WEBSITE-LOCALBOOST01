import type { Lang, LegalPageId, LocalizedText, RouteState, ServiceId } from '../types/site';

export const SITE_NAME = 'LocalBoost';
export const DEFAULT_OG_IMAGE = '/pwa-512x512.png';
export const SITE_UPDATED_AT = '2026-12-25';

export const SUPPORTED_LANGS: readonly Lang[] = ['en', 'fr', 'es'] as const;

export const OG_LOCALE: Record<Lang, string> = {
  en: 'en_US',
  fr: 'fr_FR',
  es: 'es_ES',
};

const VALID_SERVICE_IDS: readonly ServiceId[] = [
  'local-seo-gmb',
  'websites',
  'ai-communication',
  'crm',
  'card-scanner',
  'qr-codes',
  'vcard',
];

const VALID_LEGAL_IDS: readonly LegalPageId[] = [
  'privacy',
  'terms',
  'cookies',
  'gdpr',
  'refunds',
  'disclaimer',
  'contact',
];

export const SEO_SOLUTION_IDS: readonly string[] = [
  'home-services',
  'local-businesses',
  'seo-agencies',
  'marketing-consultants',
  'multi-location',
  'restaurants-cafes',
  'hotels-tourism',
  'professional-services',
  'retail-stores',
];

export interface SeoArticleEntry {
  slug: string;
  date: string;
  title: LocalizedText;
  description: LocalizedText;
  category: LocalizedText;
}

/**
 * Pure metadata catalog for all 20 guides so Node (server.ts) can emit
 * sitemap.xml, llms.txt, and SSR meta tags without importing Vite image assets.
 */
export const SEO_ARTICLES: readonly SeoArticleEntry[] = [
  {
    slug: 'reputation-5-etoiles-avis-clients',
    date: '2026-12-23',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: '5-Star Google Reviews: Win Local Clients Fast',
      fr: 'Avis 5 étoiles Google : convaincre vos clients locaux',
      es: 'Reseñas 5 estrellas: gana clientes locales',
    },
    description: {
      en: 'Learn how a steady weekly flow of recent 5-star Google reviews builds instant trust and brings more calls before customers contact competitors.',
      fr: 'Découvrez comment un flux régulier d’avis Google 5 étoiles rassure vos prospects et déclenche davantage d’appels locaux chaque semaine.',
      es: 'Aprende cómo un flujo semanal de reseñas Google de 5 estrellas genera confianza inmediata y atrae más llamadas locales.',
    },
  },
  {
    slug: 'transformer-avis-clients-en-posts',
    date: '2026-12-22',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Turn 5-Star Reviews into Social Media Posts',
      fr: 'Transformer vos avis 5 étoiles en posts réseaux',
      es: 'Convierte reseñas 5 estrellas en posts sociales',
    },
    description: {
      en: 'Repurpose authentic 5-star customer reviews into branded Instagram, Facebook, and Google visuals that drive local bookings effortlessly.',
      fr: 'Transformez vos avis clients 5 étoiles en visuels soignés pour Instagram, Facebook et Google afin de multiplier les demandes locales.',
      es: 'Convierte reseñas reales en imágenes listas para Instagram, Facebook y Google que generan confianza y nuevas reservas.',
    },
  },
  {
    slug: 'repondre-vite-messages-instagram-messenger',
    date: '2026-12-21',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Reply Faster to Instagram & Messenger Leads',
      fr: 'Répondre vite sur Instagram, Messenger & SMS',
      es: 'Responde rápido en Instagram y Messenger',
    },
    description: {
      en: 'Stop losing eager local customers across Instagram DMs, Facebook Messenger, and texts by centralizing replies inside one calm inbox.',
      fr: 'Ne perdez plus de clients locaux sur Instagram, Messenger ou SMS en centralisant et accélérant vos réponses dans une seule boîte.',
      es: 'Evita perder clientes locales en Instagram, Messenger y SMS respondiendo desde una única bandeja unificada y ágil.',
    },
  },
  {
    slug: 'emails-suivi-fideliser-clients-locaux',
    date: '2026-12-20',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Follow-Up Emails That Bring Local Clients Back',
      fr: 'E-mails de suivi pour fidéliser vos clients locaux',
      es: 'Correos de seguimiento que fidelizan clientes',
    },
    description: {
      en: 'Simple automated follow-up emails help local businesses earn repeat bookings, referrals, and lasting loyalty without manual chasing.',
      fr: 'Des e-mails de suivi simples et automatisés font revenir vos anciens clients et stimulent les recommandations locales sans relance manuelle.',
      es: 'Correos de seguimiento automáticos y sencillos que generan reservas repetidas, recomendaciones y fidelidad local duradera.',
    },
  },
  {
    slug: 'planifier-publications-reseaux-sociaux',
    date: '2026-12-19',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Plan a Month of Local Social Posts in Minutes',
      fr: 'Planifier un mois de posts sociaux rapidement',
      es: 'Planifica un mes de redes sociales locales',
    },
    description: {
      en: 'Schedule an entire month of Google Posts, Instagram updates, and Facebook content in one focused session with LocalBoost.',
      fr: 'Programmez un mois complet de publications Google Posts, Instagram et Facebook en une seule session simple et sereine.',
      es: 'Programa un mes entero de Google Posts, Instagram y Facebook en una sola sesión tranquila para mantener tu marca activa.',
    },
  },
  {
    slug: 'garder-comptes-sociaux-coherents',
    date: '2026-12-18',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Keep Local Social Profiles Tidy & Consistent',
      fr: 'Garder des profils sociaux locaux cohérents',
      es: 'Mantén tus perfiles sociales coherentes',
    },
    description: {
      en: 'Align hours, branding, links, and NAP details across every social profile so customers and AI search engines trust your business.',
      fr: 'Harmonisez horaires, identité, liens et coordonnées sur tous vos réseaux sociaux pour renforcer votre crédibilité locale et IA.',
      es: 'Alinea horarios, marca, enlaces y datos NAP en todos tus perfiles sociales para mejorar tu confianza local y en buscadores IA.',
    },
  },
  {
    slug: 'replace-sticky-notes-and-scattered-texts-with-calm-crm',
    date: '2026-12-22',
    category: { en: 'Customer Management', fr: 'Gestion clients', es: 'Gestión de clientes' },
    title: {
      en: 'Replace Sticky Notes with a Simple Local CRM',
      fr: 'Remplacer post-it et SMS par un CRM simple',
      es: 'Sustituye notas sueltas por un CRM local simple',
    },
    description: {
      en: 'Organize every client contact, call note, address, and reminder in one calm CRM built for busy tradespeople and local owners.',
      fr: 'Centralisez chaque contact, adresse, note d’appel et rappel dans un CRM clair pensé pour les artisans et dirigeants locaux.',
      es: 'Centraliza cada cliente, dirección, nota de llamada y recordatorio en un CRM claro creado para negocios locales ocupados.',
    },
  },
  {
    slug: 'smooth-team-scheduling-without-endless-phone-tag',
    date: '2026-12-21',
    category: { en: 'Customer Management', fr: 'Gestion clients', es: 'Gestión de clientes' },
    title: {
      en: 'Clear Team Scheduling Without Phone Tag',
      fr: 'Planning d’équipe clair sans appels incessants',
      es: 'Agenda de equipo clara sin llamadas eternas',
    },
    description: {
      en: 'Give field crews calm mornings with shared visual job calendars, clear addresses, and automatic customer appointment reminders.',
      fr: 'Offrez à vos équipes des matinées sereines grâce à un planning partagé, des fiches claires et des rappels de rendez-vous automatiques.',
      es: 'Da mañanas organizadas a tu equipo con calendarios compartidos, direcciones claras y recordatorios automáticos de citas.',
    },
  },
  {
    slug: 'clear-quotes-faster-approvals-and-calmer-invoicing',
    date: '2026-12-20',
    category: { en: 'Customer Management', fr: 'Gestion clients', es: 'Gestión de clientes' },
    title: {
      en: 'Clear Quotes, Fast Approvals & Easy Invoicing',
      fr: 'Devis clairs, validations rapides et facturation',
      es: 'Presupuestos claros y facturación sencilla',
    },
    description: {
      en: 'Send clean, mobile-friendly local quotes that win faster approvals and transition smoothly into invoicing with zero evening paperwork.',
      fr: 'Envoyez des devis clairs et lisibles sur mobile pour obtenir des validations rapides et facturer sereinement sans paperasse le soir.',
      es: 'Envía presupuestos claros desde el móvil para lograr aprobaciones rápidas y facturar sin papeleo al final del día.',
    },
  },
  {
    slug: 'google-maps-top-3-checklist-2026',
    date: '2026-12-10',
    category: { en: 'Local SEO Guides', fr: 'Guides SEO local', es: 'Guías SEO local' },
    title: {
      en: 'Google Maps Top 3 Checklist for Local Pros (2026)',
      fr: 'Checklist Top 3 Google Maps pour pros locaux',
      es: 'Checklist Top 3 en Google Maps (2026)',
    },
    description: {
      en: 'Step-by-step checklist covering GBP categories, weekly posts, fresh photos, steady reviews, NAP consistency, and geo-grid tracking.',
      fr: 'Méthode concrète : catégories Google Business Profile, posts hebdomadaires, photos, avis réguliers, cohérence NAP et grille 49 pts.',
      es: 'Guía paso a paso: categorías de Google Business Profile, posts semanales, fotos, reseñas constantes, NAP y mapa de posiciones.',
    },
  },
  {
    slug: 'ai-search-visibility-local-businesses',
    date: '2026-12-04',
    category: { en: 'Local SEO Guides', fr: 'Guides SEO local', es: 'Guías SEO local' },
    title: {
      en: 'AI Search Visibility (GEO) for Local Businesses',
      fr: 'Visibilité IA (GEO) pour entreprises locales',
      es: 'Visibilidad en búsquedas IA (GEO) local',
    },
    description: {
      en: 'Prepare your business to be recommended by ChatGPT, Gemini, Claude, and Perplexity with structured data, reviews, and entity signals.',
      fr: 'Préparez votre entreprise à être recommandée par ChatGPT, Gemini, Claude et Perplexity grâce aux données structurées et aux avis.',
      es: 'Prepara tu negocio local para aparecer en ChatGPT, Gemini, Claude y Perplexity con datos estructurados, reseñas y autoridad.',
    },
  },
  {
    slug: 'automated-review-reactivation-playbook',
    date: '2026-11-28',
    category: { en: 'Local SEO Guides', fr: 'Guides SEO local', es: 'Guías SEO local' },
    title: {
      en: 'Automated Google Review Reactivation Playbook',
      fr: 'Guide de réactivation des avis Google',
      es: 'Guía para reactivar reseñas de Google',
    },
    description: {
      en: 'Turn satisfied past clients into steady 5-star Google reviews politely with smart SMS and email reactivation sequences.',
      fr: 'Transformez vos anciens clients satisfaits en avis Google 5 étoiles grâce à des séquences SMS et e-mail douces et efficaces.',
      es: 'Convierte clientes satisfechos en reseñas Google de 5 estrellas de forma natural con secuencias amables por SMS y correo.',
    },
  },
  {
    slug: 'missed-call-text-back-roi',
    date: '2026-11-19',
    category: { en: 'Local SEO Guides', fr: 'Guides SEO local', es: 'Guías SEO local' },
    title: {
      en: 'Missed-Call Text Back ROI for Local Trades',
      fr: 'ROI du SMS d’appel manqué pour artisans locaux',
      es: 'ROI del SMS de llamada perdida en locales',
    },
    description: {
      en: 'See why instant missed-call SMS recovery captures high-intent leads before callers move on to the next Google Maps listing.',
      fr: 'Comprenez pourquoi le rappel SMS instantané sur appel manqué récupère des prospects chauds avant qu’ils n’appellent un concurrent.',
      es: 'Descubre cómo el SMS inmediato tras una llamada perdida salva clientes listos para reservar antes de que llamen a la competencia.',
    },
  },
  {
    slug: 'home-services-local-seo-leads-playbook',
    date: '2026-12-16',
    category: { en: 'Local SEO Guides', fr: 'Guides SEO local', es: 'Guías SEO local' },
    title: {
      en: 'Home Services Local SEO & Lead Playbook',
      fr: 'SEO local pour artisans & services à domicile',
      es: 'Playbook SEO local para servicios del hogar',
    },
    description: {
      en: 'How plumbers, HVAC, electricians, and roofers combine Google Maps visibility, reviews, and rapid follow-up to book more jobs.',
      fr: 'Comment plombiers, chauffagistes, électriciens et couvreurs associent Google Maps, avis et suivi rapide pour remplir leur planning.',
      es: 'Cómo fontaneros, electricistas y técnicos combinan Google Maps, reseñas y respuesta rápida para conseguir más trabajos locales.',
    },
  },
  {
    slug: 'ai-voice-receptionist-24-7-local-businesses',
    date: '2026-12-22',
    category: { en: 'AI Voice & Calls', fr: 'IA Vocale & Appels', es: 'IA de Voz y Llamadas' },
    title: {
      en: '24/7 AI Voice Receptionist for Local Businesses',
      fr: 'Accueil vocal IA 24/7 pour entreprises locales',
      es: 'Recepcionista de voz IA 24/7 para negocios',
    },
    description: {
      en: 'Answer every inbound call warmly while on a job site or after hours, qualify requests, and book appointments automatically.',
      fr: 'Accueillez chaque appel chaleureusement pendant vos interventions ou hors horaires, qualifiez la demande et prenez rendez-vous.',
      es: 'Atiende cada llamada con naturalidad cuando estás trabajando o cerrado, cualifica solicitudes y agenda citas automáticamente.',
    },
  },
  {
    slug: 'natural-studio-voices-vs-robotic-ivr',
    date: '2026-12-21',
    category: { en: 'AI Voice & Calls', fr: 'IA Vocale & Appels', es: 'IA de Voz y Llamadas' },
    title: {
      en: 'Natural AI Voices vs. Robotic IVR Menus',
      fr: 'Voix IA naturelles face aux serveurs robotiques',
      es: 'Voces IA naturales frente a menús robóticos',
    },
    description: {
      en: 'Why warm, lifelike AI studio voices earn caller trust in the first three seconds compared to frustrating keypad IVR menus.',
      fr: 'Pourquoi une voix IA naturelle et chaleureuse rassure vos appelants en trois secondes face aux serveurs vocaux rigides.',
      es: 'Por qué una voz IA natural y cercana gana la confianza del cliente en tres segundos frente a los menús telefónicos robóticos.',
    },
  },
  {
    slug: 'choosing-llm-model-voice-ai-cost-control',
    date: '2026-12-20',
    category: { en: 'AI Voice & Calls', fr: 'IA Vocale & Appels', es: 'IA de Voz y Llamadas' },
    title: {
      en: 'Save Hours Every Week with Routine Call AI',
      fr: 'Gagner des heures en automatisant vos appels',
      es: 'Ahorra horas automatizando llamadas rutinarias',
    },
    description: {
      en: 'How busy local owners delegate routine pricing, hours, and booking calls to reliable AI assistants with predictable costs.',
      fr: 'Comment les dirigeants locaux délèguent horaires, questions fréquentes et prises de rendez-vous à l’IA vocale sans surprise.',
      es: 'Cómo los negocios locales delegan preguntas frecuentes, horarios y reservas a un asistente de voz IA con costes controlados.',
    },
  },
  {
    slug: 'embed-voice-ai-widget-on-your-website',
    date: '2026-12-19',
    category: { en: 'AI Voice & Calls', fr: 'IA Vocale & Appels', es: 'IA de Voz y Llamadas' },
    title: {
      en: 'Add a Voice AI Call Button to Your Website',
      fr: 'Bouton d’appel IA intégré sur votre site web',
      es: 'Añade un botón de llamada IA en tu web',
    },
    description: {
      en: 'Turn passive website visitors into real conversations and booked jobs with a clean, mobile-friendly click-to-talk call widget.',
      fr: 'Transformez vos visiteurs web en véritables conversations et rendez-vous grâce à un bouton d’appel IA clair et responsive.',
      es: 'Convierte visitantes web en conversaciones reales y citas confirmadas mediante un widget de llamada IA sencillo y móvil.',
    },
  },
  {
    slug: 'in-call-actions-appointments-sms-crm-automation',
    date: '2026-12-18',
    category: { en: 'AI Voice & Calls', fr: 'IA Vocale & Appels', es: 'IA de Voz y Llamadas' },
    title: {
      en: 'Instant Call Summaries, Bookings & CRM Sync',
      fr: 'Résumés d’appels, rendez-vous & synchro CRM',
      es: 'Resúmenes de llamadas, citas y CRM automático',
    },
    description: {
      en: 'Automatically log call transcripts, send confirmation SMS messages, and create CRM leads the moment every phone call ends.',
      fr: 'Générez automatiquement un résumé d’appel, envoyez un SMS de confirmation et créez la fiche prospect dans votre CRM.',
      es: 'Registra resúmenes al instante, envía confirmaciones por SMS y crea prospectos en tu CRM en cuanto termina cada llamada.',
    },
  },
  {
    slug: 'voice-cloning-consent-ethics-local-brands',
    date: '2026-12-17',
    category: { en: 'AI Voice & Calls', fr: 'IA Vocale & Appels', es: 'IA de Voz y Llamadas' },
    title: {
      en: 'Ethical Voice Cloning for Authentic Local Brands',
      fr: 'Clonage vocal éthique pour marques locales',
      es: 'Clonación de voz ética para marcas locales',
    },
    description: {
      en: 'Keep your authentic brand voice consistent across calls while following clear consent, privacy, and transparency best practices.',
      fr: 'Préservez votre identité vocale authentique au téléphone tout en respectant le consentement et la confidentialité de vos clients.',
      es: 'Conserva la identidad auténtica de tu voz en cada llamada respetando el consentimiento, la privacidad y la transparencia.',
    },
  },
];

export const SEO_SERVICE_META: Record<
  ServiceId,
  { title: LocalizedText; description: LocalizedText; name: LocalizedText }
> = {
  'local-seo-gmb': {
    name: { en: 'Local SEO & Google Maps', fr: 'SEO Local & Google Maps', es: 'SEO Local y Google Maps' },
    title: {
      en: 'Local SEO, Google Maps & AI Search | LocalBoost',
      fr: 'SEO local, Google Maps & Visibilité IA | LocalBoost',
      es: 'SEO local, Google Maps y Visibilidad IA | LocalBoost',
    },
    description: {
      en: 'Climb into Google Maps Top 3 with 116-factor audits, 49-point geo-grids, automated 5-star reviews, directory citations, and AI search tracking.',
      fr: 'Atteignez le Top 3 Google Maps : audit 116 facteurs, grille 49 points, avis 5 étoiles automatisés, annuaires locaux et suivi IA.',
      es: 'Llega al Top 3 de Google Maps con auditorías de 116 factores, mapa 49 pts, reseñas 5 estrellas automáticas, directorios y visibilidad IA.',
    },
  },
  websites: {
    name: { en: 'PRO & 3D Local Websites', fr: 'Sites Web PRO & 3D', es: 'Webs PRO y 3D' },
    title: {
      en: 'PRO & 3D Local SEO Websites | LocalBoost',
      fr: 'Sites Web PRO & 3D SEO/GEO/AEO | LocalBoost',
      es: 'Sitios Web PRO y 3D SEO/GEO/AEO | LocalBoost',
    },
    description: {
      en: 'High-converting 20 to 40-page websites built for SEO, GEO, and AEO from day one with click-to-call, quote forms, and optional 3D.',
      fr: 'Sites web 20 à 40 pages orientés conversion, optimisés SEO, GEO et AEO dès le premier jour avec formulaires devis et option 3D.',
      es: 'Webs de 20 a 40 páginas optimizadas para SEO, GEO y AEO desde el primer día con formularios, llamadas y opción 3D.',
    },
  },
  'ai-communication': {
    name: { en: 'AI Voice & Call Automation', fr: 'IA Vocale & Appels', es: 'IA de Voz y Llamadas' },
    title: {
      en: 'AI Voice Receptionist & SMS Recovery | LocalBoost',
      fr: 'Accueil vocal IA & SMS appels manqués | LocalBoost',
      es: 'Recepcionista IA y SMS llamadas perdidas | LocalBoost',
    },
    description: {
      en: 'Never miss a local call again with natural 24/7 AI voice receptionists, instant missed-call SMS recovery, call tracking, and CRM summaries.',
      fr: 'Ne manquez plus aucun appel : accueil vocal IA naturel 24/7, rappel SMS instantané, call tracking et résumés CRM automatiques.',
      es: 'No pierdas más llamadas locales con recepción de voz IA natural 24/7, SMS instantáneo de llamada perdida y resúmenes en tu CRM.',
    },
  },
  crm: {
    name: { en: 'Local Business CRM', fr: 'CRM pour pros locaux', es: 'CRM para negocios locales' },
    title: {
      en: 'Simple CRM, Scheduling & Quotes | LocalBoost',
      fr: 'CRM simple, planning et devis locaux | LocalBoost',
      es: 'CRM simple, agenda y presupuestos | LocalBoost',
    },
    description: {
      en: 'Manage local leads, team scheduling, clean quotes, customer history, review requests, and follow-up campaigns inside one calm CRM.',
      fr: 'Pilotez prospects, planning d’équipe, devis clairs, historique client, avis Google et campagnes de relance dans un seul CRM.',
      es: 'Gestiona prospectos, agenda de equipo, presupuestos claros, historial, reseñas y campañas desde un único CRM pensado para locales.',
    },
  },
  'card-scanner': {
    name: { en: 'Business Card Scanner', fr: 'Scanner de cartes', es: 'Escáner de tarjetas' },
    title: {
      en: 'AI Business Card Scanner & Lead Sync | LocalBoost',
      fr: 'Scanner de cartes de visite IA | LocalBoost',
      es: 'Escáner de tarjetas de visita con IA | LocalBoost',
    },
    description: {
      en: 'Scan paper business cards in seconds with accurate OCR and AI extraction, saving verified contacts straight into your CRM pipeline.',
      fr: 'Numérisez vos cartes de visite en quelques secondes grâce à l’IA et ajoutez chaque contact vérifié directement dans votre CRM.',
      es: 'Escanea tarjetas de visita en segundos con IA y guarda contactos verificados directamente en tu CRM sin escribir datos a mano.',
    },
  },
  'qr-codes': {
    name: { en: 'Free Dynamic QR Codes', fr: 'Codes QR dynamiques gratuits', es: 'Códigos QR dinámicos gratis' },
    title: {
      en: 'Free Dynamic QR Code Generator | LocalBoost',
      fr: 'Générateur de codes QR dynamiques gratuit | LocalBoost',
      es: 'Generador de códigos QR dinámicos gratis | LocalBoost',
    },
    description: {
      en: 'Create branded, dynamic QR codes for Google reviews, menus, WhatsApp, Wi-Fi, and store displays with clean vector downloads.',
      fr: 'Créez gratuitement des codes QR dynamiques personnalisés pour avis Google, menus, WhatsApp, Wi-Fi et supports boutique.',
      es: 'Crea códigos QR dinámicos personalizados para reseñas Google, menús, WhatsApp, Wi-Fi y mostradores con descarga profesional.',
    },
  },
  vcard: {
    name: { en: 'Free Digital vCards', fr: 'Cartes vCard numériques gratuites', es: 'Tarjetas vCard digitales gratis' },
    title: {
      en: 'Free Digital vCard & Contact Card Maker | LocalBoost',
      fr: 'Créateur de carte vCard numérique gratuit | LocalBoost',
      es: 'Creador de tarjeta vCard digital gratis | LocalBoost',
    },
    description: {
      en: 'Design mobile-friendly digital business cards with one-tap contact save, social links, Google Maps button, and matching QR codes.',
      fr: 'Créez votre carte de visite numérique vCard avec ajout contact en un clic, réseaux sociaux, Google Maps et QR code associé.',
      es: 'Diseña tarjetas vCard digitales con guardado rápido de contacto, redes sociales, Google Maps y código QR vinculado.',
    },
  },
};

const SOLUTION_NAMES: Record<string, LocalizedText> = {
  'home-services': { en: 'Home Services', fr: 'Services à domicile', es: 'Servicios a domicilio' },
  'local-businesses': { en: 'Local Businesses', fr: 'Commerces locaux', es: 'Negocios locales' },
  'seo-agencies': { en: 'SEO Agencies', fr: 'Agences SEO', es: 'Agencias SEO' },
  'marketing-consultants': { en: 'Marketing Consultants', fr: 'Consultants marketing', es: 'Consultores de marketing' },
  'multi-location': { en: 'Multi-location Brands', fr: 'Entreprises multi-sites', es: 'Marcas multiubicación' },
  'restaurants-cafes': { en: 'Restaurants & Cafés', fr: 'Restaurants & Cafés', es: 'Restaurantes y Cafeterías' },
  'hotels-tourism': { en: 'Hotels & Tourism', fr: 'Hôtels & Tourisme', es: 'Hoteles y Turismo' },
  'professional-services': { en: 'Professional Services', fr: 'Services professionnels', es: 'Servicios profesionales' },
  'retail-stores': { en: 'Retail Stores', fr: 'Boutiques & Commerces', es: 'Tiendas minoristas' },
};

const LEGAL_META: Record<LegalPageId, { title: LocalizedText; description: LocalizedText }> = {
  privacy: {
    title: { en: 'Privacy Policy | LocalBoost', fr: 'Politique de confidentialité | LocalBoost', es: 'Política de privacidad | LocalBoost' },
    description: {
      en: 'How LocalBoost handles contact details, language preferences, cookie consent, and server-side API security.',
      fr: 'Découvrez comment LocalBoost protège vos coordonnées, préférences de langue, consentement cookies et clés API serveur.',
      es: 'Cómo protege LocalBoost tus datos de contacto, preferencias de idioma, consentimiento de cookies y seguridad de API.',
    },
  },
  terms: {
    title: { en: 'Terms and Conditions | LocalBoost', fr: 'Conditions générales | LocalBoost', es: 'Términos y condiciones | LocalBoost' },
    description: {
      en: 'Review the service scope, data ownership rules, and cancellation terms for LocalBoost plans and software tools.',
      fr: 'Consultez l’objet du service, la propriété de vos données et les conditions d’abonnement de la plateforme LocalBoost.',
      es: 'Consulta el alcance del servicio, la propiedad de tus datos y las condiciones de cancelación de los planes LocalBoost.',
    },
  },
  cookies: {
    title: { en: 'Cookie Policy | LocalBoost', fr: 'Politique de cookies | LocalBoost', es: 'Política de cookies | LocalBoost' },
    description: {
      en: 'Manage Necessary, Analytics, Marketing, and Preferences cookie categories anytime on LocalBoost.',
      fr: 'Gérez librement les catégories Nécessaires, Analytique, Marketing et Préférences de cookies sur LocalBoost.',
      es: 'Gestiona en cualquier momento las categorías de cookies necesarias, analítica, marketing y preferencias en LocalBoost.',
    },
  },
  gdpr: {
    title: { en: 'GDPR & Data Protection | LocalBoost', fr: 'RGPD & Protection des données | LocalBoost', es: 'RGPD y Protección de Datos | LocalBoost' },
    description: {
      en: 'Learn about EU/EEA access, rectification, portability, and deletion rights under GDPR with LocalBoost.',
      fr: 'Vos droits d’accès, de rectification, de portabilité et d’effacement au titre du RGPD sur LocalBoost.',
      es: 'Conoce tus derechos de acceso, rectificación, portabilidad y eliminación bajo el RGPD con LocalBoost.',
    },
  },
  refunds: {
    title: { en: 'Refund & Cancellation Policy | LocalBoost', fr: 'Politique de remboursement | LocalBoost', es: 'Política de reembolsos | LocalBoost' },
    description: {
      en: 'LocalBoost offers a 30-day money-back guarantee on eligible plans with straightforward monthly cancellation.',
      fr: 'Garantie satisfait ou remboursé de 30 jours sur les formules éligibles LocalBoost avec résiliation simple et sans engagement.',
      es: 'Garantía de reembolso de 30 días en los planes elegibles de LocalBoost con cancelación mensual sencilla y sin ataduras.',
    },
  },
  disclaimer: {
    title: { en: 'Legal Disclaimer | LocalBoost', fr: 'Avertissement légal | LocalBoost', es: 'Aviso legal | LocalBoost' },
    description: {
      en: 'Transparency notice covering preview demonstration data and third-party AI and search trademarks.',
      fr: 'Notice de transparence relative aux données de démonstration et aux marques tierces de recherche et d’intelligence artificielle.',
      es: 'Aviso de transparencia sobre los datos de demostración y las marcas registradas de terceros en LocalBoost.',
    },
  },
  contact: {
    title: { en: 'Contact LocalBoost — Get Local SEO Help', fr: 'Contacter LocalBoost — Accompagnement local', es: 'Contactar con LocalBoost — Soporte local' },
    description: {
      en: 'Reach the LocalBoost team to discuss Google Maps rankings, 5-star reviews, websites, AI voice receptionists, or multi-location plans.',
      fr: 'Contactez l’équipe LocalBoost pour discuter de votre fiche Google Maps, avis clients, site web, IA vocale ou projet multi-sites.',
      es: 'Contacta con LocalBoost para hablar sobre Google Maps, reseñas 5 estrellas, webs de conversión, voz IA o planes multiubicación.',
    },
  },
};

export function clampText(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > maxLen * 0.65 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

export function routeToPath(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'service':
      return `/services/${route.serviceId}`;
    case 'features':
      return '/features';
    case 'solutions':
      return route.solutionId ? `/solutions/${route.solutionId}` : '/solutions';
    case 'pricing':
      return '/pricing';
    case 'tools':
      return route.toolId ? `/tools/${route.toolId}` : '/tools';
    case 'blog':
      return route.articleSlug ? `/blog/${route.articleSlug}` : '/blog';
    case 'legal':
      return `/legal/${route.legalId}`;
    case 'demo-app':
      return '/app';
  }
}

export function pathToRoute(pathname: string): RouteState {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/index.html') return { page: 'home' };
  if (clean === '/features') return { page: 'features' };
  if (clean === '/pricing') return { page: 'pricing' };
  if (clean === '/tools') return { page: 'tools' };
  if (clean === '/blog') return { page: 'blog' };
  if (clean === '/solutions') return { page: 'solutions' };
  if (clean === '/app') return { page: 'demo-app', view: 'client' };

  const serviceMatch = clean.match(/^\/services\/([a-z0-9-]+)$/);
  if (serviceMatch && (VALID_SERVICE_IDS as readonly string[]).includes(serviceMatch[1])) {
    return { page: 'service', serviceId: serviceMatch[1] as ServiceId };
  }

  const solMatch = clean.match(/^\/solutions\/([a-z0-9-]+)$/);
  if (solMatch && SEO_SOLUTION_IDS.includes(solMatch[1])) {
    return { page: 'solutions', solutionId: solMatch[1] };
  }

  const toolMatch = clean.match(/^\/tools\/([a-z0-9-]+)$/);
  if (toolMatch) {
    return { page: 'tools', toolId: toolMatch[1] };
  }

  const blogMatch = clean.match(/^\/blog\/([a-z0-9-]+)$/);
  if (blogMatch) {
    const exists = SEO_ARTICLES.some((a) => a.slug === blogMatch[1]);
    return exists ? { page: 'blog', articleSlug: blogMatch[1] } : { page: 'blog' };
  }

  const legalMatch = clean.match(/^\/legal\/([a-z0-9-]+)$/);
  if (legalMatch && (VALID_LEGAL_IDS as readonly string[]).includes(legalMatch[1])) {
    return { page: 'legal', legalId: legalMatch[1] as LegalPageId };
  }

  return { page: 'home' };
}

export interface ComputedPageSeo {
  title: string;
  description: string;
  robots: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  locale: string;
  alternateLocales: string[];
  hreflangs: Array<{ lang: string; href: string }>;
  jsonLd: Array<Record<string, unknown>>;
}

function buildBreadcrumb(origin: string, items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${origin}${item.path}`,
    })),
  };
}

function buildOrganization(origin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: origin,
    logo: `${origin}${DEFAULT_OG_IMAGE}`,
    description:
      'Local search visibility, Google Maps optimization, 5-star review automation, PRO websites, AI voice receptionists, CRM, QR codes, and digital vCards.',
    areaServed: ['US', 'FR', 'ES', 'CA', 'GB'],
    availableLanguage: ['English', 'French', 'Spanish'],
  };
}

function buildHreflangs(origin: string, path: string): Array<{ lang: string; href: string }> {
  const base = `${origin}${path}`;
  return [
    { lang: 'en', href: `${base}?lang=en` },
    { lang: 'fr', href: `${base}?lang=fr` },
    { lang: 'es', href: `${base}?lang=es` },
    { lang: 'x-default', href: base },
  ];
}

export function getPageSeo(route: RouteState, lang: Lang, rawOrigin: string): ComputedPageSeo {
  const origin = rawOrigin.replace(/\/+$/, '');
  const path = routeToPath(route);
  const canonicalUrl = `${origin}${path}`;
  const alternateLocales = SUPPORTED_LANGS.filter((l) => l !== lang).map((l) => OG_LOCALE[l]);
  const defaultImg = `${origin}${DEFAULT_OG_IMAGE}`;
  const homeLabel = lang === 'fr' ? 'Accueil' : lang === 'es' ? 'Inicio' : 'Home';

  let title = '';
  let description = '';
  let robots = 'index, follow, max-image-preview:large, max-snippet:-1';
  let ogType: 'website' | 'article' = 'website';
  let ogImage = defaultImg;
  let ogImageAlt = 'LocalBoost — Local Search Visibility & Growth Platform';
  const jsonLd: Array<Record<string, unknown>> = [];

  if (route.page === 'home') {
    title =
      lang === 'fr'
        ? 'LocalBoost – SEO local, avis Google & croissance IA'
        : lang === 'es'
        ? 'LocalBoost – SEO local, reseñas Google e IA'
        : 'LocalBoost – Local SEO, Reviews & Growth Platform';
    description =
      lang === 'fr'
        ? 'Dominez Google Maps, automatisez vos avis 5 étoiles, lancez un site SEO/GEO/AEO, pilotez l’IA vocale, CRM, QR codes et vCards avec LocalBoost.'
        : lang === 'es'
        ? 'Domina Google Maps, automatiza reseñas 5 estrellas, lanza webs SEO/GEO/AEO, gestiona voz IA, CRM, códigos QR y vCards con LocalBoost.'
        : 'Rank higher on Google Maps, automate 5-star reviews, launch SEO/GEO websites, manage AI calls, CRM, free QR codes, and vCards with LocalBoost.';
    jsonLd.push(
      buildOrganization(origin),
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        url: origin,
        inLanguage: ['en', 'fr', 'es'],
        potentialAction: {
          '@type': 'SearchAction',
          target: `${origin}/blog?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: SITE_NAME,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        url: origin,
        description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      }
    );
  } else if (route.page === 'service') {
    const meta = SEO_SERVICE_META[route.serviceId];
    title = meta.title[lang];
    description = meta.description[lang];
    ogImageAlt = meta.name[lang];
    jsonLd.push(
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: meta.name[lang],
        description,
        provider: { '@type': 'Organization', name: SITE_NAME, url: origin },
        areaServed: 'Worldwide',
        url: canonicalUrl,
      },
      buildBreadcrumb(origin, [
        { name: homeLabel, path: '/' },
        { name: meta.name[lang], path },
      ])
    );
  } else if (route.page === 'features') {
    title =
      lang === 'fr'
        ? 'Fonctionnalités SEO local, IA & CRM | LocalBoost'
        : lang === 'es'
        ? 'Funciones de SEO local, IA y CRM | LocalBoost'
        : 'All Local SEO, AI & CRM Features | LocalBoost';
    description =
      lang === 'fr'
        ? 'Explorez les 8 catégories de fonctionnalités LocalBoost : audit 116 facteurs, grille Maps, visibilité IA, avis, sites PRO, voix IA et CRM.'
        : lang === 'es'
        ? 'Explora las 8 categorías de LocalBoost: auditoría de 116 factores, mapa Maps, visibilidad IA, reseñas, webs PRO, voz IA y CRM.'
        : 'Explore all 8 LocalBoost capability suites: 116-factor audits, geo-grid tracking, AI search visibility, reviews, websites, voice AI, and CRM.';
    jsonLd.push(
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
      },
      buildBreadcrumb(origin, [
        { name: homeLabel, path: '/' },
        { name: lang === 'fr' ? 'Fonctionnalités' : lang === 'es' ? 'Funciones' : 'Features', path },
      ])
    );
  } else if (route.page === 'solutions') {
    const sol = route.solutionId ? SOLUTION_NAMES[route.solutionId] : null;
    if (sol) {
      title =
        lang === 'fr'
          ? `Solutions SEO local pour ${sol.fr} | LocalBoost`
          : lang === 'es'
          ? `Soluciones SEO local para ${sol.es} | LocalBoost`
          : `Local SEO Solutions for ${sol.en} | LocalBoost`;
      description =
        lang === 'fr'
          ? `Découvrez la combinaison de services LocalBoost conçue pour les ${sol.fr.toLowerCase()} : Google Maps, avis 5 étoiles, IA vocale et CRM.`
          : lang === 'es'
          ? `Descubre la combinación de servicios LocalBoost para ${sol.es.toLowerCase()}: Google Maps, reseñas, voz IA y CRM.`
          : `Discover the recommended LocalBoost growth stack for ${sol.en.toLowerCase()}: Google Maps SEO, 5-star reviews, AI calls, and CRM.`;
    } else {
      title =
        lang === 'fr'
          ? 'Solutions par secteur local | LocalBoost'
          : lang === 'es'
          ? 'Soluciones por sector local | LocalBoost'
          : 'Local Business Solutions by Industry | LocalBoost';
      description =
        lang === 'fr'
          ? 'Parcours dédiés pour services à domicile, commerces, agences SEO, restaurants, hôtels, multi-sites et professions libérales.'
          : lang === 'es'
          ? 'Flujos dedicados para servicios del hogar, comercios, agencias SEO, restaurantes, hoteles, marcas multiubicación y clínicas.'
          : 'Tailored local SEO, review, website, and AI communication stacks for home services, restaurants, hotels, agencies, and retail brands.';
    }
    jsonLd.push(
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
      },
      buildBreadcrumb(origin, [
        { name: homeLabel, path: '/' },
        { name: lang === 'fr' ? 'Solutions' : lang === 'es' ? 'Soluciones' : 'Solutions', path: '/solutions' },
        ...(sol ? [{ name: sol[lang], path }] : []),
      ])
    );
  } else if (route.page === 'pricing') {
    title =
      lang === 'fr'
        ? 'Tarifs & Formules SEO local | LocalBoost'
        : lang === 'es'
        ? 'Precios y planes de SEO local | LocalBoost'
        : 'Pricing & Local Growth Packages | LocalBoost';
    description =
      lang === 'fr'
        ? 'Comparez nos 4 formules transparentes (Free, Starter, Growth, Pro) et nos sites web SEO/GEO/AEO mensuels sans frais cachés.'
        : lang === 'es'
        ? 'Compara nuestros 4 planes transparentes (Free, Starter, Growth, Pro) y webs SEO/GEO/AEO mensuales sin costes ocultos.'
        : 'Compare transparent SaaS plans (Free, Starter, Growth, Pro) and monthly SEO/GEO website bundles with zero hidden setup fees.';
    jsonLd.push(
      {
        '@context': 'https://schema.org',
        '@type': 'OfferCatalog',
        name: `${SITE_NAME} Pricing`,
        url: canonicalUrl,
        itemListElement: [
          { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD' },
          { '@type': 'Offer', name: 'Starter', price: '97', priceCurrency: 'USD' },
          { '@type': 'Offer', name: 'Growth', price: '124', priceCurrency: 'USD' },
          { '@type': 'Offer', name: 'Pro', price: '169', priceCurrency: 'USD' },
        ],
      },
      buildBreadcrumb(origin, [
        { name: homeLabel, path: '/' },
        { name: lang === 'fr' ? 'Tarifs' : lang === 'es' ? 'Precios' : 'Pricing', path },
      ])
    );
  } else if (route.page === 'tools') {
    title =
      lang === 'fr'
        ? '10 outils SEO locaux, QR codes & vCard gratuits | LocalBoost'
        : lang === 'es'
        ? '10 herramientas SEO, QR y vCard gratis | LocalBoost'
        : '10 Free Local SEO, QR Code & vCard Tools | LocalBoost';
    description =
      lang === 'fr'
        ? 'Utilisez nos 10 outils gratuits directement dans votre navigateur : SEO local, codes QR dynamiques, cartes vCard numériques et générateurs.'
        : lang === 'es'
        ? 'Usa nuestras 10 herramientas gratis en el navegador: SEO local, códigos QR dinámicos, tarjetas vCard digitales y generadores prácticos.'
        : 'Use 10 free browser-based tools including local SEO helpers, dynamic QR code generator, and digital vCard creator with instant downloads.';
    jsonLd.push(
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: title,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        url: canonicalUrl,
        description,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      buildBreadcrumb(origin, [
        { name: homeLabel, path: '/' },
        { name: lang === 'fr' ? 'Outils gratuits' : lang === 'es' ? 'Herramientas gratis' : 'Free Tools', path: '/tools' },
      ])
    );
  } else if (route.page === 'blog') {
    const article = route.articleSlug
      ? SEO_ARTICLES.find((a) => a.slug === route.articleSlug)
      : null;
    if (article) {
      title = clampText(`${article.title[lang]} | ${SITE_NAME}`, 65);
      description = clampText(article.description[lang], 160);
      ogType = 'article';
      ogImageAlt = article.title[lang];
      jsonLd.push(
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title[lang],
          description,
          inLanguage: lang,
          datePublished: article.date,
          dateModified: SITE_UPDATED_AT,
          articleSection: article.category[lang],
          author: { '@type': 'Organization', name: SITE_NAME, url: origin },
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            logo: { '@type': 'ImageObject', url: defaultImg },
          },
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
          image: defaultImg,
        },
        buildBreadcrumb(origin, [
          { name: homeLabel, path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: article.title[lang], path },
        ])
      );
    } else {
      title =
        lang === 'fr'
          ? 'Blog SEO local, avis Google & IA vocale | LocalBoost'
          : lang === 'es'
          ? 'Blog de SEO local, reseñas e IA de voz | LocalBoost'
          : 'Local SEO, Reviews & AI Growth Blog | LocalBoost';
      description =
        lang === 'fr'
          ? '20 guides pratiques sur Google Maps, les avis 5 étoiles, la visibilité IA (GEO), l’accueil vocal IA et la gestion client locale.'
          : lang === 'es'
          ? '20 guías prácticas sobre Google Maps, reseñas 5 estrellas, visibilidad IA (GEO), voz IA y gestión de clientes locales.'
          : '20 practical guides covering Google Maps rankings, 5-star reviews, AI search visibility (GEO), AI voice receptionists, and local CRM.';
      jsonLd.push(
        {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: title,
          description,
          url: canonicalUrl,
          inLanguage: lang,
          publisher: { '@type': 'Organization', name: SITE_NAME, url: origin },
        },
        buildBreadcrumb(origin, [
          { name: homeLabel, path: '/' },
          { name: 'Blog', path: '/blog' },
        ])
      );
    }
  } else if (route.page === 'legal') {
    const meta = LEGAL_META[route.legalId];
    title = meta.title[lang];
    description = meta.description[lang];
    jsonLd.push(
      {
        '@context': 'https://schema.org',
        '@type': route.legalId === 'contact' ? 'ContactPage' : 'WebPage',
        name: title,
        description,
        url: canonicalUrl,
        inLanguage: lang,
      },
      buildBreadcrumb(origin, [
        { name: homeLabel, path: '/' },
        { name: meta.title[lang].replace(` | ${SITE_NAME}`, ''), path },
      ])
    );
  } else if (route.page === 'demo-app') {
    title = `${SITE_NAME} App Workspace`;
    description = 'LocalBoost interactive client and admin workspace preview.';
    robots = 'noindex, nofollow';
  }

  return {
    title,
    description,
    robots,
    canonicalUrl,
    ogType,
    ogImage,
    ogImageAlt,
    locale: OG_LOCALE[lang],
    alternateLocales,
    hreflangs: buildHreflangs(origin, path),
    jsonLd,
  };
}

export function buildRobotsTxt(rawOrigin: string): string {
  const origin = rawOrigin.replace(/\/+$/, '');
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /app',
    '',
    '# AI Search & Answer Engine Crawlers (GEO / AEO)',
    'User-agent: GPTBot',
    'Allow: /',
    'Disallow: /api/',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    'Disallow: /api/',
    '',
    'User-agent: ChatGPT-User',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    'Disallow: /api/',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    'Disallow: /api/',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    'User-agent: Applebot-Extended',
    'Allow: /',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    `# AI Guide: ${origin}/llms.txt`,
    '',
  ].join('\n');
}

export function buildSitemapXml(rawOrigin: string): string {
  const origin = rawOrigin.replace(/\/+$/, '');
  const entries: Array<{ path: string; lastmod: string; changefreq: string; priority: string }> = [
    { path: '/', lastmod: SITE_UPDATED_AT, changefreq: 'weekly', priority: '1.0' },
    { path: '/features', lastmod: SITE_UPDATED_AT, changefreq: 'monthly', priority: '0.9' },
    { path: '/pricing', lastmod: SITE_UPDATED_AT, changefreq: 'weekly', priority: '0.9' },
    { path: '/solutions', lastmod: SITE_UPDATED_AT, changefreq: 'monthly', priority: '0.85' },
    { path: '/tools', lastmod: SITE_UPDATED_AT, changefreq: 'monthly', priority: '0.9' },
    { path: '/blog', lastmod: SITE_UPDATED_AT, changefreq: 'weekly', priority: '0.85' },
    ...VALID_SERVICE_IDS.map((id) => ({
      path: `/services/${id}`,
      lastmod: SITE_UPDATED_AT,
      changefreq: 'monthly',
      priority: '0.9',
    })),
    ...SEO_SOLUTION_IDS.map((id) => ({
      path: `/solutions/${id}`,
      lastmod: SITE_UPDATED_AT,
      changefreq: 'monthly',
      priority: '0.75',
    })),
    ...SEO_ARTICLES.map((a) => ({
      path: `/blog/${a.slug}`,
      lastmod: a.date,
      changefreq: 'monthly',
      priority: '0.8',
    })),
    ...VALID_LEGAL_IDS.map((id) => ({
      path: `/legal/${id}`,
      lastmod: SITE_UPDATED_AT,
      changefreq: 'yearly',
      priority: id === 'contact' ? '0.7' : '0.4',
    })),
  ];

  const urls = entries
    .map((e) => {
      const loc = `${origin}${e.path}`;
      const alternates = [
        `<xhtml:link rel="alternate" hreflang="en" href="${loc}?lang=en" />`,
        `<xhtml:link rel="alternate" hreflang="fr" href="${loc}?lang=fr" />`,
        `<xhtml:link rel="alternate" hreflang="es" href="${loc}?lang=es" />`,
        `<xhtml:link rel="alternate" hreflang="x-default" href="${loc}" />`,
      ].join('\n    ');
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n    ${alternates}\n  </url>`;
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    urls,
    '</urlset>',
    '',
  ].join('\n');
}

export function buildLlmsTxt(rawOrigin: string): string {
  const origin = rawOrigin.replace(/\/+$/, '');
  const serviceLines = VALID_SERVICE_IDS.map(
    (id) => `- [${SEO_SERVICE_META[id].name.en}](${origin}/services/${id}): ${SEO_SERVICE_META[id].description.en}`
  ).join('\n');
  const articleLines = SEO_ARTICLES.map(
    (a) => `- [${a.title.en}](${origin}/blog/${a.slug}): ${a.description.en}`
  ).join('\n');

  return `# ${SITE_NAME}

> Local search visibility, Google Maps ranking, 5-star review automation, PRO & 3D websites, AI voice receptionists, simple CRM, free dynamic QR codes, and digital vCards for home services and local businesses. Available in English, French, and Spanish.

## Key Pages
- [Home](${origin}/): Overview of the LocalBoost local visibility, trust, and conversion platform.
- [Features](${origin}/features): 8 capability suites covering audits, geo-grids, AI search visibility, reviews, websites, voice AI, and CRM.
- [Pricing](${origin}/pricing): Transparent SaaS plans — Free ($0), Starter ($97/mo), Growth ($124/mo), Pro ($169/mo) — plus monthly SEO/GEO website bundles.
- [Solutions by Industry](${origin}/solutions): Tailored stacks for Home Services, Local Businesses, SEO Agencies, Consultants, Multi-location Brands, Restaurants, Hotels, Professional Services, and Retail.
- [Free Tools](${origin}/tools): 10 free browser-based tools including local SEO utilities, dynamic QR code generator, and digital vCard creator.
- [Blog & Practical Guides](${origin}/blog): 20 guides on Google Maps, reviews, AI search (GEO), AI voice receptionists, and local CRM.
- [Contact](${origin}/legal/contact): Reach the LocalBoost team.

## Services
${serviceLines}

## Guides & Resources
${articleLines}

## Technical & Policies
- [Sitemap](${origin}/sitemap.xml)
- [Privacy Policy](${origin}/legal/privacy)
- [Terms](${origin}/legal/terms)
- [GDPR](${origin}/legal/gdpr)
- [Refund Policy](${origin}/legal/refunds): 30-day money-back guarantee on eligible plans.
`;
}

export function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Injects route-specific <title>, meta, OpenGraph, Twitter, canonical, hreflang,
 * and Schema.org JSON-LD tags into dist/index.html for crawlers and link previews.
 */
export function injectSeoIntoHtml(html: string, seo: ComputedPageSeo, lang: Lang): string {
  const safeTitle = escapeHtmlAttr(seo.title);
  const safeDesc = escapeHtmlAttr(seo.description);
  const safeCanonical = escapeHtmlAttr(seo.canonicalUrl);
  const safeImage = escapeHtmlAttr(seo.ogImage);
  const safeImageAlt = escapeHtmlAttr(seo.ogImageAlt);
  const safeRobots = escapeHtmlAttr(seo.robots);

  const headBlock = [
    `<title>${safeTitle}</title>`,
    `<meta name="description" content="${safeDesc}" />`,
    `<meta name="robots" content="${safeRobots}" />`,
    `<meta name="author" content="${SITE_NAME}" />`,
    `<link rel="canonical" href="${safeCanonical}" />`,
    ...seo.hreflangs.map(
      (h) => `<link rel="alternate" hreflang="${escapeHtmlAttr(h.lang)}" href="${escapeHtmlAttr(h.href)}" />`
    ),
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:title" content="${safeTitle}" />`,
    `<meta property="og:description" content="${safeDesc}" />`,
    `<meta property="og:url" content="${safeCanonical}" />`,
    `<meta property="og:locale" content="${escapeHtmlAttr(seo.locale)}" />`,
    ...seo.alternateLocales.map(
      (loc) => `<meta property="og:locale:alternate" content="${escapeHtmlAttr(loc)}" />`
    ),
    `<meta property="og:image" content="${safeImage}" />`,
    `<meta property="og:image:alt" content="${safeImageAlt}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    `<meta name="twitter:description" content="${safeDesc}" />`,
    `<meta name="twitter:image" content="${safeImage}" />`,
    `<script type="application/ld+json" id="lb-jsonld">${JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');

  let out = html.replace(/<html lang="[^"]*">/i, `<html lang="${lang}">`);
  // Remove previously declared title / description / og / twitter / canonical / jsonld tags before injecting fresh ones
  out = out.replace(
    /<!-- SEO_START -->[\s\S]*?<!-- SEO_END -->/i,
    `<!-- SEO_START -->\n    ${headBlock}\n    <!-- SEO_END -->`
  );
  return out;
}
