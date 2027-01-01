import type { LocalizedText } from '../types/site';
import type {
  EntitlementServiceId,
  LocalSeoClientState,
  PlanTierId,
  StaffPermissionId,
} from '../types/rbac';

export type ServiceGroupId = 'local_seo' | 'web_brand' | 'crm_voice' | 'free_tools';

export interface ServiceCatalogEntry {
  id: EntitlementServiceId;
  group: ServiceGroupId;
  plans: PlanTierId[];
  quotaLabel?: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  demoSection: string;
}

export const SERVICE_GROUP_LABELS: Record<ServiceGroupId, LocalizedText> = {
  local_seo: {
    en: 'Local SEO & Reviews (Service 01)',
    fr: 'SEO Local & Avis (Service 01)',
    es: 'SEO Local y Reseñas (Servicio 01)',
  },
  web_brand: {
    en: 'Websites & Widgets',
    fr: 'Sites Web & Widgets',
    es: 'Sitios Web y Widgets',
  },
  crm_voice: {
    en: 'CRM, Voice AI & Field Tools (PRO)',
    fr: 'CRM, IA Vocale & Terrain (PRO)',
    es: 'CRM, Voz IA y Campo (PRO)',
  },
  free_tools: {
    en: 'Free Growth Utilities',
    fr: 'Outils Gratuits',
    es: 'Herramientas Gratis',
  },
};

export const SERVICE_CATALOG: readonly ServiceCatalogEntry[] = [
  // ── Service 01: Local SEO & Reviews (Growth + PRO) ──
  {
    id: 'local_seo_audit_116',
    group: 'local_seo',
    plans: ['free', 'growth', 'pro'],
    quotaLabel: { en: '116 factors · weekly', fr: '116 facteurs · hebdo', es: '116 factores · semanal' },
    title: {
      en: '116-Factor GBP Audit & Fixes',
      fr: 'Audit 116 facteurs & correctifs',
      es: 'Auditoría 116 factores y mejoras',
    },
    description: {
      en: 'Weekly profile checks across categories, hours, attributes, NAP, media, and ranking signals.',
      fr: 'Vérifications hebdomadaires des catégories, horaires, attributs, NAP, médias et signaux locaux.',
      es: 'Revisiones semanales de categorías, horarios, atributos, NAP, fotos y señales locales.',
    },
    demoSection: 'audit',
  },
  {
    id: 'local_seo_geogrid_49',
    group: 'local_seo',
    plans: ['growth', 'pro'],
    quotaLabel: { en: '49 pts + custom radius', fr: '49 pts + rayon réglable', es: '49 pts + radio' },
    title: {
      en: '49-Point Geo-Grid & Rank Tracker',
      fr: 'Grille géo-locale 49 points',
      es: 'Mapa geo de 49 puntos',
    },
    description: {
      en: 'Street-by-street Google Maps 7×7 grid and concentric radial scanner with competitor comparison.',
      fr: 'Suivi rue par rue sur grille 7×7 Google Maps et scanner radial avec comparatif concurrents.',
      es: 'Seguimiento calle por calle en cuadrícula 7×7 y escáner radial con competidores.',
    },
    demoSection: 'rankings',
  },
  {
    id: 'local_seo_reviews_300',
    group: 'local_seo',
    plans: ['growth', 'pro'],
    quotaLabel: { en: '300 / mo', fr: '300 / mois', es: '300 / mes' },
    title: {
      en: '5-Star Review Requests & AI Replies',
      fr: 'Demandes d’avis 5★ & réponses IA',
      es: 'Reseñas 5★ y respuestas IA',
    },
    description: {
      en: 'SMS, email, WhatsApp & QR review requests (300/mo), AI replies in your tone, and auto-send.',
      fr: 'Invitations SMS, e-mail, WhatsApp & QR (300/mois), réponses IA à votre ton et envoi auto.',
      es: 'Invitaciones SMS, email, WhatsApp y QR (300/mes), respuestas IA y envío automático.',
    },
    demoSection: 'reviews',
  },
  {
    id: 'local_seo_reactivation_300',
    group: 'local_seo',
    plans: ['growth', 'pro'],
    quotaLabel: { en: '300 / mo', fr: '300 / mois', es: '300 / mes' },
    title: {
      en: 'Past-Customer Review Reactivation',
      fr: 'Relance avis anciens clients',
      es: 'Reactivación de reseñas previas',
    },
    description: {
      en: 'Re-engage satisfied past customers in smooth batches to turn old visits into fresh reviews.',
      fr: 'Relancez progressivement vos anciens clients satisfaits pour générer de nouveaux avis récents.',
      es: 'Reactiva clientes anteriores en lotes graduales para obtener nuevas reseñas.',
    },
    demoSection: 'reviews',
  },
  {
    id: 'local_seo_posts_photos',
    group: 'local_seo',
    plans: ['growth', 'pro'],
    quotaLabel: { en: '3 posts + 3 media / wk', fr: '3 posts + 3 médias / sem.', es: '3 posts + 3 fotos / sem.' },
    title: {
      en: 'Google Posts & Photos (3/week)',
      fr: 'Google Posts & Photos (3/sem.)',
      es: 'Google Posts y Fotos (3/sem.)',
    },
    description: {
      en: 'Create, schedule, and auto-publish local updates, offers, photos, and short video clips.',
      fr: 'Créez, planifiez et publiez 3 posts locaux et 3 photos/vidéos par semaine sur Google.',
      es: 'Crea, programa y publica 3 posts locales y 3 fotos o vídeos por semana.',
    },
    demoSection: 'posts',
  },
  {
    id: 'local_seo_ai_visibility',
    group: 'local_seo',
    plans: ['growth', 'pro'],
    quotaLabel: { en: '4 AI engines', fr: '4 moteurs IA', es: '4 motores IA' },
    title: {
      en: 'AI Visibility (ChatGPT, Claude, Gemini)',
      fr: 'Visibilité IA (ChatGPT, Claude, Gemini)',
      es: 'Visibilidad IA (ChatGPT, Claude, Gemini)',
    },
    description: {
      en: 'Monitor mentions across ChatGPT, Claude, Perplexity, and Gemini for local queries.',
      fr: 'Suivez vos recommandations dans ChatGPT, Claude, Perplexity et Gemini.',
      es: 'Supervisa tus menciones en ChatGPT, Claude, Perplexity y Gemini.',
    },
    demoSection: 'ai',
  },
  {
    id: 'local_seo_competitors',
    group: 'local_seo',
    plans: ['growth', 'pro'],
    title: {
      en: 'Live Stats & Competitor Tracking',
      fr: 'Stats en direct & suivi concurrents',
      es: 'Estadísticas y competidores',
    },
    description: {
      en: 'Compare ranking evolution, calls, directions, review pace, and competitor gaps side by side.',
      fr: 'Comparez positions, appels, itinéraires, rythme d’avis et écarts concurrentiels.',
      es: 'Compara posiciones, llamadas, rutas, ritmo de reseñas y brechas competitivas.',
    },
    demoSection: 'competitors',
  },
  {
    id: 'local_seo_gmb_protection',
    group: 'local_seo',
    plans: ['growth', 'pro'],
    quotaLabel: { en: '24/7 WhatsApp', fr: '24/7 WhatsApp', es: '24/7 WhatsApp' },
    title: {
      en: '24/7 GMB Protection & WhatsApp Alerts',
      fr: 'Protection GMB 24/7 & alertes WhatsApp',
      es: 'Protección GMB 24/7 y WhatsApp',
    },
    description: {
      en: 'Monitor hours, phone, address, and category changes continuously with instant alerts.',
      fr: 'Surveillance continue de vos horaires, téléphone, adresse et alertes WhatsApp immédiates.',
      es: 'Vigilancia continua de horarios, teléfono y dirección con alertas inmediatas.',
    },
    demoSection: 'gbp',
  },
  {
    id: 'local_seo_citations_120',
    group: 'local_seo',
    plans: ['growth', 'pro'],
    quotaLabel: { en: '20 → 45 → 120', fr: '20 → 45 → 120', es: '20 → 45 → 120' },
    title: {
      en: 'Local Citations & 120 Directory Boosts',
      fr: 'Citations locales & 120 annuaires',
      es: 'Citaciones y 120 directorios',
    },
    description: {
      en: 'Automated NAP consistency and progressive directory boosts at 1, 3, and 12 months.',
      fr: 'Cohérence NAP et déploiement progressif sur 20, 45 puis 120 annuaires vérifiés.',
      es: 'Coherencia NAP y crecimiento progresivo en 20, 45 y 120 directorios.',
    },
    demoSection: 'local-seo',
  },
  {
    id: 'local_seo_missed_call_sms',
    group: 'local_seo',
    plans: ['growth', 'pro'],
    title: {
      en: 'Missed-Call SMS Recovery',
      fr: 'Rappel SMS sur appel manqué',
      es: 'SMS por llamada perdida',
    },
    description: {
      en: 'Instantly follow up missed callers via SMS so urgent local leads never go to competitors.',
      fr: 'Rappelez automatiquement les appels manqués par SMS pour retenir chaque prospect.',
      es: 'Responde automáticamente por SMS las llamadas perdidas para no perder clientes.',
    },
    demoSection: 'crm',
  },
  {
    id: 'local_seo_reports',
    group: 'local_seo',
    plans: ['growth', 'pro'],
    title: {
      en: 'Report Manager & Shared Board',
      fr: 'Rapports mensuels & lien partagé',
      es: 'Informes y panel compartido',
    },
    description: {
      en: 'Generate clear, shareable monthly visibility and review progress reports.',
      fr: 'Générez des rapports clairs et partageables sur votre progression locale.',
      es: 'Genera informes mensuales claros y compartibles.',
    },
    demoSection: 'shared',
  },

  // ── Websites & Widgets ──
  {
    id: 'websites_studio',
    group: 'web_brand',
    plans: ['websites', 'pro'],
    quotaLabel: { en: '15 / 20 / 40 pages', fr: '15 / 20 / 40 pages', es: '15 / 20 / 40 páginas' },
    title: {
      en: 'WEB SITES Studio (SEO, GEO & AEO)',
      fr: 'Studio WEB SITES (SEO, GEO & AEO)',
      es: 'Estudio WEB SITES (SEO, GEO y AEO)',
    },
    description: {
      en: 'Build conversion-first local websites with click-to-call, quote forms, and 3D showcases.',
      fr: 'Créez des sites locaux orientés devis avec clic-appel, formulaires et sections 3D.',
      es: 'Crea webs locales enfocadas en reservas y presupuestos.',
    },
    demoSection: 'websites',
  },
  {
    id: 'schema_review_widgets',
    group: 'web_brand',
    plans: ['websites', 'pro'],
    title: {
      en: 'Schema Markup & Review Widgets',
      fr: 'Balises Schema & widgets d’avis',
      es: 'Schema y widgets de reseñas',
    },
    description: {
      en: 'Generate LocalBusiness JSON-LD markup and embeddable 5-star review widgets.',
      fr: 'Générez du balisage JSON-LD LocalBusiness et des widgets d’avis intégrables.',
      es: 'Genera marcado JSON-LD y widgets de reseñas 5 estrellas.',
    },
    demoSection: 'local-seo',
  },

  // ── CRM, Voice AI & Field Tools (PRO) ──
  {
    id: 'crm_field_suite',
    group: 'crm_voice',
    plans: ['pro'],
    quotaLabel: { en: '25 services', fr: '25 services', es: '25 servicios' },
    title: {
      en: 'CRM & Field Service Suite',
      fr: 'Suite CRM & Outils Terrain',
      es: 'Suite CRM y Operaciones',
    },
    description: {
      en: 'Customers, leads, jobs, estimates, social planner, reputation hub, and omnichannel inbox.',
      fr: 'Clients, prospects, devis, planning social, réputation et boîte omnicanale.',
      es: 'Clientes, leads, presupuestos, planificador social y bandeja omnicanal.',
    },
    demoSection: 'crm',
  },
  {
    id: 'ai_voice_studio',
    group: 'crm_voice',
    plans: ['pro'],
    quotaLabel: { en: '8 voices 24/7', fr: '8 voix 24/7', es: '8 voces 24/7' },
    title: {
      en: 'AI Voice Receptionist Studio',
      fr: 'IA Vocale (Voice AI Studio)',
      es: 'Estudio de Voz IA',
    },
    description: {
      en: 'Configure 24/7 AI receptionists with 8 studio voices, summaries, and booking capture.',
      fr: 'Configurez votre accueil vocal IA 24/7 avec 8 voix studio et résumés instantanés.',
      es: 'Configura recepción de voz IA 24/7 con 8 voces y resúmenes.',
    },
    demoSection: 'ai-voice',
  },
  {
    id: 'card_scanner',
    group: 'crm_voice',
    plans: ['pro'],
    title: {
      en: 'Business Card Scanner (OCR + AI)',
      fr: 'Scanner de cartes de visite',
      es: 'Escáner de tarjetas',
    },
    description: {
      en: 'Extract contact details cleanly without storing photos on disk.',
      fr: 'Extrayez les contacts instantanément sans stocker aucune photo.',
      es: 'Extrae contactos sin almacenar fotos.',
    },
    demoSection: 'card-scanner',
  },

  // ── Free Tools ──
  {
    id: 'qr_codes_dynamic',
    group: 'free_tools',
    plans: ['free', 'growth', 'pro', 'websites'],
    title: {
      en: 'Dynamic QR Codes',
      fr: 'Codes QR dynamiques',
      es: 'Códigos QR dinámicos',
    },
    description: {
      en: 'Editable, branded QR codes for Google reviews, menus, Wi-Fi, and bookings.',
      fr: 'Codes QR éditables aux couleurs de la marque pour avis Google, menus et Wi-Fi.',
      es: 'Códigos QR editables para reseñas, menús y Wi-Fi.',
    },
    demoSection: 'qr-codes',
  },
  {
    id: 'vcard_creator',
    group: 'free_tools',
    plans: ['free', 'growth', 'pro', 'websites'],
    title: {
      en: 'Digital vCard Creator',
      fr: 'Créateur vCard digitale',
      es: 'Creador vCard digital',
    },
    description: {
      en: 'Mobile business cards with one-tap contact saving, WhatsApp, and Maps links.',
      fr: 'Cartes digitales mobiles avec ajout contact en un clic, WhatsApp et Maps.',
      es: 'Tarjetas digitales con guardado en un toque y enlaces directos.',
    },
    demoSection: 'vcard-creator',
  },
  {
    id: 'logo_studio',
    group: 'free_tools',
    plans: ['free', 'growth', 'pro', 'websites'],
    title: {
      en: 'Logo & Visual Identity Studio',
      fr: 'Logo & Identité Visuelle',
      es: 'Estudio de Logo e Identidad',
    },
    description: {
      en: '68 color palettes, vector concepts, mockups, and brand kit exports.',
      fr: '68 palettes de couleurs, concepts vectoriels, mockups et export kit de marque.',
      es: '68 paletas, conceptos vectoriales, mockups y exportaciones.',
    },
    demoSection: 'logo-studio',
  },
  {
    id: 'free_seo_tools',
    group: 'free_tools',
    plans: ['free', 'growth', 'pro', 'websites'],
    title: {
      en: '9 Free Local SEO Tools',
      fr: '9 outils SEO locaux gratuits',
      es: '9 herramientas SEO gratis',
    },
    description: {
      en: 'Review link builder, Email Signature Studio, NAP checker, keyword helper, Schema snippets, and QR kits.',
      fr: 'Générateur de lien avis, Studio Signatures E-mail, vérificateur NAP, mots-clés, Schema et utilitaires locaux.',
      es: 'Enlace de reseñas, Estudio de Firmas, revisor NAP, palabras clave y Schema.',
    },
    demoSection: 'seo-tools',
  },
];

export const PLAN_DEFAULT_SERVICES: Record<PlanTierId, EntitlementServiceId[]> = {
  free: [
    'local_seo_audit_116',
    'qr_codes_dynamic',
    'vcard_creator',
    'logo_studio',
    'free_seo_tools',
  ],
  growth: [
    'local_seo_audit_116',
    'local_seo_geogrid_49',
    'local_seo_reviews_300',
    'local_seo_reactivation_300',
    'local_seo_posts_photos',
    'local_seo_ai_visibility',
    'local_seo_competitors',
    'local_seo_gmb_protection',
    'local_seo_citations_120',
    'local_seo_missed_call_sms',
    'local_seo_reports',
    'qr_codes_dynamic',
    'vcard_creator',
    'logo_studio',
    'free_seo_tools',
  ],
  websites: [
    'websites_studio',
    'schema_review_widgets',
    'local_seo_audit_116',
    'qr_codes_dynamic',
    'vcard_creator',
    'logo_studio',
    'free_seo_tools',
  ],
  pro: SERVICE_CATALOG.map((s) => s.id),
  custom: ['local_seo_audit_116', 'qr_codes_dynamic', 'vcard_creator'],
};

export const PLAN_LABELS: Record<PlanTierId, LocalizedText> = {
  free: { en: 'Free ($0/mo)', fr: 'Gratuit (0 $/mois)', es: 'Gratis ($0/mes)' },
  growth: { en: 'Growth ($169/mo)', fr: 'Growth (169 $/mois)', es: 'Growth ($169/mes)' },
  pro: { en: 'PRO ($149/mo)', fr: 'PRO (149 $/mois)', es: 'PRO ($149/mes)' },
  websites: { en: 'WEB SITES ($139+/mo)', fr: 'WEB SITES (139+ $/mois)', es: 'WEB SITES ($139+/mes)' },
  custom: { en: 'Custom access', fr: 'Accès sur mesure', es: 'Acceso personalizado' },
};

export const STAFF_PERMISSION_META: Array<{
  id: StaffPermissionId;
  label: LocalizedText;
  desc: LocalizedText;
}> = [
  {
    id: 'manage_clients',
    label: { en: 'Manage clients', fr: 'Gérer les clients', es: 'Gestionar clientes' },
    desc: {
      en: 'View client list, create accounts, and switch active workspace.',
      fr: 'Consulter les clients, créer des comptes et ouvrir leur espace.',
      es: 'Ver clientes, crear cuentas y abrir su espacio.',
    },
  },
  {
    id: 'manage_entitlements',
    label: { en: 'Assign client services', fr: 'Attribuer les services clients', es: 'Asignar servicios' },
    desc: {
      en: 'Enable or disable specific services and plans per client.',
      fr: 'Activer ou désactiver chaque service et formule pour chaque client.',
      es: 'Activar o desactivar servicios y planes por cliente.',
    },
  },
  {
    id: 'manage_local_seo',
    label: { en: 'Local SEO & Geo-Grid', fr: 'SEO Local & Grille 49 pts', es: 'SEO Local y Mapa' },
    desc: {
      en: 'Run 116-factor audits, geo-grid scans, citations, and protection checks.',
      fr: 'Gérer audits 116 facteurs, grilles 49 pts, annuaires et protection GMB.',
      es: 'Gestionar auditorías, mapas geo, directorios y protección.',
    },
  },
  {
    id: 'manage_reviews',
    label: { en: 'Reviews & Reactivation', fr: 'Avis & Relances 5★', es: 'Reseñas y Reactivación' },
    desc: {
      en: 'Send review invites, reactivation campaigns, and replies.',
      fr: 'Piloter demandes d’avis, relances anciens clients et réponses IA.',
      es: 'Enviar solicitudes de reseñas y respuestas IA.',
    },
  },
  {
    id: 'manage_posts',
    label: { en: 'Google Posts & Media', fr: 'Google Posts & Médias', es: 'Posts y Medios' },
    desc: {
      en: 'Schedule weekly Google Posts and photo/video updates.',
      fr: 'Planifier les publications et photos/vidéos hebdomadaires.',
      es: 'Programar publicaciones y fotos semanales.',
    },
  },
  {
    id: 'manage_websites',
    label: { en: 'WEB SITES Studio', fr: 'Studio WEB SITES', es: 'Estudio Web' },
    desc: {
      en: 'Build, edit, and export client SEO/GEO websites.',
      fr: 'Créer, éditer et exporter les sites clients SEO/GEO.',
      es: 'Crear y editar webs de clientes.',
    },
  },
  {
    id: 'manage_crm',
    label: { en: 'CRM & Field Tools', fr: 'CRM & Outils Terrain', es: 'CRM y Campo' },
    desc: {
      en: 'Operate leads, jobs, estimates, cards, and omnichannel inbox.',
      fr: 'Piloter contacts, devis, scanner cartes et messagerie.',
      es: 'Gestionar clientes, presupuestos y bandeja.',
    },
  },
  {
    id: 'manage_voice_ai',
    label: { en: 'AI Voice Receptionist', fr: 'IA Vocale (Voice AI)', es: 'Voz IA' },
    desc: {
      en: 'Configure 24/7 voice agents and call scripts.',
      fr: 'Configurer les agents vocaux 24/7 et scénarios d’appel.',
      es: 'Configurar agentes de voz 24/7.',
    },
  },
  {
    id: 'view_reports',
    label: { en: 'Reports & Billing', fr: 'Rapports & Facturation', es: 'Informes y Planes' },
    desc: {
      en: 'View progress reports, shared boards, and plan summaries.',
      fr: 'Consulter les rapports mensuels, tableaux partagés et forfaits.',
      es: 'Ver informes mensuales y planes.',
    },
  },
  {
    id: 'view_security_logs',
    label: { en: 'Security & Audit Logs', fr: 'Journal de sécurité', es: 'Registros de seguridad' },
    desc: {
      en: 'Inspect failed sign-ins, lockouts, and access changes.',
      fr: 'Consulter les tentatives bloquées, verrouillages et changements de droits.',
      es: 'Revisar intentos fallidos, bloqueos y cambios de acceso.',
    },
  },
];

export const DEFAULT_LOCAL_SEO_STATE: LocalSeoClientState = {
  businessName: 'Northside Barber Studio',
  city: 'Austin, TX',
  primaryKeyword: 'barber',
  auditChecks: {
    categories: 'ok',
    nap: 'warn',
    hours: 'ok',
    description: 'fix',
    services: 'ok',
    photos: 'ok',
    posts: 'ok',
    reviews: 'ok',
    qa: 'fix',
    booking: 'ok',
    speed: 'fix',
    schema: 'warn',
  },
  reviewRequestsSent: 142,
  reviewRequestsQuota: 300,
  reactivationSent: 84,
  reactivationQuota: 300,
  weeklyPostsPublished: 2,
  weeklyPostsGoal: 3,
  weeklyPhotosPublished: 2,
  weeklyPhotosGoal: 3,
  autoReplyEnabled: true,
  protectionEnabled: true,
  whatsappAlertNumber: '+1 512 555 0148',
  protectionAlerts: [
    {
      id: 'alt-1',
      field: 'Opening Hours',
      message: 'Suggested Saturday edit detected and paused pending approval.',
      at: 'Today, 09:14',
      resolved: false,
    },
    {
      id: 'alt-2',
      field: 'Phone Number',
      message: 'Verified consistent across Google Maps, Apple Maps & Yelp.',
      at: 'Yesterday, 18:40',
      resolved: true,
    },
  ],
  citationsActive: 45,
  citationsTarget: 120,
  directoryItems: [
    { id: 'd1', name: 'Google Business Profile', phase: 20, status: 'verified', napOk: true },
    { id: 'd2', name: 'Apple Business Connect', phase: 20, status: 'verified', napOk: true },
    { id: 'd3', name: 'Bing Places', phase: 20, status: 'verified', napOk: true },
    { id: 'd4', name: 'Yelp', phase: 20, status: 'verified', napOk: true },
    { id: 'd5', name: 'Facebook Business', phase: 20, status: 'verified', napOk: true },
    { id: 'd6', name: 'YellowPages', phase: 45, status: 'mismatch', napOk: false },
    { id: 'd7', name: 'Foursquare', phase: 45, status: 'verified', napOk: true },
    { id: 'd8', name: 'Nextdoor Local', phase: 45, status: 'pending', napOk: true },
    { id: 'd9', name: 'Trustpilot', phase: 120, status: 'pending', napOk: true },
    { id: 'd10', name: 'Chamber of Commerce', phase: 120, status: 'pending', napOk: true },
  ],
  aiCitations: [
    { engine: 'ChatGPT', status: 'Cited #2', cited: true, pct: 82 },
    { engine: 'Perplexity', status: 'Cited #1', cited: true, pct: 91 },
    { engine: 'Gemini', status: 'Cited #4', cited: true, pct: 68 },
    { engine: 'Claude', status: 'Not cited', cited: false, pct: 24 },
  ],
  scheduledPosts: [
    { id: 'p1', day: 4, title: 'New seasonal grooming package', type: 'Offer' },
    { id: 'p2', day: 9, title: 'Behind the chair studio photo', type: 'Photo' },
    { id: 'p3', day: 14, title: '5-star customer spotlight', type: 'Update' },
    { id: 'p4', day: 19, title: 'Quick walkthrough clip (30s)', type: 'Video' },
    { id: 'p5', day: 25, title: 'Weekend booking reminder', type: 'Event' },
  ],
  updatedAt: new Date().toISOString(),
};
