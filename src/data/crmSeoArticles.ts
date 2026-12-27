import type { LocalizedText } from '../types/site';

export type CrmArticleImageKey =
  | 'crmHeroOrganizer'
  | 'crmCustomersPipeline'
  | 'crmJobComplete'
  | 'serviceCardScanner'
  | 'serviceAiVoiceDesk'
  | 'serviceMessagingHero'
  | 'serviceEmailFollowup'
  | 'serviceReviewsHero'
  | 'serviceReviewsSocialPost'
  | 'serviceQrStand'
  | 'serviceSocialPlannerHero'
  | 'serviceSocialAccounts';

export interface CrmSeoArticleSeed {
  serviceNum: string;
  slug: string;
  date: string;
  readTime: string;
  imageKey: CrmArticleImageKey;
  category: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  imageAlt: LocalizedText;
  toc: LocalizedText[];
  body: LocalizedText[];
}

export const CRM_SEO_ARTICLES: CrmSeoArticleSeed[] = [
  {
    serviceNum: '01',
    slug: 'crm-sync-mobile-desktop-offline-pwa',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'crmHeroOrganizer',
    category: { en: 'CRM & TOOLS', fr: 'CRM & TOOLS', es: 'CRM & TOOLS' },
    title: {
      en: 'CRM Sync, Offline Mode & Installable PWA Guide',
      fr: 'Synchro CRM mobile/PC, mode hors ligne et PWA',
      es: 'Sincronización CRM móvil/PC, modo offline y PWA',
    },
    excerpt: {
      en: 'Keep customer records, calls, and reviews synced in real time across phone and desktop—even offline—with LocalBoost’s installable CRM PWA.',
      fr: 'Gardez fiches clients, appels et avis synchronisés en temps réel sur mobile et PC, même hors ligne, grâce à la PWA installable LocalBoost.',
      es: 'Mantén clientes, llamadas y reseñas sincronizados en tiempo real entre móvil y ordenador, incluso sin conexión, con la PWA de LocalBoost.',
    },
    imageAlt: {
      en: 'Business owner using synced CRM on smartphone and laptop',
      fr: 'Dirigeant local utilisant le CRM synchronisé sur mobile et ordinateur',
      es: 'Profesional usando el CRM sincronizado en móvil y portátil',
    },
    toc: [
      { en: '1. Real-time sync without manual refreshing', fr: '1. Temps réel sans cliquer sur Actualiser', es: '1. Tiempo real sin recargar la pantalla' },
      { en: '2. Field-ready offline caching when signal drops', fr: '2. Cache hors ligne pour les interventions terrain', es: '2. Caché sin conexión para trabajo de campo' },
      { en: '3. Install the CRM PWA on iPhone, Android & PC', fr: '3. Installer la PWA sur iPhone, Android et PC', es: '3. Instala la PWA en iPhone, Android y PC' },
    ],
    body: [
      {
        en: 'Local service teams switch constantly between a phone on the road and a laptop at the desk. LocalBoost’s real-time CRM sync updates customers, call logs, reviews, and scheduled posts automatically across every open screen—without pressing refresh or risking outdated records.',
        fr: 'Les artisans et équipes locales alternent sans cesse entre smartphone sur le terrain et ordinateur au bureau. La synchronisation temps réel LocalBoost met à jour automatiquement fiches clients, appels, avis et posts sur chaque écran ouvert, sans jamais cliquer sur Actualiser.',
        es: 'Los equipos locales alternan constantemente entre móvil en la calle y ordenador en la oficina. La sincronización en tiempo real de LocalBoost actualiza clientes, llamadas, reseñas y publicaciones en cada pantalla abierta sin recargar manualmente.',
      },
      {
        en: 'Basements, rural driveways, and underground garages should never stop you from logging a job. Built-in offline caching shows a discreet status banner whenever coverage drops, keeps your records readable, and sends every new edit automatically as soon as your signal returns.',
        fr: 'Un sous-sol ou une zone blanche ne doit jamais bloquer votre suivi client. Le mode hors ligne affiche un bandeau discret sans réseau, conserve vos données lisibles en local et renvoie automatiquement vos saisies dès le retour de la connexion.',
        es: 'Los sótanos y zonas sin cobertura no deben frenar tu trabajo. El almacenamiento offline muestra un aviso discreto, mantiene tus fichas accesibles y envía automáticamente cada cambio en cuanto vuelve la conexión.',
      },
      {
        en: 'With full PWA support, install LocalBoost directly onto your iPhone (Safari), Android, or desktop home screen with dedicated app icons. Included in the all-inclusive LocalBoost PRO plan ($149/mo monthly, $126/mo quarterly, or $119/mo annual) alongside all 25 CRM services and field integrations.',
        fr: 'Grâce au format PWA, installez LocalBoost sur l’écran d’accueil iPhone, Android ou ordinateur comme une vraie application. Inclus dans l’offre unique PRO (149 $/mois, 126 $/mois sur 3 mois ou 119 $/mois en annuel) avec les 25 services et intégrations métiers.',
        es: 'Con soporte PWA, instala LocalBoost en la pantalla de inicio de iPhone, Android u ordenador como una app nativa. Incluido en el plan único PRO ($149/mes, $126/mes trimestral o $119/mes anual) junto a los 25 servicios e integraciones.',
      },
    ],
  },
  {
    serviceNum: '02',
    slug: 'mobile-id-business-card-scanner-ocr-ai',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'serviceCardScanner',
    category: { en: 'CRM & TOOLS', fr: 'CRM & TOOLS', es: 'CRM & TOOLS' },
    title: {
      en: 'Mobile ID & Business Card Scanner (OCR + AI Privacy)',
      fr: 'Scan carte d’identité & visite (OCR & IA sans stockage)',
      es: 'Escáner móvil de tarjetas con OCR e IA privada',
    },
    excerpt: {
      en: 'Capture new CRM contacts in seconds with free offline local OCR or high-precision server AI—zero photos stored and ID numbers omitted.',
      fr: 'Créez une fiche client en quelques secondes par OCR local gratuit ou IA serveur haute précision, sans stocker de photo ni de numéro d’identité.',
      es: 'Captura nuevos clientes en segundos con OCR local gratis o IA de precisión en servidor, sin almacenar fotos ni números de identidad.',
    },
    imageAlt: {
      en: 'Smartphone scanning a business card straight into CRM fields',
      fr: 'Smartphone scannant une carte de visite vers le CRM',
      es: 'Móvil escaneando una tarjeta de visita hacia el CRM',
    },
    toc: [
      { en: '1. Rear-camera capture built for speed', fr: '1. Capture rapide via la caméra arrière', es: '1. Captura rápida con la cámara trasera' },
      { en: '2. Free local OCR vs. high-precision server AI', fr: '2. OCR local gratuit vs. IA serveur haute précision', es: '2. OCR local gratis frente a IA de servidor' },
      { en: '3. Privacy by design: zero photos saved', fr: '3. Confidentialité stricte : zéro photo enregistrée', es: '3. Privacidad total: cero fotos guardadas' },
    ],
    body: [
      {
        en: 'Stop typing names, phone numbers, and street addresses by hand after networking events or on-site estimates. Directly inside the Add Customer form, the rear camera opens immediately, previews your shot, and tags the lead source automatically.',
        fr: 'Ne perdez plus de temps à saisir noms, téléphones et adresses à la main après un rendez-vous ou un devis. Depuis le formulaire d’ajout client, la caméra arrière s’ouvre en un geste, affiche un aperçu immédiat et renseigne automatiquement la source.',
        es: 'Deja de teclear nombres, teléfonos y direcciones a mano tras una visita o feria. Desde el formulario de cliente, la cámara trasera se abre al instante, muestra la vista previa y marca el origen automáticamente.',
      },
      {
        en: 'Choose between two optional extraction modes: Free Local OCR runs 100% on your device even offline for clear business cards, while high-precision AI vision handles tilted photos and trickier layouts accurately using protected server-side requests.',
        fr: 'Deux modes facultatifs sont disponibles : la lecture locale gratuite fonctionne directement sur votre appareil même hors ligne, tandis que la lecture IA haute précision déchiffre même les photos inclinées grâce à un appel serveur sécurisé.',
        es: 'Elige entre dos modos opcionales: el OCR local gratuito funciona en tu propio dispositivo sin conexión, y la IA de precisión lee incluso fotos inclinadas mediante peticiones protegidas en servidor.',
      },
      {
        en: 'Privacy comes first: no image is ever saved in the database or on the server, sensitive ID numbers are never extracted, and only useful contact fields (name, company, phone, email, address) are pre-filled so you stay fully compliant.',
        fr: 'La confidentialité est native : aucune photo n’est stockée en base ou sur le serveur, les numéros d’identité ne sont jamais extraits et seules les coordonnées utiles (nom, entreprise, téléphone, e-mail, adresse) sont pré-remplies.',
        es: 'La privacidad es prioritaria: no se guarda ninguna foto en base de datos ni servidor, nunca se extraen números de identidad y solo se rellenan los datos útiles de contacto.',
      },
    ],
  },
  {
    serviceNum: '03',
    slug: 'google-maps-places-crm-address-location',
    date: '2026-12-27',
    readTime: '5 min',
    imageKey: 'crmJobComplete',
    category: { en: 'CRM & TOOLS', fr: 'CRM & TOOLS', es: 'CRM & TOOLS' },
    title: {
      en: 'Google Maps Autocomplete & Draggable Pin Inside CRM',
      fr: 'Localisation Google Maps & autocomplétion dans le CRM',
      es: 'Autocompletado de Google Maps y pin móvil en el CRM',
    },
    excerpt: {
      en: 'Eliminate wrong addresses with Google Places autocomplete, draggable map pins, GPS coordinates, and one-tap directions for every job.',
      fr: 'Évitez les erreurs d’adresse grâce à l’autocomplétion Google Places, l’épingle déplaçable, les coordonnées GPS et l’itinéraire en un clic.',
      es: 'Evita errores de dirección con autocompletado Google Places, pin móvil, coordenadas GPS y rutas en un clic para cada servicio.',
    },
    imageAlt: {
      en: 'Field technician using Google Maps pin inside customer CRM record',
      fr: 'Artisan utilisant la carte Google Maps intégrée à la fiche client',
      es: 'Técnico usando el pin de Google Maps en la ficha del cliente',
    },
    toc: [
      { en: '1. Fast, typo-free Google Places autocomplete', fr: '1. Autocomplétion d’adresse rapide et sans faute', es: '1. Autocompletado rápido y sin errores' },
      { en: '2. Fine-tune entrances with draggable GPS pins', fr: '2. Ajustez l’entrée exacte avec l’épingle déplaçable', es: '2. Ajusta la entrada exacta con el pin móvil' },
      { en: '3. One-tap Open in Maps, Directions & Copy Link', fr: '3. Boutons Maps, Itinéraire et Copier le lien', es: '3. Accesos directos a Maps, Ruta y Copiar enlace' },
    ],
    body: [
      {
        en: 'Mistyped street numbers waste fuel and delay appointments. Integrated Google Places autocomplete suggests verified addresses as you type directly inside every CRM customer form, keeping your database clean and dispatch-ready.',
        fr: 'Une adresse mal saisie coûte du carburant et retarde vos rendez-vous. L’autocomplétion Google Places intégrée propose des adresses vérifiées dès la saisie dans chaque fiche client pour des déplacements sans stress.',
        es: 'Una dirección mal escrita hace perder tiempo y retrasa tus citas. El autocompletado integrado de Google Places sugiere direcciones verificadas mientras escribes dentro de cada ficha CRM.',
      },
      {
        en: 'New housing developments, farm gates, and side entrances often sit off the default street marker. Drag the interactive pin directly on the embedded map to save exact GPS coordinates—and remove them cleanly whenever needed.',
        fr: 'Les lotissements récents ou accès secondaires ne correspondent pas toujours au point par défaut. Déplacez l’épingle directement sur la carte interactive pour enregistrer les coordonnées GPS exactes de l’intervention.',
        es: 'Las urbanizaciones nuevas o entradas laterales no siempre coinciden con el marcador estándar. Arrastra el pin interactivo en el mapa para guardar las coordenadas GPS precisas.',
      },
      {
        en: 'From every client card, launch Open in Maps, Directions, or Copy Link in a single tap to share locations with technicians—seamlessly complementing ServiceTitan, Jobber, Housecall Pro, and Gingr workflows.',
        fr: 'Depuis chaque fiche, ouvrez Maps, lancez l’itinéraire ou copiez le lien GPS en un clic pour guider vos équipes sur le terrain, en parfaite complémentarité avec ServiceTitan, Jobber, Housecall Pro ou Gingr.',
        es: 'Desde cada ficha abre Maps, inicia la ruta o copia el enlace en un toque para coordinar a tu equipo, complementando ServiceTitan, Jobber, Housecall Pro y Gingr.',
      },
    ],
  },
  {
    serviceNum: '04',
    slug: 'live-call-capture-crm-duplicate-detection',
    date: '2026-12-27',
    readTime: '5 min',
    imageKey: 'crmCustomersPipeline',
    category: { en: 'CRM & TOOLS', fr: 'CRM & TOOLS', es: 'CRM & TOOLS' },
    title: {
      en: 'Live Call Capture: Timer, Duplicates & WhatsApp',
      fr: 'Saisie client en appel : chrono, doublons & WhatsApp',
      es: 'Captura en llamada: cronómetro, duplicados y WhatsApp',
    },
    excerpt: {
      en: 'Log inbound, outbound, and missed calls in seconds with a live timer, automatic phone duplicate checks, GPS tagging, and 1-tap WhatsApp.',
      fr: 'Enregistrez chaque appel entrant, sortant ou manqué en quelques secondes avec chrono en direct, détection des doublons et WhatsApp en 1 clic.',
      es: 'Registra llamadas entrantes, salientes o perdidas en segundos con cronómetro en vivo, control de duplicados y WhatsApp directo.',
    },
    imageAlt: {
      en: 'Customer service agent capturing live call details into CRM',
      fr: 'Saisie rapide des informations client pendant un appel téléphonique',
      es: 'Equipo capturando datos del cliente durante una llamada en vivo',
    },
    toc: [
      { en: '1. Log caller details while the phone is ringing', fr: '1. Saisissez la demande dès que le téléphone sonne', es: '1. Registra la llamada mientras conversas' },
      { en: '2. Zero duplicate contacts by phone number', fr: '2. Détection instantanée des numéros existants', es: '2. Cero duplicados por número de teléfono' },
      { en: '3. Instant WhatsApp, callback flags & history', fr: '3. WhatsApp direct, rappels et historique unifié', es: '3. WhatsApp directo, recordatorios e historial' },
    ],
    body: [
      {
        en: 'Scribbling phone numbers on sticky notes leads to lost quotes and forgotten callbacks. Opening New Call places your cursor directly in the phone field with a running call timer and clean tags for inbound, outbound, or missed calls.',
        fr: 'Noter un numéro sur un post-it mène vite aux devis perdus et rappels oubliés. Le bouton Nouvel appel place le curseur dans le champ téléphone avec un chronomètre en direct et le choix du type d’appel.',
        es: 'Apuntar teléfonos en notas adhesivas provoca presupuestos perdidos. Al abrir Nueva llamada el cursor se sitúa en el teléfono con un cronómetro en marcha y etiquetas de entrante, saliente o perdida.',
      },
      {
        en: 'As you enter digits, LocalBoost checks existing records automatically. If the caller is already in your CRM, update their existing file immediately instead of creating messy duplicate profiles.',
        fr: 'Dès la saisie des chiffres, LocalBoost détecte les doublons existants. Si le client figure déjà dans votre CRM, complétez directement sa fiche sans fragmenter votre historique.',
        es: 'Mientras escribes el número, LocalBoost detecta duplicados al instante para que actualices la ficha existente en lugar de crear registros repetidos.',
      },
      {
        en: 'With one tap, open WhatsApp on the same number, flag a required callback, pin the GPS address, and attach the reason for calling straight into your unified Calls & SMS timeline.',
        fr: 'En un clic, ouvrez WhatsApp sur le même numéro, activez un rappel, ajoutez la position GPS et enregistrez le motif directement dans l’historique Appels & SMS.',
        es: 'Con un toque abre WhatsApp en el mismo número, marca el seguimiento, guarda el GPS y vincula el motivo al historial unificado de llamadas y mensajes.',
      },
    ],
  },
  {
    serviceNum: '05',
    slug: 'crm-customer-profiles-local-businesses',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'crmCustomersPipeline',
    category: { en: 'CRM & TOOLS', fr: 'CRM & TOOLS', es: 'CRM & TOOLS' },
    title: {
      en: 'CRM Customer Profiles: History, Filters & 1-Click Actions',
      fr: 'Fiches clients CRM : historique, filtres & actions rapides',
      es: 'Fichas de clientes CRM: historial, filtros y acciones',
    },
    excerpt: {
      en: 'See every call, message, note, and Google review on one calm profile with smart filters, duplicate alerts, and FR/EN/ES support.',
      fr: 'Regroupez appels, messages, notes et avis Google sur une fiche claire avec filtres intelligents, alertes doublons et interface FR/EN/ES.',
      es: 'Reúne llamadas, mensajes, notas y reseñas Google en una ficha clara con filtros inteligentes, alertas de duplicados y soporte FR/EN/ES.',
    },
    imageAlt: {
      en: 'Structured CRM customer profiles organized in a clean pipeline',
      fr: 'Fiches clients CRM organisées avec historique et actions rapides',
      es: 'Fichas de clientes CRM organizadas en un panel limpio',
    },
    toc: [
      { en: '1. Complete timeline on every single profile', fr: '1. Historique complet sur chaque fiche client', es: '1. Historial completo en cada perfil' },
      { en: '2. Smart search, tags & count-based filters', fr: '2. Recherche élargie, tags et filtres avec compteurs', es: '2. Búsqueda avanzada, etiquetas y filtros' },
      { en: '3. Safe deletion & clean optional modules', fr: '3. Suppression sécurisée et modules à la carte', es: '3. Borrado seguro y módulos opcionales' },
    ],
    body: [
      {
        en: 'Before calling a customer back, know the whole story in two seconds. Each LocalBoost CRM profile brings together call logs, SMS exchanges, Google reviews, notes, Maps links, and social profiles in one clutter-free view.',
        fr: 'Avant de rappeler un client, retrouvez tout son contexte en deux secondes. Chaque fiche rassemble appels, messages, avis Google, notes, liens Google Maps et réseaux sociaux dans un écran épuré.',
        es: 'Antes de devolver una llamada, consulta todo el contexto en dos segundos. Cada ficha reúne llamadas, mensajes, reseñas de Google, notas, enlaces Maps y redes sociales en una sola vista.',
      },
      {
        en: 'Use smart filters with live counts (To Callback, Active, Leads, Inactive), sort flexibly, and search across addresses, notes, and custom tags—fully localized in English, French, and Spanish.',
        fr: 'Filtrez instantanément par statut avec compteurs (À rappeler, actifs, prospects, inactifs), triez votre base et recherchez jusque dans les adresses, tags et notes, en français, anglais ou espagnol.',
        es: 'Filtra al instante con contadores (Pendientes, activos, leads, inactivos), ordena la lista y busca dentro de direcciones, notas y etiquetas en español, inglés o francés.',
      },
      {
        en: 'Trigger Call, SMS, or Google Review requests directly from the profile, protect data with confirmation prompts before deletion, and connect seamlessly with ServiceTitan, Jobber, Housecall Pro, Gingr, and more.',
        fr: 'Appelez, envoyez un SMS ou demandez un avis Google en un clic, sécurisez les suppressions par confirmation et synchronisez vos clients depuis ServiceTitan, Jobber, Housecall Pro ou Gingr.',
        es: 'Llama, envía SMS o pide una reseña de Google en un clic, protege tus datos con confirmación de borrado y conecta ServiceTitan, Jobber, Housecall Pro o Gingr.',
      },
    ],
  },
  {
    serviceNum: '06',
    slug: 'communication-hub-calls-messages-csv',
    date: '2026-12-27',
    readTime: '5 min',
    imageKey: 'serviceMessagingHero',
    category: { en: 'CRM & TOOLS', fr: 'CRM & TOOLS', es: 'CRM & TOOLS' },
    title: {
      en: 'Unified Communication Hub: Calls, SMS & CSV Export',
      fr: 'Centre de communications CRM : appels, SMS & export CSV',
      es: 'Centro de comunicaciones: llamadas, SMS y CSV',
    },
    excerpt: {
      en: 'Track total interactions, missed calls, and pending callbacks in one hub with 1-click Done toggles, SMS templates, and CSV exports.',
      fr: 'Suivez échanges, appels manqués et rappels en attente avec bascule Fait en 1 clic, modèles SMS/e-mail prêts à copier et export CSV.',
      es: 'Controla interacciones, llamadas perdidas y seguimientos pendientes con estado hecho en un clic, plantillas y exportación CSV.',
    },
    imageAlt: {
      en: 'Unified business communication hub tracking calls and messages',
      fr: 'Centre de communication centralisant appels et messages clients',
      es: 'Centro unificado de comunicaciones para llamadas y mensajes',
    },
    toc: [
      { en: '1. Clear KPIs for zero forgotten callbacks', fr: '1. Indicateurs clairs pour zéro rappel oublié', es: '1. Métricas claras para no olvidar ningún seguimiento' },
      { en: '2. Ready-to-copy SMS & email templates', fr: '2. Modèles de SMS et e-mails prêts à l’emploi', es: '2. Plantillas de SMS y correo listas para copiar' },
      { en: '3. Channel filtering & instant CSV export', fr: '3. Filtres par canal et export CSV instantané', es: '3. Filtros por canal y exportación CSV' },
    ],
    body: [
      {
        en: 'When calls, texts, WhatsApp messages, and emails scatter across multiple phones, leads slip through the cracks. The LocalBoost Communication Hub displays total exchanges, missed calls, and pending callbacks cleanly across the top.',
        fr: 'Quand appels, SMS, WhatsApp et e-mails se dispersent sur plusieurs téléphones, des prospects disparaissent. Le Centre de communications affiche clairement total d’échanges, appels manqués et rappels à traiter.',
        es: 'Cuando llamadas, SMS, WhatsApp y correos se reparten entre varios teléfonos, se pierden clientes. El Centro de comunicaciones muestra de un vistazo el total de mensajes, llamadas perdidas y pendientes.',
      },
      {
        en: 'Switch any interaction between Callback Pending and Done in a single click, filter by channel or status, edit notes inline, and confirm deletions safely before removing history.',
        fr: 'Basculez le statut « À rappeler / Fait » en un clic, filtrez par canal ou priorité, modifiez une fiche à la volée et sécurisez chaque suppression avec confirmation.',
        es: 'Cambia cualquier interacción entre Pendiente y Hecho en un clic, filtra por canal o estado, edita notas al instante y confirma antes de eliminar registros.',
      },
      {
        en: 'Copy polished SMS and email templates in seconds, reach out directly via phone, SMS, WhatsApp, or email, and export clean CSV logs whenever you need team reporting.',
        fr: 'Copiez vos modèles SMS et e-mails prêts à l’emploi, recontactez par téléphone, SMS, WhatsApp ou e-mail et exportez l’historique complet au format CSV en un clic.',
        es: 'Copia plantillas de SMS y correo en segundos, contacta directamente por teléfono, SMS, WhatsApp o email y exporta el historial en CSV cuando lo necesites.',
      },
    ],
  },
  {
    serviceNum: '07',
    slug: 'business-phone-line-local-teams',
    date: '2026-12-27',
    readTime: '5 min',
    imageKey: 'serviceAiVoiceDesk',
    category: { en: 'Voice & Calls', fr: 'Voix & Appels', es: 'Voz y Llamadas' },
    title: {
      en: 'Business Phone Line: Separate Work & Personal Calls',
      fr: 'Téléphonie pro : séparez vie pro et appels personnels',
      es: 'Telefonía profesional: separa llamadas de trabajo',
    },
    excerpt: {
      en: 'Centralize your official business number with a fast dialer, opening hours, call forwarding, and a 1-click missed-call callback queue.',
      fr: 'Centralisez votre numéro officiel avec composeur rapide, horaires, transfert d’appel et file des appels manqués prête à rappeler.',
      es: 'Centraliza tu número comercial con marcador rápido, horarios, desvío de llamadas y cola de devolución de llamadas perdidas.',
    },
    imageAlt: {
      en: 'Business desk phone workflow inside LocalBoost CRM',
      fr: 'Poste de téléphonie professionnelle intégré au CRM LocalBoost',
      es: 'Flujo de línea telefónica comercial en LocalBoost CRM',
    },
    toc: [
      { en: '1. Built-in quick dialer for calls, SMS & WhatsApp', fr: '1. Composeur rapide appel, SMS et WhatsApp', es: '1. Marcador rápido para llamada, SMS y WhatsApp' },
      { en: '2. Opening hours & forwarding rules in one place', fr: '2. Horaires d’ouverture et numéro de transfert', es: '2. Horarios y desvío configurados en un lugar' },
      { en: '3. Dedicated virtual numbers when you connect carrier APIs', fr: '3. Numéros virtuels prêts pour vos API télécoms', es: '3. Números virtuales listos para conectar APIs' },
    ],
    body: [
      {
        en: 'Giving every customer your personal mobile blurs work and family time and hides call history from the rest of your team. LocalBoost centralizes your official company phone line directly inside the Phone & Calls workspace.',
        fr: 'Donner son portable personnel à chaque client mélange vie privée et travail et empêche l’équipe d’assurer le suivi. LocalBoost centralise votre numéro officiel directement dans Appels & Messages.',
        es: 'Compartir el móvil personal mezcla trabajo y vida privada e impide que tu equipo haga seguimiento. LocalBoost centraliza tu número oficial dentro del módulo de Teléfono y Llamadas.',
      },
      {
        en: 'Launch 1-click calls, SMS, or WhatsApp chats with existing clients or brand-new numbers, configure opening hours and forwarding numbers with quick testing, and clear your missed-call callback queue cleanly.',
        fr: 'Appelez ou écrivez par SMS/WhatsApp à un client ou un nouveau numéro en un clic, réglez vos horaires et votre transfert d’appel et videz la file des appels manqués avec SMS prêts à copier.',
        es: 'Inicia llamadas, SMS o WhatsApp en un clic, configura horarios y desvíos de prueba y gestiona la cola de llamadas perdidas con mensajes listos para copiar.',
      },
      {
        en: 'Start immediately without extra telecom fees, and connect virtual dedicated numbers or browser calling later once your preferred carrier API is enabled.',
        fr: 'Utilisez immédiatement le mini poste de téléphone sans surcoût API, puis activez numéros virtuels dédiés et appels navigateur dès le branchement de votre opérateur téléphonique.',
        es: 'Úsalo hoy mismo sin costes adicionales de telefonía y activa números virtuales dedicados cuando conectes tu proveedor telefónico.',
      },
    ],
  },
  {
    serviceNum: '08',
    slug: 'voice-ai-studio-receptionist-24-7',
    date: '2026-12-27',
    readTime: '7 min',
    imageKey: 'serviceAiVoiceDesk',
    category: { en: 'Voice & Calls', fr: 'Voix & Appels', es: 'Voz y Llamadas' },
    title: {
      en: 'Voice AI Studio: 24/7 Receptionist, 8 Voices & Widget',
      fr: 'Voice AI Studio : accueil vocal 24/7, 8 voix & widget',
      es: 'Voice AI Studio: recepcionista 24/7, 8 voces y widget',
    },
    excerpt: {
      en: 'Build a 24/7 AI receptionist in 3 steps with 4 trade templates, 8 natural 24 kHz voices, 8 LLM models, live simulator, and web widget.',
      fr: 'Créez une réceptionniste vocale IA en 3 étapes : 4 modèles métiers, 8 voix 24 kHz, 8 modèles LLM, simulateur d’appel et bulle web.',
      es: 'Crea tu recepcionista IA en 3 pasos con 4 plantillas, 8 voces naturales 24 kHz, 8 modelos LLM, simulador y widget web.',
    },
    imageAlt: {
      en: 'Voice AI Studio configuring natural 24/7 AI phone receptionists',
      fr: 'Studio IA Vocale configurant des réceptionnistes disponibles 24h/24',
      es: 'Estudio Voice AI configurando recepcionistas 24/7',
    },
    toc: [
      { en: '1. Launch in 3 steps with 4 trade templates', fr: '1. Configuration en 3 étapes et 4 modèles métiers', es: '1. Configuración en 3 pasos y 4 plantillas' },
      { en: '2. 8 studio 24 kHz voices & 8 selectable LLM models', fr: '2. 8 voix studio 24 kHz et 8 modèles LLM', es: '2. 8 voces de estudio 24 kHz y 8 modelos LLM' },
      { en: '3. Free browser simulator & embeddable call widget', fr: '3. Simulateur Web gratuit et widget site internet', es: '3. Simulador web gratuito y widget flotante' },
    ],
    body: [
      {
        en: 'Answer inbound inquiries 24/7—or strictly as a backup when nobody picks up. Voice AI Studio lets you build specialized receptionists starting from scratch or from 4 ready-made FR/EN/ES trade templates: Plumber/Emergency, Dentist/Medical, HVAC, and Local Service Shop.',
        fr: 'Répondez aux appels 24h/24 ou uniquement en relais si personne ne décroche. Voice AI Studio propose 4 modèles métiers prêts à l’emploi en FR/EN/ES (Plombier, Dentiste, Clim/HVAC, Commerce) ou une création 100 % sur mesure.',
        es: 'Atiende llamadas 24/7 o solo como respaldo cuando nadie contesta. Crea agentes desde cero o con 4 plantillas listas (Fontanería, Dental, Climatización y Comercio local).',
      },
      {
        en: 'Select from 8 crisp 24 kHz studio voices—Claire, Lucas, Amandine (FR), Jessica, Christopher, Phil (EN), Sofía, and Carlos (ES)—plus 8 LLM options (GPT 5, GPT 5 mini/nano, GPT 4.1 family, GPT 4o Recommended, GPT 4o mini) with dynamic variables like {{contact.first_name}} and {{business.name}}.',
        fr: 'Choisissez parmi 8 voix studio naturelles 24 kHz (Claire, Lucas, Amandine, Jessica, Christopher, Phil, Sofía, Carlos) et 8 modèles LLM (gamme GPT 5, GPT 4.1 et GPT 4o) avec variables dynamiques {{contact.first_name}} et {{business.name}}.',
        es: 'Elige entre 8 voces naturales 24 kHz (Claire, Lucas, Amandine, Jessica, Christopher, Phil, Sofía y Carlos) y 8 modelos LLM con variables dinámicas automáticas.',
      },
      {
        en: 'Test every agent for free inside the live browser call simulator with microphone input, transcript, and summary—then design a floating voice widget and paste one embed snippet onto your website.',
        fr: 'Testez gratuitement chaque agent dans le simulateur navigateur (voix, micro, transcription et résumé) puis générez en un clic la bulle d’appel flottante à coller sur votre site web.',
        es: 'Prueba gratis cada agente en el simulador del navegador con micrófono, transcripción y resumen, y genera el código del widget flotante para tu web.',
      },
    ],
  },
  {
    serviceNum: '09',
    slug: 'authorized-ai-voice-cloning-consent',
    date: '2026-12-27',
    readTime: '5 min',
    imageKey: 'serviceAiVoiceDesk',
    category: { en: 'Voice & Calls', fr: 'Voix & Appels', es: 'Voz y Llamadas' },
    title: {
      en: 'Authorized AI Voice Cloning With Consent Lock',
      fr: 'Clonage vocal IA sécurisé par consentement écrit',
      es: 'Clonación de voz IA protegida por consentimiento',
    },
    excerpt: {
      en: 'Prepare a consistent branded phone voice safely: LocalBoost keeps voice cloning strictly locked until explicit written consent is confirmed.',
      fr: 'Préparez votre voix de marque en toute sécurité : le clonage vocal reste strictement verrouillé sans consentement écrit explicite.',
      es: 'Prepara la voz de tu marca de forma segura: la clonación permanece bloqueada hasta confirmar consentimiento escrito explícito.',
    },
    imageAlt: {
      en: 'Secure consent-locked AI voice cloning workspace',
      fr: 'Espace de clonage vocal IA verrouillé par consentement écrit',
      es: 'Espacio seguro de clonación de voz con consentimiento',
    },
    toc: [
      { en: '1. Why consent-first architecture matters', fr: '1. Pourquoi verrouiller par consentement écrit', es: '1. Por qué exigir consentimiento por escrito' },
      { en: '2. Built-in guardrails before API activation', fr: '2. Garde-fous intégrés avant branchement API', es: '2. Controles previos a la activación de API' },
      { en: '3. Ideal uses: greetings & follow-up reminders', fr: '3. Cas d’usage : accueil et rappels clients', es: '3. Usos ideales: saludos y recordatorios' },
    ],
    body: [
      {
        en: 'Customers trust familiar voices—especially for neighborhood clinics, salons, and family-run trades. Yet voice cloning must never happen casually or without verifiable authorization.',
        fr: 'Une voix familière rassure immédiatement les clients d’un cabinet, d’un salon ou d’une entreprise familiale. Pour autant, le clonage vocal exige un cadre éthique et juridique irréprochable.',
        es: 'Una voz familiar genera confianza inmediata en clínicas, salones y negocios locales. Sin embargo, la clonación de voz requiere siempre autorización verificable.',
      },
      {
        en: 'Inside Voice AI Studio, the Voice Cloning tab remains strictly locked until explicit written consent is checked and recorded, ensuring only authorized team voices can ever be enrolled.',
        fr: 'Dans le studio IA Vocale, l’onglet Clonage vocal reste verrouillé tant que la case de consentement écrit explicite n’est pas confirmée, garantissant qu’aucune voix non autorisée ne soit utilisée.',
        es: 'Dentro de Voice AI Studio, la pestaña de clonación se mantiene bloqueada hasta confirmar explícitamente el consentimiento escrito del titular.',
      },
      {
        en: 'Once an external voice API such as ElevenLabs is connected, your approved greeting or callback voice can power 24/7 reception and friendly reminders seamlessly.',
        fr: 'Une fois l’API vocale connectée (ex. ElevenLabs), seule la voix expressément autorisée pourra assurer vos messages d’accueil et rappels clients.',
        es: 'Al conectar una API de voz externa como ElevenLabs, solo la voz autorizada podrá atender saludos y recordatorios automáticos.',
      },
    ],
  },
  {
    serviceNum: '10',
    slug: 'call-tracking-attribution-local-marketing',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'crmCustomersPipeline',
    category: { en: 'Voice & Calls', fr: 'Voix & Appels', es: 'Voz y Llamadas' },
    title: {
      en: 'Call Tracking & Attribution Across Local Channels',
      fr: 'Suivi des appels (Call Tracking) & attribution marketing',
      es: 'Seguimiento y atribución de llamadas locales',
    },
    excerpt: {
      en: 'See whether phone calls come from Google Maps, your website, QR stands, ads, or social media—and convert callers to CRM clients in 1 click.',
      fr: 'Identifiez quels canaux font sonner le téléphone (Google, site, QR, pubs, réseaux) et convertissez chaque appelant en fiche client.',
      es: 'Descubre si tus llamadas vienen de Google, web, QR, anuncios o redes sociales y conviértelas en clientes en un clic.',
    },
    imageAlt: {
      en: 'Call tracking dashboard attributing calls across local marketing channels',
      fr: 'Tableau de bord d’attribution des appels par canal marketing local',
      es: 'Panel de atribución de llamadas por canal de marketing',
    },
    toc: [
      { en: '1. Know which channel drives real phone calls', fr: '1. Identifiez les canaux qui génèrent vraiment des appels', es: '1. Descubre qué canal genera más llamadas' },
      { en: '2. Tracked numbers, filtered logs & CSV export', fr: '2. Numéros suivis, journal filtrable et export CSV', es: '2. Números rastreados, filtros y CSV' },
      { en: '3. Convert attributed callers straight into CRM', fr: '3. Conversion en fiche client en un clic', es: '3. Conversión directa a ficha CRM' },
    ],
    body: [
      {
        en: 'Stop guessing whether flyers, paid ads, Google Business Profile, or QR counter stands bring paying customers. LocalBoost’s Call Tracking hub breaks down attribution clearly across every active local channel.',
        fr: 'Cessez de deviner si vos flyers, pubs, fiches Google ou chevalets QR rapportent vraiment des appels. Le module Call Tracking répartit clairement vos appels par canal d’acquisition.',
        es: 'Deja de adivinar si tus folletos, anuncios, Google Business o códigos QR traen clientes reales. Call Tracking muestra el origen exacto de cada llamada.',
      },
      {
        en: 'Manage tracked phone numbers in one dashboard, filter call logs by source or status, trigger quick SMS callbacks, and export complete CSV reports for monthly reviews.',
        fr: 'Gérez vos numéros suivis depuis un tableau unique, filtrez le journal des appels, lancez des rappels SMS rapides et exportez vos rapports mensuels en CSV.',
        es: 'Gestiona números de seguimiento en un panel único, filtra el registro de llamadas, envía recordatorios SMS y exporta informes CSV mensuales.',
      },
      {
        en: 'Turn any qualified caller into a full CRM record in a single click while preserving the exact source tag for accurate ROI decisions.',
        fr: 'Transformez tout appelant qualifié en fiche client CRM en un clic tout en conservant automatiquement sa source d’origine pour mesurer votre retour sur investissement.',
        es: 'Convierte cualquier llamada cualificada en ficha CRM en un solo clic conservando su canal de origen para medir el retorno real.',
      },
    ],
  },
  {
    serviceNum: '11',
    slug: 'automatic-missed-call-sms-scenarios',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'serviceMessagingHero',
    category: { en: 'Voice & Calls', fr: 'Voix & Appels', es: 'Voz y Llamadas' },
    title: {
      en: 'Automatic Missed-Call SMS With Time-Slot Scenarios',
      fr: 'SMS automatique après appel manqué : scénarios horaires',
      es: 'SMS automático tras llamada perdida por horarios',
    },
    excerpt: {
      en: 'Win back unanswered calls automatically with daytime, evening, weekend, and 24h follow-up SMS flows, dynamic tags, and STOP tracking.',
      fr: 'Récupérez vos appels manqués grâce à des SMS adaptés (journée, soir, week-end, relance 24h), variables dynamiques et suivi STOP.',
      es: 'Recupera llamadas perdidas con SMS automáticos según horario (día, noche, fin de semana, 24h), variables dinámicas y control STOP.',
    },
    imageAlt: {
      en: 'Smartphone preview of an automatic missed-call text back message',
      fr: 'Aperçu mobile d’un SMS automatique envoyé après appel manqué',
      es: 'Vista previa móvil de un SMS automático por llamada perdida',
    },
    toc: [
      { en: '1. Four tailored scenarios for every hour', fr: '1. Quatre scénarios adaptés à chaque créneau', es: '1. Cuatro escenarios para cada franja horaria' },
      { en: '2. Interactive phone preview & dynamic tags', fr: '2. Simulateur mobile et variables automatiques', es: '2. Vista previa móvil y variables dinámicas' },
      { en: '3. Reply logs, STOP compliance & CRM creation', fr: '3. Suivi des réponses, STOP et création client', es: '3. Historial de respuestas, STOP y ficha CRM' },
    ],
    body: [
      {
        en: 'When a prospect hits voicemail, most call the next business on Google within minutes. An instant missed-call SMS keeps the conversation alive while you finish the current customer.',
        fr: 'Quand un prospect tombe sur répondeur, il appelle souvent le concurrent suivant dans la minute. Un SMS poli envoyé instantanément retient le client pendant que vous terminez une intervention.',
        es: 'Cuando un cliente potencial cae al buzón, suele llamar al siguiente negocio en Google. Un SMS automático instantáneo mantiene viva la conversación mientras terminas tu trabajo.',
      },
      {
        en: 'Configure dedicated wording for daytime busy hours, evenings after closing, weekends, and polite 24-hour follow-ups—with dynamic tags and a live mobile preview simulator right inside LocalBoost.',
        fr: 'Personnalisez vos messages selon le créneau : journée, soir après fermeture, week-end et relance 24h, avec variables dynamiques et simulateur mobile intégré pour vérifier chaque rendu.',
        es: 'Configura textos distintos para horario diurno, noche, fin de semana y seguimiento 24h, con variables dinámicas y simulador móvil en tiempo real.',
      },
      {
        en: 'Review every reply in one searchable log, respect STOP opt-outs automatically, export CSV history, and create a CRM profile in one click—ready to link seamlessly to your carrier API.',
        fr: 'Suivez toutes les réponses dans un journal filtrable, gérez automatiquement les désinscriptions STOP, exportez en CSV et créez une fiche client en un clic.',
        es: 'Revisa respuestas en un historial filtrable, respeta bajas STOP automáticamente, exporta en CSV y crea fichas CRM en un clic.',
      },
    ],
  },
  {
    serviceNum: '12',
    slug: 'call-recording-ai-transcription-crm',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'serviceAiVoiceDesk',
    category: { en: 'Voice & Calls', fr: 'Voix & Appels', es: 'Voz y Llamadas' },
    title: {
      en: 'Call Recording, Summaries & Searchable Transcripts',
      fr: 'Enregistrement & transcription d’appels consultables',
      es: 'Grabación, resúmenes y transcripción de llamadas',
    },
    excerpt: {
      en: 'Review call summaries, checkable action items, highlighted transcripts, consent logs, and CSV/TXT exports without replaying voicemails.',
      fr: 'Consultez résumés, tâches à cocher, textes complets avec recherche et surlignage, suivi du consentement et exports CSV/TXT.',
      es: 'Consulta resúmenes, tareas pendientes, transcripciones buscables, registro de consentimiento y exportaciones CSV/TXT.',
    },
    imageAlt: {
      en: 'Searchable call transcription and action-item summary workspace',
      fr: 'Interface de transcription et résumé d’appels avec recherche',
      es: 'Panel de transcripción de llamadas y resúmenes accionables',
    },
    toc: [
      { en: '1. Instant summaries & checkable action items', fr: '1. Résumés clairs et points d’action à cocher', es: '1. Resúmenes instantáneos y lista de tareas' },
      { en: '2. Keyword search, highlighting & synced playback', fr: '2. Recherche par mot-clé et lecture synchronisée', es: '2. Búsqueda, resaltado y reproducción sincronizada' },
      { en: '3. Consent tracking, dictation & CSV/TXT export', fr: '3. Suivi du consentement, dictée et export CSV/TXT', es: '3. Consentimiento, dictado y exportación CSV/TXT' },
    ],
    body: [
      {
        en: 'Forgetting a quote detail promised on the phone hurts credibility. LocalBoost organizes every call record with concise summaries and checkable action items so nothing slips past your team.',
        fr: 'Oublier un détail promis au téléphone nuit au suivi client. LocalBoost regroupe chaque appel avec son résumé clair et ses points d’action à cocher pour ne rien laisser passer.',
        es: 'Olvidar un detalle prometido por teléfono afecta la confianza. LocalBoost organiza cada llamada con resúmenes concisos y tareas verificables para tu equipo.',
      },
      {
        en: 'Search full call transcripts instantly with keyword highlighting and synchronized playback controls, saving time compared with scrubbing through long audio recordings.',
        fr: 'Retrouvez un prix, une date ou une adresse en une seconde grâce à la recherche avec surlignage dans le texte complet et à la lecture synchronisée.',
        es: 'Encuentra precios, fechas o direcciones al instante mediante búsqueda con resaltado en el texto completo y reproducción sincronizada.',
      },
      {
        en: 'Track customer consent cleanly, add optional voice-dictated notes, export records in CSV or TXT, and convert callers directly into CRM customer files in FR, EN, or ES.',
        fr: 'Suivez le consentement client, ajoutez une note par dictée vocale optionnelle, exportez en CSV/TXT et créez la fiche client CRM directement en français, anglais ou espagnol.',
        es: 'Registra el consentimiento, añade dictado por voz opcional, exporta en CSV/TXT y crea fichas de clientes CRM directamente.',
      },
    ],
  },
  {
    serviceNum: '13',
    slug: 'unified-social-dms-inbox-instagram-whatsapp',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'serviceMessagingHero',
    category: { en: 'Voice & Calls', fr: 'Voix & Appels', es: 'Voz y Llamadas' },
    title: {
      en: 'Unified Social DMs Inbox: IG, FB, WhatsApp & Google',
      fr: 'Messagerie sociale unifiée : IG, FB, WhatsApp & Google',
      es: 'Bandeja social unificada: IG, FB, WhatsApp y Google',
    },
    excerpt: {
      en: 'Answer Instagram, Facebook, WhatsApp, and Google messages in one inbox with unread badges, 4 quick replies, and 1-click CRM conversion.',
      fr: 'Centralisez Instagram, Facebook, WhatsApp et Google avec pastilles non-lus, 4 réponses rapides et conversion en fiche client en 1 clic.',
      es: 'Atiende Instagram, Facebook, WhatsApp y Google en una sola bandeja con no leídos, 4 respuestas rápidas y conversión al CRM.',
    },
    imageAlt: {
      en: 'Unified inbox showing Instagram, Facebook, WhatsApp, and Google messages',
      fr: 'Boîte de réception unifiée Instagram, Facebook, WhatsApp et Google',
      es: 'Bandeja unificada con mensajes de Instagram, Facebook, WhatsApp y Google',
    },
    toc: [
      { en: '1. Four messaging channels in one calm view', fr: '1. Quatre canaux de messagerie dans un seul écran', es: '1. Cuatro canales sociales en una sola vista' },
      { en: '2. Four 1-click quick replies that book faster', fr: '2. 4 réponses rapides en 1 clic pour réserver plus vite', es: '2. 4 respuestas rápidas para cerrar citas' },
      { en: '3. Status tracking & direct CRM client creation', fr: '3. Statuts clairs et création de fiche client CRM', es: '3. Seguimiento de estados y conversión al CRM' },
    ],
    body: [
      {
        en: 'Modern local buyers message wherever feels convenient—Instagram DMs, Facebook Messenger, WhatsApp, or Google Business chat. Missing even one app loses booked jobs fast.',
        fr: 'Vos clients écrivent là où c’est le plus simple pour eux : Instagram, Facebook Messenger, WhatsApp ou Google. Un message oublié sur une seule appli peut faire perdre une vente.',
        es: 'Los clientes locales escriben por Instagram, Facebook Messenger, WhatsApp o Google. Descuidar cualquiera de esas bandejas significa perder citas.',
      },
      {
        en: 'LocalBoost merges all four channels with unread badges, assignee visibility, keyword filters, and 4 ready-made quick replies: Offer a Time Slot, Request a Photo, Quote in Progress, and Request a Review (auto-inserting your Google link).',
        fr: 'LocalBoost rassemble les 4 réseaux avec pastilles non-lus, filtres et 4 réponses rapides : Proposer un créneau, Demander une photo, Devis en cours et Demander un avis (avec votre lien Google intégré).',
        es: 'LocalBoost une los cuatro canales con indicadores de no leídos, filtros y 4 respuestas rápidas listas para ofrecer cita, pedir foto, informar presupuesto o pedir reseña.',
      },
      {
        en: 'Test flows with Simulate Incoming Message, move conversations through To Handle → Waiting → Booked → Archived, export CSV, and convert any sender into a linked CRM client in one click.',
        fr: 'Testez vos échanges grâce au bouton Simuler client, suivez les statuts (À traiter → En attente → RDV pris → Archivée), exportez en CSV et créez la fiche client CRM en un clic.',
        es: 'Prueba el recorrido con el simulador de mensajes, gestiona estados hasta Cita cerrada, exporta en CSV y crea la ficha de cliente vinculada en un clic.',
      },
    ],
  },
  {
    serviceNum: '14',
    slug: 'email-automation-sequences-local-crm',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'serviceEmailFollowup',
    category: { en: 'Voice & Calls', fr: 'Voix & Appels', es: 'Voz y Llamadas' },
    title: {
      en: 'Email Automation Sequences for Quotes & Reviews',
      fr: 'Automatisation e-mails : devis, RDV et relances avis',
      es: 'Automatización de correos para presupuestos y reseñas',
    },
    excerpt: {
      en: 'Preview, pause, and track automated quote follow-ups, appointment reminders, invoice checks, seasonal service emails, and review invites.',
      fr: 'Prévisualisez et suivez vos séquences automatiques : relance devis, rappel RDV, avis Google, suivi facture et entretien saisonnier.',
      es: 'Previsualiza y controla secuencias automáticas de presupuestos, citas, facturas, mantenimiento estacional y reseñas Google.',
    },
    imageAlt: {
      en: 'Automated follow-up email workflow preview for local service business',
      fr: 'Aperçu d’automatisation d’e-mails de relance devis et avis clients',
      es: 'Vista previa de automatización de correos para seguimiento local',
    },
    toc: [
      { en: '1. Five proven local email scenarios ready to edit', fr: '1. Cinq scénarios e-mails locaux prêts à adapter', es: '1. Cinco secuencias listas para negocios locales' },
      { en: '2. Dynamic personalization tags & inbox preview', fr: '2. Variables dynamiques et aperçu boîte mail', es: '2. Variables dinámicas y vista previa real' },
      { en: '3. Status tracking, CSV export & CRM sync', fr: '3. Suivi complet, export CSV et lien CRM', es: '3. Control de estado, CSV y enlace CRM' },
    ],
    body: [
      {
        en: 'Polite follow-up emails win back quotes that busy homeowners forgot to answer. LocalBoost includes reusable sequences for quote follow-ups, appointment reminders, Google review requests, invoice checks, and seasonal maintenance.',
        fr: 'Une simple relance courtoise récupère de nombreux devis restés sans réponse. LocalBoost intègre des scénarios prêts pour relancer un devis, rappeler un RDV, demander un avis, suivre une facture ou proposer un entretien saisonnier.',
        es: 'Un seguimiento amable recupera presupuestos olvidados. LocalBoost incluye secuencias listas para presupuestos, citas, reseñas Google, facturas y mantenimientos estacionales.',
      },
      {
        en: 'Personalize every template cleanly using dynamic placeholders such as {{prenom}}, {{entreprise}}, {{service}}, {{lien_avis}}, and {{telephone}}, and check the layout inside the live inbox preview simulator before sending.',
        fr: 'Personnalisez automatiquement chaque message avec {{prenom}}, {{entreprise}}, {{service}}, {{lien_avis}} et {{telephone}}, puis vérifiez le rendu exact dans le simulateur d’aperçu boîte mail.',
        es: 'Personaliza cada plantilla con variables automáticas y revisa el resultado en el simulador de bandeja de entrada antes de activar la secuencia.',
      },
      {
        en: 'Activate or pause any workflow in one click, monitor sent, opened, replied, and unsubscribed statuses, export CSV summaries, and connect your official sending domain whenever ready.',
        fr: 'Activez ou mettez en pause chaque séquence en un clic, suivez les statuts (envoyé, ouvert, répondu, désinscrit), exportez en CSV et connectez votre domaine d’envoi pro quand vous êtes prêt.',
        es: 'Activa o pausa cada flujo en un clic, sigue estados de envío, apertura, respuesta y baja, exporta CSV y conecta tu dominio oficial cuando lo necesites.',
      },
    ],
  },
  {
    serviceNum: '15',
    slug: 'multi-platform-reputation-score-manager',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'serviceReviewsHero',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Multi-Platform Reputation Manager & 0–100 Score',
      fr: 'Gestion de la réputation multi-plateformes (score 0–100)',
      es: 'Gestión de reputación multiplataforma y nota 0–100',
    },
    excerpt: {
      en: 'Monitor Google, Facebook, Trustpilot, Yelp, and PagesJaunes reviews in one place with a 0–100 reputation score and 1–3★ escalation.',
      fr: 'Suivez Google, Facebook, Trustpilot, Yelp et PagesJaunes au même endroit avec un score 0–100 et un filtre prioritaire 1–3★.',
      es: 'Controla Google, Facebook, Trustpilot y Yelp en un solo panel con puntuación 0–100 y prioridad para reseñas 1–3★.',
    },
    imageAlt: {
      en: 'Local business owner managing 5-star reviews across multiple platforms',
      fr: 'Suivi multi-plateformes de la réputation et des avis clients',
      es: 'Propietario gestionando reseñas en varias plataformas desde un panel',
    },
    toc: [
      { en: '1. Five review platforms tracked in one view', fr: '1. Cinq plateformes réunies dans un tableau clair', es: '1. Cinco plataformas en una sola vista' },
      { en: '2. How the 0–100 reputation score works', fr: '2. Comprendre le score de réputation (0–100)', es: '2. Cómo se calcula la puntuación 0–100' },
      { en: '3. Fast replies & 1–3★ sensitive escalation', fr: '3. Réponses rapides et escalade des avis 1–3★', es: '3. Respuestas rápidas y escalado 1–3★' },
    ],
    body: [
      {
        en: 'Prospects check more than Google alone—they cross-verify Facebook, Trustpilot, Yelp, and PagesJaunes. LocalBoost brings every rating into a single reputation dashboard with star breakdown and platform performance.',
        fr: 'Avant d’appeler, un client compare souvent Google, Facebook, Trustpilot, Yelp et PagesJaunes. LocalBoost rassemble tous vos avis dans un tableau de bord unique avec répartition par étoiles et performance par plateforme.',
        es: 'Los clientes verifican reseñas en Google, Facebook, Trustpilot, Yelp y más. LocalBoost reúne todas tus valoraciones en un solo panel con desglose por estrellas y canal.',
      },
      {
        en: 'Your weighted 0–100 Reputation Score reflects real customer trust: average rating (65%), response rate (35%), minus 5 points for each unresolved sensitive review—immediately showing where to act first.',
        fr: 'Votre score de réputation sur 100 reflète la réalité : note moyenne (65 %) + taux de réponse (35 %), moins 5 points par avis sensible non résolu, pour prioriser instantanément vos actions.',
        es: 'Tu puntuación 0–100 combina nota media (65 %) y tasa de respuesta (35 %), restando 5 puntos por cada reseña sensible sin resolver para saber dónde actuar primero.',
      },
      {
        en: 'Insert rating-matched reply drafts in one click, flag 1–3★ feedback for urgent follow-up until resolved, export CSV reports, and link any reviewer directly to a CRM contact profile.',
        fr: 'Insérez un brouillon adapté à la note en un clic, escaladez les avis 1–3★ jusqu’à résolution, exportez vos données en CSV et transformez l’auteur en fiche client CRM.',
        es: 'Inserta borradores adaptados a cada nota, marca reseñas 1–3★ para seguimiento urgente, exporta en CSV y vincula al autor con tu CRM.',
      },
    ],
  },
  {
    serviceNum: '16',
    slug: 'google-review-requests-printable-qr-code',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'serviceQrStand',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Google Review Requests & Printable QR Codes Guide',
      fr: 'Demandes d’avis Google & QR code imprimable : guide',
      es: 'Solicitudes de reseñas Google y código QR imprimible',
    },
    excerpt: {
      en: 'Send 1-click SMS, WhatsApp, or email Google review invites, download printable PNG QR codes, and track clicks straight to 5-star reviews.',
      fr: 'Envoyez des invitations d’avis Google par SMS, WhatsApp ou e-mail, téléchargez votre QR PNG imprimable et suivez la conversion.',
      es: 'Envía invitaciones de reseña Google por SMS, WhatsApp o email, descarga tu QR imprimible PNG y sigue cada conversión.',
    },
    imageAlt: {
      en: 'Counter QR code stand collecting instant 5-star Google reviews',
      fr: 'Chevalet QR code au comptoir pour récolter des avis Google 5 étoiles',
      es: 'Soporte QR de mostrador para conseguir reseñas Google 5 estrellas',
    },
    toc: [
      { en: '1. Save your direct review link & PNG QR code', fr: '1. Lien direct Google et QR code PNG prêt à imprimer', es: '1. Enlace directo Google y QR PNG imprimible' },
      { en: '2. One-click SMS, WhatsApp & email invitations', fr: '2. Invitations SMS, WhatsApp et e-mail en 1 clic', es: '2. Invitaciones SMS, WhatsApp y correo en un clic' },
      { en: '3. Track clicks, conversion & promote 4–5★ praise', fr: '3. Suivi des clics et transformation en post social', es: '3. Seguimiento de clics y conversión a post' },
    ],
    body: [
      {
        en: 'Happy customers rarely leave a Google review unless you make it effortless. Paste your short Google review link once and LocalBoost generates a print-ready PNG QR code for counters, invoices, vehicles, and business cards.',
        fr: 'Un client satisfait laisse rarement un avis s’il doit chercher votre fiche. Collez votre lien court Google une seule fois : LocalBoost génère aussitôt un QR code PNG prêt à imprimer sur factures, comptoir et cartes.',
        es: 'Un cliente satisfecho rara vez deja reseña si tiene que buscar tu perfil. Guarda tu enlace corto de Google y LocalBoost crea un QR PNG listo para mostradores, facturas y tarjetas.',
      },
      {
        en: 'Spot uninvited CRM customers automatically, open pre-filled SMS, WhatsApp, or email messages in one click, or log an in-person QR scan right on the spot.',
        fr: 'Repérez les clients CRM jamais sollicités, envoyez votre message pré-rempli par SMS, WhatsApp ou e-mail en un clic ou notez instantanément un scan QR réalisé en main propre.',
        es: 'Identifica clientes del CRM aún no invitados, envía mensajes pre-rellenados por SMS, WhatsApp o email en un clic o registra escaneos QR en persona.',
      },
      {
        en: 'Track sent invitations, link clicks, received ratings, and conversion rate—and launch any 4–5★ review straight into the Social Post Studio. Pair with ServiceTitan, Jobber, Housecall Pro, or Gingr to trigger invites right after jobs close.',
        fr: 'Suivez invitations envoyées, clics, notes reçues et taux de conversion, puis transformez chaque avis 4–5★ en brouillon social. Compatible avec ServiceTitan, Jobber, Housecall Pro et Gingr pour déclencher dès la fin d’intervention.',
        es: 'Mide envíos, clics, notas y conversión, y convierte reseñas 4–5★ en posts. Compatible con ServiceTitan, Jobber, Housecall Pro y Gingr para disparar tras cada trabajo.',
      },
    ],
  },
  {
    serviceNum: '17',
    slug: 'branded-review-card-studio-logo-qr',
    date: '2026-12-27',
    readTime: '5 min',
    imageKey: 'serviceQrStand',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Branded Review Card Studio: Logo, Themes & HD PNG',
      fr: 'Carte d’avis personnalisée : logo, thèmes & PNG HD',
      es: 'Estudio de tarjetas de reseñas con logo y PNG HD',
    },
    excerpt: {
      en: 'Design reusable printable review cards with your logo, Light, Navy, or Teal themes, custom colors, gold stars, and high-resolution QR codes.',
      fr: 'Créez des cartes d’avis imprimables avec votre logo local, 3 thèmes (Clair, Bleu nuit, Turquoise), étoiles dorées et export PNG HD.',
      es: 'Diseña tarjetas imprimibles de reseñas con tu logo, 3 temas, color personalizado, estrellas doradas y descarga PNG HD.',
    },
    imageAlt: {
      en: 'Printed branded Google review card with logo and QR code',
      fr: 'Carte d’avis Google personnalisée avec logo et QR code haute définition',
      es: 'Tarjeta personalizada de reseñas Google con logo y código QR',
    },
    toc: [
      { en: '1. Multiple reusable card templates per location', fr: '1. Plusieurs modèles sauvegardés (comptoir, terrain)', es: '1. Múltiples plantillas reutilizables por sede' },
      { en: '2. Local logo upload without bloating your database', fr: '2. Logo local intégré directement dans le PNG HD', es: '2. Logo local incrustado sin pesar en la base' },
      { en: '3. Three signature themes & instant print export', fr: '3. Trois thèmes élégants et export haute définition', es: '3. Tres temas profesionales y descarga rápida' },
    ],
    body: [
      {
        en: 'Generic black-and-white QR printouts get ignored on busy checkout counters. LocalBoost’s Branded Review Card Studio lets you save separate reusable templates for front desks, technicians, flyers, and seasonal campaigns.',
        fr: 'Un simple QR code noir et blanc sur feuille blanche attire peu le regard. Le studio Carte d’avis personnalisée permet de sauvegarder plusieurs modèles élégants pour le comptoir, le terrain ou vos flyers.',
        es: 'Un código QR genérico en blanco y negro pasa desapercibido. El estudio de tarjetas permite guardar plantillas elegantes para mostradores, técnicos y folletos.',
      },
      {
        en: 'Pick between Light, Midnight Navy, or Teal themes, dial in your brand accent color, toggle gold stars, phone number, and website details, and upload a local logo directly into the exported HD PNG (keeping cloud storage lean).',
        fr: 'Choisissez entre les thèmes Clair, Bleu nuit ou Turquoise, personnalisez votre couleur d’accent, affichez étoiles dorées, téléphone ou site web et importez votre logo local intégré directement au fichier PNG HD.',
        es: 'Elige entre tema Claro, Azul noche o Turquesa, ajusta tu color de marca, activa estrellas doradas y teléfono, e incorpora tu logo local en el PNG HD descargado.',
      },
      {
        en: 'Download your print-ready HD PNG and copy the matching SMS/WhatsApp message and review link in one click so every technician carries a consistent brand experience.',
        fr: 'Téléchargez votre visuel HD prêt pour l’imprimeur et copiez en un clic le message accompagné du lien Google pour harmoniser tous vos supports.',
        es: 'Descarga el PNG HD listo para imprenta y copia el mensaje junto con el enlace Google en un solo clic para todo tu equipo.',
      },
    ],
  },
  {
    serviceNum: '18',
    slug: 'automated-review-reminders-d3-d5-d7',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'serviceReviewsHero',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Automated Review Reminders (D+3 / D+5 / D+7 Flows)',
      fr: 'Relances automatiques d’avis (J+3, J+5, J+7)',
      es: 'Recordatorios automáticos de reseñas (D+3, D+5, D+7)',
    },
    excerpt: {
      en: 'Boost review completion gently with D+3, D+5, and D+7 rules, quiet hours, and automatic stop guardrails on link click or 5★ posted.',
      fr: 'Multipliez vos avis sans insister grâce aux règles J+3, J+5 et J+7, plages horaires et arrêt automatique sur clic ou avis déposé.',
      es: 'Consigue más reseñas sin molestar gracias a reglas D+3, D+5 y D+7, horas tranquilas y parada automática al hacer clic o valorar.',
    },
    imageAlt: {
      en: 'Automated review reminder timeline preventing duplicate follow-ups',
      fr: 'Séquence intelligente de relances d’avis avec arrêt automatique',
      es: 'Flujo inteligente de recordatorios de reseñas con parada automática',
    },
    toc: [
      { en: '1. Custom channel, delay & quiet-hour rules', fr: '1. Canal, délai (1–30 j) et plage horaire sur mesure', es: '1. Canal, retraso y horarios configurables' },
      { en: '2. Smart auto-stop on click or review received', fr: '2. Double garde-fou d’arrêt automatique', es: '2. Parada automática al hacer clic o reseñar' },
      { en: '3. Prioritized live follow-up queue', fr: '3. File de relance triée par urgence', es: '3. Cola de seguimiento priorizada' },
    ],
    body: [
      {
        en: 'Most customers intend to leave a review—they simply open your message while driving or cooking and forget. A polite reminder at D+3, D+5, or D+7 captures reviews you would otherwise miss without feeling pushy.',
        fr: 'La plupart des clients veulent vraiment vous noter, mais lisent le message entre deux tâches et oublient. Une relance douce à J+3, J+5 ou J+7 transforme cette bonne intention en avis publié.',
        es: 'La mayoría de clientes quiere dejar una reseña pero lo olvida entre tareas. Un recordatorio amable a los 3, 5 o 7 días convierte esa intención en valoraciones reales.',
      },
      {
        en: 'Customize channel (SMS, WhatsApp, email), delay (1 to 30 days), max sends (1 to 5), quiet hours (e.g., 09:00–19:00), and personalized variables—protected by two automatic stop rules: stop on click and stop when received.',
        fr: 'Réglez canal (SMS, WhatsApp, e-mail), délai (1–30 j), nombre max de relances (1–5), plage horaire (ex. 09h–19h) et deux garde-fous : arrêt dès le clic ou dès l’avis reçu.',
        es: 'Personaliza canal, plazo (1–30 días), máximo de envíos, horario respetado y dos frenos automáticos: detener al hacer clic y detener al recibir la reseña.',
      },
      {
        en: 'Pending contacts sort automatically by urgency so your team sends the right nudge in one click—and clears customers out of the queue the second their 5★ review arrives.',
        fr: 'La file d’attente place automatiquement les relances prioritaires en haut de liste pour envoyer en un clic et retirer immédiatement les clients ayant publié leur avis.',
        es: 'La cola prioriza automáticamente los clientes pendientes para recordar en un clic y retirarlos en cuanto publican su reseña.',
      },
    ],
  },
  {
    serviceNum: '19',
    slug: 'past-customer-review-reactivation-campaigns',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'serviceEmailFollowup',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Past-Customer Review Campaigns (1–100 / Day Pacing)',
      fr: 'Campagnes anciens clients : cadence 1 à 100 / jour',
      es: 'Campañas de clientes anteriores (ritmo 1–100/día)',
    },
    excerpt: {
      en: 'Re-engage satisfied past customers in steady daily batches (1–100/day) filtered by VIP, active, or 90-day segments for natural review growth.',
      fr: 'Réactivez vos anciens clients par lots quotidiens naturels (1 à 100/j) selon des segments VIP, actifs ou 90 jours avec export CSV.',
      es: 'Reactiva antiguos clientes en lotes diarios naturales (1–100/día) por segmentos VIP, activos o 90 días con exportación CSV.',
    },
    imageAlt: {
      en: 'Segmented reactivation campaign sending paced Google review invites',
      fr: 'Campagne de réactivation d’anciens clients par lots quotidiens',
      es: 'Campaña segmentada de reactivación de antiguos clientes',
    },
    toc: [
      { en: '1. Why natural daily pacing beats sudden blasts', fr: '1. Pourquoi cadencer l’envoi évite les pics artificiels', es: '1. Por qué el ritmo diario supera a los envíos masivos' },
      { en: '2. Target VIP, active, 90-day & uninvited clients', fr: '2. Segments VIP, actifs, 90 jours & sans avis', es: '2. Segmentos VIP, activos, 90 días y pendientes' },
      { en: '3. One-click daily batches & live counters', fr: '3. Sélection de lot en 1 clic et suivi CSV', es: '3. Lotes diarios en un clic y exportación CSV' },
    ],
    body: [
      {
        en: 'You already have dozens or hundreds of happy past clients sitting quietly in your CRM, ServiceTitan, Jobber, Housecall Pro, or Gingr records. Sending 500 invites in one afternoon looks unnatural—steady daily pacing builds lasting Maps trust.',
        fr: 'Vous possédez déjà des dizaines ou centaines de clients satisfaits dans votre CRM ou vos outils ServiceTitan, Jobber, Housecall Pro et Gingr. Les relancer progressivement bâtit un flux d’avis naturel et crédible.',
        es: 'Ya tienes decenas o cientos de clientes felices en tu CRM o en ServiceTitan, Jobber, Housecall Pro y Gingr. Reactivarlos poco a poco construye confianza real en Google Maps.',
      },
      {
        en: 'Create named campaigns choosing primary channel (SMS, WhatsApp, email), target segment (Uninvited, Active/Completed, VIP/Loyal, Last 90 Days), and daily batch cap between 1 and 100 contacts per day.',
        fr: 'Créez vos campagnes en choisissant canal principal (SMS, WhatsApp, e-mail), segment cible (Sans avis, Actifs/Terminés, VIP/Fidèles, 90 derniers jours) et cadence maximale de 1 à 100 clients par jour.',
        es: 'Crea campañas eligiendo canal principal, segmento objetivo (Sin reseña, Activos, VIP, últimos 90 días) y límite diario entre 1 y 100 contactos.',
      },
      {
        en: 'Select a daily batch in one click, push all invitations straight into your live tracking queue, copy personalized messages instantly, and export eligible segments to CSV anytime.',
        fr: 'Cochez automatiquement le lot du jour, ajoutez-le à votre suivi des demandes d’avis en un clic, copiez vos messages personnalisés et exportez chaque segment en CSV.',
        es: 'Selecciona el lote diario en un clic, pásalo al seguimiento de reseñas, copia mensajes personalizados y exporta cualquier segmento a CSV.',
      },
    ],
  },
  {
    serviceNum: '20',
    slug: 'google-business-profile-gbp-9-point-checklist',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'crmJobComplete',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'GBP Integration & 9-Point Local SEO Checklist',
      fr: 'Intégration Fiche Google (GBP) & checklist 9 points',
      es: 'Integración Google Business y checklist de 9 puntos',
    },
    excerpt: {
      en: 'Optimize your Google Business Profile up to 100% with the 9-point local checklist, instant Settings import, and 4 sync modules.',
      fr: 'Préparez votre fiche Google Business jusqu’à 100 % grâce à la checklist 9 points, l’import rapide et 4 modules de synchronisation.',
      es: 'Optimiza tu ficha Google Business hasta el 100 % con la checklist de 9 puntos, importación rápida y 4 módulos de sincronización.',
    },
    imageAlt: {
      en: 'Google Business Profile 9-point optimization checklist inside CRM',
      fr: 'Checklist d’optimisation Google Business Profile en 9 points dans le CRM',
      es: 'Checklist de optimización de Google Business Profile de 9 puntos',
    },
    toc: [
      { en: '1. Import business details & align review links', fr: '1. Import rapide et alignement du lien d’avis', es: '1. Importación rápida y enlace de reseñas' },
      { en: '2. Hit 100% on the 9-point local checklist', fr: '2. Atteindre 100 % sur les 9 points essentiels', es: '2. Alcanza el 100 % en los 9 puntos clave' },
      { en: '3. Choose 4 bidirectional GBP sync modules', fr: '3. Choisir vos 4 modules de synchronisation', es: '3. Elige los 4 módulos de sincronización' },
    ],
    body: [
      {
        en: 'Incomplete Google Business Profiles quietly lose local pack visibility to nearby competitors. LocalBoost puts your exact business name, primary category, phone, hours, address, website, Maps link, and 750-character description in one screen.',
        fr: 'Une fiche Google incomplète cède facilement les premières places du Pack Local à vos concurrents. LocalBoost centralise nom commercial, catégorie principale, téléphone, horaires, zone, site, lien Maps et description.',
        es: 'Una ficha de Google incompleta pierde posiciones frente a competidores cercanos. LocalBoost centraliza nombre comercial, categoría, teléfono, horarios, dirección, web y descripción en una sola pantalla.',
      },
      {
        en: 'Click Import from Settings to pre-fill details automatically and watch the 9-point local optimization checklist tick green as completeness climbs to 100%.',
        fr: 'Cliquez sur Importer depuis Réglages pour pré-remplir vos informations et observez votre barre de progression grimper jusqu’à 100 % sur les 9 points essentiels.',
        es: 'Pulsa Importar desde Ajustes para rellenar automáticamente tus datos y observa cómo la checklist de 9 puntos avanza hasta el 100 %.',
      },
      {
        en: 'Select the 4 modules ready for bidirectional synchronization once your official Google account is authorized: Reviews & Replies, Google Posts, Q&A, and Hours & Contact Info.',
        fr: 'Cochez les 4 modules à synchroniser dès connexion officielle de votre compte Google : Avis & réponses, Google Posts, Questions/Réponses (Q&A) et Horaires & coordonnées.',
        es: 'Marca los 4 módulos listos para sincronizar cuando autorices tu cuenta oficial: Reseñas y respuestas, Google Posts, Q&A y Horarios.',
      },
    ],
  },
  {
    serviceNum: '21',
    slug: 'ai-review-replies-templates-multilingual',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'serviceReviewsHero',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'AI Review Replies: Tone Control, Variant & Templates',
      fr: 'Réponses aux avis par IA : ton, variante & modèles',
      es: 'Respuestas a reseñas con IA: tono y plantillas',
    },
    excerpt: {
      en: 'Draft warm, professional, empathetic, or concise replies in FR/EN/ES with an alternative variant, local fallback, and reusable templates.',
      fr: 'Rédigez des réponses personnalisées en FR/EN/ES selon le ton choisi, avec variante alternative, secours local et modèles favoris.',
      es: 'Genera respuestas personalizadas en FR/EN/ES con alternativa, tono adaptable, respaldo local y plantillas reutilizables.',
    },
    imageAlt: {
      en: 'AI drafting personalized responses to Google customer reviews',
      fr: 'Générateur IA de réponses personnalisées aux avis Google',
      es: 'Generador IA creando respuestas personalizadas para reseñas',
    },
    toc: [
      { en: '1. Four tones matched automatically to star ratings', fr: '1. Quatre tons adaptés automatiquement à la note', es: '1. Cuatro tonos adaptados según las estrellas' },
      { en: '2. Compare two drafts & keep your favorites', fr: '2. Comparer deux variantes et sauvegarder vos modèles', es: '2. Compara dos versiones y guarda tus favoritas' },
      { en: '3. Smart local fallback so you are never blocked', fr: '3. Secours local intelligent pour zéro blocage', es: '3. Respaldo local inteligente siempre disponible' },
    ],
    body: [
      {
        en: 'Fast, thoughtful review replies build credibility with every prospective customer reading your Google profile. LocalBoost adapts tone automatically to the star rating: Warm, Professional, Empathetic/Apology (ideal for 1–2★), or Concise.',
        fr: 'Des réponses rapides et soignées rassurent instantanément vos futurs clients sur Google. LocalBoost adapte le ton à la note reçue : Chaleureux, Professionnel, Empathique / Excuses (avis 1–2★) ou Concis.',
        es: 'Responder rápido y con tacto convence a nuevos clientes en Google. LocalBoost ajusta el tono según la nota: Cálido, Profesional, Empático (para 1–2★) o Conciso.',
      },
      {
        en: 'Generate drafts in English, French, or Spanish with optional phone callback invitations, click Try Variant to compare a second phrasing, and save your winning answers as reusable templates with {client} and {entreprise} tags.',
        fr: 'Générez vos brouillons en FR/EN/ES avec téléphone de rappel optionnel, comparez une seconde formulation avec Essayer la variante et enregistrez vos meilleurs textes dans vos modèles favoris.',
        es: 'Genera borradores en español, inglés o francés con teléfono opcional, compara una segunda alternativa y guarda tus mejores respuestas como plantillas.',
      },
      {
        en: 'Work swiftly through your Waiting Queue tab, copy directly to Google/Facebook/Trustpilot, and rely on built-in local templates whenever server AI is temporarily unavailable.',
        fr: 'Traitez rapidement votre File d’attente, copiez vers Google ou Facebook en un clic et profitez du secours local intelligent afin de ne jamais rester bloqué.',
        es: 'Avanza rápido por tu cola pendiente, copia hacia Google o Facebook y cuenta con respaldo local inteligente para trabajar sin interrupciones.',
      },
    ],
  },
  {
    serviceNum: '22',
    slug: 'convert-5-star-reviews-social-media-posts',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'serviceReviewsSocialPost',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Turn 5★ Reviews Into HD Social Posts (1:1 & 9:16)',
      fr: 'Convertir un avis 5★ en visuel social HD (1:1 & 9:16)',
      es: 'Convierte reseñas 5★ en posts sociales HD (1:1 y 9:16)',
    },
    excerpt: {
      en: 'Transform 4–5★ reviews into 1080×1080 Feed and 1080×1920 Story PNG graphics across 4 themes with auto captions saved to your planner.',
      fr: 'Transformez vos avis 4–5★ en visuels PNG HD (1080×1080 et 1080×1920) en 4 thèmes avec légende auto envoyée au planning social.',
      es: 'Transforma reseñas 4–5★ en imágenes HD 1080×1080 y 1080×1920 con 4 temas y texto automático guardado en tu calendario.',
    },
    imageAlt: {
      en: '5-star Google review converted into a branded Instagram graphic',
      fr: 'Avis Google 5 étoiles transformé en post Instagram HD',
      es: 'Reseña 5 estrellas transformada en publicación para Instagram',
    },
    toc: [
      { en: '1. Four polished themes in Feed & Story formats', fr: '1. Quatre thèmes en format Carré 1:1 et Story 9:16', es: '1. Cuatro temas en formatos Feed 1:1 y Story 9:16' },
      { en: '2. Privacy-friendly display names & local logo', fr: '2. Respect de la vie privée et logo local', es: '2. Privacidad cuidada y logo local' },
      { en: '3. Auto captions saved straight to your calendar', fr: '3. Légendes automatiques envoyées au planning', es: '3. Textos automáticos guardados en tu calendario' },
    ],
    body: [
      {
        en: 'Your best sales pitch already lives inside your 5-star reviews—do not leave it buried on Google. Pick any 4–5★ review (or write a custom quote) and turn it into an eye-catching HD graphic in seconds.',
        fr: 'Votre meilleur argument commercial existe déjà dans vos avis 5 étoiles : ne le laissez plus dormir sur Google. Sélectionnez un avis 4–5★ et créez un visuel HD percutant en quelques secondes.',
        es: 'Tu mejor argumento comercial ya está en tus reseñas de 5 estrellas. Elige cualquier valoración 4–5★ y conviértela en un gráfico HD atractivo en segundos.',
      },
      {
        en: 'Export crisp 1080×1080 Feed posts or 1080×1920 Stories across 4 curated themes (Navy & Emerald, Pure White, Solar Amber, Modern Slate), add your optional local logo, and shorten reviewer names (e.g., “Sophie M.”) to respect privacy.',
        fr: 'Téléchargez en PNG HD 1080×1080 ou 1080×1920 avec 4 thèmes (Marine & Émeraude, Blanc Épuré, Solaire Ambre, Ardoise Moderne), logo local optionnel et format prénom + initiale pour respecter la vie privée.',
        es: 'Exporta PNG HD en 1080×1080 o 1080×1920 con 4 temas elegantes, logo local opcional y nombres abreviados (ej. “Sofía M.”) para cuidar la privacidad.',
      },
      {
        en: 'LocalBoost drafts tailored captions and hashtags for Instagram, Facebook, Google Post, email, or promo SMS—and saves every graphic directly into your monthly Social Planner.',
        fr: 'Le studio génère la légende et les hashtags adaptés à Instagram, Facebook, Google Post, e-mail ou SMS promo, puis sauvegarde directement la publication dans votre Planificateur social.',
        es: 'El estudio redacta el texto y hashtags para cada canal y guarda el borrador directamente dentro de tu Planificador social mensual.',
      },
    ],
  },
  {
    serviceNum: '23',
    slug: 'review-alerts-quiet-hours-weekly-digest',
    date: '2026-12-27',
    readTime: '5 min',
    imageKey: 'serviceReviewsHero',
    category: { en: 'Reviews & Reputation', fr: 'Avis & Réputation', es: 'Reseñas y Reputación' },
    title: {
      en: 'Review Alerts, Quiet Hours & Weekly Digest Report',
      fr: 'Alertes d’avis, heures silencieuses & résumé hebdo',
      es: 'Alertas de reseñas, horas de silencio y resumen',
    },
    excerpt: {
      en: 'Catch low ratings (1–4★), overdue replies (4–168h), and unrecovered missed calls with quiet hours and a copyable weekly team digest.',
      fr: 'Repérez vite notes sensibles (1–4★), retards de réponse et appels manqués avec heures silencieuses et résumé hebdomadaire copiable.',
      es: 'Detecta valoraciones bajas, respuestas retrasadas y llamadas perdidas con horas tranquilas y resumen semanal listo para copiar.',
    },
    imageAlt: {
      en: 'Real-time reputation alerts dashboard with weekly digest summary',
      fr: 'Centre d’alertes d’avis et résumé hebdomadaire pour équipes locales',
      es: 'Centro de alertas de reputación con resumen semanal',
    },
    toc: [
      { en: '1. Catch urgent reviews & overdue replies fast', fr: '1. Priorisez avis urgents et réponses en retard', es: '1. Prioriza reseñas urgentes y retrasos' },
      { en: '2. Quiet hours & custom star thresholds', fr: '2. Seuils d’étoiles et heures silencieuses', es: '2. Umbrales personalizados y horas tranquilas' },
      { en: '3. Copyable Monday morning weekly digest', fr: '3. Résumé hebdomadaire prêt chaque lundi matin', es: '3. Resumen semanal listo para compartir' },
    ],
    body: [
      {
        en: 'A single 1-star rating left unanswered for days costs far more than the call it takes to make things right. LocalBoost’s Alerts Hub gathers sensitive reviews, overdue replies, and unrecovered missed calls into one prioritized feed.',
        fr: 'Un avis 1 étoile laissé sans réponse pendant plusieurs jours pèse lourd sur votre image. Le centre d’alertes regroupe notes sensibles, retards de réponse et appels manqués dans un seul flux prioritaire.',
        es: 'Una reseña de 1 estrella sin respuesta cuesta mucho más que una llamada a tiempo. El centro de alertas reúne reseñas sensibles, retrasos y llamadas perdidas en una vista priorizada.',
      },
      {
        en: 'Set custom urgent thresholds (1★ up to ≤4★), overdue reply limits (4 to 168 hours), notification preferences (CRM, email, SMS), and quiet hours (e.g., 21:00–08:00) so non-urgent pings never interrupt your rest.',
        fr: 'Réglez vos seuils d’alerte (1★ à ≤4★), délais de retard (4 à 168 h), canaux de notification (CRM, e-mail, SMS) et heures silencieuses (ex. 21h–08h) pour protéger votre tranquillité.',
        es: 'Ajusta umbrales de alerta (1★ a ≤4★), plazo de retraso (4–168 h), canales y horas de silencio (ej. 21:00–08:00) para descansar sin interrupciones.',
      },
      {
        en: 'Jump straight from any alert to AI Review Replies or Missed-Call SMS, mark handled in one click, and copy a polished Weekly Digest ready for email, WhatsApp, or Slack every Monday.',
        fr: 'Passez en un clic d’une alerte vers Réponses IA ou Rappel SMS, marquez traité et copiez votre résumé hebdomadaire prêt à partager par e-mail, WhatsApp ou Slack.',
        es: 'Salta desde cada alerta a Respuestas IA o SMS de rescate, marca como resuelto y copia el resumen semanal listo para compartir con tu equipo.',
      },
    ],
  },
  {
    serviceNum: '24',
    slug: 'interactive-social-media-planner-local',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'serviceSocialPlannerHero',
    category: { en: 'Social Planner', fr: 'Réseaux Sociaux', es: 'Planificador Social' },
    title: {
      en: 'Interactive Social Media Planner & +7d Duplicate',
      fr: 'Planificateur réseaux sociaux interactif & duplication +7 j',
      es: 'Planificador social interactivo y duplicado +7 días',
    },
    excerpt: {
      en: 'Schedule Google Posts, Instagram, Facebook, Email, and SMS Promo on a monthly calendar with +7d duplication and 6 local post templates.',
      fr: 'Planifiez Google Posts, Instagram, Facebook, e-mails et SMS sur un calendrier mensuel avec duplication +7 j et 6 idées locales.',
      es: 'Programa Google Posts, Instagram, Facebook, email y SMS en un calendario mensual con duplicado +7 días y 6 ideas locales.',
    },
    imageAlt: {
      en: 'Interactive monthly social media calendar with planned local posts',
      fr: 'Calendrier éditorial mensuel interactif pour commerces et artisans locaux',
      es: 'Calendario mensual interactivo de publicaciones locales',
    },
    toc: [
      { en: '1. Monthly calendar synced with 5★ review graphics', fr: '1. Calendrier mensuel relié aux visuels avis 5★', es: '1. Calendario conectado con reseñas 5★' },
      { en: '2. Six local content ideas to beat blank-page stress', fr: '2. Six idées locales contre le syndrome de la page blanche', es: '2. Seis ideas locales listas para adaptar' },
      { en: '3. One-click +7d duplication for steady cadence', fr: '3. Duplication +7 j pour publier régulièrement', es: '3. Duplicado +7 días para mantener constancia' },
    ],
    body: [
      {
        en: 'Consistent posting helps Google Maps and local customers trust that your business is active. Plan Google Posts, Instagram, Facebook, Email, and Promo SMS effortlessly on an interactive monthly grid.',
        fr: 'Publier régulièrement prouve à Google Maps et à vos clients que votre entreprise est active. Planifiez Google Posts, Instagram, Facebook, e-mails et SMS promo sur une grille mensuelle interactive.',
        es: 'Publicar con constancia demuestra a Google Maps y a los clientes que tu negocio está activo. Planifica Google Posts, Instagram, Facebook, email y SMS en un calendario visual.',
      },
      {
        en: 'Stuck for topics? Browse 6 ready-made templates tailored for local pros—Maintenance Tip, Before/After, Open Slots, Meet the Team, 5★ Review Thank You, and SMS Reminder—and load any idea in one click.',
        fr: 'En panne d’inspiration ? Parcourez 6 modèles prêts pour les pros locaux (Astuce entretien, Avant/Après, Offre/créneaux, Présentation équipe, Merci avis 5★, Rappel SMS) pré-remplis en un clic.',
        es: 'Usa 6 plantillas locales listas (Consejo útil, Antes/Después, Huecos libres, Conoce al equipo, Gracias reseña 5★ y Recordatorio SMS) en un solo clic.',
      },
      {
        en: 'Filter the list view by channel or status, copy captions instantly, and click Duplicate +7d to schedule next week’s cadence without starting from scratch.',
        fr: 'Filtrez la vue liste par canal ou statut, copiez vos légendes en un clic et utilisez Dupliquer +7 j pour garder un rythme régulier sans repartir de zéro.',
        es: 'Filtra la vista lista por canal o estado, copia textos al instante y duplica +7 días para mantener tu calendario siempre activo.',
      },
    ],
  },
  {
    serviceNum: '25',
    slug: 'social-accounts-oauth-manager-7-platforms',
    date: '2026-12-27',
    readTime: '5 min',
    imageKey: 'serviceSocialAccounts',
    category: { en: 'Social Planner', fr: 'Réseaux Sociaux', es: 'Planificador Social' },
    title: {
      en: 'Social Accounts Manager: 7 Platforms & OAuth Hub',
      fr: 'Gestion des comptes sociaux : 7 plateformes & OAuth',
      es: 'Gestor de cuentas sociales: 7 redes y control OAuth',
    },
    excerpt: {
      en: 'Centralize GBP, Facebook, Instagram, TikTok, LinkedIn, YouTube, and X with OAuth readiness checks, weekly goals, and planned post counts.',
      fr: 'Centralisez Google, Facebook, Instagram, TikTok, LinkedIn, YouTube et X avec vérification OAuth, objectifs hebdo et suivi des posts.',
      es: 'Centraliza 7 redes sociales con verificación OAuth, objetivos semanales y contador de publicaciones programadas.',
    },
    imageAlt: {
      en: 'Dashboard managing 7 official social media profiles and OAuth status',
      fr: 'Tableau centralisant les 7 comptes sociaux officiels et statuts OAuth',
      es: 'Panel de gestión de 7 perfiles sociales oficiales y estado OAuth',
    },
    toc: [
      { en: '1. Seven official profiles tracked in one place', fr: '1. Sept plateformes officielles réunies au même endroit', es: '1. Siete perfiles oficiales en un solo panel' },
      { en: '2. Weekly post goals (0–21) & cross-post toggles', fr: '2. Objectifs hebdomadaires (0–21) et cross-post', es: '2. Objetivos semanales (0–21) y cross-post' },
      { en: '3. Pre-OAuth checklist for smooth launch', fr: '3. Vérification rapide avant connexion OAuth', es: '3. Revisión previa antes de conectar OAuth' },
    ],
    body: [
      {
        en: 'Juggling logins across seven social channels invites inconsistent bios, forgotten passwords, and missed posting goals. Keep Google Business Profile, Facebook, Instagram, TikTok, LinkedIn, YouTube, and X organized cleanly in one hub.',
        fr: 'Disperser vos accès sur sept réseaux complique le suivi et crée des incohérences d’image. Centralisez Google Business Profile, Facebook, Instagram, TikTok, LinkedIn, YouTube et X dans un seul tableau.',
        es: 'Gestionar siete redes por separado genera incoherencias y olvidos. Organiza Google Business, Facebook, Instagram, TikTok, LinkedIn, YouTube y X en un solo centro.',
      },
      {
        en: 'Record handles, HTTPS links, internal notes, connection status (Not connected / Pending OAuth / Connected), cross-post preferences, and weekly post targets from 0 to 21.',
        fr: 'Enregistrez identifiants (@handle), liens HTTPS, notes internes, statuts OAuth, options de partage multi-réseaux (cross-post) et objectifs hebdomadaires de 0 à 21 publications.',
        es: 'Guarda usuarios, enlaces HTTPS, notas internas, estado OAuth, cross-post y metas semanales de 0 a 21 publicaciones.',
      },
      {
        en: 'Each card displays your planned post count straight from the Social Planner alongside a quick OAuth readiness bar so automatic publishing turns on cleanly once official platform keys are linked.',
        fr: 'Chaque carte affiche le nombre de publications déjà prévues et une barre de vérification avant connexion officielle pour activer la publication automatique sans accroc.',
        es: 'Cada tarjeta muestra las publicaciones ya planificadas y una barra de verificación previa para activar la publicación automática cuando se conecten las claves oficiales.',
      },
    ],
  },
  {
    serviceNum: 'integrations',
    slug: 'field-service-integrations-servicetitan-jobber-housecall-pro-gingr',
    date: '2026-12-27',
    readTime: '6 min',
    imageKey: 'crmJobComplete',
    category: { en: 'Integrations', fr: 'Intégrations', es: 'Integraciones' },
    title: {
      en: 'ServiceTitan, Jobber, Housecall Pro & Gingr Integrations',
      fr: 'Intégrations ServiceTitan, Jobber, Housecall Pro & Gingr',
      es: 'Integraciones ServiceTitan, Jobber, Housecall Pro y Gingr',
    },
    excerpt: {
      en: 'Connect ServiceTitan, Jobber, Housecall Pro, Gingr, and more to LocalBoost PRO ($149/mo, $126 3-mo, $119 annual) for automatic follow-ups.',
      fr: 'Connectez ServiceTitan, Jobber, Housecall Pro, Gingr et plus à l’offre unique LocalBoost PRO (149 $, 126 $ / 3 mois, 119 $ / an).',
      es: 'Conecta ServiceTitan, Jobber, Housecall Pro, Gingr y más con LocalBoost PRO ($149/mes, $126 trimestral o $119 anual).',
    },
    imageAlt: {
      en: 'Local service field software synced with LocalBoost CRM and reviews',
      fr: 'Logiciels métiers connectés au CRM et aux avis LocalBoost',
      es: 'Software de campo sincronizado con el CRM y reseñas de LocalBoost',
    },
    toc: [
      { en: '1. Zero double entry across your existing stack', fr: '1. Zéro double saisie avec vos logiciels métiers', es: '1. Cero doble captura con tu software actual' },
      { en: '2. Automatic post-job SMS & 5★ review triggers', fr: '2. Déclenchement auto SMS & avis 5★ après intervention', es: '2. Disparadores automáticos de SMS y reseñas' },
      { en: '3. Included inside the single all-in PRO plan', fr: '3. Inclus dans l’offre unique PRO tout compris', es: '3. Incluido en el plan único PRO todo incluido' },
    ],
    body: [
      {
        en: 'Your team already runs dispatch, estimates, boarding, or invoicing inside proven platforms like ServiceTitan, Jobber, Housecall Pro, Gingr, and similar vertical tools. LocalBoost plugs directly into that workflow instead of forcing you to replace it.',
        fr: 'Votre équipe gère déjà ses plannings, devis, facturations ou séjours dans ServiceTitan, Jobber, Housecall Pro, Gingr ou un autre logiciel métier. LocalBoost s’intègre à votre organisation sans vous obliger à tout changer.',
        es: 'Tu equipo ya gestiona agenda, presupuestos o facturación en ServiceTitan, Jobber, Housecall Pro, Gingr u otras plataformas. LocalBoost se conecta a tu flujo sin obligarte a reemplazarlo.',
      },
      {
        en: 'Keep customer profiles and completed job events aligned automatically so every finished appointment triggers timely SMS follow-ups, D+3/D+5/D+7 review reminders, and unified call-back history.',
        fr: 'Synchronisez fiches clients et fins d’intervention pour déclencher automatiquement suivis SMS, rappels d’avis J+3/J+5/J+7 et historique unifié des appels manqués sans double saisie.',
        es: 'Mantén clientes y trabajos finalizados sincronizados para activar automáticamente seguimientos SMS, recordatorios de reseñas y control de llamadas perdidas.',
      },
      {
        en: 'All 25 CRM & AI services plus ServiceTitan, Jobber, Housecall Pro, Gingr, and API/webhook integrations are included in one simple LocalBoost PRO plan: $149/month monthly, $126/month on a 3-month commitment ($378/quarter), or $119/month billed annually ($1,428/year).',
        fr: 'Les 25 services CRM & IA ainsi que les intégrations ServiceTitan, Jobber, Housecall Pro, Gingr et connecteurs API/Webhooks sont compris dans l’offre unique PRO : 149 $/mois, 126 $/mois sur 3 mois (378 $/trim.) ou 119 $/mois en annuel (1 428 $/an).',
        es: 'Los 25 servicios CRM e IA más las integraciones con ServiceTitan, Jobber, Housecall Pro, Gingr y API/webhooks están incluidos en el plan único PRO: $149/mes, $126/mes trimestral ($378) o $119/mes anual ($1,428).',
      },
    ],
  },
];
