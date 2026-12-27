import type { LocalizedText } from '../types/site';
import crmHeroOrganizer from '../assets/images/crm_hero_organizer_1797945576225.webp';
import crmCustomersPipeline from '../assets/images/crm_customers_pipeline_1797945577129.webp';
import crmJobComplete from '../assets/images/crm_job_complete_1797945578655.webp';
import serviceCardScanner from '../assets/images/service_card_scanner_1797678202609.webp';
import serviceAiVoiceDesk from '../assets/images/service_ai_voice_desk_1797678202958.webp';
import serviceMessagingHero from '../assets/images/service_messaging_hero_1798108976818.webp';
import serviceEmailFollowup from '../assets/images/service_email_followup_1798108975737.webp';
import serviceReviewsHero from '../assets/images/service_reviews_hero_1798108976026.webp';
import serviceReviewsSocialPost from '../assets/images/service_reviews_social_post_1798108976087.webp';
import serviceQrStand from '../assets/images/service_qr_stand_1797678203131.webp';
import serviceSocialPlannerHero from '../assets/images/service_social_planner_hero_1798108976274.webp';
import serviceSocialAccounts from '../assets/images/service_social_accounts_1798108976523.webp';

export type CrmChapterId = 'field' | 'voice' | 'reputation' | 'social';

export interface CrmGuideService {
  num: string;
  title: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
  status: 'live' | 'api-ready';
}

export interface CrmChapter {
  id: CrmChapterId;
  order: string;
  navLabel: LocalizedText;
  kicker: LocalizedText;
  hook: LocalizedText;
  description: LocalizedText;
  accent: string;
  primaryImage: string;
  primaryImageAlt: LocalizedText;
  secondaryImage: string;
  secondaryImageAlt: LocalizedText;
  services: CrmGuideService[];
}

export const CRM_MEDIA = {
  crmHeroOrganizer,
  crmCustomersPipeline,
  crmJobComplete,
  serviceCardScanner,
  serviceAiVoiceDesk,
  serviceMessagingHero,
  serviceEmailFollowup,
  serviceReviewsHero,
  serviceReviewsSocialPost,
  serviceQrStand,
  serviceSocialPlannerHero,
  serviceSocialAccounts,
};

export const CRM_CHAPTERS: CrmChapter[] = [
  {
    id: 'field',
    order: '01',
    navLabel: { en: 'Field & Clients', fr: 'Terrain & Clients', es: 'Campo y Clientes' },
    kicker: { en: 'Services 01 – 06', fr: 'Services 01 à 06', es: 'Servicios 01 – 06' },
    hook: {
      en: 'Every call, address, and customer captured in seconds.',
      fr: 'Chaque appel, chaque adresse, chaque client. Maîtrisés en quelques secondes.',
      es: 'Cada llamada, dirección y cliente en cuestión de segundos.',
    },
    description: {
      en: 'Work seamlessly from phone or desktop—even offline—with real-time sync, instant card scanning, Google Maps pinning, duplicate-safe customer records, and integrations with ServiceTitan, Jobber, Housecall Pro, Gingr & more.',
      fr: 'Travaillez avec la même fluidité sur mobile et ordinateur, même sans réseau : synchro temps réel, scan de carte instantané, épingle Google Maps, fiches sans doublons et intégrations ServiceTitan, Jobber, Housecall Pro, Gingr et bien d’autres.',
      es: 'Trabaja desde móvil u ordenador, incluso sin conexión: sincronización en tiempo real, escáner OCR, pin de Google Maps, fichas sin duplicados e integraciones con ServiceTitan, Jobber, Housecall Pro, Gingr y más.',
    },
    accent: '#16B8A6',
    primaryImage: crmHeroOrganizer,
    primaryImageAlt: {
      en: 'Local service owner organizing customer records on laptop and phone',
      fr: 'Dirigeant local organisant ses fiches clients sur téléphone et ordinateur',
      es: 'Profesional local organizando fichas de clientes en móvil y ordenador',
    },
    secondaryImage: serviceCardScanner,
    secondaryImageAlt: {
      en: 'Scanning a card with a smartphone camera',
      fr: 'Scan d’une carte via la caméra du smartphone',
      es: 'Escaneo de tarjeta con la cámara del móvil',
    },
    services: [
      {
        num: '01',
        title: {
          en: 'Phone / Desktop Sync, Offline & PWA',
          fr: 'Synchro téléphone / ordinateur, Hors ligne & PWA',
          es: 'Sincronización móvil / PC, Offline y PWA',
        },
        summary: {
          en: 'Real-time cloud sync across devices, installable mobile/desktop app icon, and discreet offline caching when you are out on a job.',
          fr: 'Synchronisation instantanée en temps réel entre téléphone, tablette et ordinateur, appli installable (PWA iPhone/Android/PC) et mode hors ligne terrain.',
          es: 'Sincronización instantánea entre dispositivos, app instalable (PWA) y modo sin conexión para trabajo de campo.',
        },
        highlights: [
          { en: 'Live sync without manual refresh', fr: 'Temps réel sans cliquer sur Actualiser', es: 'Tiempo real sin recargar' },
          { en: 'Installable PWA with offline banner', fr: 'PWA installable & cache hors ligne', es: 'PWA instalable y caché offline' },
        ],
        status: 'live',
      },
      {
        num: '02',
        title: {
          en: 'Mobile ID & Business Card Scan (OCR + AI)',
          fr: 'Scan carte d’identité & visite via téléphone',
          es: 'Escaneo de tarjeta e identificación móvil',
        },
        summary: {
          en: 'Open the rear camera directly from the new customer form. Choose free offline local reading or high-precision server AI extraction—zero photos stored.',
          fr: 'Ouvre la caméra arrière depuis le formulaire client : lecture locale gratuite hors ligne ou lecture IA haute précision, sans jamais stocker la photo ni les numéros d’identité.',
          es: 'Abre la cámara trasera al crear un cliente: OCR local gratuito o IA de alta precisión en servidor, sin guardar fotos ni datos sensibles.',
        },
        highlights: [
          { en: 'Free local OCR + optional AI vision', fr: 'OCR local gratuit + IA serveur en option', es: 'OCR local gratis + IA opcional' },
          { en: 'No photo stored, ID numbers omitted', fr: 'Aucune photo enregistrée, numéros ID ignorés', es: 'Sin fotos almacenadas ni nº ID' },
        ],
        status: 'live',
      },
      {
        num: '03',
        title: {
          en: 'Google Maps Location & Autocomplete',
          fr: 'Localisation Google Maps & Places',
          es: 'Ubicación Google Maps y autocompletado',
        },
        summary: {
          en: 'Address autocomplete, interactive map with draggable pin, and one-click buttons for Open in Maps, Directions, and Copy link.',
          fr: 'Autocomplétion d’adresse, carte interactive avec épingle déplaçable et boutons Ouvrir dans Maps, Itinéraire et Copier le lien.',
          es: 'Autocompletado de direcciones, mapa interactivo con pin móvil y accesos directos a Maps, Ruta y Copiar enlace.',
        },
        highlights: [
          { en: 'Draggable pin & GPS coordinates', fr: 'Épingle déplaçable & coordonnées GPS', es: 'Pin móvil y coordenadas GPS' },
          { en: 'Instant directions for field visits', fr: 'Itinéraire direct vers le chantier', es: 'Ruta directa al domicilio' },
        ],
        status: 'api-ready',
      },
      {
        num: '04',
        title: {
          en: 'Live Call Capture',
          fr: 'Saisie client pendant un appel',
          es: 'Captura rápida durante llamadas',
        },
        summary: {
          en: 'Built-in live call timer, inbound/outbound/missed tags, duplicate detection by phone number, one-tap WhatsApp, follow-up flag, and GPS location.',
          fr: 'Chronomètre en direct, type d’appel (entrant, sortant, manqué), détection des doublons, WhatsApp sur le même numéro, rappel et position GPS.',
          es: 'Cronómetro en vivo, tipo de llamada, detección de duplicados, WhatsApp en un clic y recordatorio automático.',
        },
        highlights: [
          { en: 'Automatic duplicate detection', fr: 'Alerte doublon sur numéro existant', es: 'Detección automática de duplicados' },
          { en: 'Optional lead or appointment creation', fr: 'Options prospect & RDV selon les droits', es: 'Opciones de lead o cita activables' },
        ],
        status: 'live',
      },
      {
        num: '05',
        title: {
          en: 'CRM Customer Profiles',
          fr: 'CRM (Fiches clients complètes)',
          es: 'CRM (Fichas de clientes)',
        },
        summary: {
          en: 'Unified call, SMS, and Google review history, one-click actions (Call, SMS, Review invite), smart filters with counts, tags, and safe delete.',
          fr: 'Historique complet appels/messages/avis, actions rapides (Appeler, SMS, Demander un avis), filtres avec compteurs (À rappeler, actifs, prospects, inactifs) et tri.',
          es: 'Historial unificado de llamadas, mensajes y reseñas, acciones rápidas, filtros con contadores, etiquetas y borrado seguro.',
        },
        highlights: [
          { en: 'Expanded search across notes & tags', fr: 'Recherche élargie (adresse, tags, notes)', es: 'Búsqueda en direcciones, notas y tags' },
          { en: 'FR / EN / ES full localization', fr: 'Interface traduite FR, EN et ES', es: 'Disponible en FR, EN y ES' },
        ],
        status: 'live',
      },
      {
        num: '06',
        title: {
          en: 'Communication Hub (Calls & Messages)',
          fr: 'Centre de communication (Appels & messages)',
          es: 'Centro de comunicaciones',
        },
        summary: {
          en: 'Clear top KPIs, one-click Callback / Done toggle, CSV export, ready-made SMS & email templates, and instant contact via call, SMS, WhatsApp, or email.',
          fr: 'Indicateurs clés en haut, bascule « À rappeler / Fait » en 1 clic, export CSV, modèles SMS et e-mails prêts à copier et contact direct multi-canal.',
          es: 'Indicadores clave, estado pendiente/hecho en un clic, exportación CSV y plantillas de SMS y correo.',
        },
        highlights: [
          { en: 'Filter by channel or callback status', fr: 'Filtres par canal et statut', es: 'Filtros por canal y estado' },
          { en: 'Instant CSV history export', fr: 'Export CSV en un clic', es: 'Exportación CSV al instante' },
        ],
        status: 'live',
      },
    ],
  },
  {
    id: 'voice',
    order: '02',
    navLabel: { en: 'Voice AI & Omnichannel', fr: 'IA Vocale & Omnicanal', es: 'IA de Voz y Omnicanal' },
    kicker: { en: 'Services 07 – 14', fr: 'Services 07 à 14', es: 'Servicios 07 – 14' },
    hook: {
      en: 'Never miss a high-value call again—24/7 AI answers for you.',
      fr: 'Ne perdez plus jamais un appel. Votre équipe répond 24h/24, même sur le terrain.',
      es: 'Nunca más pierdas una llamada clave. Tu IA responde 24/7.',
    },
    description: {
      en: 'Unite your business phone line, multilingual 24 kHz AI receptionists, call tracking, automatic missed-call SMS, transcripts, social DMs, and email sequences.',
      fr: 'Réunissez ligne pro, réceptionnistes vocaux IA 24 kHz, suivi d’appels, SMS automatiques sur appels manqués, transcriptions, messagerie sociale et e-mails automatiques.',
      es: 'Centraliza línea profesional, recepcionistas IA de voz 24 kHz, atribución de llamadas, SMS automático, transcripciones, DMs sociales y secuencias email.',
    },
    accent: '#618EFF',
    primaryImage: serviceAiVoiceDesk,
    primaryImageAlt: {
      en: 'AI voice receptionist studio setup at a modern desk',
      fr: 'Studio d’accueil vocal IA LocalBoost',
      es: 'Estudio de recepción de voz IA',
    },
    secondaryImage: serviceMessagingHero,
    secondaryImageAlt: {
      en: 'Unified messaging inbox for SMS, WhatsApp, Instagram and Facebook',
      fr: 'Boîte de messagerie unifiée SMS, WhatsApp, Instagram et Facebook',
      es: 'Bandeja unificada de SMS, WhatsApp, Instagram y Facebook',
    },
    services: [
      {
        num: '07',
        title: {
          en: 'Business Phone Line',
          fr: 'Téléphonie professionnelle',
          es: 'Telefonía profesional',
        },
        summary: {
          en: 'Separate work from personal life with a built-in dialer, business hours, call forwarding setup, and a callback queue with ready-to-copy SMS.',
          fr: 'Un mini poste de téléphone intégré : composeur rapide (appel, SMS, WhatsApp), numéro pro, horaires, transfert et file des appels manqués avec bouton « Fait ».',
          es: 'Separa vida personal y laboral con marcador integrado, horarios, desvío y cola de llamadas perdidas.',
        },
        highlights: [
          { en: '1-click call / SMS / WhatsApp dialer', fr: 'Composeur rapide appel / SMS / WhatsApp', es: 'Marcador rápido multicanal' },
          { en: 'Forwarding test & opening hours', fr: 'Réglage des horaires & transfert', es: 'Horarios y desvío configurables' },
        ],
        status: 'api-ready',
      },
      {
        num: '08',
        title: {
          en: 'AI Voice Receptionist (Voice AI Studio)',
          fr: 'Réceptionniste vocal IA (Voice AI Studio)',
          es: 'Recepcionista de voz IA',
        },
        summary: {
          en: '3-step wizard with 4 industry templates (Plumber, Dentist, HVAC, Local Shop), 8 natural 24 kHz voices, 8 selectable LLM models, browser call simulator, and embeddable web widget.',
          fr: 'Assistant en 3 étapes, 4 modèles métiers (Plombier, Dentiste, Clim/HVAC, Commerce), 8 voix studio 24 kHz, 8 modèles LLM, simulateur d’appel Web gratuit et bulle flottante pour site web.',
          es: 'Asistente en 3 pasos, 4 plantillas de sector, 8 voces naturales 24 kHz, 8 modelos LLM, simulador web gratuito y widget flotante.',
        },
        highlights: [
          { en: 'Variables: {{contact.first_name}}, {{business.name}}', fr: 'Variables dynamiques & mode Basique/Avancé', es: 'Variables dinámicas y prompts' },
          { en: 'Live web widget builder + embed code', fr: 'Widget d’appel flottant + code à copier', es: 'Constructor de widget + código' },
        ],
        status: 'live',
      },
      {
        num: '09',
        title: {
          en: 'Authorized AI Voice Cloning',
          fr: 'Clonage vocal IA (consentement requis)',
          es: 'Clonación de voz IA autorizada',
        },
        summary: {
          en: 'Consent-first workspace strictly locked until explicit written authorization is confirmed, ready to connect ultra-realistic voice cloning APIs.',
          fr: 'Espace conçu autour du consentement : verrouillé tant que la confirmation écrite explicite n’est pas cochée avant le branchement API (ex. ElevenLabs).',
          es: 'Espacio protegido y bloqueado hasta confirmar el consentimiento escrito explícito.',
        },
        highlights: [
          { en: 'Written consent lock built in', fr: 'Verrouillage par consentement écrit', es: 'Bloqueo por consentimiento escrito' },
          { en: 'Ready for authorized greeting voices', fr: 'Prêt pour vos voix d’accueil et rappels', es: 'Listo para saludos y recordatorios' },
        ],
        status: 'api-ready',
      },
      {
        num: '10',
        title: {
          en: 'Call Tracking & Attribution',
          fr: 'Suivi des appels (Call Tracking)',
          es: 'Seguimiento de llamadas (Call Tracking)',
        },
        summary: {
          en: 'See exactly which channel rings your phone (Google, website, QR/flyers, ads, socials), manage tracked numbers, export CSV, and convert callers to CRM clients.',
          fr: 'Tableau d’attribution par canal (Google, site web, QR/flyers, pubs, réseaux), numéros suivis, journal filtrable, export CSV et conversion en fiche client en 1 clic.',
          es: 'Atribución por canal, gestión de números, historial filtrable, CSV y conversión en cliente en un clic.',
        },
        highlights: [
          { en: 'Attribution across 5+ local channels', fr: 'Vue d’attribution multi-canaux', es: 'Atribución multicanal clara' },
          { en: 'One-click lead to client profile', fr: 'Conversion en fiche client en 1 clic', es: 'Conversión directa a cliente' },
        ],
        status: 'live',
      },
      {
        num: '11',
        title: {
          en: 'Automatic Missed-Call SMS',
          fr: 'SMS automatique appels manqués',
          es: 'SMS automático por llamada perdida',
        },
        summary: {
          en: 'Interactive phone preview simulator with time-slot scenarios (day, evening, weekend, 24h follow-up), dynamic variables, STOP tracking, and CSV export.',
          fr: 'Simulateur avec aperçu mobile, scénarios par créneau horaire (journée, soir, week-end, relance 24h), variables dynamiques, suivi STOP et export CSV.',
          es: 'Simulador móvil con escenarios por horario, variables dinámicas, control STOP y CSV.',
        },
        highlights: [
          { en: 'Day, evening, weekend & 24h flows', fr: 'Scénarios journée, soir, week-end & 24h', es: 'Flujos día, noche y fin de semana' },
          { en: 'STOP opt-out & reply tracking', fr: 'Historique des réponses & suivi STOP', es: 'Seguimiento de respuestas y STOP' },
        ],
        status: 'live',
      },
      {
        num: '12',
        title: {
          en: 'Call Recording & Transcription',
          fr: 'Enregistrement & transcription d’appels',
          es: 'Grabación y transcripción de llamadas',
        },
        summary: {
          en: 'Call summaries, checkable action items, full searchable transcripts with highlighting, synchronized playback, consent logs, voice dictation, and CSV/TXT export.',
          fr: 'Résumés automatiques, points d’action à cocher, texte complet avec recherche et surlignage, lecture synchronisée, suivi du consentement et export CSV/TXT.',
          es: 'Resúmenes, tareas, transcripción buscable, reproducción sincronizada, consentimiento y exportación CSV/TXT.',
        },
        highlights: [
          { en: 'Search & highlight keywords', fr: 'Recherche & surlignage dans le texte', es: 'Búsqueda y resaltado rápido' },
          { en: 'Optional voice dictation notes', fr: 'Dictée vocale optionnelle', es: 'Dictado de voz opcional' },
        ],
        status: 'live',
      },
      {
        num: '13',
        title: {
          en: 'Unified Social DMs Inbox',
          fr: 'Messagerie réseaux sociaux unifiée (DM)',
          es: 'Bandeja unificada de DMs sociales',
        },
        summary: {
          en: 'Manage Instagram, Facebook, WhatsApp, and Google chats in one screen with unread badges, 4 one-click quick replies, incoming simulation, and CRM conversion.',
          fr: 'Instagram, Facebook, WhatsApp et Google réunis : pastilles non-lus, 4 réponses rapides en 1 clic (Créneau, Photo, Devis, Demander un avis), simulateur et création de fiche client.',
          es: 'Instagram, Facebook, WhatsApp y Google en una sola bandeja con respuestas rápidas y conversión al CRM.',
        },
        highlights: [
          { en: '4 ready-made quick replies', fr: '4 modèles de réponse rapide en 1 clic', es: '4 respuestas rápidas en un clic' },
          { en: 'Status flow: To Handle → Booked', fr: 'Statuts : À traiter → En attente → RDV pris', es: 'Estados de seguimiento claros' },
        ],
        status: 'live',
      },
      {
        num: '14',
        title: {
          en: 'Email Automation Sequences',
          fr: 'Automatisation e-mails',
          es: 'Automatización de correos',
        },
        summary: {
          en: 'Live inbox preview, reusable templates with dynamic tags ({{prenom}}, {{entreprise}}, {{lien_avis}}), quote follow-ups, reminders, seasonal maintenance, and CSV export.',
          fr: 'Aperçu boîte mail, scénarios avec variables automatiques (relance devis, rappel RDV, avis Google, suivi facture, entretien saisonnier), activation/pause et suivi.',
          es: 'Vista previa en bandeja, plantillas con variables, recordatorios, seguimiento de presupuestos y reseñas.',
        },
        highlights: [
          { en: '5 ready-made local workflows', fr: 'Relance devis, RDV, avis, facture & saison', es: '5 secuencias listas para usar' },
          { en: 'Track sent, opened & replied', fr: 'Suivi envoyé, ouvert, répondu, désinscrit', es: 'Control de envíos y aperturas' },
        ],
        status: 'live',
      },
    ],
  },
  {
    id: 'reputation',
    order: '03',
    navLabel: { en: 'Reviews & Reputation', fr: 'Réputation & Avis 5★', es: 'Reputación y Reseñas' },
    kicker: { en: 'Services 15 – 23', fr: 'Services 15 à 23', es: 'Servicios 15 – 23' },
    hook: {
      en: 'Turn every happy customer into your #1 growth engine.',
      fr: 'Transformez chaque client satisfait en machine à avis 5 étoiles.',
      es: 'Convierte cada cliente feliz en tu mejor motor de reseñas 5 estrellas.',
    },
    description: {
      en: 'Collect, monitor, reply with AI, escalate sensitive ratings, design printable branded QR cards, trigger invites automatically from ServiceTitan, Jobber, Housecall Pro or Gingr, and turn 5-star reviews into HD social graphics.',
      fr: 'Collectez, surveillez, répondez avec l’IA, alertez sur les notes sensibles, déclenchez vos demandes depuis ServiceTitan, Jobber, Housecall Pro ou Gingr et transformez vos avis 5★ en visuels réseaux sociaux.',
      es: 'Consigue, monitorea, responde con IA, dispara invitaciones desde ServiceTitan, Jobber, Housecall Pro o Gingr y convierte tus reseñas 5★ en contenido para redes.',
    },
    accent: '#F4B942',
    primaryImage: serviceReviewsHero,
    primaryImageAlt: {
      en: 'Local business owner replying to 5-star Google reviews',
      fr: 'Commerçant local gérant ses avis Google 5 étoiles',
      es: 'Negocio local respondiendo reseñas 5 estrellas',
    },
    secondaryImage: serviceReviewsSocialPost,
    secondaryImageAlt: {
      en: '5-star customer review turned into a social media post graphic',
      fr: 'Avis 5 étoiles transformé en visuel pour les réseaux sociaux',
      es: 'Reseña 5 estrellas convertida en gráfico social',
    },
    services: [
      {
        num: '15',
        title: {
          en: 'Multi-Platform Reputation Manager',
          fr: 'Gestion de la réputation multi-plateformes',
          es: 'Gestión de reputación multiplataforma',
        },
        summary: {
          en: 'Track Google, Facebook, Trustpilot, Yelp, and PagesJaunes reviews with a 0–100 reputation score, star breakdown, 1–3★ watch filter, and escalation workflow.',
          fr: 'Centralise Google, Facebook, Trustpilot, Yelp et PagesJaunes : note globale, taux de réponse, score 0–100, filtre urgent 1–3★, modèles recommandés et escalade.',
          es: 'Controla Google, Facebook, Trustpilot y Yelp con puntuación 0–100, filtro 1–3★ y escalado rápido.',
        },
        highlights: [
          { en: 'Weighted score (65% rating, 35% replies)', fr: 'Score calculé sur note (65 %) & réponses (35 %)', es: 'Puntuación sobre nota y respuesta' },
          { en: 'Link review author straight to CRM', fr: 'Conversion de l’auteur en fiche client', es: 'Vincula el autor al CRM' },
        ],
        status: 'live',
      },
      {
        num: '16',
        title: {
          en: 'Google Review Requests & QR',
          fr: 'Demandes d’avis Google & QR code',
          es: 'Solicitudes de reseñas Google y QR',
        },
        summary: {
          en: 'Save your direct Google review link, download printable PNG QR codes, send 1-click SMS/WhatsApp/email invites, track clicks & conversion, and promote 4–5★ reviews.',
          fr: 'Lien direct Google, QR code imprimable PNG, invitations SMS/WhatsApp/e-mail en 1 clic, file des clients à inviter et suivi des clics jusqu’à la publication.',
          es: 'Enlace directo, QR imprimible PNG, envíos en un clic y seguimiento de conversión.',
        },
        highlights: [
          { en: 'One-click invite templates', fr: 'Modèles SMS, WhatsApp, e-mail & relance', es: 'Plantillas multicanal listas' },
          { en: 'Convert 4–5★ reviews into posts', fr: 'Bouton direct Post social dès 4★', es: 'Convierte reseñas 4–5★ en post' },
        ],
        status: 'live',
      },
      {
        num: '17',
        title: {
          en: 'Branded Review Card Studio',
          fr: 'Carte d’avis personnalisée avec logo',
          es: 'Tarjeta de reseñas personalizada con logo',
        },
        summary: {
          en: 'Design reusable counter or field review cards with Light, Midnight Navy, or Teal themes, custom accent colors, local logo, gold stars, and HD PNG download.',
          fr: 'Studio multi-modèles : thèmes Clair, Bleu nuit ou Turquoise, couleur sur mesure, logo local (sans alourdir la base), étoiles dorées et export PNG HD.',
          es: 'Estudio de plantillas imprimibles con 3 temas, logo local y descarga PNG HD.',
        },
        highlights: [
          { en: 'Local logo embedded in HD PNG', fr: 'Logo local intégré au fichier PNG HD', es: 'Logo local incrustado en PNG HD' },
          { en: 'Dynamic QR linked to your profile', fr: 'QR code mis à jour en temps réel', es: 'QR actualizado en tiempo real' },
        ],
        status: 'live',
      },
      {
        num: '18',
        title: {
          en: 'Automated Review Reminders (D+3 / D+5 / D+7)',
          fr: 'Relances automatiques d’avis (J+3, J+5, J+7)',
          es: 'Recordatorios automáticos de reseñas',
        },
        summary: {
          en: 'Configure follow-up rules by channel, delay (1–30 days), max sends, and quiet hours—with automatic stop guardrails the instant a link is clicked or review posted.',
          fr: 'Règles de relance sur mesure (canal, délai 1–30 j, max relances, plage horaire) avec arrêt automatique dès que le client clique ou dépose son avis.',
          es: 'Reglas configurables con parada automática al hacer clic o dejar la reseña.',
        },
        highlights: [
          { en: 'Auto-stop on click or 5★ received', fr: 'Arrêt automatique sur clic ou avis reçu', es: 'Parada automática inteligente' },
          { en: 'Prioritized live follow-up queue', fr: 'File de relance triée par urgence', es: 'Cola de seguimiento priorizada' },
        ],
        status: 'live',
      },
      {
        num: '19',
        title: {
          en: 'Past-Customer Reactivation Campaigns',
          fr: 'Campagnes anciens clients',
          es: 'Campañas de clientes anteriores',
        },
        summary: {
          en: 'Re-engage satisfied past customers in steady daily batches (1 to 100/day) filtered by segment (no invite yet, active/finished, VIP, last 90 days) with CSV export.',
          fr: 'Réactivez vos anciens clients par lots quotidiens cadencés (1 à 100/j) selon le segment ciblé pour bâtir un flux d’avis naturel et régulier.',
          es: 'Reactiva antiguos clientes en lotes diarios naturales por segmento con CSV.',
        },
        highlights: [
          { en: 'Natural daily batch pacing (1–100)', fr: 'Cadence naturelle de 1 à 100 clients/jour', es: 'Ritmo diario configurable' },
          { en: 'VIP, active, 90-day & uninvited filters', fr: 'Segments VIP, actifs, 90 jours & sans avis', es: 'Segmentación inteligente' },
        ],
        status: 'live',
      },
      {
        num: '20',
        title: {
          en: 'Google Business Profile (GBP) Integration',
          fr: 'Intégration Google Business Profile (GBP)',
          es: 'Integración Google Business Profile',
        },
        summary: {
          en: 'Manage your listing info, import from Settings, complete the 9-point local SEO checklist up to 100%, and select 4 sync modules (Reviews, Posts, Q&A, Hours).',
          fr: 'Centralise vos infos GBP, import depuis Réglages, checklist d’optimisation en 9 points (0→100 %) et choix des 4 modules de synchronisation.',
          es: 'Checklist de optimización en 9 puntos hasta 100 % y módulos de sincronización.',
        },
        highlights: [
          { en: '9-point completion checklist', fr: 'Checklist locale sur 9 points essentiels', es: 'Checklist local de 9 puntos' },
          { en: 'Sync reviews, posts, Q&A & hours', fr: 'Avis, Posts, Q&A et horaires prêts à relier', es: 'Reseñas, posts, Q&A y horarios' },
        ],
        status: 'api-ready',
      },
      {
        num: '21',
        title: {
          en: 'AI Review Replies & Templates',
          fr: 'Réponses aux avis par IA',
          es: 'Respuestas a reseñas con IA',
        },
        summary: {
          en: 'Generate warm, professional, empathetic, or concise replies in FR/EN/ES with a second alternative variant, optional phone callback, queue tab, and saved favorites.',
          fr: 'Génère des brouillons IA personnalisés (+ variante alternative) selon le ton et la note, file d’attente dédiée et bibliothèque de modèles favoris réutilisables.',
          es: 'Borradores IA en FR/EN/ES con alternativa, tono adaptable y plantillas favoritas.',
        },
        highlights: [
          { en: 'Server AI + smart local fallback', fr: 'IA serveur + secours local intelligent', es: 'IA servidor + respaldo local' },
          { en: 'Variables: {client}, {entreprise}, {telephone}', fr: 'Balises automatiques {client}, {entreprise}', es: 'Variables automáticas' },
        ],
        status: 'live',
      },
      {
        num: '22',
        title: {
          en: '5★ Review → Social Post Studio',
          fr: 'Conversion avis 5★ → Posts réseaux sociaux',
          es: 'Reseña 5★ → Post social HD',
        },
        summary: {
          en: 'Turn top reviews into 1080×1080 Feed or 1080×1920 Story PNG graphics across 4 themes, generate tailored captions & hashtags, and save straight to the planner.',
          fr: 'Créez des visuels PNG HD (Carré 1:1 ou Story 9:16) en 4 thèmes avec logo local, légende automatique par canal et envoi direct dans votre calendrier social.',
          es: 'Gráficos HD 1:1 y 9:16 en 4 temas con texto generado y envío directo al calendario.',
        },
        highlights: [
          { en: '4 themes: Navy, Light, Amber, Slate', fr: '4 thèmes : Marine, Blanc, Ambre, Ardoise', es: '4 temas profesionales' },
          { en: 'Feed 1:1 & Story 9:16 HD PNG', fr: 'Export HD 1080×1080 & 1080×1920', es: 'Exportación PNG HD 1:1 y 9:16' },
        ],
        status: 'live',
      },
      {
        num: '23',
        title: {
          en: 'Review Alerts & Weekly Digest',
          fr: 'Alertes d’avis & résumé hebdomadaire',
          es: 'Alertas de reseñas y resumen semanal',
        },
        summary: {
          en: 'Catch low ratings (1–4★), overdue replies (4–168h), and unrecovered missed calls with quiet hours (21:00–08:00), multi-channel rules, and a copyable weekly report.',
          fr: 'Centre d’alertes en direct pour les notes sensibles, retards de réponse et appels manqués, heures silencieuses et résumé hebdo prêt à copier.',
          es: 'Alertas prioritarias, horarios de silencio y resumen semanal listo para compartir.',
        },
        highlights: [
          { en: 'Custom star & overdue hour thresholds', fr: 'Seuils d’étoiles et délai de réponse réglables', es: 'Umbrales personalizables' },
          { en: 'One-click weekly team digest', fr: 'Résumé hebdomadaire copiable en 1 clic', es: 'Resumen semanal en un clic' },
        ],
        status: 'live',
      },
    ],
  },
  {
    id: 'social',
    order: '04',
    navLabel: { en: 'Social Planner & Accounts', fr: 'Réseaux Sociaux & Planning', es: 'Planificador Social' },
    kicker: { en: 'Services 24 – 25', fr: 'Services 24 à 25', es: 'Servicios 24 – 25' },
    hook: {
      en: 'A full content calendar with zero blank-page stress.',
      fr: 'Un calendrier social toujours plein. Zéro page blanche.',
      es: 'Un calendario social siempre activo. Cero bloqueo creativo.',
    },
    description: {
      en: 'Plan Google Posts, Instagram, Facebook, Email, and Promo SMS on a visual monthly calendar, duplicate winners in one click, and centralize every official handle.',
      fr: 'Planifiez Google Posts, Instagram, Facebook, e-mails et SMS sur un calendrier mensuel interactif, dupliquez en +7 j et centralisez tous vos comptes officiels.',
      es: 'Planifica Google Posts, Instagram, Facebook, email y SMS en un calendario visual y centraliza tus cuentas oficiales.',
    },
    accent: '#A78BFA',
    primaryImage: serviceSocialPlannerHero,
    primaryImageAlt: {
      en: 'Visual monthly social media content planner',
      fr: 'Planificateur visuel mensuel pour réseaux sociaux',
      es: 'Planificador mensual visual para redes sociales',
    },
    secondaryImage: serviceSocialAccounts,
    secondaryImageAlt: {
      en: 'Managing connected official social media profiles',
      fr: 'Gestion des comptes sociaux officiels',
      es: 'Gestión de perfiles sociales oficiales',
    },
    services: [
      {
        num: '24',
        title: {
          en: 'Interactive Social Media Planner',
          fr: 'Planificateur réseaux sociaux',
          es: 'Planificador de redes sociales',
        },
        summary: {
          en: 'Monthly interactive calendar across Google Post, Instagram, Facebook, Email, and SMS Promo—with list filters, +7-day duplication, and 6 local business post ideas.',
          fr: 'Calendrier mensuel interactif (GBP, IG, FB, Mail, SMS), vue liste filtrable, duplication +7 j en 1 clic et 6 idées locales prêtes à l’emploi.',
          es: 'Calendario mensual interactivo, duplicado +7 días y 6 ideas listas para negocios locales.',
        },
        highlights: [
          { en: '6 ready-made local post templates', fr: '6 idées : Avant/Après, Astuce, Offre, Avis 5★...', es: '6 plantillas locales listas' },
          { en: 'Duplicate +7d to keep a steady cadence', fr: 'Duplication +7 j en un clic', es: 'Duplicado +7 días en un clic' },
        ],
        status: 'live',
      },
      {
        num: '25',
        title: {
          en: 'Social Accounts & OAuth Manager',
          fr: 'Gestion des comptes sociaux',
          es: 'Gestión de cuentas sociales',
        },
        summary: {
          en: 'Organize Google Business Profile, Facebook, Instagram, TikTok, LinkedIn, YouTube, and X with OAuth readiness checklist, weekly post goals (0–21), and planned post counts.',
          fr: 'Centralise Google Business, Facebook, Instagram, TikTok, LinkedIn, YouTube et X : statuts OAuth, objectifs hebdo (0–21 posts), cross-post et vérification avant connexion.',
          es: 'Centraliza 7 redes sociales con control OAuth, objetivos semanales y contador de publicaciones.',
        },
        highlights: [
          { en: '7 platforms organized in one hub', fr: '7 plateformes réunies au même endroit', es: '7 plataformas centralizadas' },
          { en: 'Cross-post toggles & weekly goals', fr: 'Objectif posts/semaine & multi-réseaux', es: 'Objetivos semanales y cross-post' },
        ],
        status: 'api-ready',
      },
    ],
  },
];

export const VOICE_STUDIO_ROSTER = [
  { name: 'Claire', lang: 'FR', accent: 'FR-FR', tone: { en: 'Warm & refined', fr: 'Chaleureuse & posée', es: 'Cálida y refinada' } },
  { name: 'Lucas', lang: 'FR', accent: 'FR-FR', tone: { en: 'Calm & reassuring', fr: 'Calme & rassurant', es: 'Calmado y seguro' } },
  { name: 'Amandine', lang: 'FR', accent: 'FR-CA', tone: { en: 'Bright & friendly', fr: 'Souriante & naturelle', es: 'Cercana y amable' } },
  { name: 'Jessica', lang: 'EN', accent: 'EN-US', tone: { en: 'Friendly & polished', fr: 'Amicale & fluide', es: 'Amigable y fluida' } },
  { name: 'Christopher', lang: 'EN', accent: 'EN-US', tone: { en: 'Grounded & trustworthy', fr: 'Rassurant & direct', es: 'Confiable y claro' } },
  { name: 'Phil', lang: 'EN', accent: 'EN-GB', tone: { en: 'Courteous & composed', fr: 'Posé & britannique', es: 'Educado y sereno' } },
  { name: 'Sofía', lang: 'ES', accent: 'ES-ES', tone: { en: 'Upbeat & welcoming', fr: 'Accueillante & vive', es: 'Acogedora y dinámica' } },
  { name: 'Carlos', lang: 'ES', accent: 'ES-US', tone: { en: 'Clear & trustworthy', fr: 'Sérieux & clair', es: 'Serio y claro' } },
];

export const MISSED_CALL_SCENARIOS = [
  {
    id: 'day',
    label: { en: 'Daytime', fr: 'Journée', es: 'Día' },
    sms: {
      en: 'Hi! We are with a customer right now. Reply with what you need or tap to book a callback today.',
      fr: 'Bonjour ! Nous sommes avec un client. Répondez ici avec votre besoin ou choisissez un créneau de rappel aujourd’hui.',
      es: '¡Hola! Estamos con un cliente ahora mismo. Responde con lo que necesitas o pide llamada hoy.',
    },
  },
  {
    id: 'evening',
    label: { en: 'Evening', fr: 'Soir', es: 'Noche' },
    sms: {
      en: 'Thanks for calling! Our office is closed for the evening. Leave your address & issue—we will call first thing at 8:30 AM.',
      fr: 'Merci pour votre appel ! Nous sommes fermés pour la soirée. Laissez votre adresse et motif, rappel dès 8h30 demain.',
      es: '¡Gracias por llamar! Ya cerramos hoy. Envía tu dirección y te llamamos mañana a las 8:30.',
    },
  },
  {
    id: 'weekend',
    label: { en: 'Weekend', fr: 'Week-end', es: 'Fin de semana' },
    sms: {
      en: 'Hello! We received your missed call. For urgent requests reply URGENT, otherwise we will reach out Monday morning.',
      fr: 'Bonjour ! Nous avons bien vu votre appel manqué. Répondez URGENT si besoin, sinon rappel dès lundi matin.',
      es: '¡Hola! Recibimos tu llamada perdida. Responde URGENTE si es prioridad o te contactamos el lunes.',
    },
  },
  {
    id: 'followup',
    label: { en: '24h Follow-up', fr: 'Relance 24h', es: 'Seguimiento 24h' },
    sms: {
      en: 'Checking back in on yesterday’s call! Would you still like a free quote or appointment this week?',
      fr: 'Petit suivi suite à votre appel d’hier : souhaitez-vous toujours un devis ou un rendez-vous cette semaine ?',
      es: 'Te escribimos por tu llamada de ayer: ¿sigues necesitando presupuesto o cita esta semana?',
    },
  },
];

export const SOCIAL_PLANNER_IDEAS = [
  { day: { en: 'Mon', fr: 'Lun', es: 'Lun' }, channel: 'Google Post', title: { en: 'Maintenance tip', fr: 'Astuce entretien', es: 'Consejo útil' } },
  { day: { en: 'Tue', fr: 'Mar', es: 'Mar' }, channel: 'Instagram', title: { en: 'Before / After job', fr: 'Avant / Après chantier', es: 'Antes y después' } },
  { day: { en: 'Wed', fr: 'Mer', es: 'Mié' }, channel: 'Facebook', title: { en: '5★ Review thank you', fr: 'Merci avis 5★', es: 'Gracias reseña 5★' } },
  { day: { en: 'Thu', fr: 'Jeu', es: 'Jue' }, channel: 'Google Post', title: { en: 'Open slots this week', fr: 'Offre / créneaux libres', es: 'Huecos disponibles' } },
  { day: { en: 'Fri', fr: 'Ven', es: 'Vie' }, channel: 'Instagram', title: { en: 'Meet the team', fr: 'Présentation équipe', es: 'Conoce al equipo' } },
  { day: { en: 'Sat', fr: 'Sam', es: 'Sáb' }, channel: 'SMS Promo', title: { en: 'Friendly SMS reminder', fr: 'Rappel SMS fidélité', es: 'Recordatorio SMS' } },
];

export interface CrmIntegrationPartner {
  id: string;
  name: string;
  category: LocalizedText;
  summary: LocalizedText;
  accent: string;
}

export const CRM_INTEGRATION_PARTNERS: CrmIntegrationPartner[] = [
  {
    id: 'servicetitan',
    name: 'ServiceTitan',
    category: { en: 'Home Services & Trades', fr: 'Terrain & BTP / CVC', es: 'Servicios del hogar' },
    summary: {
      en: 'Sync customers, completed jobs, and trigger review invites right after dispatch closure.',
      fr: 'Synchronisez clients et interventions terminées pour déclencher automatiquement vos demandes d’avis.',
      es: 'Sincroniza clientes y trabajos completados para disparar solicitudes de reseñas.',
    },
    accent: '#16B8A6',
  },
  {
    id: 'jobber',
    name: 'Jobber',
    category: { en: 'Field Service CRM', fr: 'Gestion terrain & devis', es: 'Gestión de campo' },
    summary: {
      en: 'Connect quotes, schedules, and client records to centralize follow-ups and 5★ review requests.',
      fr: 'Reliez devis, plannings et fiches clients pour centraliser relances et invitations d’avis 5★.',
      es: 'Conecta presupuestos, agenda y clientes para automatizar seguimientos y reseñas.',
    },
    accent: '#618EFF',
  },
  {
    id: 'housecall-pro',
    name: 'Housecall Pro',
    category: { en: 'Dispatch & Invoicing', fr: 'Planning & facturation', es: 'Agenda y facturación' },
    summary: {
      en: 'Keep customer history, missed-call callbacks, and post-job SMS alerts aligned in one place.',
      fr: 'Alignez historique client, rappels SMS d’appels manqués et avis post-intervention en un seul espace.',
      es: 'Alinea historial, llamadas perdidas y SMS post-servicio en un solo panel.',
    },
    accent: '#F4B942',
  },
  {
    id: 'gingr',
    name: 'Gingr',
    category: { en: 'Pet Care & Boarding', fr: 'Toilettage & pension animale', es: 'Cuidado y guardería animal' },
    summary: {
      en: 'Automatically follow up pet parents after checkout with SMS, reminders, and Google review links.',
      fr: 'Relancez automatiquement les propriétaires après chaque passage par SMS, rappel ou lien d’avis Google.',
      es: 'Haz seguimiento automático tras cada visita por SMS, recordatorio o enlace de reseña.',
    },
    accent: '#A78BFA',
  },
];

