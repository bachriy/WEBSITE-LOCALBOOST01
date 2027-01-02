import type { ServiceData, ServiceId } from '../types/site';
import { ASSETS } from './assets';

export const SERVICES_DATA: ServiceData[] = [
  {
    id: 'local-seo-gmb',
    order: '01',
    navLabel: { en: 'Local SEO & Reviews', fr: 'SEO Local & Avis', es: 'SEO Local y Reseñas' },
    shortTitle: { en: 'Google Maps & Reviews', fr: 'Google Maps & Avis', es: 'Google Maps y Reseñas' },
    kicker: { en: 'Service 01 · Local Visibility', fr: 'Service 01 · Visibilité locale', es: 'Servicio 01 · Visibilidad local' },
    headline: {
      en: 'Rank Higher on Google Maps',
      fr: 'Grimpez sur Google Maps',
      es: 'Sube en Google Maps',
    },
    subheadline: {
      en: 'Audit 116 local factors, track 49-point geo-grids, publish weekly Google Posts, and reply to every review faster.',
      fr: 'Auditez 116 critères locaux, suivez votre grille 49 points, publiez chaque semaine et répondez vite à chaque avis.',
      es: 'Audita 116 factores locales, sigue 49 puntos geo, publica semanalmente y responde rápido a cada reseña.',
    },
    image: ASSETS.serviceReviewsHero,
    imageAlt: { en: 'Local business owner managing Google Reviews', fr: 'Dirigeant local gérant ses avis Google', es: 'Negocio local gestionando reseñas de Google' },
    metrics: [
      { value: '116', label: { en: 'Audit factors', fr: 'Critères audités', es: 'Factores auditados' } },
      { value: '49 pts', label: { en: 'Geo-grid scan', fr: 'Grille géo-locale', es: 'Mapa de posiciones' } },
      { value: '3×', label: { en: 'Review speed', fr: 'Vitesse d’avis', es: 'Ritmo de reseñas' } },
    ],
    benefits: [
      { en: 'Street-by-street Google Maps position tracking', fr: 'Suivi de positions rue par rue sur Maps', es: 'Seguimiento calle por calle en Maps' },
      { en: 'One-click SMS, WhatsApp & QR review invites', fr: 'Invitations d’avis par SMS, WhatsApp & QR', es: 'Invitaciones por SMS, WhatsApp y QR' },
      { en: 'AI-drafted review replies in your brand tone', fr: 'Réponses aux avis assistées par IA', es: 'Respuestas a reseñas con IA' },
    ],
    features: [
      {
        title: { en: 'Geo-Grid Local Rank Scanner', fr: 'Scanner géo-local 49 points', es: 'Escáner geo de 49 puntos' },
        description: {
          en: 'Visualize where customers see you in the Map Pack across every neighborhood you serve.',
          fr: 'Visualisez exactement où vos clients vous trouvent dans le Pack Local.',
          es: 'Visualiza dónde apareces en el Map Pack en cada barrio.',
        },
        highlights: [
          { en: 'Instant heat-map pin legend', fr: 'Légende couleur immédiate', es: 'Mapa visual por colores' },
          { en: 'Track top competitors side by side', fr: 'Comparez vos concurrents directs', es: 'Compara competidores cercanos' },
        ],
        image: ASSETS.heroStorefront,
        group: 'visibility',
      },
      {
        title: { en: 'Automated Review Collection & Replies', fr: 'Collecte & réponses aux avis', es: 'Colección y respuestas de reseñas' },
        description: {
          en: 'Turn every completed job into a polite review invite, printable card, or social media showcase post.',
          fr: 'Transformez chaque intervention en demande d’avis, carte imprimable ou post social.',
          es: 'Convierte cada trabajo en una reseña, tarjeta imprimible o publicación social.',
        },
        highlights: [
          { en: 'Day 3, 5 & 7 smart follow-up reminders', fr: 'Relances douces J+3, J+5 et J+7', es: 'Recordatorios suaves días 3, 5 y 7' },
          { en: 'Turn 5★ reviews into HD social graphics', fr: 'Transformez vos avis 5★ en visuels HD', es: 'Convierte reseñas 5★ en gráficos HD' },
        ],
        image: ASSETS.serviceReviewsHero,
        group: 'reviews',
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Audit & fix profile', fr: 'Audit de la fiche', es: 'Audita tu perfil' }, desc: { en: 'Align categories, hours, photos, and NAP details.', fr: 'Alignez catégories, horaires, photos et NAP.', es: 'Alinea categorías, horarios y datos NAP.' } },
      { step: '02', title: { en: 'Turn on reviews', fr: 'Activez les avis', es: 'Activa reseñas' }, desc: { en: 'Share SMS, WhatsApp, and QR review stands.', fr: 'Diffusez liens SMS, WhatsApp et chevalets QR.', es: 'Comparte enlaces SMS, WhatsApp y QR.' } },
      { step: '03', title: { en: 'Grow steadily', fr: 'Progressez durablement', es: 'Crece de forma constante' }, desc: { en: 'Publish weekly Google Posts and track rankings.', fr: 'Publiez chaque semaine et suivez vos positions.', es: 'Publica semanalmente y mide resultados.' } },
    ],
    faqs: [
      {
        q: { en: 'How fast can I start collecting Google reviews?', fr: 'En combien de temps puis-je récolter des avis ?', es: '¿Qué tan rápido puedo empezar?' },
        a: { en: 'Immediately — generate your direct review link and printable QR code in under 2 minutes.', fr: 'Immédiatement — créez votre lien d’avis et QR code en moins de 2 minutes.', es: 'De inmediato: genera tu enlace y código QR en menos de 2 minutos.' },
      },
      {
        q: { en: 'What volume of posts, photos, and review requests is included in Growth?', fr: 'Quels volumes d’avis, posts et photos inclut le forfait Growth ?', es: '¿Qué volumen de reseñas, posts y fotos incluye Growth?' },
        a: { en: 'Growth includes 300 5-star review requests/mo, 300 past-customer reactivation invites/mo, 3 auto-published Google Posts/week, and 3 photo/video updates/week.', fr: 'Growth inclut 300 demandes d’avis/mois, 300 relances d’anciens clients/mois, 3 Google Posts publiés/semaine et 3 ajouts de photos ou vidéos/semaine.', es: 'Growth incluye 300 solicitudes de reseñas/mes, 300 reactivaciones/mes, 3 Google Posts/semana y 3 fotos o vídeos/semana.' },
      },
      {
        q: { en: 'Does LocalBoost protect my profile against unwanted edits?', fr: 'LocalBoost protège-t-il ma fiche contre les modifications suspectes ?', es: '¿LocalBoost protege mi ficha ante cambios no autorizados?' },
        a: { en: 'Yes — 24/7 GMB profile protection monitors hours, phone, and address nonstop and sends instant WhatsApp alerts.', fr: 'Oui — la protection GMB 24/7 surveille horaires, téléphone et adresse en continu et envoie une alerte WhatsApp immédiate.', es: 'Sí — la protección GMB 24/7 vigila horarios, teléfono y dirección y envía alertas inmediatas por WhatsApp.' },
      },
    ],
  },
  {
    id: 'websites',
    order: '02',
    navLabel: { en: 'WEB SITES', fr: 'WEB SITES', es: 'WEB SITES' },
    shortTitle: { en: 'SEO & 3D Websites', fr: 'Sites Web SEO & 3D', es: 'Webs SEO y 3D' },
    kicker: { en: 'Service 02 · Web Studio', fr: 'Service 02 · Studio Web', es: 'Servicio 02 · Estudio Web' },
    headline: {
      en: 'Fast Local Websites Built for SEO, AI Search & Bookings',
      fr: 'Des sites locaux rapides conçus pour Google, l’IA et la conversion',
      es: 'Sitios web rápidos hechos para Google, IA y reservas',
    },
    subheadline: {
      en: 'Launch custom multi-page or interactive 3D websites with built-in quote forms, WhatsApp buttons, and clean HTML export.',
      fr: 'Lancez des sites multi-pages ou 3D avec formulaires devis, WhatsApp et export HTML propre.',
      es: 'Lanza webs multipágina o 3D con formularios, WhatsApp y exportación HTML limpia.',
    },
    image: ASSETS.websitesStudio,
    imageAlt: { en: 'LocalBoost website studio', fr: 'Studio web LocalBoost', es: 'Estudio web LocalBoost' },
    metrics: [
      { value: '95+', label: { en: 'Speed target', fr: 'Vitesse visée', es: 'Velocidad objetivo' } },
      { value: '13+', label: { en: 'Industry templates', fr: 'Modèles métiers', es: 'Plantillas sector' } },
      { value: '1-click', label: { en: 'ZIP & HTML export', fr: 'Export ZIP & HTML', es: 'Exportación ZIP' } },
    ],
    benefits: [
      { en: 'SEO, GEO & AEO structured markup built in', fr: 'Structure SEO, GEO & AEO intégrée', es: 'Estructura SEO, GEO y AEO incluida' },
      { en: 'AI palette & visual style transfer wizard', fr: 'Assistant IA de style et palettes', es: 'Asistente IA de estilo y color' },
      { en: 'Zero lock-in with clean code exports', fr: 'Export code propre sans dépendance', es: 'Código exportable sin ataduras' },
    ],
    features: [
      {
        title: { en: 'Visual Site Editor & Templates', fr: 'Éditeur visuel & modèles', es: 'Editor visual y plantillas' },
        description: {
          en: 'Pick a proven layout tailored to your trade, customize fonts and brand colors, and preview desktop/mobile instantly.',
          fr: 'Choisissez un modèle adapté à votre métier, personnalisez couleurs et polices en direct.',
          es: 'Elige una plantilla de tu sector y personaliza colores y tipografías al instante.',
        },
        highlights: [
          { en: 'Mobile-first responsive layouts', fr: 'Affichage mobile irréprochable', es: 'Diseño adaptado a móvil' },
          { en: 'Direct CRM & WhatsApp integration', fr: 'Connexion CRM & WhatsApp directe', es: 'Conexión CRM y WhatsApp' },
        ],
        image: ASSETS.websitesStudio,
        group: 'core',
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Choose template', fr: 'Choisir le modèle', es: 'Elige plantilla' }, desc: { en: 'Select from industry-tested layouts.', fr: 'Sélectionnez une base métier.', es: 'Selecciona una base de tu sector.' } },
      { step: '02', title: { en: 'Tailor brand & SEO', fr: 'Personnaliser & SEO', es: 'Personaliza y SEO' }, desc: { en: 'Add services, photos, and local keywords.', fr: 'Ajoutez services, photos et mots-clés.', es: 'Añade servicios, fotos y palabras clave.' } },
      { step: '03', title: { en: 'Publish or export', fr: 'Publier ou exporter', es: 'Publica o exporta' }, desc: { en: 'Download ZIP or launch live.', fr: 'Téléchargez le ZIP ou mettez en ligne.', es: 'Descarga el ZIP o publica.' } },
    ],
    faqs: [
      {
        q: { en: 'Do I own my website code?', fr: 'Suis-je propriétaire de mon site ?', es: '¿Soy dueño de mi código web?' },
        a: { en: 'Yes. Export clean static HTML, WordPress/Elementor packages, or source ZIP anytime.', fr: 'Oui. Exportez le code HTML statique, WordPress ou sources à tout moment.', es: 'Sí. Exporta HTML limpio, WordPress o código fuente cuando quieras.' },
      },
      {
        q: { en: 'Are Schema markup and review widgets included?', fr: 'Les balises Schema et widgets d’avis sont-ils inclus ?', es: '¿Incluye etiquetas Schema y widgets de reseñas?' },
        a: { en: 'Yes — Pro and WEB SITES builds include JSON-LD Schema markup, live 5-star review widgets, and SEO/GEO/AEO foundations.', fr: 'Oui — Pro et les sites WEB SITES intègrent le générateur Schema JSON-LD, les widgets d’avis 5 étoiles et les bases SEO/GEO/AEO.', es: 'Sí — Pro y los sitios WEB SITES incluyen Schema JSON-LD, widgets de reseñas 5 estrellas y bases SEO/GEO/AEO.' },
      },
    ],
  },
  {
    id: 'ai-communication',
    order: '03',
    navLabel: { en: 'AI Voice & SMS', fr: 'IA Vocale & SMS', es: 'IA de Voz y SMS' },
    shortTitle: { en: 'AI Receptionist & SMS', fr: 'Standard IA & SMS', es: 'Recepcionista IA y SMS' },
    kicker: { en: 'Service 03 · Communication', fr: 'Service 03 · Communication', es: 'Servicio 03 · Comunicación' },
    headline: {
      en: 'Never Miss Another Local Call With AI Voice & Instant SMS',
      fr: 'Ne manquez plus aucun appel grâce à l’IA vocale et au SMS',
      es: 'No pierdas otra llamada con IA de voz y SMS instantáneo',
    },
    subheadline: {
      en: 'Greet callers 24/7 with natural AI voice agents, recover missed calls in seconds by SMS, and review call summaries.',
      fr: 'Accueillez vos appelants 24/7 avec des voix IA naturelles et récupérez chaque appel manqué par SMS.',
      es: 'Atiende llamadas 24/7 con voz IA natural y recupera llamadas perdidas por SMS en segundos.',
    },
    image: ASSETS.aiVoiceDesk,
    imageAlt: { en: 'AI voice receptionist studio', fr: 'Studio standard IA vocale', es: 'Estudio de recepción con IA' },
    metrics: [
      { value: '24/7', label: { en: 'Call coverage', fr: 'Disponibilité', es: 'Cobertura' } },
      { value: '<10s', label: { en: 'Missed-call SMS', fr: 'SMS appel manqué', es: 'SMS automático' } },
      { value: '3 langs', label: { en: 'EN / FR / ES voices', fr: 'Voix FR / EN / ES', es: 'Voces ES / EN / FR' } },
    ],
    benefits: [
      { en: 'Natural multilingual voice previews', fr: 'Voix IA naturelles multilingues', es: 'Voces IA naturales multilingües' },
      { en: 'Automatic missed-call text-back', fr: 'Rappel SMS instantané', es: 'Respuesta SMS automática' },
      { en: 'Unified inbox for SMS, DMs & email', fr: 'Boîte unifiée SMS, DM & emails', es: 'Bandeja unificada SMS y mensajes' },
    ],
    features: [
      {
        title: { en: 'Voice Receptionist Studio', fr: 'Studio Réceptionniste IA', es: 'Estudio de Recepcionista IA' },
        description: {
          en: 'Customize your greeting, test voice profiles, and log call summaries automatically.',
          fr: 'Personnalisez votre accueil, testez les voix et consultez vos résumés d’appels.',
          es: 'Personaliza tu saludo, prueba voces y revisa resúmenes de llamadas.',
        },
        highlights: [
          { en: 'Warm human-like phrasing', fr: 'Ton naturel et rassurant', es: 'Tono cálido y natural' },
          { en: 'Direct callback & booking links', fr: 'Liens de rappel et RDV', es: 'Enlaces de reserva directa' },
        ],
        image: ASSETS.serviceMessagingHero,
        group: 'core',
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Pick a voice', fr: 'Choisir la voix', es: 'Elige una voz' }, desc: { en: 'Preview multilingual AI receptionists.', fr: 'Testez nos voix FR, EN et ES.', es: 'Prueba voces multilingües.' } },
      { step: '02', title: { en: 'Set SMS template', fr: 'Configurer le SMS', es: 'Configura el SMS' }, desc: { en: 'Write a friendly missed-call response.', fr: 'Rédigez votre SMS de rappel.', es: 'Define tu mensaje automático.' } },
      { step: '03', title: { en: 'Capture leads', fr: 'Capter vos demandes', es: 'Capta clientes' }, desc: { en: 'Review transcripts and follow up fast.', fr: 'Consultez les résumés et rappelez vite.', es: 'Revisa resúmenes y cierra citas.' } },
    ],
    faqs: [
      {
        q: { en: 'Can I preview the AI voices before activating?', fr: 'Puis-je écouter les voix avant activation ?', es: '¿Puedo probar las voces antes?' },
        a: { en: 'Yes, test live voice previews directly in the Voice AI Studio when the server API key is configured.', fr: 'Oui, écoutez les voix directement dans le studio IA Vocale.', es: 'Sí, escucha las voces directamente en el estudio.' },
      },
      {
        q: { en: 'Which plans include missed-call SMS vs. AI voice receptionist?', fr: 'Quel forfait inclut le rappel SMS et quel forfait l’accueil vocal IA ?', es: '¿Qué plan incluye SMS automático y cuál la recepción de voz IA?' },
        a: { en: 'Missed-call SMS recovery and alerts are included in Growth, while the 24/7 AI voice receptionist & instant call summaries are included in Pro.', fr: 'Le rappel SMS sur appel manqué est inclus dès Growth, tandis que l’accueil vocal IA 24/7 et les résumés d’appels font partie du forfait Pro.', es: 'El SMS por llamada perdida se incluye en Growth, y la recepcionista de voz IA 24/7 con resúmenes de llamadas se incluye en Pro.' },
      },
    ],
  },
  {
    id: 'crm',
    order: '04',
    navLabel: { en: 'CRM & TOOLS', fr: 'CRM & TOOLS', es: 'CRM & TOOLS' },
    shortTitle: { en: 'Local Business CRM', fr: 'CRM Pros Locaux', es: 'CRM Local' },
    kicker: { en: 'Service 04 · Operations', fr: 'Service 04 · Gestion', es: 'Servicio 04 · Operaciones' },
    headline: {
      en: 'Calm, Simple CRM Built for Busy Local Teams',
      fr: 'Un CRM clair et rapide conçu pour les artisans et pros locaux',
      es: 'CRM sencillo pensado para equipos locales ocupados',
    },
    subheadline: {
      en: 'Log phone calls in seconds, map customer addresses, connect ServiceTitan, Jobber, Housecall Pro, Gingr & more, and send review requests without clutter.',
      fr: 'Notez un appel en secondes, ouvrez l’itinéraire Maps, connectez ServiceTitan, Jobber, Housecall Pro, Gingr et bien d’autres, et demandez des avis simplement.',
      es: 'Registra llamadas, ubica direcciones, conecta ServiceTitan, Jobber, Housecall Pro, Gingr y más, y pide reseñas fácilmente.',
    },
    image: ASSETS.serviceCrmHero,
    imageAlt: { en: 'Field service CRM organizer', fr: 'CRM terrain LocalBoost', es: 'CRM de campo LocalBoost' },
    metrics: [
      { value: '1 tap', label: { en: 'Call logging', fr: 'Saisie d’appel', es: 'Registro rápido' } },
      { value: 'Maps', label: { en: 'Address lookup', fr: 'Itinéraire intégré', es: 'Mapa integrado' } },
      { value: '0 clutter', label: { en: 'Simple workspace', fr: 'Espace épuré', es: 'Panel claro' } },
    ],
    benefits: [
      { en: 'Duplicate-safe caller lookup by phone number', fr: 'Détection automatique des fiches existantes', es: 'Detección automática de duplicados' },
      { en: 'Integrations with ServiceTitan, Jobber, Housecall Pro, Gingr & more', fr: 'Intégrations ServiceTitan, Jobber, Housecall Pro, Gingr & plus', es: 'Integraciones con ServiceTitan, Jobber, Housecall Pro, Gingr y más' },
      { en: 'Built-in Google Review & social post studio', fr: 'Avis Google et posts sociaux intégrés', es: 'Reseñas y posts integrados' },
    ],
    features: [
      {
        title: { en: 'Quick Call Capture & Customer Map', fr: 'Prise d’appel & carte clients', es: 'Registro de llamadas y mapa' },
        description: {
          en: 'Save caller details, notes, WhatsApp numbers, and GPS pin locations in one clean modal.',
          fr: 'Enregistrez nom, téléphone, WhatsApp et adresse Maps depuis une fiche unique.',
          es: 'Guarda nombre, teléfono, WhatsApp y dirección en un solo paso.',
        },
        highlights: [
          { en: 'Works smoothly on phone & desktop', fr: 'Fluide sur mobile et ordinateur', es: 'Funciona en móvil y escritorio' },
          { en: 'One-click WhatsApp & Google Maps links', fr: 'Accès direct WhatsApp & Google Maps', es: 'Acceso rápido a WhatsApp y Maps' },
        ],
        image: ASSETS.serviceCrmHero,
        group: 'core',
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Add customers', fr: 'Ajouter vos clients', es: 'Añade clientes' }, desc: { en: 'Type details or scan a card.', fr: 'Saisissez ou scannez une carte.', es: 'Escribe o escanea una tarjeta.' } },
      { step: '02', title: { en: 'Track follow-ups', fr: 'Suivre vos relances', es: 'Sigue llamadas' }, desc: { en: 'Log calls, quotes, and reminders.', fr: 'Notez appels, devis et rappels.', es: 'Registra llamadas y recordatorios.' } },
      { step: '03', title: { en: 'Collect reviews', fr: 'Demander des avis', es: 'Consigue reseñas' }, desc: { en: 'Send Google review invites in one click.', fr: 'Envoyez vos invitations en 1 clic.', es: 'Envía invitaciones en un clic.' } },
    ],
    faqs: [
      {
        q: { en: 'How much does the CRM & TOOLS PRO plan cost?', fr: 'Quel est le tarif de l’offre unique PRO ?', es: '¿Cuánto cuesta el plan único PRO?' },
        a: {
          en: 'One clear all-inclusive PRO plan covering all 25 services and field-software integrations: $149/month billed monthly, $126/month on a 3-month commitment ($378/quarter), or $119/month billed annually ($1,428/year).',
          fr: 'Une seule offre tout compris baptisée PRO incluant les 25 services et les intégrations métiers : 149 $/mois sans engagement, 126 $/mois pour un engagement de 3 mois (378 $/trim.), ou 119 $/mois en abonnement annuel (1 428 $/an).',
          es: 'Un único plan PRO con los 25 servicios e integraciones incluidos: $149/mes mensual, $126/mes con compromiso de 3 meses ($378/trim.) o $119/mes anual ($1,428/año).',
        },
      },
      {
        q: {
          en: 'Does it integrate with ServiceTitan, Jobber, Housecall Pro, or Gingr?',
          fr: 'Peut-on l’intégrer avec ServiceTitan, Jobber, Housecall Pro ou Gingr ?',
          es: '¿Se integra con ServiceTitan, Jobber, Housecall Pro o Gingr?',
        },
        a: {
          en: 'Yes. The PRO plan supports connecting ServiceTitan, Jobber, Housecall Pro, Gingr, and many more field-service and booking platforms to keep customers, completed jobs, and review invitations aligned without double entry.',
          fr: 'Oui. L’offre PRO inclut l’intégration avec ServiceTitan, Jobber, Housecall Pro, Gingr et bien d’autres logiciels métiers pour synchroniser vos clients, interventions terminées et demandes d’avis sans double saisie.',
          es: 'Sí. El plan PRO incluye integración con ServiceTitan, Jobber, Housecall Pro, Gingr y muchas otras plataformas para sincronizar clientes, trabajos y reseñas sin doble captura.',
        },
      },
      {
        q: { en: 'Does the CRM work on mobile and offline?', fr: 'Le CRM fonctionne-t-il sur téléphone et hors ligne ?', es: '¿Funciona el CRM en móvil y sin conexión?' },
        a: {
          en: 'Yes. Install LocalBoost as a PWA on iPhone, Android, or desktop with real-time sync across screens and offline caching that sends updates automatically when signal returns.',
          fr: 'Oui. Installez LocalBoost comme une vraie application (PWA) sur iPhone, Android et ordinateur avec synchro temps réel entre vos écrans et cache hors ligne qui renvoie tout dès le retour du réseau.',
          es: 'Sí. Instala LocalBoost como PWA en móvil y escritorio con sincronización en tiempo real y caché sin conexión que envía cambios al recuperar cobertura.',
        },
      },
      {
        q: { en: 'Are photos from the ID & business card scanner saved?', fr: 'Les photos du scan de carte sont-elles enregistrées ?', es: '¿Se guardan las fotos del escáner de tarjetas?' },
        a: {
          en: 'Never. Free local OCR runs strictly inside your browser, and optional AI server scanning discards images immediately while ignoring sensitive ID numbers.',
          fr: 'Jamais. La lecture locale gratuite reste sur votre appareil, et la lecture IA serveur supprime l’image immédiatement sans extraire les numéros d’identité.',
          es: 'Nunca. El OCR local se ejecuta en tu navegador y la IA de servidor elimina la imagen de inmediato sin extraer números de identidad.',
        },
      },
      {
        q: { en: 'What is included in Voice AI Studio?', fr: 'Que comprend le studio IA Vocale (Voice AI) ?', es: '¿Qué incluye Voice AI Studio?' },
        a: {
          en: 'Voice AI Studio includes 4 ready-made trade templates (Plumber, Dentist, HVAC, Local Shop), 8 natural 24 kHz voices (FR/EN/ES), 8 selectable LLM models, a free browser call simulator, an embeddable website call widget, and a consent-locked voice cloning workspace.',
          fr: 'Voice AI Studio inclut 4 modèles métiers (Plombier, Dentiste, Clim/HVAC, Commerce), 8 voix studio naturelles 24 kHz (FR/EN/ES), 8 modèles LLM, un simulateur d’appel Web gratuit, un widget flottant pour votre site et un espace de clonage vocal verrouillé par consentement écrit.',
          es: 'Incluye 4 plantillas de sector, 8 voces naturales 24 kHz (FR/EN/ES), 8 modelos LLM, simulador web gratuito, widget flotante y clonación protegida por consentimiento.',
        },
      },
      {
        q: { en: 'How do automated review reminders and past-customer campaigns work?', fr: 'Comment fonctionnent les relances d’avis et campagnes anciens clients ?', es: '¿Cómo funcionan los recordatorios y campañas de reseñas?' },
        a: {
          en: 'Configure D+3, D+5, or D+7 reminders with quiet hours and automatic stop guardrails the instant a link is clicked or a review arrives. Reactivate past customers steadily in daily batches of 1 to 100/day, turn 4–5★ reviews into HD 1:1/9:16 graphics, and get alerts on 1–4★ ratings.',
          fr: 'Programmez vos relances J+3, J+5 ou J+7 avec plage horaire et arrêt automatique dès le clic ou l’avis reçu. Réactivez vos anciens clients par lots de 1 à 100/jour, transformez vos avis 4–5★ en visuels HD 1:1 ou 9:16 et recevez des alertes sur les notes sensibles.',
          es: 'Configura recordatorios D+3, D+5 y D+7 con parada automática al hacer clic o valorar, reactiva clientes en lotes de 1 a 100/día y convierte reseñas 4–5★ en gráficos HD.',
        },
      },
      {
        q: { en: 'What is live right now vs. ready for external APIs?', fr: 'Qu’est-ce qui fonctionne dès maintenant vs. à connecter ?', es: '¿Qué funciona ahora y qué requiere conexión API?' },
        a: {
          en: 'All CRM workflows, OCR, 8-voice browser previews, review cards, AI replies, 5★ social graphics, and planning tools work live today. Carrier phone lines, live Meta/WhatsApp webhooks, direct GBP sync, voice cloning, and third-party connectors activate once external keys are connected.',
          fr: 'Tout l’espace CRM, l’OCR, les 8 voix en test navigateur, cartes d’avis, réponses IA, visuels 5★ et planning fonctionnent immédiatement. La téléphonie opérateur, les webhooks officiels Meta/WhatsApp, la synchro GBP directe, le clonage vocal et les connecteurs externes s’activent dès le branchement API.',
          es: 'Todo el CRM, OCR, voces de prueba, tarjetas, respuestas IA y calendario funcionan hoy; telefonía real, webhooks oficiales y conectores externos se activan al conectar las API.',
        },
      },
      {
        q: { en: 'Can I switch billing cycle or cancel anytime?', fr: 'Puis-je changer de cycle ou résilier librement ?', es: '¿Puedo cambiar de ciclo o cancelar cuando quiera?' },
        a: {
          en: 'Yes. Switch between monthly ($149), 3-month ($126/mo), and annual ($119/mo) billing or cancel before your next renewal. No live charges occur in this preview environment.',
          fr: 'Oui. Passez librement entre mensuel (149 $/mois), engagement 3 mois (126 $/mois) et annuel (119 $/mois), ou résiliez avant le renouvellement. Aucun paiement réel n’est effectué dans cet aperçu.',
          es: 'Sí. Cambia entre mensual ($149), 3 meses ($126/mes) y anual ($119/mes), o cancela antes de renovar. No se procesan cobros reales en esta vista previa.',
        },
      },
    ],
  },
  {
    id: 'card-scanner',
    order: '05',
    navLabel: { en: 'Card Scanner', fr: 'Scanner de cartes', es: 'Escáner de tarjetas' },
    shortTitle: { en: 'Business Card OCR', fr: 'OCR Cartes de visite', es: 'OCR de tarjetas' },
    kicker: { en: 'Service 05 · Capture', fr: 'Service 05 · Capture', es: 'Servicio 05 · Captura' },
    headline: {
      en: 'Snap Any Business Card & Save Clean Contacts in Seconds',
      fr: 'Photographiez une carte de visite et créez la fiche client instantanément',
      es: 'Escanea cualquier tarjeta y guarda el contacto en segundos',
    },
    subheadline: {
      en: 'Extract name, phone, email, address, website, WhatsApp, and socials using local OCR or AI vision reading.',
      fr: 'Extrayez nom, téléphone, email, adresse, site, WhatsApp et réseaux grâce à l’OCR local ou l’IA.',
      es: 'Extrae nombre, teléfono, email, dirección y redes con OCR local o IA.',
    },
    image: ASSETS.serviceCardScanner,
    imageAlt: { en: 'Scanning a business card with a phone', fr: 'Scan de carte de visite par smartphone', es: 'Escaneando una tarjeta de visita' },
    metrics: [
      { value: 'Free OCR', label: { en: 'In-browser reading', fr: 'Lecture locale gratuite', es: 'Lectura local gratis' } },
      { value: 'AI Vision', label: { en: 'Optional high accuracy', fr: 'Option haute précision', es: 'Opción alta precisión' } },
      { value: '1 click', label: { en: 'Save to CRM', fr: 'Ajout au CRM', es: 'Guardar al CRM' } },
    ],
    benefits: [
      { en: 'Free offline Tesseract OCR built into the browser', fr: 'OCR Tesseract gratuit intégré au navigateur', es: 'OCR gratuito integrado en el navegador' },
      { en: 'Zero manual retyping after trade shows or jobs', fr: 'Fini la ressaisie après les salons ou visites', es: 'Adiós a copiar contactos manualmente' },
    ],
    features: [
      {
        title: { en: 'Dual OCR + AI Vision Pipeline', fr: 'Double moteur OCR + Vision IA', es: 'Doble motor OCR + IA' },
        description: {
          en: 'Choose fast local privacy-friendly scanning or server-side Gemini vision extraction for complex cards.',
          fr: 'Choisissez la lecture locale privée ou l’extraction IA serveur pour les cartes complexes.',
          es: 'Elige escaneo local privado o extracción IA para tarjetas complejas.',
        },
        highlights: [
          { en: 'Auto-formats WhatsApp and social handles', fr: 'Formate automatiquement WhatsApp et réseaux', es: 'Formatea WhatsApp y redes' },
        ],
        image: ASSETS.serviceCardScanner,
        group: 'core',
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Upload or snap', fr: 'Prendre en photo', es: 'Sube o fotografía' }, desc: { en: 'Use JPEG, PNG, or WebP photos.', fr: 'Importez JPEG, PNG ou WebP.', es: 'Usa fotos JPEG, PNG o WebP.' } },
      { step: '02', title: { en: 'Verify fields', fr: 'Vérifier les champs', es: 'Revisa los campos' }, desc: { en: 'Edit extracted details if needed.', fr: 'Ajustez les champs détectés.', es: 'Edita si hace falta.' } },
      { step: '03', title: { en: 'Save contact', fr: 'Enregistrer', es: 'Guarda el contacto' }, desc: { en: 'Send straight to CRM or vCard.', fr: 'Ajoutez directement au CRM.', es: 'Guárdalo en tu CRM.' } },
    ],
    faqs: [
      {
        q: { en: 'Is the basic card scanner free?', fr: 'Le scanner de base est-il gratuit ?', es: '¿El escáner básico es gratis?' },
        a: { en: 'Yes, browser-based Tesseract OCR runs locally with zero cost.', fr: 'Oui, l’OCR navigateur est gratuit et local.', es: 'Sí, el OCR del navegador es gratuito.' },
      },
      {
        q: { en: 'Can scanned contacts be saved straight into CRM & TOOLS?', fr: 'Les cartes scannées s’enregistrent-elles dans CRM & TOOLS ?', es: '¿Se guardan los contactos directamente en CRM & TOOLS?' },
        a: { en: 'Yes — review extracted fields (name, phone, WhatsApp, email, website, socials) and save straight to your CRM or vCard in one click.', fr: 'Oui — vérifiez les champs détectés (nom, téléphone, WhatsApp, email, site, réseaux) et enregistrez-les en un clic dans le CRM ou en vCard.', es: 'Sí — revisa los campos detectados y guárdalos en un clic dentro de tu CRM o como vCard.' },
      },
    ],
  },
  {
    id: 'qr-codes',
    order: '06',
    navLabel: { en: 'Dynamic QR Codes', fr: 'Codes QR Dynamiques', es: 'Códigos QR Dinámicos' },
    shortTitle: { en: 'Free QR Code Studio', fr: 'Studio Codes QR', es: 'Estudio QR Gratis' },
    kicker: { en: 'Service 06 · Free Tool', fr: 'Service 06 · Outil gratuit', es: 'Servicio 06 · Gratis' },
    headline: {
      en: 'Branded Dynamic QR Codes You Can Edit Anytime',
      fr: 'Des QR codes dynamiques personnalisés et modifiables à tout moment',
      es: 'Códigos QR dinámicos con tu marca editables siempre',
    },
    subheadline: {
      en: 'Create 17 QR types for Google reviews, menus, Wi-Fi, bookings, WhatsApp, and socials — with logo upload and HD PNG/SVG export.',
      fr: 'Créez 17 types de QR (avis, menus, Wi-Fi, RDV, WhatsApp, réseaux) avec logo et export PNG/SVG.',
      es: 'Crea 17 tipos de QR para reseñas, menús, Wi-Fi, reservas y WhatsApp con export PNG/SVG.',
    },
    image: ASSETS.qrStand,
    imageAlt: { en: 'Printed QR code stand at local counter', fr: 'Chevalet QR code sur comptoir', es: 'Soporte QR en mostrador local' },
    metrics: [
      { value: '17', label: { en: 'QR presets', fr: 'Types de QR', es: 'Tipos de QR' } },
      { value: 'HD', label: { en: 'PNG & SVG export', fr: 'Export PNG & SVG', es: 'Exporta PNG y SVG' } },
      { value: 'Free', label: { en: 'Studio included', fr: 'Studio inclus', es: 'Estudio gratis' } },
    ],
    benefits: [
      { en: 'Editable destinations without reprinting', fr: 'Liens modifiables sans réimpression', es: 'Edita destinos sin reimprimir' },
      { en: 'Custom brand colors & center logo overlay', fr: 'Couleurs sur mesure & logo central', es: 'Colores y logotipo propio' },
    ],
    features: [
      {
        title: { en: '17 Ready-to-Print QR Presets', fr: '17 modèles QR prêts à imprimer', es: '17 formatos QR listos para imprimir' },
        description: {
          en: 'From Google Review links and digital menus to offline guest Wi-Fi codes and map pins.',
          fr: 'Des avis Google aux menus digitaux jusqu’au Wi-Fi client hors ligne.',
          es: 'Desde reseñas de Google y menús hasta Wi-Fi sin conexión.',
        },
        highlights: [
          { en: 'High-resolution print-ready downloads', fr: 'Téléchargements haute résolution', es: 'Descargas en alta resolución' },
        ],
        image: ASSETS.qrStand,
        group: 'core',
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Pick QR type', fr: 'Choisir le type', es: 'Elige tipo' }, desc: { en: 'Select review, menu, Wi-Fi, or social.', fr: 'Sélectionnez avis, menu, Wi-Fi ou lien.', es: 'Elige reseña, menú, Wi-Fi o enlace.' } },
      { step: '02', title: { en: 'Style colors & logo', fr: 'Personnaliser', es: 'Personaliza' }, desc: { en: 'Apply your brand palette and logo.', fr: 'Ajoutez vos couleurs et logo.', es: 'Aplica tu color y logotipo.' } },
      { step: '03', title: { en: 'Download & print', fr: 'Imprimer', es: 'Descarga e imprime' }, desc: { en: 'Export crisp PNG or vector SVG.', fr: 'Exportez en PNG ou SVG vectoriel.', es: 'Exporta PNG o SVG.' } },
    ],
    faqs: [
      {
        q: { en: 'Can I change a dynamic QR link later?', fr: 'Puis-je modifier le lien après impression ?', es: '¿Puedo cambiar el enlace después?' },
        a: { en: 'Yes, edit the destination URL inside the QR studio without changing the printed code.', fr: 'Oui, changez la destination sans réimprimer.', es: 'Sí, actualiza la URL sin reimprimir.' },
      },
      {
        q: { en: 'Are Dynamic QR Codes included in the Free plan?', fr: 'Les codes QR dynamiques sont-ils inclus dans le forfait Gratuit ?', es: '¿Los códigos QR dinámicos están en el plan Gratis?' },
        a: { en: 'Yes — create 17 custom QR code types with brand colors, center logos, and PNG/SVG export for free with no credit card required.', fr: 'Oui — créez 17 types de QR personnalisés avec logo, couleurs et export PNG/SVG gratuitement sans carte bancaire.', es: 'Sí — crea 17 tipos de QR personalizados con logo, colores y descarga PNG/SVG gratis sin tarjeta.' },
      },
    ],
  },
  {
    id: 'vcard',
    order: '07',
    navLabel: { en: 'Digital vCards', fr: 'Cartes vCard Digitales', es: 'vCards Digitales' },
    shortTitle: { en: 'Free vCard Studio', fr: 'Studio vCard', es: 'Estudio vCard Gratis' },
    kicker: { en: 'Service 07 · Free Tool', fr: 'Service 07 · Outil gratuit', es: 'Servicio 07 · Gratis' },
    headline: {
      en: 'Modern Digital Business Cards That Save in One Tap',
      fr: 'Des cartes de visite digitales enregistrées en un seul geste',
      es: 'Tarjetas de visita digitales que se guardan en un toque',
    },
    subheadline: {
      en: 'Design portrait cards with 5 editorial templates, live phone preview, `.vcf` download, and shareable QR links.',
      fr: 'Créez votre carte avec 5 modèles éditoriaux, aperçu mobile en direct, export .vcf et lien QR.',
      es: 'Diseña tu tarjeta con 5 plantillas, vista previa móvil, descarga .vcf y código QR.',
    },
    image: ASSETS.vcardHero,
    imageAlt: { en: 'Digital vCard preview on smartphone', fr: 'Aperçu vCard digitale sur mobile', es: 'Vista previa vCard en móvil' },
    metrics: [
      { value: '5', label: { en: 'Editorial layouts', fr: 'Modèles design', es: 'Plantillas' } },
      { value: '.vcf', label: { en: 'Instant download', fr: 'Ajout 1 clic', es: 'Descarga directa' } },
      { value: 'QR', label: { en: 'Paired links', fr: 'QR associé', es: 'QR integrado' } },
    ],
    benefits: [
      { en: 'Works on iPhone & Android with zero app install', fr: 'Sans application sur iPhone et Android', es: 'Sin apps en iPhone y Android' },
      { en: 'Custom colors, typography, portrait & socials', fr: 'Couleurs, polices, portrait et réseaux', es: 'Colores, fuentes, foto y redes' },
    ],
    features: [
      {
        title: { en: '5 Portrait Templates & Live Phone Preview', fr: '5 modèles & aperçu mobile direct', es: '5 plantillas con vista previa móvil' },
        description: {
          en: 'Choose Classic, Arch, Wave, Split, or Editorial and share your public link or QR code immediately.',
          fr: 'Choisissez Classic, Arch, Wave, Split ou Editorial et partagez immédiatement.',
          es: 'Elige entre 5 estilos y comparte tu enlace o QR al instante.',
        },
        highlights: [
          { en: 'Includes WhatsApp, maps & social buttons', fr: 'Boutons WhatsApp, Maps et réseaux inclus', es: 'Botones de WhatsApp, Maps y redes' },
        ],
        image: ASSETS.vcardHero,
        group: 'core',
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Pick a layout', fr: 'Choisir le style', es: 'Elige diseño' }, desc: { en: 'Preview 5 portrait templates.', fr: 'Comparez les 5 modèles.', es: 'Prueba 5 plantillas.' } },
      { step: '02', title: { en: 'Add contact info', fr: 'Compléter infos', es: 'Añade tus datos' }, desc: { en: 'Phone, email, bio, logo, and links.', fr: 'Téléphone, email, bio et réseaux.', es: 'Teléfono, email, bio y redes.' } },
      { step: '03', title: { en: 'Share anywhere', fr: 'Partager', es: 'Comparte' }, desc: { en: 'Download .vcf or pair with QR.', fr: 'Téléchargez le .vcf ou générez le QR.', es: 'Descarga .vcf o comparte el QR.' } },
    ],
    faqs: [
      {
        q: { en: 'Does the other person need an app to save my vCard?', fr: 'Le destinataire doit-il installer une app ?', es: '¿Necesitan instalar alguna app?' },
        a: { en: 'No — scanning the QR opens your card directly in the browser with one-tap contact saving.', fr: 'Non — le QR ouvre la fiche dans le navigateur avec ajout en 1 clic.', es: 'No: se abre en el navegador y se guarda al instante.' },
      },
      {
        q: { en: 'Is the Digital vCard studio free to use?', fr: 'Le studio vCard digitale est-il gratuit ?', es: '¿El estudio vCard digital es gratuito?' },
        a: { en: 'Yes — design your digital vCard with 5 editorial templates, .vcf export, and paired QR code inside our Free plan with no credit card required.', fr: 'Oui — créez votre vCard digitale avec 5 modèles éditoriaux, export .vcf et QR code associé dans l’offre Gratuite sans carte bancaire.', es: 'Sí — diseña tu vCard con 5 plantillas, archivo .vcf y QR vinculado gratis dentro del plan Gratis sin tarjeta.' },
      },
    ],
  },
  {
    id: 'logo-studio',
    order: '08',
    navLabel: { en: 'Logo & Brand Studio', fr: 'Logo & Identité Visuelle', es: 'Logo e Identidad Visual' },
    shortTitle: { en: 'Free Logo Studio', fr: 'Studio Logo Gratuit', es: 'Estudio Logo Gratis' },
    kicker: { en: 'Service 08 · Free Tool', fr: 'Service 08 · Outil gratuit', es: 'Servicio 08 · Gratis' },
    headline: {
      en: 'Design Your Logo, Color Palette & Brand Kit in Minutes',
      fr: 'Créez votre logo, vos palettes et votre identité visuelle en quelques minutes',
      es: 'Diseña tu logo, paleta de colores e identidad de marca en minutos',
    },
    subheadline: {
      en: '60+ logos, 68 palettes, 16 mockups & free vector exports — customize typography, layouts, and download crisp SVG, PNG, PDF & ZIP kits.',
      fr: '60+ logos, 68 palettes, 16 mockups et exports vectoriels gratuits — personnalisez les polices et téléchargez en SVG, PNG, PDF et ZIP.',
      es: '60+ logos, 68 paletas, 16 mockups y exportación vectorial gratis — personaliza tipografías y descarga kits SVG, PNG, PDF y ZIP.',
    },
    image: ASSETS.websitesStudio,
    imageAlt: {
      en: 'Logo and visual identity studio workspace',
      fr: 'Atelier de création de logo et d’identité visuelle',
      es: 'Estudio de diseño de logo e identidad visual',
    },
    metrics: [
      { value: '60+', label: { en: 'Vector logo concepts', fr: 'Concepts vectoriels', es: 'Conceptos vectoriales' } },
      { value: '68', label: { en: '60/30/10 palettes', fr: 'Palettes 60/30/10', es: 'Paletas 60/30/10' } },
      { value: '16', label: { en: 'Live brand mockups', fr: 'Mockups en direct', es: 'Mockups en vivo' } },
    ],
    benefits: [
      { en: 'Free SVG, PNG, PDF brand guidelines & ZIP exports', fr: 'Exports gratuits SVG, PNG, charte PDF et ZIP', es: 'Descarga gratis SVG, PNG, PDF de marca y ZIP' },
      { en: '60+ vector logos, 68 palettes & 16 real-world mockups', fr: '60+ logos vectoriels, 68 palettes et 16 mockups réalistes', es: '60+ logos vectoriales, 68 paletas y 16 mockups reales' },
    ],
    features: [
      {
        title: {
          en: 'Lettermark & Symbol Vector Library',
          fr: 'Bibliothèque vectorielle de monogrammes & symboles',
          es: 'Biblioteca vectorial de monogramas y símbolos',
        },
        description: {
          en: 'Pick from 60+ clean geometric symbols and lettermarks, adjust proportions, alignment, and pairings live.',
          fr: 'Choisissez parmi plus de 60 symboles géométriques et monogrammes avec réglage précis des proportions et polices.',
          es: 'Elige entre más de 60 símbolos geométricos y monogramas con ajuste en tiempo real.',
        },
        highlights: [
          { en: 'Zero watermark vector SVG exports', fr: 'Exports vectoriels SVG sans filigrane', es: 'Exportación vectorial SVG sin marca de agua' },
          { en: 'Undo/redo, dark/light canvas & comparison view', fr: 'Historique, fond clair/sombre et comparateur', es: 'Deshacer/rehacer, vista clara/oscura y comparador' },
        ],
        image: ASSETS.websitesStudio,
        group: 'core',
      },
      {
        title: {
          en: '68 Palettes, 16 Mockups & Brand Guide PDF',
          fr: '68 palettes, 16 mockups & charte PDF',
          es: '68 paletas, 16 mockups y guía de marca PDF',
        },
        description: {
          en: 'Preview your logo on business cards, websites, stationery, and social icons, then export the complete brand kit.',
          fr: 'Testez votre logo sur cartes de visite, site web, papeterie et réseaux sociaux puis exportez tout votre kit.',
          es: 'Visualiza tu logo en tarjetas, web, papelería y redes sociales y descarga todo el kit.',
        },
        highlights: [
          { en: 'Ready-to-use 60/30/10 color systems', fr: 'Systèmes de couleurs équilibrés 60/30/10', es: 'Sistemas de color 60/30/10 listos para usar' },
          { en: 'One-click downloadable ZIP bundle', fr: 'Pack complet téléchargeable en ZIP en 1 clic', es: 'Paquete completo descargable en ZIP' },
        ],
        image: ASSETS.websitesStudio,
        group: 'core',
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Enter your brand', fr: 'Saisir la marque', es: 'Define tu marca' }, desc: { en: 'Add name, slogan, and industry.', fr: 'Nom, slogan et secteur d’activité.', es: 'Nombre, eslogan y sector.' } },
      { step: '02', title: { en: 'Customize identity', fr: 'Personnaliser', es: 'Personaliza' }, desc: { en: 'Pick symbol, font & 60/30/10 palette.', fr: 'Symbole, police et palette 60/30/10.', es: 'Símbolo, fuente y paleta 60/30/10.' } },
      { step: '03', title: { en: 'Export brand kit', fr: 'Exporter le kit', es: 'Descarga el kit' }, desc: { en: 'Download SVG, PNG, PDF & mockups.', fr: 'SVG, PNG, PDF et mockups en 1 clic.', es: 'SVG, PNG, PDF y mockups.' } },
    ],
    faqs: [
      {
        q: { en: 'Is the Logo & Brand Studio free with no watermark?', fr: 'Le Studio Logo & Identité est-il gratuit et sans filigrane ?', es: '¿El Estudio de Logo es gratis y sin marca de agua?' },
        a: { en: 'Yes — create logos, test 68 palettes and 16 mockups, and export crisp SVG, PNG, PDF, and ZIP brand kits for free with no credit card required.', fr: 'Oui — créez vos logos, testez 68 palettes et 16 mockups, et exportez en SVG, PNG, PDF et ZIP gratuitement sans carte bancaire.', es: 'Sí — crea logos, prueba 68 paletas y 16 mockups y descarga SVG, PNG, PDF y ZIP gratis sin tarjeta.' },
      },
      {
        q: { en: 'Are the exported files ready for print and web?', fr: 'Les fichiers exportés sont-ils prêts pour le web et l’impression ?', es: '¿Los archivos sirven para web e impresión?' },
        a: { en: 'Yes — vector SVG files scale cleanly for signage and print, while PNG assets and PDF brand guides work everywhere online.', fr: 'Oui — les SVG vectoriels s’agrandissent sans perte pour l’impression, tandis que les PNG et PDF fonctionnent partout en ligne.', es: 'Sí — los SVG vectoriales escalan sin pérdida y los PNG/PDF funcionan en cualquier canal digital.' },
      },
    ],
  },
  {
    id: 'email-signature',
    order: '09',
    navLabel: { en: 'Email Signatures', fr: 'Signatures e-mail', es: 'Firmas de correo' },
    shortTitle: { en: 'Free Email Signatures', fr: 'Signatures e-mail gratuites', es: 'Firmas de correo gratis' },
    kicker: { en: 'Service 09 · Free Tool', fr: 'Service 09 · Outil gratuit', es: 'Servicio 09 · Gratis' },
    headline: {
      en: 'Create Professional HTML Email Signatures in Minutes',
      fr: 'Créez des signatures e-mail HTML professionnelles en quelques minutes',
      es: 'Crea firmas de correo HTML profesionales en minutos',
    },
    subheadline: {
      en: '21 templates, 11 fonts, Google review & booking buttons, dark/inbox preview & 1-click HTML copy for Gmail, Outlook & Apple Mail.',
      fr: '21 modèles, 11 polices, boutons avis Google & rendez-vous, aperçu sombre/boîte de réception et copie HTML en 1 clic pour Gmail, Outlook et Apple Mail.',
      es: '21 plantillas, 11 fuentes, botones de reseña Google y citas, vista oscura y copia HTML en 1 clic para Gmail, Outlook y Apple Mail.',
    },
    image: ASSETS.vcardHero,
    imageAlt: {
      en: 'Professional email signature studio preview',
      fr: 'Aperçu du studio de signatures e-mail professionnelles',
      es: 'Vista previa del estudio de firmas de correo profesionales',
    },
    metrics: [
      { value: '21', label: { en: 'Pro templates', fr: 'Modèles pros', es: 'Plantillas pro' } },
      { value: '11', label: { en: 'Fonts & styles', fr: 'Polices & styles', es: 'Fuentes y estilos' } },
      { value: '1-click', label: { en: 'HTML & rich copy', fr: 'Copie HTML 1 clic', es: 'Copia HTML 1 clic' } },
    ],
    benefits: [
      { en: '21 layouts incl. Seal, Portrait Arch, Horizon, Brand Mark & Masthead', fr: '21 modèles dont Sceau, Portrait Arche, Horizon, Marque logo et Masthead', es: '21 diseños incl. Sello, Retrato Arco, Horizonte, Marca y Masthead' },
      { en: 'Free with no watermark, compatible with Gmail, Outlook & Apple Mail', fr: 'Gratuit sans filigrane, compatible Gmail, Outlook et Apple Mail', es: 'Gratis sin marca de agua, compatible con Gmail, Outlook y Apple Mail' },
    ],
    features: [
      {
        title: {
          en: 'Editorial Templates & 11 Typography Options',
          fr: 'Modèles éditoriaux & 11 polices au choix',
          es: 'Plantillas editoriales y 11 tipografías',
        },
        description: {
          en: 'Customize 21 responsive layouts with live style variants, Instrument Serif, Playfair Display, Dancing Script, bold/italic/underline, and brand colors.',
          fr: 'Personnalisez 21 mises en page avec variantes de style en direct, Instrument Serif, Playfair Display, Dancing Script, gras/italique/souligné et couleurs de marque.',
          es: 'Personaliza 21 plantillas con variantes de estilo, Instrument Serif, Playfair Display, Dancing Script, negrita/cursiva/subrayado y colores de marca.',
        },
        highlights: [
          { en: 'Live light, dark, mobile & inbox previews', fr: 'Aperçus clair, sombre, mobile et boîte de réception', es: 'Vista previa clara, oscura, móvil y bandeja de entrada' },
          { en: 'Layer controls, undo/redo & instant demo presets', fr: 'Calques, annuler/rétablir et exemples prêts à l’emploi', es: 'Capas, deshacer/rehacer y ejemplos listos para usar' },
        ],
        image: ASSETS.vcardHero,
        group: 'core',
      },
      {
        title: {
          en: 'Google Review CTA & Clean HTML Export',
          fr: 'Bouton avis Google & export HTML propre',
          es: 'Botón de reseña Google y exportación HTML limpia',
        },
        description: {
          en: 'Turn every quote and follow-up email into 5-star Google reviews or bookings with email-safe table HTML that pastes cleanly everywhere.',
          fr: 'Transformez chaque devis et e-mail de suivi en avis Google 5 étoiles ou en rendez-vous grâce à un HTML compatible avec toutes les messageries.',
          es: 'Convierte cada presupuesto y correo en reseñas Google 5 estrellas o citas con código HTML seguro compatible con cualquier bandeja.',
        },
        highlights: [
          { en: 'One-click rich copy + HTML & plain-text downloads', fr: 'Copie riche en 1 clic + export HTML et texte brut', es: 'Copia enriquecida en 1 clic + HTML y texto plano' },
          { en: 'Safe font fallbacks for Outlook & desktop clients', fr: 'Polices de repli propres pour Outlook et clients desktop', es: 'Fuentes de respaldo seguras para Outlook y escritorio' },
        ],
        image: ASSETS.serviceReviewsHero,
        group: 'core',
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Pick a layout', fr: 'Choisir un modèle', es: 'Elige una plantilla' }, desc: { en: 'Choose from 21 templates and style variants.', fr: 'Parmi 21 modèles et variantes de style.', es: 'Entre 21 plantillas y variantes de estilo.' } },
      { step: '02', title: { en: 'Style & add CTAs', fr: 'Personnaliser', es: 'Personaliza' }, desc: { en: 'Add photo, logo, fonts, socials & Google review link.', fr: 'Photo, logo, polices, réseaux et lien d’avis Google.', es: 'Foto, logo, fuentes, redes y enlace de reseña.' } },
      { step: '03', title: { en: 'Copy & paste', fr: 'Copier et coller', es: 'Copia y pega' }, desc: { en: 'Paste in Gmail, Outlook, or Apple Mail in 30 seconds.', fr: 'Collez dans Gmail, Outlook ou Apple Mail en 30 s.', es: 'Pega en Gmail, Outlook o Apple Mail en 30 s.' } },
    ],
    faqs: [
      {
        q: { en: 'Is the Email Signature Studio completely free?', fr: 'Le Studio Signatures E-mail est-il vraiment gratuit ?', es: '¿El Estudio de Firmas de Correo es totalmente gratis?' },
        a: { en: 'Yes — all 21 templates, 11 fonts, previews, and HTML exports are 100% free with no watermark and no credit card required.', fr: 'Oui — les 21 modèles, 11 polices, aperçus et exports HTML sont 100 % gratuits, sans filigrane et sans carte bancaire.', es: 'Sí — las 21 plantillas, 11 fuentes, vistas previas y exportaciones HTML son 100 % gratis sin marca de agua ni tarjeta.' },
      },
      {
        q: { en: 'Does it work with Gmail, Outlook, and Apple Mail?', fr: 'Est-il compatible avec Gmail, Outlook et Apple Mail ?', es: '¿Funciona con Gmail, Outlook y Apple Mail?' },
        a: { en: 'Yes — every signature uses email-safe HTML tables and inline styles with step-by-step setup instructions for Gmail, Outlook, and Apple Mail.', fr: 'Oui — chaque signature utilise des tableaux HTML et styles inline compatibles avec un guide d’installation pas à pas pour Gmail, Outlook et Apple Mail.', es: 'Sí — cada firma usa tablas HTML y estilos inline con instrucciones paso a paso para Gmail, Outlook y Apple Mail.' },
      },
    ],
  },
];

export function getServiceById(id: ServiceId): ServiceData {
  return SERVICES_DATA.find((s) => s.id === id) ?? SERVICES_DATA[0];
}
