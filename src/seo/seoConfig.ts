import type { Lang, LegalPageId, LocalizedText, RouteState, ServiceId } from '../types/site';
import { CRM_SEO_ARTICLES } from '../data/crmSeoArticles';

export const SITE_NAME = 'LocalBoost';
export const DEFAULT_OG_IMAGE = '/pwa-512x512.png';
export const SITE_UPDATED_AT = '2027-01-02';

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
  'logo-studio',
  'email-signature',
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
 * Pure metadata catalog for all 52 SEO & CRM service guides so Node (server.ts) can emit
 * sitemap.xml, llms.txt, llms-full.txt, and SSR meta tags without importing Vite image assets.
 */
export const SEO_ARTICLES: readonly SeoArticleEntry[] = [
  {
    slug: 'complete-seo-local-geo-aeo-map',
    date: '2026-12-27',
    category: { en: 'AI Search', fr: 'Recherche IA', es: 'Búsqueda IA' },
    title: {
      en: 'Complete SEO, Local & AI Search (GEO) Map Guide',
      fr: 'Carte complète SEO, Local & Recherche IA (GEO)',
      es: 'Mapa completo de SEO, Local y Búsqueda IA (GEO)',
    },
    description: {
      en: 'Master all 6 pillars of modern SEO: Content, On-Page, Technical, Off-Page, Local SEO, and AI Search (GEO/AEO) for Google, ChatGPT, and Gemini.',
      fr: 'Maîtrisez les 6 piliers du SEO moderne : Contenu, On-Page, Technique, Off-Page, SEO Local et Recherche IA (GEO/AEO) sur Google et les IA.',
      es: 'Domina los 6 pilares del SEO moderno: Contenido, On-Page, Técnico, Off-Page, Local y Búsqueda IA (GEO/AEO) en Google, ChatGPT y Gemini.',
    },
  },
  {
    slug: 'dynamic-qr-codes-local-business',
    date: '2026-12-27',
    category: { en: 'QR Codes', fr: 'Codes QR', es: 'Códigos QR' },
    title: {
      en: 'Dynamic QR Codes for Local Businesses: Complete Guide',
      fr: 'Codes QR dynamiques pour pros locaux : guide complet',
      es: 'Códigos QR dinámicos para negocios locales: guía',
    },
    description: {
      en: 'Create editable, branded dynamic QR codes for Google reviews, menus, Wi-Fi, and bookings without ever reprinting signs or table cards.',
      fr: 'Créez des codes QR dynamiques modifiables pour avis Google, menus, Wi-Fi et rendez-vous sans jamais réimprimer vos supports en boutique.',
      es: 'Crea códigos QR dinámicos editables para reseñas Google, menús, Wi-Fi y reservas sin tener que reimprimir carteles ni tarjetas de mesa.',
    },
  },
  {
    slug: 'digital-vcard-business-cards',
    date: '2026-12-27',
    category: { en: 'vCard', fr: 'vCard', es: 'vCard' },
    title: {
      en: 'Digital vCards: Modern Business Cards That Convert',
      fr: 'Cartes de visite digitales vCard : guide pratique',
      es: 'vCards digitales: tarjetas que convierten contactos',
    },
    description: {
      en: 'Replace forgotten paper business cards with a sleek digital vCard featuring one-tap contact save, WhatsApp, Google Maps, and a paired QR code.',
      fr: 'Remplacez les cartes papier oubliées par une vCard digitale élégante avec ajout contact en un clic, WhatsApp, Google Maps et QR code associé.',
      es: 'Sustituye las tarjetas de papel por una vCard digital con guardado en un toque, WhatsApp, Google Maps y código QR vinculado para tus clientes.',
    },
  },
  {
    slug: 'free-local-seo-tools-guide',
    date: '2026-12-26',
    category: { en: 'Free Tools', fr: 'Outils gratuits', es: 'Herramientas gratis' },
    title: {
      en: '8 Free Local SEO Tools Every Business Should Use',
      fr: '8 outils SEO locaux gratuits pour votre entreprise',
      es: '8 herramientas SEO locales gratis para tu negocio',
    },
    description: {
      en: 'Explore 8 free browser-based LocalBoost utilities to audit NAP consistency, build review links, check keywords, and generate schema markup fast.',
      fr: 'Découvrez 8 outils gratuits LocalBoost pour vérifier votre cohérence NAP, créer des liens d’avis, analyser vos mots-clés et générer du schema.',
      es: 'Descubre 8 herramientas gratuitas de LocalBoost para revisar NAP, crear enlaces de reseña, validar palabras clave y generar marcado schema.',
    },
  },
  {
    slug: 'initial-google-business-profile-audit',
    date: '2026-12-26',
    category: { en: 'Local SEO', fr: 'SEO Local', es: 'SEO Local' },
    title: {
      en: 'Initial Google Business Profile Audit: What to Fix',
      fr: 'Audit initial Google Business : les points à corriger',
      es: 'Auditoría inicial de Google Business: qué revisar',
    },
    description: {
      en: 'Run your initial Google Business Profile audit free to spot missing categories, broken links, weak photos, and local ranking gaps in minutes.',
      fr: 'Lancez votre audit initial Google Business gratuit pour repérer catégories manquantes, liens cassés, photos faibles et freins locaux vite.',
      es: 'Realiza tu auditoría inicial gratis de Google Business para detectar categorías ausentes, enlaces rotos y oportunidades de mejora en minutos.',
    },
  },
  {
    slug: 'interactive-client-portal-preview',
    date: '2026-12-26',
    category: { en: 'Free Tools', fr: 'Outils gratuits', es: 'Herramientas gratis' },
    title: {
      en: 'Inside the Interactive LocalBoost Client Portal Preview',
      fr: 'Aperçu portail client interactif LocalBoost : guide',
      es: 'Vista previa del portal cliente interactivo',
    },
    description: {
      en: 'Explore rankings, reviews, QR codes, websites, and CRM workflows inside the interactive client portal preview before upgrading a single dollar.',
      fr: 'Testez suivi Maps, avis, codes QR, sites web et CRM dans l’aperçu interactif du portail client LocalBoost avant de souscrire un forfait.',
      es: 'Explora posiciones, reseñas, códigos QR, webs y CRM dentro de la vista previa interactiva del portal cliente antes de elegir tu plan.',
    },
  },
  {
    slug: 'gmb-profile-creation-optimization',
    date: '2026-12-25',
    category: { en: 'Local SEO', fr: 'SEO Local', es: 'SEO Local' },
    title: {
      en: 'Google Business Profile Creation & Optimization Guide',
      fr: 'Création et optimisation de fiche GMB : guide complet',
      es: 'Creación y optimización de ficha GMB: guía completa',
    },
    description: {
      en: 'Launch a verified Google Business Profile or optimize your existing GMB listing to attract higher-intent local calls, visits, and quote requests.',
      fr: 'Créez une fiche Google Business validée ou optimisez votre fiche GMB existante pour capter davantage d’appels, visites et devis locaux.',
      es: 'Crea una ficha Google Business verificada u optimiza tu perfil GMB actual para atraer más llamadas, visitas y presupuestos en tu zona.',
    },
  },
  {
    slug: 'google-maps-116-factor-audit',
    date: '2026-12-25',
    category: { en: 'Local SEO', fr: 'SEO Local', es: 'SEO Local' },
    title: {
      en: '116-Factor Google Maps Audit & Weekly Fixes Explained',
      fr: 'Audit 116 facteurs & correctifs hebdo : explications',
      es: 'Auditoría de 116 factores y mejoras semanales',
    },
    description: {
      en: 'Understand how automated 116-factor audits and weekly fixes uncover hidden Google Maps ranking issues before competitors overtake your zone.',
      fr: 'Découvrez comment l’audit hebdomadaire sur 116 facteurs et ses correctifs détectent les freins Google Maps avant vos concurrents locaux.',
      es: 'Descubre cómo la auditoría semanal de 116 factores y sus correcciones detectan frenos en Google Maps antes de que te superen otros negocios.',
    },
  },
  {
    slug: '49-point-geo-grid-rank-tracking',
    date: '2026-12-24',
    category: { en: 'Local SEO', fr: 'SEO Local', es: 'SEO Local' },
    title: {
      en: '49-Point Local Geo-Grid Tracking With Custom Radius',
      fr: 'Grille géographique 49 points & rayon personnalisé',
      es: 'Mapa geo-local de 49 puntos con radio personalizado',
    },
    description: {
      en: 'See your true Google Maps ranking street by street using a 49-point geo-grid with adjustable custom radius instead of misleading single averages.',
      fr: 'Visualisez votre vraie position Google Maps rue par rue grâce à une grille de 49 points à rayon personnalisé plutôt qu’une moyenne trompeuse.',
      es: 'Consulta tu posición real en Google Maps calle por calle con un mapa geo de 49 puntos y radio ajustable en lugar de promedios engañosos.',
    },
  },
  {
    slug: 'automated-5-star-review-requests-reactivation',
    date: '2026-12-24',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Automated 5-Star Review Requests & Client Reactivation',
      fr: 'Avis 5 étoiles auto & relance anciens clients (300/m)',
      es: 'Reseñas 5 estrellas y reactivación de clientes (300)',
    },
    description: {
      en: 'Send up to 300 monthly automated review requests and 300 past-customer reactivation invites by SMS or email to grow Google ratings steadily.',
      fr: 'Envoyez jusqu’à 300 demandes d’avis et 300 relances d’anciens clients par mois (SMS/e-mail) pour booster durablement votre note Google.',
      es: 'Envía hasta 300 solicitudes de reseñas y 300 reactivaciones de clientes previos al mes por SMS o email para elevar tu puntuación en Google.',
    },
  },
  {
    slug: 'missed-call-sms-recovery-alerts',
    date: '2026-12-23',
    category: { en: 'Voice & Calls', fr: 'Voix & Appels', es: 'Voz y Llamadas' },
    title: {
      en: 'Missed-Call SMS Recovery & Alerts for Local Teams',
      fr: 'Rappel SMS sur appel manqué & alertes : guide complet',
      es: 'SMS por llamada perdida y alertas instantáneas',
    },
    description: {
      en: 'Stop losing urgent local callers to competitors by triggering instant missed-call text-back SMS replies and real-time team alerts automatically.',
      fr: 'Retenez chaque appelant urgent grâce au rappel SMS automatique dès un appel manqué et aux alertes en temps réel pour votre équipe.',
      es: 'Evita perder llamadas urgentes enviando un SMS automático inmediato ante cada llamada perdida junto con alertas para todo tu equipo.',
    },
  },
  {
    slug: 'google-posts-automation-3-per-week',
    date: '2026-12-23',
    category: { en: 'Local SEO', fr: 'SEO Local', es: 'SEO Local' },
    title: {
      en: 'Google Posts Auto-Publishing: 3 Weekly Updates Guide',
      fr: 'Google Posts automatisés (3/semaine) : guide SEO',
      es: 'Google Posts automáticos (3/semana): guía local',
    },
    description: {
      en: 'Keep your Google Business Profile active year-round with AI-drafted, scheduled, and auto-published Google Posts published 3 times every week.',
      fr: 'Gardez votre fiche Google Business active toute l’année avec 3 Google Posts rédigés, planifiés et publiés automatiquement chaque semaine.',
      es: 'Mantén activa tu ficha Google Business todo el año con 3 Google Posts creados, programados y publicados automáticamente cada semana.',
    },
  },
  {
    slug: 'google-photos-video-updates-maps',
    date: '2026-12-22',
    category: { en: 'Local SEO', fr: 'SEO Local', es: 'SEO Local' },
    title: {
      en: 'Google Photos & Video Clip Updates: 3/Week Playbook',
      fr: 'Google Photos & clips vidéo (3/semaine) : guide Maps',
      es: 'Fotos y clips de vídeo en Google Maps (3/semana)',
    },
    description: {
      en: 'Lift Google Maps trust and clicks by uploading 3 authentic photos or short video clips every week to showcase real work, teams, and locations.',
      fr: 'Augmentez confiance et clics sur Google Maps en ajoutant 3 photos ou courtes vidéos chaque semaine pour montrer votre équipe et vos chantiers.',
      es: 'Aumenta confianza y clics en Google Maps publicando 3 fotos o vídeos cortos cada semana para mostrar tu trabajo real, equipo e instalaciones.',
    },
  },
  {
    slug: 'automated-review-replies-manager',
    date: '2026-12-22',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Automated Review Replies & Centralized Review Manager',
      fr: 'Réponses auto aux avis & gestionnaire centralisé',
      es: 'Respuestas automáticas y gestor central de reseñas',
    },
    description: {
      en: 'Reply to every Google review in your authentic brand tone with optional auto-send, expert response support, and one calm centralized review inbox.',
      fr: 'Répondez à chaque avis Google avec votre propre ton (envoi auto optionnel), conseils dédiés et boîte centralisée pour piloter votre réputation.',
      es: 'Responde cada reseña en Google con el tono de tu marca, envío automático opcional, soporte experto y una bandeja centralizada para tu equipo.',
    },
  },
  {
    slug: 'ai-visibility-chatgpt-claude-perplexity-gemini',
    date: '2026-12-21',
    category: { en: 'AI Search', fr: 'Recherche IA', es: 'Búsqueda IA' },
    title: {
      en: 'AI Visibility: Rank in ChatGPT, Claude & Gemini',
      fr: 'Visibilité IA : ChatGPT, Claude, Perplexity & Gemini',
      es: 'Visibilidad IA: ChatGPT, Claude, Perplexity y Gemini',
    },
    description: {
      en: 'Track and strengthen whether ChatGPT, Claude, Perplexity, and Gemini recommend your business when local customers ask AI for trusted providers.',
      fr: 'Suivez et renforcez la présence de votre entreprise dans les réponses de ChatGPT, Claude, Perplexity et Gemini pour capter la recherche IA.',
      es: 'Mide y refuerza si ChatGPT, Claude, Perplexity y Gemini recomiendan tu negocio cuando los clientes locales buscan servicios con IA.',
    },
  },
  {
    slug: 'google-maps-search-ranking-competitor-tracking',
    date: '2026-12-21',
    category: { en: 'Local SEO', fr: 'SEO Local', es: 'SEO Local' },
    title: {
      en: 'Google Maps, Search Rankings & Competitor Tracking',
      fr: 'Suivi Google Maps, Recherche, stats & concurrents',
      es: 'Seguimiento Maps, Búsqueda, datos y competidores',
    },
    description: {
      en: 'Track Google Maps and organic Search rankings alongside live performance stats and competitor activity so every local marketing move pays off.',
      fr: 'Suivez vos positions Google Maps et Recherche, vos statistiques en direct et les actions concurrentes pour piloter votre croissance locale.',
      es: 'Controla tus posiciones en Google Maps y Búsqueda junto a estadísticas en vivo y movimientos de la competencia para tomar mejores decisiones.',
    },
  },
  {
    slug: 'gmb-profile-protection-whatsapp-alerts',
    date: '2026-12-20',
    category: { en: 'Local SEO', fr: 'SEO Local', es: 'SEO Local' },
    title: {
      en: '24/7 GMB Profile Protection & Instant WhatsApp Alerts',
      fr: 'Protection fiche GMB 24/7 & alertes WhatsApp',
      es: 'Protección ficha GMB 24/7 y alertas por WhatsApp',
    },
    description: {
      en: 'Defend your Google Business Profile 24/7 against unauthorized edits to hours, phone, or address with instant WhatsApp alerts you can fix fast.',
      fr: 'Protégez votre fiche Google Business 24/7 contre les modifications non autorisées grâce aux alertes WhatsApp instantanées sur mobile.',
      es: 'Protege tu ficha de Google Business 24/7 frente a cambios no autorizados en horarios, teléfono o dirección con alertas inmediatas por WhatsApp.',
    },
  },
  {
    slug: 'local-citations-reports-management',
    date: '2026-12-20',
    category: { en: 'Local SEO', fr: 'SEO Local', es: 'SEO Local' },
    title: {
      en: 'Local Citations, Report Manager & Flexible Locations',
      fr: 'Citations locales, rapports & gestion multi-fiches',
      es: 'Citaciones locales, informes y gestión flexible',
    },
    description: {
      en: 'Manage local citations, share clear monthly progress reports, access affiliate info, and add or remove locations anytime with zero lock-in.',
      fr: 'Pilotez vos citations locales, partagez des rapports mensuels clairs, accédez à l’affiliation et ajustez vos fiches librement sans engagement.',
      es: 'Gestiona citaciones locales, comparte informes mensuales claros, accede al programa de referidos y ajusta tus ubicaciones sin permanencia.',
    },
  },
  {
    slug: 'local-seo-conversion-websites',
    date: '2026-12-19',
    category: { en: 'WEB SITES', fr: 'WEB SITES', es: 'WEB SITES' },
    title: {
      en: 'WEB SITES: Conversion Sites for Local SEO & AI Search',
      fr: 'WEB SITES : sites locaux pensés SEO, GEO & devis',
      es: 'WEB SITES: webs locales para SEO, IA y presupuestos',
    },
    description: {
      en: 'Launch fast, mobile-first local websites engineered for SEO, GEO, and AEO with click-to-call, quote forms, reviews, and clean WhatsApp routing.',
      fr: 'Lancez un site web local rapide, conçu SEO/GEO/AEO avec clic-appel, formulaires devis, avis vérifiés et intégration WhatsApp directe.',
      es: 'Lanza una web local rápida diseñada para SEO, GEO y AEO con llamada directa, formularios de presupuesto, reseñas e integración WhatsApp.',
    },
  },
  {
    slug: 'schema-markup-generator-local-seo',
    date: '2026-12-19',
    category: { en: 'WEB SITES', fr: 'WEB SITES', es: 'WEB SITES' },
    title: {
      en: 'Schema Markup Generator: JSON-LD Guide for Local SEO',
      fr: 'Générateur de balises Schema JSON-LD : guide local',
      es: 'Generador de etiquetas Schema JSON-LD para SEO local',
    },
    description: {
      en: 'Generate clean LocalBusiness, Service, FAQ, and Review JSON-LD schema markup so Google and AI search engines understand your business cleanly.',
      fr: 'Créez des données structurées JSON-LD valides (LocalBusiness, Services, FAQ, Avis) pour aider Google et les IA à recommander votre entreprise.',
      es: 'Genera código JSON-LD válido (LocalBusiness, Servicios, FAQ y Reseñas) para que Google y los buscadores IA entiendan mejor tu negocio.',
    },
  },
  {
    slug: 'website-review-widgets-conversions',
    date: '2026-12-18',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Website Review Widgets: Turn Visitors Into Calls',
      fr: 'Widgets d’avis pour sites web : convertir plus',
      es: 'Widgets de reseñas en tu web para convertir más',
    },
    description: {
      en: 'Embed live Google 5-star review carousels, badges, and trust walls directly on your website pages to lift quote requests and booking conversions.',
      fr: 'Intégrez des carrousels et badges d’avis Google 5 étoiles en direct sur votre site web pour rassurer instantanément et augmenter vos devis.',
      es: 'Inserta carruseles e insignias de reseñas Google 5 estrellas en tu sitio web para reforzar la confianza y aumentar tus solicitudes de reserva.',
    },
  },
  {
    slug: 'review-to-social-media-publishing',
    date: '2026-12-18',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Review-to-Social Publishing: Turn 5★ Praise Into Posts',
      fr: 'Publication d’avis sur les réseaux sociaux : guide',
      es: 'Publicación de reseñas en redes sociales: guía',
    },
    description: {
      en: 'Automatically turn your best 5-star Google reviews into polished branded graphics ready to publish across Instagram, Facebook, and Google Posts.',
      fr: 'Transformez automatiquement vos meilleurs avis 5 étoiles en visuels élégants prêts à publier sur Instagram, Facebook et Google Posts.',
      es: 'Convierte automáticamente tus mejores reseñas de 5 estrellas en imágenes listas para publicar en Instagram, Facebook y Google Posts.',
    },
  },
  {
    slug: 'crm-tools-local-business-guide',
    date: '2026-12-17',
    category: { en: 'CRM & TOOLS', fr: 'CRM & TOOLS', es: 'CRM & TOOLS' },
    title: {
      en: 'CRM & TOOLS: Simple Client Tracking & Card Scanner',
      fr: 'CRM & TOOLS : suivi clients et scanner de cartes',
      es: 'CRM & TOOLS: gestión de clientes y escáner OCR',
    },
    description: {
      en: 'Organize calls, Google Maps addresses, follow-up reminders, business card OCR scans, and review workflows inside one calm CRM & TOOLS workspace.',
      fr: 'Centralisez appels, adresses Google Maps, relances, scan OCR de cartes de visite et demandes d’avis dans un espace CRM & TOOLS épuré.',
      es: 'Organiza llamadas, direcciones en Maps, recordatorios, escáner OCR de tarjetas y reseñas dentro de un espacio CRM & TOOLS claro y sencillo.',
    },
  },
  {
    slug: 'smart-tasks-local-growth',
    date: '2026-12-17',
    category: { en: 'CRM & TOOLS', fr: 'CRM & TOOLS', es: 'CRM & TOOLS' },
    title: {
      en: 'Smart Tasks: Weekly Action Lists for Local Visibility',
      fr: 'Tâches intelligentes : actions hebdo SEO local',
      es: 'Tareas inteligentes: acciones semanales de SEO local',
    },
    description: {
      en: 'Focus on the highest-impact local SEO steps each week with prioritized Smart Tasks that turn complex data into simple, checkable checklists.',
      fr: 'Concentrez-vous chaque semaine sur les actions SEO locales les plus rentables grâce aux tâches intelligentes priorisées et simples à valider.',
      es: 'Enfócate cada semana en las acciones locales de mayor impacto gracias a tareas inteligentes priorizadas fáciles de completar.',
    },
  },
  {
    slug: 'automatic-directory-submissions-annual-verification',
    date: '2026-12-16',
    category: { en: 'Local SEO', fr: 'SEO Local', es: 'SEO Local' },
    title: {
      en: 'Automatic Directory Submissions & Annual Checks',
      fr: 'Annuaires automatiques (20→120) & vérifications',
      es: 'Directorios automáticos (20→120) y control anual',
    },
    description: {
      en: 'See how LocalBoost boosts your business across 20, 45, and 120 top directories with ongoing annual verification checks for Google Maps and AI.',
      fr: 'Découvrez comment LocalBoost inscrit votre entreprise sur 20, 45 puis 120 annuaires avec vérifications annuelles continues pour Maps et les IA.',
      es: 'Descubre cómo LocalBoost te registra en 20, 45 y 120 directorios con verificaciones anuales continuas para fortalecer Google Maps e IA.',
    },
  },
  {
    slug: 'ai-voice-receptionist-call-summaries',
    date: '2026-12-16',
    category: { en: 'Voice & Calls', fr: 'Voix & Appels', es: 'Voz y Llamadas' },
    title: {
      en: 'AI Voice Receptionist & Instant Call Summaries Guide',
      fr: 'Accueil vocal par IA et résumés d’appels : guide',
      es: 'Recepción de voz por IA y resúmenes de llamadas',
    },
    description: {
      en: 'Answer every inbound call 24/7 with a natural multilingual AI voice receptionist that captures caller details and delivers instant call summaries.',
      fr: 'Répondez à chaque appel 24/7 grâce à un accueil vocal IA naturel et multilingue qui qualifie la demande et livre des résumés instantanés.',
      es: 'Atiende cada llamada 24/7 con una recepcionista de voz IA natural y multilingüe que recoge datos y envía resúmenes instantáneos.',
    },
  },
  {
    slug: 'free-email-signature-generator-21-templates',
    date: '2027-01-02',
    category: { en: 'Email Signatures', fr: 'Signatures e-mail', es: 'Firmas de correo' },
    title: {
      en: 'Free Email Signature Generator: 21 Pro Templates Guide',
      fr: 'Générateur de signatures e-mail gratuit : 21 modèles pros',
      es: 'Generador de firmas de correo gratis: 21 plantillas',
    },
    description: {
      en: 'Design free HTML email signatures with 21 templates (including Seal, Portrait Arch, Horizon, Brand Mark & Masthead), 11 fonts, and 1-click export.',
      fr: 'Créez des signatures e-mail HTML gratuites avec 21 modèles (dont Sceau, Portrait Arche, Horizon, Marque logo et Masthead), 11 polices et export en 1 clic.',
      es: 'Crea firmas de correo HTML gratis con 21 plantillas (incl. Sello, Retrato Arco, Horizonte, Marca y Masthead), 11 fuentes y exportación en 1 clic.',
    },
  },
  {
    slug: 'email-signature-google-reviews-local-leads',
    date: '2027-01-02',
    category: { en: 'Email Signatures', fr: 'Signatures e-mail', es: 'Firmas de correo' },
    title: {
      en: 'Turn Every Email Into Google Reviews & Local Bookings',
      fr: 'Transformer chaque e-mail en avis Google et rendez-vous',
      es: 'Convierte cada correo en reseñas Google y citas locales',
    },
    description: {
      en: 'Add a direct Google review button, booking link, photo, and consistent NAP details to every client email you send with zero extra effort.',
      fr: 'Ajoutez un bouton d’avis Google, un lien de rendez-vous, votre photo et vos coordonnées complètes à chaque e-mail client.',
      es: 'Añade un botón de reseña Google, enlace de reserva, foto y datos NAP consistentes a cada correo que envíes a tus clientes.',
    },
  },
  {
    slug: 'html-email-signature-gmail-outlook-apple-mail-guide',
    date: '2027-01-02',
    category: { en: 'Email Signatures', fr: 'Signatures e-mail', es: 'Firmas de correo' },
    title: {
      en: 'Install Clean HTML Email Signatures: Gmail, Outlook & Apple',
      fr: 'Installer une signature HTML propre : Gmail, Outlook, Apple',
      es: 'Instalar firmas HTML en Gmail, Outlook y Apple Mail',
    },
    description: {
      en: 'Learn how to copy and paste responsive HTML email signatures with dark-mode contrast and safe font fallbacks across Gmail, Outlook, and Apple Mail.',
      fr: 'Apprenez à copier-coller des signatures e-mail HTML propres avec contraste mode sombre et polices de repli sur Gmail, Outlook et Apple Mail.',
      es: 'Aprende a copiar y pegar firmas HTML limpias con contraste en modo oscuro y fuentes de respaldo en Gmail, Outlook y Apple Mail.',
    },
  },
  ...CRM_SEO_ARTICLES.map((item) => ({
    slug: item.slug,
    date: item.date,
    category: item.category,
    title: item.title,
    description: item.excerpt,
  })),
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
    name: { en: 'WEB SITES', fr: 'WEB SITES', es: 'WEB SITES' },
    title: {
      en: 'WEB SITES | LocalBoost',
      fr: 'WEB SITES | LocalBoost',
      es: 'WEB SITES | LocalBoost',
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
    name: { en: 'CRM & TOOLS (25 Services)', fr: 'CRM & TOOLS (25 services)', es: 'CRM & TOOLS (25 servicios)' },
    title: {
      en: 'CRM & TOOLS: 25 AI Services & Integrations | LocalBoost',
      fr: 'CRM & TOOLS : 25 services IA & intégrations | LocalBoost',
      es: 'CRM & TOOLS: 25 servicios IA e integraciones | LocalBoost',
    },
    description: {
      en: 'One PRO plan ($149/mo, $126/mo 3-mo, $119/mo annual) with 25 CRM, Voice AI & review tools plus ServiceTitan, Jobber, Housecall Pro, Gingr & more.',
      fr: 'Une offre unique PRO (149 $/mois, 126 $/mois sur 3 mois, 119 $/mois annuel) : 25 services CRM, IA vocale, avis et ServiceTitan, Jobber, Housecall Pro, Gingr.',
      es: 'Un único plan PRO ($149/mes, $126/mes trimestral, $119/mes anual): 25 servicios CRM, voz IA, reseñas y ServiceTitan, Jobber, Housecall Pro, Gingr.',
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
  'logo-studio': {
    name: { en: 'Free Logo & Brand Studio', fr: 'Logo & Identité Visuelle gratuit', es: 'Logo e Identidad Visual gratis' },
    title: {
      en: 'Free Logo & Brand Identity Studio (68 Palettes) | LocalBoost',
      fr: 'Studio Logo & Identité Visuelle gratuit (68 palettes) | LocalBoost',
      es: 'Estudio de Logo e Identidad Visual gratis (68 paletas) | LocalBoost',
    },
    description: {
      en: 'Create custom logos with 60+ vector concepts, 68 60/30/10 color palettes, 16 brand mockups, and free SVG, PNG, PDF & ZIP exports.',
      fr: 'Créez votre logo avec 60+ concepts vectoriels, 68 palettes 60/30/10, 16 mockups et exports gratuits SVG, PNG, PDF et ZIP.',
      es: 'Crea tu logo con 60+ conceptos vectoriales, 68 paletas 60/30/10, 16 mockups y descarga gratis SVG, PNG, PDF y ZIP.',
    },
  },
  'email-signature': {
    name: { en: 'Free Email Signature Studio', fr: 'Signatures e-mail gratuites', es: 'Firmas de correo gratis' },
    title: {
      en: 'Free HTML Email Signature Generator (21 Templates) | LocalBoost',
      fr: 'Générateur de signatures e-mail HTML gratuit (21 modèles) | LocalBoost',
      es: 'Generador de firmas de correo HTML gratis (21 plantillas) | LocalBoost',
    },
    description: {
      en: 'Create free HTML email signatures with 21 templates, 11 fonts, Google review & booking buttons, dark/inbox preview, and 1-click copy for Gmail, Outlook & Apple Mail.',
      fr: 'Créez des signatures e-mail HTML gratuites avec 21 modèles, 11 polices, boutons avis Google et rendez-vous, aperçu sombre/boîte de réception et copie en 1 clic.',
      es: 'Crea firmas de correo HTML gratis con 21 plantillas, 11 fuentes, botones de reseña Google y citas, vista previa oscura y copia en 1 clic.',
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
    case 'about':
      return '/about';
    case 'checkout':
      return '/checkout';
    case 'checkout-confirmation':
      return '/checkout/confirmation';
    case 'checkout-thank-you':
      return '/checkout/thank-you';
    case 'billing':
      return '/billing';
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
  if (clean === '/about') return { page: 'about' };
  if (clean === '/checkout') return { page: 'checkout' };
  if (clean === '/checkout/confirmation') return { page: 'checkout-confirmation' };
  if (clean === '/checkout/thank-you') return { page: 'checkout-thank-you' };
  if (clean === '/billing') return { page: 'billing' };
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
  keywords: string;
  robots: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  locale: string;
  alternateLocales: string[];
  hreflangs: Array<{ lang: string; href: string }>;
  articleMeta?: { publishedTime: string; modifiedTime: string; section: string };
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
    logo: {
      '@type': 'ImageObject',
      url: `${origin}${DEFAULT_OG_IMAGE}`,
      width: 512,
      height: 512,
    },
    description:
      'Local search visibility, Google Maps optimization, 5-star review automation, PRO websites, AI voice receptionists, CRM & TOOLS, QR codes, and digital vCards.',
    areaServed: ['US', 'FR', 'ES', 'CA', 'GB'],
    availableLanguage: ['English', 'French', 'Spanish'],
    knowsAbout: [
      'On-Page SEO',
      'Off-Page SEO',
      'Technical SEO',
      'Core Web Vitals',
      'Schema Markup JSON-LD',
      'Local SEO',
      'Google Business Profile',
      'Local Citations and NAP Consistency',
      'Google Reviews Management',
      'Generative Engine Optimization (GEO)',
      'Answer Engine Optimization (AEO)',
      'AI Voice Receptionists',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      url: `${origin}/legal/contact`,
      availableLanguage: ['English', 'French', 'Spanish'],
    },
  };
}

function buildHreflangs(origin: string, path: string): Array<{ lang: string; href: string }> {
  const base = `${origin}${path}`;
  return [
    { lang: 'en', href: base },
    { lang: 'fr', href: `${base}?lang=fr` },
    { lang: 'es', href: `${base}?lang=es` },
    { lang: 'x-default', href: base },
  ];
}

export function getPageSeo(route: RouteState, lang: Lang, rawOrigin: string): ComputedPageSeo {
  const origin = rawOrigin.replace(/\/+$/, '');
  const path = routeToPath(route);
  const canonicalUrl = lang === 'en' ? `${origin}${path}` : `${origin}${path}?lang=${lang}`;
  const alternateLocales = SUPPORTED_LANGS.filter((l) => l !== lang).map((l) => OG_LOCALE[l]);
  const defaultImg = `${origin}${DEFAULT_OG_IMAGE}`;
  const homeLabel = lang === 'fr' ? 'Accueil' : lang === 'es' ? 'Inicio' : 'Home';

  let title = '';
  let description = '';
  let keywords =
    lang === 'fr'
      ? 'SEO local, Google Maps, fiche Google Business, avis 5 étoiles, visibilité IA, GEO, AEO, Schema JSON-LD, citations locales, CRM local, codes QR dynamiques, vCard digitale'
      : lang === 'es'
      ? 'SEO local, Google Maps, ficha Google Business, reseñas 5 estrellas, visibilidad IA, GEO, AEO, Schema JSON-LD, citaciones locales, CRM local, códigos QR dinámicos, vCard digital'
      : 'Local SEO, Google Maps ranking, Google Business Profile, 5-star reviews, AI search visibility, GEO, AEO, Schema markup, local citations, local CRM, dynamic QR codes, digital vCard';
  let robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  let ogType: 'website' | 'article' = 'website';
  let ogImage = defaultImg;
  let ogImageAlt = 'LocalBoost — Local Search Visibility & Growth Platform';
  let articleMeta: ComputedPageSeo['articleMeta'];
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
        ? 'Tarifs SEO local, Sites web & CRM PRO | LocalBoost'
        : lang === 'es'
        ? 'Precios SEO local, Webs y CRM PRO | LocalBoost'
        : 'Local SEO, Websites & CRM PRO Pricing | LocalBoost';
    description =
      lang === 'fr'
        ? 'Tarifs clairs pour nos 3 services : SEO local & avis dès 127 $/mois, Sites web dès 139 $/mois, CRM PRO (25 services + intégrations) dès 119 $/mois et outils gratuits à 0 $.'
        : lang === 'es'
        ? 'Precios claros para nuestros 3 servicios: SEO local y reseñas desde $127/mes, Webs desde $139/mes, CRM PRO (25 servicios + integraciones) desde $119/mes y herramientas gratis.'
        : 'Clear pricing for all 3 core services: Local SEO & Reviews from $127/mo, Websites from $139/mo, PRO CRM & AI Tools (25 services + integrations) from $119/mo, plus $0 free tools.';
    jsonLd.push(
      {
        '@context': 'https://schema.org',
        '@type': 'OfferCatalog',
        name: `${SITE_NAME} Pricing`,
        url: canonicalUrl,
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Free Tools',
            description: 'Dynamic QR Codes, Digital vCard, Logo & Visual Identity Studio (60+ logos, 68 60/30/10 palettes, 16 mockups), and 8 free local SEO tools.',
            price: '0',
            priceCurrency: 'USD',
          },
          {
            '@type': 'Offer',
            name: 'Local SEO & Reviews (Growth)',
            description: '116-factor audit, 49-pt geo-grid, SMS review automation, and 24/7 GBP protection.',
            price: '127',
            priceCurrency: 'USD',
          },
          {
            '@type': 'Offer',
            name: 'WEB SITES (Essential / PRO SEO / Signature 3D)',
            description: '15, 20 or 40-page SEO/GEO/AEO websites with zero setup fee.',
            price: '139',
            priceCurrency: 'USD',
          },
          {
            '@type': 'Offer',
            name: 'CRM & AI Tools — PRO',
            description: 'Single all-inclusive plan: 25 services + ServiceTitan, Jobber, Housecall Pro, Gingr & more ($149/mo, $126/mo 3-mo, $119/mo annual).',
            price: '119',
            priceCurrency: 'USD',
          },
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
        ? 'Outils gratuits : Signatures e-mail, Logo, QR, vCard & SEO | LocalBoost'
        : lang === 'es'
        ? 'Herramientas gratis: Firmas, Logo, QR, vCard y SEO | LocalBoost'
        : 'Free Tools: Email Signatures, Logo, QR, vCard & SEO | LocalBoost';
    description =
      lang === 'fr'
        ? 'Créez des signatures e-mail HTML gratuites (21 modèles, 11 polices), logos & 68 palettes, codes QR dynamiques, vCards et profitez de nos outils SEO locaux sans carte bancaire.'
        : lang === 'es'
        ? 'Crea firmas de correo HTML gratis (21 plantillas, 11 fuentes), logos y 68 paletas, códigos QR dinámicos, vCards y utilidades SEO sin tarjeta.'
        : 'Create free HTML email signatures (21 templates, 11 fonts), logos & 68 color palettes, dynamic QR codes, digital vCards, and local SEO utilities with no credit card.';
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
      keywords = `${article.category[lang]}, ${article.title[lang]}, ${keywords}`;
      ogType = 'article';
      ogImageAlt = article.title[lang];
      articleMeta = {
        publishedTime: article.date,
        modifiedTime: SITE_UPDATED_AT,
        section: article.category[lang],
      };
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
          ? '26 guides SEO & GEO couvrant tous les services des forfaits Gratuit, Growth et Pro : Google Maps, avis, IA vocale, WEB SITES et CRM & TOOLS.'
          : lang === 'es'
          ? '26 guías SEO y GEO sobre cada servicio de los planes Gratis, Growth y Pro: Google Maps, reseñas, IA de voz, WEB SITES y CRM & TOOLS.'
          : '26 SEO & GEO guides covering every service in Free, Growth, and Pro: Google Maps, reviews, AI search, WEB SITES, CRM & AI voice.';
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
  } else if (route.page === 'about') {
    title =
      lang === 'fr'
        ? 'À propos de LocalBoost | Plateforme de visibilité locale'
        : lang === 'es'
        ? 'Sobre LocalBoost | Plataforma de visibilidad local'
        : 'About LocalBoost | Local Visibility & Growth Platform';
    description =
      lang === 'fr'
        ? 'Découvrez la mission de LocalBoost, notre équipe et notre structure américaine LocalBoost LLC dédiée au SEO local, aux avis Google, aux sites web et aux outils IA.'
        : lang === 'es'
        ? 'Conoce la misión de LocalBoost y nuestra próxima entidad estadounidense LocalBoost LLC dedicada al SEO local, reseñas Google, sitios web e IA.'
        : 'Meet LocalBoost and learn how our upcoming US entity, LocalBoost LLC, powers local SEO, Google reviews, websites, AI voice, and free business tools.';
    jsonLd.push(
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: title,
        description,
        url: canonicalUrl,
        inLanguage: lang,
        mainEntity: buildOrganization(origin),
      },
      buildBreadcrumb(origin, [
        { name: homeLabel, path: '/' },
        {
          name: lang === 'fr' ? 'À propos de nous' : lang === 'es' ? 'Sobre nosotros' : 'About Us',
          path: '/about',
        },
      ])
    );
  } else if (route.page === 'checkout') {
    title =
      lang === 'fr'
        ? `Paiement sécurisé | ${SITE_NAME}`
        : lang === 'es'
        ? `Pago seguro | ${SITE_NAME}`
        : `Secure Checkout | ${SITE_NAME}`;
    description = 'Preview checkout for LocalBoost plans prepared for Stripe, PayPal, Wise, Google Pay, and Apple Pay.';
    robots = 'noindex, nofollow';
  } else if (route.page === 'checkout-confirmation') {
    title =
      lang === 'fr'
        ? `Confirmation de commande | ${SITE_NAME}`
        : lang === 'es'
        ? `Confirmación de pedido | ${SITE_NAME}`
        : `Order Confirmation | ${SITE_NAME}`;
    description = 'Order confirmation summary and printable receipt preview.';
    robots = 'noindex, nofollow';
  } else if (route.page === 'checkout-thank-you') {
    title =
      lang === 'fr'
        ? `Merci pour votre commande | ${SITE_NAME}`
        : lang === 'es'
        ? `Gracias por tu pedido | ${SITE_NAME}`
        : `Thank You | ${SITE_NAME}`;
    description = 'Onboarding steps and workspace launch checklist after checkout.';
    robots = 'noindex, nofollow';
  } else if (route.page === 'billing') {
    title =
      lang === 'fr'
        ? `Facturation & Factures | ${SITE_NAME}`
        : lang === 'es'
        ? `Facturación y facturas | ${SITE_NAME}`
        : `Billing & Invoices | ${SITE_NAME}`;
    description = 'Manage billing profile details, US LLC payment gateway readiness, and printable invoice previews.';
    robots = 'noindex, nofollow';
  } else if (route.page === 'demo-app') {
    title = `${SITE_NAME} App Workspace`;
    description = 'LocalBoost interactive client and admin workspace preview.';
    robots = 'noindex, nofollow';
  }

  return {
    title,
    description,
    keywords,
    robots,
    canonicalUrl,
    ogType,
    ogImage,
    ogImageAlt,
    locale: OG_LOCALE[lang],
    alternateLocales,
    hreflangs: buildHreflangs(origin, path),
    articleMeta,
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
    'Disallow: /checkout',
    'Disallow: /billing',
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
    'User-agent: Claude-SearchBot',
    'Allow: /',
    '',
    'User-agent: Claude-Web',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    'User-agent: Gemini-Web',
    'Allow: /',
    '',
    'User-agent: Applebot-Extended',
    'Allow: /',
    '',
    'User-agent: Amazonbot',
    'Allow: /',
    '',
    'User-agent: meta-externalagent',
    'Allow: /',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    `# AI Summary: ${origin}/llms.txt`,
    `# Full AI Knowledge Base: ${origin}/llms-full.txt`,
    '',
  ].join('\n');
}

export function buildSitemapXml(rawOrigin: string): string {
  const origin = rawOrigin.replace(/\/+$/, '');
  const entries: Array<{ path: string; lastmod: string; changefreq: string; priority: string }> = [
    { path: '/', lastmod: SITE_UPDATED_AT, changefreq: 'weekly', priority: '1.0' },
    { path: '/features', lastmod: SITE_UPDATED_AT, changefreq: 'monthly', priority: '0.9' },
    { path: '/about', lastmod: SITE_UPDATED_AT, changefreq: 'monthly', priority: '0.8' },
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
- [Pricing](${origin}/pricing): Pricing for all 3 core services — Local SEO & Reviews (Growth from $127/mo), Websites ($139/$189/$249/mo), CRM & AI Tools PRO ($149/mo, $126/mo 3-mo, $119/mo annual with 25 services + ServiceTitan, Jobber, Housecall Pro, Gingr & more), plus Free Tools ($0).
- [Solutions by Industry](${origin}/solutions): Tailored stacks for Home Services, Local Businesses, SEO Agencies, Consultants, Multi-location Brands, Restaurants, Hotels, Professional Services, and Retail.
- [Free Tools](${origin}/tools): Free Email Signature Studio (21 templates, 11 fonts including Instrument Serif, Playfair Display & Dancing Script, HTML export for Gmail/Outlook/Apple Mail), dynamic QR code generator, digital vCard creator, Logo & Brand Studio (60+ logos, 68 palettes, 16 mockups), and local SEO utilities.
- [Blog & Practical Guides](${origin}/blog): ${SEO_ARTICLES.length} SEO & GEO guides covering every CRM, Voice AI, review automation, and local visibility service.
- [Full AI Knowledge Base](${origin}/llms-full.txt): Complete structured overview of plans, features, SEO/GEO/AEO pillars, and guides.
- [Contact](${origin}/legal/contact): Reach the LocalBoost team.

## Services
${serviceLines}

## Guides & Resources
${articleLines}

## Technical & Policies
- [Sitemap](${origin}/sitemap.xml)
- [Robots.txt](${origin}/robots.txt)
- [Privacy Policy](${origin}/legal/privacy)
- [Terms](${origin}/legal/terms)
- [GDPR](${origin}/legal/gdpr)
- [Refund Policy](${origin}/legal/refunds): 30-day money-back guarantee on eligible plans.
`;
}

export function buildLlmsFullTxt(rawOrigin: string): string {
  const origin = rawOrigin.replace(/\/+$/, '');
  const serviceLines = VALID_SERVICE_IDS.map(
    (id) => `### ${SEO_SERVICE_META[id].name.en}\nURL: ${origin}/services/${id}\nSummary: ${SEO_SERVICE_META[id].description.en}\n`
  ).join('\n');
  const articleLines = SEO_ARTICLES.map(
    (a) => `- **${a.title.en}** (${a.category.en}, ${a.date}): ${a.description.en} — ${origin}/blog/${a.slug}`
  ).join('\n');

  return `# ${SITE_NAME} — Complete AI & Search Engine Reference

Updated: ${SITE_UPDATED_AT}
Languages: English (en), French (fr), Spanish (es)
Website: ${origin}

## Platform Summary
LocalBoost is an all-in-one local search visibility, Google Maps ranking, review automation, conversion websites (WEB SITES), AI voice receptionist, local CRM (CRM & TOOLS), business card scanner, dynamic QR code, digital vCard, and Logo & Brand Studio platform built for home services, clinics, restaurants, retail businesses, and multi-location agencies.

## Plans & Transparent Pricing
- **Local SEO & Reviews — Growth ($169/mo monthly · $139/mo quarterly · $127/mo annual)**: GMB optimization, 116-factor audit, 49-pt geo-grid, SMS review requests & reactivation (300/mo each), Google Posts & Photos (3/week), AI visibility, and 24/7 GMB WhatsApp protection.
- **WEB SITES (Essential $139/mo · PRO SEO $189/mo · Signature 3D $249/mo)**: 15, 20, or 40-page SEO/GEO/AEO conversion sites. Zero setup fee, unlimited revisions in 48 business hours, full ownership after 24 months (or buyout option).
- **CRM & AI Tools — PRO ($149/mo monthly · $126/mo 3-month [$378] · $119/mo annual [$1,428])**: Single all-inclusive offer covering all 25 CRM, Voice AI, omnichannel messaging, reputation, review automation, and social planning services — plus field-service software integrations with **ServiceTitan, Jobber, Housecall Pro, Gingr, and more**.
- **Free Tools ($0)**: Email Signature Studio (21 templates, 11 fonts, Google review & booking buttons, dark/inbox preview, HTML/plain-text export for Gmail, Outlook & Apple Mail), Dynamic QR Codes, Business Card Scanner (OCR + AI), Digital vCard, Logo & Brand Studio (60+ logos, 68 60/30/10 palettes, 16 mockups, SVG/PNG/PDF/ZIP exports), initial Google Business Profile audit, and free browser-based local SEO utilities with no credit card.

## 6-Pillar SEO, Local & AI Search (GEO/AEO) Architecture
1. **Content & Search Intent**: Keyword research, search intent mapping, helpful blog posts (${SEO_ARTICLES.length} guides), updating old pages.
2. **On-Page SEO**: Title tag optimization, meta descriptions, header tags (H1, H2, H3), keyword placement, descriptive image alt text, internal linking clusters, clean URL structure.
3. **Technical SEO**: Site speed (Core Web Vitals), mobile-friendliness, XML sitemap & robots.txt, canonical URLs, JSON-LD Schema markup, crawling & indexing, HTTPS security headers.
4. **Off-Page SEO**: Backlink building, digital PR, guest posting, brand mentions, social signals, Reddit & forums participation.
5. **Local SEO**: Google Business Profile optimization, local citations & directories (20 -> 45 -> 120), NAP consistency, Google reviews management, local landing & location pages.
6. **AI Search (GEO & AEO)**: Recommended by AI assistants, ChatGPT answers & visibility, Gemini & Google AI Overviews, Perplexity citations, answer-ready content (AEO), entity & brand signals, full AI crawler access (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Gemini-Web, Applebot-Extended).

## Core Services
${serviceLines}

## Published Guides (${SEO_ARTICLES.length})
${articleLines}

## Technical Endpoints
- Sitemap: ${origin}/sitemap.xml
- Robots: ${origin}/robots.txt
- LLMs Summary: ${origin}/llms.txt
- LLMs Full: ${origin}/llms-full.txt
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

  const safeKeywords = escapeHtmlAttr(seo.keywords);
  const articleTags = seo.articleMeta
    ? [
        `<meta property="article:published_time" content="${escapeHtmlAttr(seo.articleMeta.publishedTime)}" />`,
        `<meta property="article:modified_time" content="${escapeHtmlAttr(seo.articleMeta.modifiedTime)}" />`,
        `<meta property="article:section" content="${escapeHtmlAttr(seo.articleMeta.section)}" />`,
      ]
    : [];

  const headBlock = [
    `<title>${safeTitle}</title>`,
    `<meta name="description" content="${safeDesc}" />`,
    `<meta name="keywords" content="${safeKeywords}" />`,
    `<meta name="robots" content="${safeRobots}" />`,
    `<meta name="author" content="${SITE_NAME}" />`,
    `<link rel="canonical" href="${safeCanonical}" />`,
    `<link rel="alternate" type="text/plain" title="LLMs Guide" href="/llms.txt" />`,
    `<link rel="alternate" type="text/plain" title="Full LLMs Knowledge Base" href="/llms-full.txt" />`,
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
    ...articleTags,
    `<meta property="og:image" content="${safeImage}" />`,
    `<meta property="og:image:width" content="512" />`,
    `<meta property="og:image:height" content="512" />`,
    `<meta property="og:image:alt" content="${safeImageAlt}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    `<meta name="twitter:description" content="${safeDesc}" />`,
    `<meta name="twitter:image" content="${safeImage}" />`,
    `<meta name="twitter:image:alt" content="${safeImageAlt}" />`,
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
