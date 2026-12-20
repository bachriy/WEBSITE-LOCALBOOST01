import type { LocalizedText } from '../types/site';

export type QrServiceTypeId =
  | 'review'
  | 'booking'
  | 'menu'
  | 'vcard'
  | 'whatsapp'
  | 'email'
  | 'location'
  | 'url'
  | 'facebook'
  | 'instagram'
  | 'youtube'
  | 'tiktok'
  | 'x'
  | 'pinterest'
  | 'sms'
  | 'text'
  | 'wifi';

export type FirestoreQrType = 'review' | 'booking' | 'vcard' | 'wifi' | 'menu' | 'url';

export interface QrServiceTypeDef {
  id: QrServiceTypeId;
  primary: boolean;
  dynamic: boolean;
  firestoreType: FirestoreQrType;
  label: LocalizedText;
  placeholder: string;
  accentHex: string;
  modalTitle: LocalizedText;
  modalDesc: LocalizedText;
  highlights: [LocalizedText, LocalizedText, LocalizedText];
  previewTag: LocalizedText;
  previewHeadline: LocalizedText;
  previewSub: LocalizedText;
  sampleQrValue: string;
}

export const QR_SERVICE_TYPES: QrServiceTypeDef[] = [
  {
    id: 'review',
    primary: true,
    dynamic: true,
    firestoreType: 'review',
    label: { en: 'Google Review', fr: 'Avis Google', es: 'Reseña Google' },
    placeholder: 'https://g.page/r/votre-fiche/review',
    accentHex: '#16B8A6',
    modalTitle: {
      en: 'Get more Google Reviews in a single scan',
      fr: 'Obtenez plus d’avis Google en un seul scan',
      es: 'Consigue más reseñas de Google con un solo escaneo',
    },
    modalDesc: {
      en: 'Send satisfied customers straight to your Google review form without forcing them to search for your business. Update the destination link anytime and track every scan inside LocalBoost.',
      fr: 'Orientez vos clients directement vers votre formulaire d’avis Google en un seul scan, sans recherche nécessaire. Modifiez le lien à tout moment et suivez chaque scan dans LocalBoost.',
      es: 'Lleva a tus clientes directamente al formulario de reseñas de Google sin buscar tu negocio. Cambia el enlace cuando quieras y mide cada escaneo en LocalBoost.',
    },
    highlights: [
      { en: 'Direct 5-star review link for counters & mirrors', fr: 'Accès immédiat depuis comptoir, miroir ou ticket', es: 'Acceso directo desde mostrador o recibo' },
      { en: 'Dynamic redirect — never reprint your stands', fr: 'Redirection dynamique sans jamais réimprimer', es: 'Redirección dinámica sin reimprimir' },
      { en: 'Live scan counts linked to your dashboard', fr: 'Compteur de scans en temps réel dans LocalBoost', es: 'Conteo de escaneos en tiempo real' },
    ],
    previewTag: { en: 'LocalBoost Reviews', fr: 'LocalBoost Avis', es: 'LocalBoost Reseñas' },
    previewHeadline: { en: 'Scan to leave a Google Review', fr: 'Scannez pour laisser un avis', es: 'Escanea para dejar tu reseña' },
    previewSub: { en: 'Direct mobile review flow · No app required', fr: 'Parcours mobile instantané · Sans application', es: 'Flujo móvil directo · Sin app' },
    sampleQrValue: 'https://localboost.app/review/demo',
  },
  {
    id: 'booking',
    primary: true,
    dynamic: true,
    firestoreType: 'booking',
    label: { en: 'Booking', fr: 'Réservation', es: 'Reserva' },
    placeholder: 'https://localboost.app/book/votre-etablissement',
    accentHex: '#0E7A6E',
    modalTitle: {
      en: 'Turn every walk-by into an instant booking',
      fr: 'Transformez chaque passage en réservation instantanée',
      es: 'Convierte cada visita en una reserva al instante',
    },
    modalDesc: {
      en: 'Connect flyers, shop windows, and counter cards straight to your online calendar so clients can book 24/7 with zero phone friction.',
      fr: 'Reliez vos flyers, vitrines et supports comptoir directement à votre agenda en ligne pour réserver 24h/24 sans attendre au téléphone.',
      es: 'Conecta escaparates, tarjetas y mostradores a tu calendario online para reservar las 24 horas.',
    },
    highlights: [
      { en: '24/7 self-service appointment link', fr: 'Prise de rendez-vous autonome 24h/24', es: 'Reservas automáticas 24/7' },
      { en: 'Switch booking platforms without reprinting', fr: 'Changez d’agenda sans réimprimer vos supports', es: 'Cambia de sistema sin reimprimir' },
      { en: 'Measure scans per window or counter stand', fr: 'Mesurez les scans par vitrine ou support', es: 'Mide escaneos por soporte' },
    ],
    previewTag: { en: 'LocalBoost Booking', fr: 'LocalBoost Réservation', es: 'LocalBoost Citas' },
    previewHeadline: { en: 'Book your next visit in seconds', fr: 'Réservez votre créneau en secondes', es: 'Reserva tu cita en segundos' },
    previewSub: { en: 'Works on iOS & Android natively', fr: 'Compatible iOS & Android sans application', es: 'Compatible con iOS y Android' },
    sampleQrValue: 'https://localboost.app/book/demo',
  },
  {
    id: 'menu',
    primary: true,
    dynamic: true,
    firestoreType: 'menu',
    label: { en: 'Menu / Catalog', fr: 'Menu / Tarifs', es: 'Menú / Precios' },
    placeholder: 'https://localboost.app/menu/votre-carte',
    accentHex: '#B45309',
    modalTitle: {
      en: 'Contactless digital menus & price lists',
      fr: 'Des menus et tarifs sans contact pour vos clients',
      es: 'Menús digitales y listas de precios sin contacto',
    },
    modalDesc: {
      en: 'Share your latest menu, service catalog, or seasonal PDF instantly via one scan — no app download and no reprinting when prices change.',
      fr: 'Partagez instantanément votre carte, grille tarifaire ou catalogue PDF en un scan — sans application et sans réimprimer à chaque changement de prix.',
      es: 'Comparte tu menú o catálogo al instante con un escaneo, sin aplicaciones ni reimpresiones al actualizar precios.',
    },
    highlights: [
      { en: 'Instant mobile access with zero app needed', fr: 'Consultation mobile immédiate sans application', es: 'Acceso instantáneo sin app' },
      { en: 'Update prices or seasonal specials anytime', fr: 'Mettez à jour vos tarifs et offres à tout moment', es: 'Actualiza precios en cualquier momento' },
      { en: 'Clean tabletop display ready in SVG / PNG', fr: 'Export net SVG / PNG pour chevalets de table', es: 'Listo para imprimir en SVG / PNG' },
    ],
    previewTag: { en: 'LocalBoost Digital Menu', fr: 'LocalBoost Menu Digital', es: 'LocalBoost Menú Digital' },
    previewHeadline: { en: 'Digital Menu & Price List', fr: 'Carte & Tarifs numériques', es: 'Carta y Precios digitales' },
    previewSub: { en: 'Always up to date with dynamic redirect', fr: 'Toujours à jour grâce au lien dynamique', es: 'Siempre actualizado' },
    sampleQrValue: 'https://localboost.app/menu/demo',
  },
  {
    id: 'vcard',
    primary: true,
    dynamic: false,
    firestoreType: 'vcard',
    label: { en: 'vCard', fr: 'vCard', es: 'vCard' },
    placeholder: 'BEGIN:VCARD...',
    accentHex: '#14213D',
    modalTitle: {
      en: 'Create your smart digital business card',
      fr: 'Créez votre carte de visite numérique',
      es: 'Crea tu tarjeta de visita digital',
    },
    modalDesc: {
      en: 'Let prospects and clients save your phone numbers, email, website, address, and social profiles directly to their phone contacts with a single scan and tap.',
      fr: 'Permettez à vos clients et prospects d’enregistrer vos coordonnées, site web, adresse et réseaux sociaux directement dans leurs contacts en un scan.',
      es: 'Permite guardar tus datos de contacto, web y redes sociales directamente en el teléfono con un solo escaneo.',
    },
    highlights: [
      { en: '5 customizable card templates in LocalBoost', fr: '5 modèles de cartes personnalisables inclus', es: '5 plantillas personalizables' },
      { en: 'Works online (?vcard=...) or offline (.vcf)', fr: 'Fonctionne en ligne (?vcard=...) ou hors ligne (.vcf)', es: 'Funciona online u offline' },
      { en: 'Update contact details without reprinting cards', fr: 'Mettez vos infos à jour sans réimprimer', es: 'Edita sin reimprimir tarjetas' },
    ],
    previewTag: { en: 'LocalBoost vCard', fr: 'LocalBoost vCard', es: 'LocalBoost vCard' },
    previewHeadline: { en: 'Save contact in one tap', fr: 'Contact enregistré en un geste', es: 'Guarda el contacto en un toque' },
    previewSub: { en: 'Phone · Email · Website · Address · Socials', fr: 'Téléphone · Email · Site · Adresse · Réseaux', es: 'Tel · Email · Web · Dirección · Redes' },
    sampleQrValue: 'https://localboost.app/?vcard=demo',
  },
  {
    id: 'whatsapp',
    primary: true,
    dynamic: true,
    firestoreType: 'url',
    label: { en: 'WhatsApp', fr: 'WhatsApp', es: 'WhatsApp' },
    placeholder: '+1 (512) 555-0148',
    accentHex: '#10B981',
    modalTitle: {
      en: 'Create a QR code for instant WhatsApp chats',
      fr: 'Créez un code QR pour vos messages WhatsApp',
      es: 'Crea un código QR para chats de WhatsApp',
    },
    modalDesc: {
      en: 'Scanning the QR code instantly opens a WhatsApp conversation with your business number and a pre-filled welcome message so leads reach out in seconds.',
      fr: 'Le scan ouvre instantanément une discussion WhatsApp avec votre numéro professionnel et un message prérempli pour démarrer la conversation sans effort.',
      es: 'Al escanearlo se abre al instante un chat de WhatsApp con tu número y un mensaje preescrito.',
    },
    highlights: [
      { en: 'Pre-filled message tailored to each flyer or stand', fr: 'Message prérempli adapté à chaque support', es: 'Mensaje preescrito por soporte' },
      { en: 'No manual phone number typing for customers', fr: 'Aucun numéro à recopier pour vos clients', es: 'Sin escribir el número manualmente' },
      { en: 'Track how many chats start from each QR code', fr: 'Suivez le nombre de scans depuis votre tableau de bord', es: 'Mide escaneos desde tu panel' },
    ],
    previewTag: { en: 'LocalBoost × WhatsApp', fr: 'LocalBoost × WhatsApp', es: 'LocalBoost × WhatsApp' },
    previewHeadline: { en: 'Scan to chat instantly', fr: 'Scannez pour discuter en direct', es: 'Escanea para chatear ahora' },
    previewSub: { en: 'Direct WhatsApp conversation + pre-filled text', fr: 'Discussion WhatsApp directe + message prérempli', es: 'Chat directo con mensaje listo' },
    sampleQrValue: 'https://wa.me/15125550148?text=Hello%20!',
  },
  {
    id: 'email',
    primary: true,
    dynamic: false,
    firestoreType: 'url',
    label: { en: 'Email', fr: 'Email', es: 'Email' },
    placeholder: 'contact@entreprise.fr',
    accentHex: '#2563EB',
    modalTitle: {
      en: 'Pre-filled Email QR code',
      fr: 'Code QR Email prérempli',
      es: 'Código QR para Email prellenado',
    },
    modalDesc: {
      en: 'Open the visitor’s email app automatically with your recipient address, subject line, and message body already filled in — ideal for quote requests and support.',
      fr: 'Ouvre automatiquement l’application mail du client avec votre adresse, l’objet et le message déjà prêts — idéal pour les demandes de devis ou le support.',
      es: 'Abre la app de correo del cliente con tu dirección, asunto y mensaje prellenados.',
    },
    highlights: [
      { en: 'Pre-filled recipient, subject & message body', fr: 'Destinataire, objet et message déjà renseignés', es: 'Asunto y mensaje predefinidos' },
      { en: 'Zero typos in your business email address', fr: 'Aucune erreur de saisie de votre adresse email', es: 'Evita errores al escribir tu email' },
      { en: 'Works offline natively on all smartphones', fr: 'Fonctionne nativement sur tous les smartphones', es: 'Compatible con cualquier móvil' },
    ],
    previewTag: { en: 'LocalBoost Email', fr: 'LocalBoost Email', es: 'LocalBoost Email' },
    previewHeadline: { en: 'Ready-to-send inquiry email', fr: 'Email prêt à envoyer', es: 'Correo listo para enviar' },
    previewSub: { en: 'To · Subject · Message pre-filled', fr: 'Destinataire · Objet · Message préremplis', es: 'Para · Asunto · Mensaje listos' },
    sampleQrValue: 'mailto:contact@localboost.app?subject=Demande',
  },
  {
    id: 'location',
    primary: true,
    dynamic: true,
    firestoreType: 'url',
    label: { en: 'Location', fr: 'Localisation', es: 'Ubicación' },
    placeholder: '30.267153, -97.743061',
    accentHex: '#16B8A6',
    modalTitle: {
      en: 'Guide customers straight to your door',
      fr: 'Guidez vos clients jusqu’à votre adresse',
      es: 'Guía a tus clientes directo a tu ubicación',
    },
    modalDesc: {
      en: 'Set your exact latitude and longitude (or use your current location) so visitors launch turn-by-turn GPS directions in Google Maps with a single scan.',
      fr: 'Définissez votre latitude et longitude exactes (ou utilisez votre position actuelle) pour lancer l’itinéraire GPS Google Maps en un seul scan.',
      es: 'Define tu latitud y longitud exactas para abrir indicaciones GPS en Google Maps en un escaneo.',
    },
    highlights: [
      { en: 'Exact GPS pin coordinates supported', fr: 'Coordonnées GPS précises (latitude / longitude)', es: 'Coordenadas GPS exactas' },
      { en: 'Editable anytime if you open a new branch', fr: 'Modifiable si vous changez de local ou d’entrée', es: 'Editable si cambias de dirección' },
      { en: 'Perfect for flyers, posters & event invites', fr: 'Idéal pour flyers, affiches et invitations', es: 'Ideal para folletos y eventos' },
    ],
    previewTag: { en: 'LocalBoost Maps', fr: 'LocalBoost Carte', es: 'LocalBoost Mapa' },
    previewHeadline: { en: 'Open GPS directions instantly', fr: 'Lancer l’itinéraire GPS', es: 'Abrir ruta GPS al instante' },
    previewSub: { en: 'Exact coordinates pinned on Google Maps', fr: 'Position exacte sur Google Maps', es: 'Pin exacto en Google Maps' },
    sampleQrValue: 'https://maps.google.com/?q=30.267153,-97.743061',
  },
  {
    id: 'url',
    primary: true,
    dynamic: true,
    firestoreType: 'url',
    label: { en: 'Custom Link', fr: 'Lien libre', es: 'Enlace' },
    placeholder: 'https://votre-site.fr',
    accentHex: '#14213D',
    modalTitle: {
      en: 'Dynamic URL QR code',
      fr: 'Code QR lien web dynamique',
      es: 'Código QR de enlace dinámico',
    },
    modalDesc: {
      en: 'Link any landing page, promotion, form, or PDF — and swap the destination URL anytime without changing your printed QR code.',
      fr: 'Pointez vers n’importe quelle page web, promotion, formulaire ou document — et modifiez le lien à tout moment sans réimprimer votre QR code.',
      es: 'Enlaza cualquier página web, promoción o formulario y actualiza la URL sin reimprimir.',
    },
    highlights: [
      { en: 'Editable destination URL after printing', fr: 'URL de destination modifiable après impression', es: 'URL editable tras imprimir' },
      { en: 'Pause or reactivate any code in one click', fr: 'Mise en pause ou réactivation en un clic', es: 'Pausa o reactiva en un clic' },
      { en: 'Live scan analytics per QR stand', fr: 'Suivi des scans en direct par support', es: 'Analítica por soporte' },
    ],
    previewTag: { en: 'LocalBoost Link', fr: 'LocalBoost Lien', es: 'LocalBoost Enlace' },
    previewHeadline: { en: 'Redirect anywhere in real time', fr: 'Redirection web en temps réel', es: 'Redirección en tiempo real' },
    previewSub: { en: 'Safe HTTPS dynamic redirect', fr: 'Redirection HTTPS sécurisée', es: 'Redirección HTTPS segura' },
    sampleQrValue: 'https://localboost.app',
  },
  {
    id: 'facebook',
    primary: false,
    dynamic: true,
    firestoreType: 'url',
    label: { en: 'Facebook', fr: 'Facebook', es: 'Facebook' },
    placeholder: 'https://facebook.com/yourpage',
    accentHex: '#1877F2',
    modalTitle: {
      en: 'Grow your Facebook page followers',
      fr: 'Développez votre page Facebook',
      es: 'Haz crecer tu página de Facebook',
    },
    modalDesc: {
      en: 'Bring walk-in customers straight to your Facebook page to follow updates, events, and community offers in one scan.',
      fr: 'Envoyez vos visiteurs directement sur votre page Facebook pour suivre vos actualités, événements et offres locales en un scan.',
      es: 'Lleva clientes directo a tu página de Facebook para seguir novedades y ofertas.',
    },
    highlights: [
      { en: 'One-scan follow from counter or bag', fr: 'Abonnement en un scan depuis le comptoir', es: 'Sigue tu página en un escaneo' },
      { en: 'Update page link anytime without reprinting', fr: 'Lien modifiable sans réimprimer vos supports', es: 'Enlace editable sin reimprimir' },
      { en: 'Track scan performance in LocalBoost', fr: 'Suivez les scans dans votre espace LocalBoost', es: 'Mide escaneos en LocalBoost' },
    ],
    previewTag: { en: 'LocalBoost Social', fr: 'LocalBoost Réseaux', es: 'LocalBoost Social' },
    previewHeadline: { en: 'Follow us on Facebook', fr: 'Rejoignez-nous sur Facebook', es: 'Síguenos en Facebook' },
    previewSub: { en: 'Direct link to your business page', fr: 'Accès direct à votre page entreprise', es: 'Acceso directo a tu página' },
    sampleQrValue: 'https://facebook.com/localboost',
  },
  {
    id: 'instagram',
    primary: false,
    dynamic: true,
    firestoreType: 'url',
    label: { en: 'Instagram', fr: 'Instagram', es: 'Instagram' },
    placeholder: 'https://instagram.com/yourhandle',
    accentHex: '#E1306C',
    modalTitle: {
      en: 'Turn visitors into Instagram followers',
      fr: 'Transformez vos visiteurs en abonnés Instagram',
      es: 'Convierte visitas en seguidores de Instagram',
    },
    modalDesc: {
      en: 'Display a branded Instagram QR code beside your mirror, checkout, or table so happy guests follow and tag your business instantly.',
      fr: 'Placez un QR Instagram aux couleurs de votre enseigne près du miroir, de la caisse ou sur vos tables pour multiplier abonnés et mentions.',
      es: 'Muestra tu QR de Instagram en el mostrador o mesa para ganar seguidores y menciones.',
    },
    highlights: [
      { en: 'Custom HEX color & center brand logo', fr: 'Couleur HEX et logo central personnalisés', es: 'Color HEX y logo central' },
      { en: 'Works directly with mobile Instagram app', fr: 'Ouvre directement votre profil Instagram', es: 'Abre tu perfil en la app' },
      { en: 'Dynamic redirect with live scan counter', fr: 'Redirection dynamique avec compteur de scans', es: 'Conteo de escaneos en vivo' },
    ],
    previewTag: { en: 'LocalBoost Social', fr: 'LocalBoost Réseaux', es: 'LocalBoost Social' },
    previewHeadline: { en: 'Follow & tag us on Instagram', fr: 'Suivez-nous sur Instagram', es: 'Síguenos en Instagram' },
    previewSub: { en: 'Branded QR with your logo inside', fr: 'QR personnalisé avec votre logo', es: 'QR con tu logo' },
    sampleQrValue: 'https://instagram.com/localboost',
  },
  {
    id: 'youtube',
    primary: false,
    dynamic: true,
    firestoreType: 'url',
    label: { en: 'YouTube', fr: 'YouTube', es: 'YouTube' },
    placeholder: 'https://youtube.com/@yourchannel',
    accentHex: '#DC2626',
    modalTitle: {
      en: 'Link packaging & flyers to your YouTube videos',
      fr: 'Reliez vos supports à vos vidéos YouTube',
      es: 'Conecta tus soportes con tus videos de YouTube',
    },
    modalDesc: {
      en: 'Direct customers to product demos, tutorials, or your YouTube channel in a single scan and update the featured video anytime.',
      fr: 'Envoyez vos clients vers une démonstration, un tutoriel ou votre chaîne YouTube et changez de vidéo mise en avant à tout moment.',
      es: 'Dirige clientes a demostraciones o tu canal de YouTube y cambia el video cuando quieras.',
    },
    highlights: [
      { en: 'Swap video link per campaign or season', fr: 'Changez de vidéo selon vos campagnes', es: 'Cambia el video por campaña' },
      { en: 'Ideal for printed guides & counter cards', fr: 'Idéal pour notices, flyers et comptoirs', es: 'Ideal para folletos y guías' },
      { en: 'Real-time scan counter included', fr: 'Compteur de scans en direct inclus', es: 'Conteo de escaneos incluido' },
    ],
    previewTag: { en: 'LocalBoost Video', fr: 'LocalBoost Vidéo', es: 'LocalBoost Video' },
    previewHeadline: { en: 'Watch on YouTube', fr: 'Voir la vidéo sur YouTube', es: 'Ver en YouTube' },
    previewSub: { en: 'Swap featured video without reprinting', fr: 'Vidéo interchangeable sans réimprimer', es: 'Video editable sin reimprimir' },
    sampleQrValue: 'https://youtube.com/@localboost',
  },
  {
    id: 'tiktok',
    primary: false,
    dynamic: true,
    firestoreType: 'url',
    label: { en: 'TikTok', fr: 'TikTok', es: 'TikTok' },
    placeholder: 'https://tiktok.com/@yourhandle',
    accentHex: '#0F172A',
    modalTitle: {
      en: 'Boost your TikTok profile from in-store traffic',
      fr: 'Boostez votre compte TikTok depuis votre boutique',
      es: 'Impulsa tu perfil de TikTok desde tu local',
    },
    modalDesc: {
      en: 'Give guests an effortless way to watch your behind-the-scenes clips and follow your TikTok account right from your shop.',
      fr: 'Invitez vos clients à découvrir vos coulisses et à s’abonner à votre compte TikTok directement depuis votre point de vente.',
      es: 'Invita a tus clientes a seguir tus videos de TikTok directamente desde tu establecimiento.',
    },
    highlights: [
      { en: 'Direct launch to your TikTok profile', fr: 'Ouverture directe de votre profil TikTok', es: 'Acceso directo a tu perfil' },
      { en: 'High-contrast PNG & vector SVG exports', fr: 'Exports PNG et SVG haute netteté', es: 'Descargas PNG y SVG nítidas' },
      { en: 'Editable link & live scan counts', fr: 'Lien dynamique et compteur de scans', es: 'Enlace editable y estadísticas' },
    ],
    previewTag: { en: 'LocalBoost Social', fr: 'LocalBoost Réseaux', es: 'LocalBoost Social' },
    previewHeadline: { en: 'Follow us on TikTok', fr: 'Retrouvez-nous sur TikTok', es: 'Síguenos en TikTok' },
    previewSub: { en: 'Instant scan-to-follow experience', fr: 'Abonnement immédiat en un scan', es: 'Sigue en un escaneo' },
    sampleQrValue: 'https://tiktok.com/@localboost',
  },
  {
    id: 'x',
    primary: false,
    dynamic: true,
    firestoreType: 'url',
    label: { en: 'X (Twitter)', fr: 'X (Twitter)', es: 'X (Twitter)' },
    placeholder: 'https://x.com/yourhandle',
    accentHex: '#1E293B',
    modalTitle: {
      en: 'Share your X profile & live updates',
      fr: 'Partagez votre profil X et vos actualités',
      es: 'Comparte tu perfil de X y novedades',
    },
    modalDesc: {
      en: 'Let event attendees and customers follow announcements, hours updates, and news on X with a single scan.',
      fr: 'Permettez à vos clients et participants de suivre vos annonces, horaires et actualités sur X en un seul scan.',
      es: 'Permite seguir tus anuncios y novedades en X con un solo escaneo.',
    },
    highlights: [
      { en: 'Clean monochrome or brand-colored QR', fr: 'Style sobre ou aux couleurs de votre marque', es: 'Estilo minimalista o de marca' },
      { en: 'Switch profile or pinned post anytime', fr: 'Changez de profil ou publication à tout moment', es: 'Edita el enlace cuando quieras' },
      { en: 'Track scan volume per event or stand', fr: 'Suivez les scans par événement ou support', es: 'Mide escaneos por evento' },
    ],
    previewTag: { en: 'LocalBoost Social', fr: 'LocalBoost Réseaux', es: 'LocalBoost Social' },
    previewHeadline: { en: 'Follow our updates on X', fr: 'Suivez nos actualités sur X', es: 'Síguenos en X' },
    previewSub: { en: 'Live announcements in one scan', fr: 'Annonces en direct en un scan', es: 'Anuncios al instante' },
    sampleQrValue: 'https://x.com/localboost',
  },
  {
    id: 'pinterest',
    primary: false,
    dynamic: true,
    firestoreType: 'url',
    label: { en: 'Pinterest', fr: 'Pinterest', es: 'Pinterest' },
    placeholder: 'https://pinterest.com/yourhandle',
    accentHex: '#E60023',
    modalTitle: {
      en: 'Showcase your inspiration boards on Pinterest',
      fr: 'Partagez vos tableaux d’inspiration Pinterest',
      es: 'Comparte tus tableros de Pinterest',
    },
    modalDesc: {
      en: 'Ideal for salons, decorators, florists, and boutiques: let clients browse curated looks and ideas directly from your showroom.',
      fr: 'Idéal pour salons, décorateurs, fleuristes et boutiques : laissez vos clients parcourir vos réalisations et idées depuis votre vitrine.',
      es: 'Ideal para salones, tiendas y estudios: muestra tus colecciones e ideas en un escaneo.',
    },
    highlights: [
      { en: 'Direct link to profile or lookbook board', fr: 'Lien vers votre profil ou tableau lookbook', es: 'Enlace directo a tu tablero' },
      { en: 'Embed your center logo cleanly', fr: 'Intégrez votre logo au centre du QR code', es: 'Agrega tu logo al centro' },
      { en: 'Dynamic link editable anytime', fr: 'Lien dynamique modifiable à tout moment', es: 'Enlace dinámico editable' },
    ],
    previewTag: { en: 'LocalBoost Social', fr: 'LocalBoost Réseaux', es: 'LocalBoost Social' },
    previewHeadline: { en: 'Browse our Pinterest boards', fr: 'Découvrez nos inspirations', es: 'Explora nuestras ideas' },
    previewSub: { en: 'Showroom lookbook in one scan', fr: 'Catalogue visuel en un scan', es: 'Catálogo visual al instante' },
    sampleQrValue: 'https://pinterest.com/localboost',
  },
  {
    id: 'sms',
    primary: false,
    dynamic: false,
    firestoreType: 'url',
    label: { en: 'SMS', fr: 'SMS', es: 'SMS' },
    placeholder: '+1 (512) 555-0148',
    accentHex: '#0E7A6E',
    modalTitle: {
      en: 'One-scan SMS text message QR code',
      fr: 'Code QR SMS prérempli en un scan',
      es: 'Código QR para SMS instantáneo',
    },
    modalDesc: {
      en: 'Open the visitor’s native SMS app with your business number and message pre-typed — works even without mobile data.',
      fr: 'Ouvre l’application SMS du téléphone avec votre numéro et un message prérempli — fonctionne même sans connexion internet mobile.',
      es: 'Abre la app de SMS del usuario con tu número y mensaje listos sin necesidad de internet.',
    },
    highlights: [
      { en: 'Works offline without mobile data', fr: 'Fonctionne même sans connexion data', es: 'Funciona sin datos móviles' },
      { en: 'Pre-filled appointment or callback request', fr: 'Demande de rappel ou RDV préremplie', es: 'Solicitud preescrita' },
      { en: 'Export in print-ready PNG / SVG', fr: 'Exports prêts à imprimer PNG / SVG', es: 'Descargas PNG / SVG' },
    ],
    previewTag: { en: 'LocalBoost SMS', fr: 'LocalBoost SMS', es: 'LocalBoost SMS' },
    previewHeadline: { en: 'Send a quick text message', fr: 'Envoyez un SMS en un scan', es: 'Envía un SMS rápido' },
    previewSub: { en: 'Native SMS app · Works offline', fr: 'App SMS native · Fonctionne hors ligne', es: 'App SMS nativa' },
    sampleQrValue: 'sms:+15125550148?body=Hello',
  },
  {
    id: 'text',
    primary: false,
    dynamic: false,
    firestoreType: 'url',
    label: { en: 'Text', fr: 'Texte', es: 'Texto' },
    placeholder: 'Message à afficher...',
    accentHex: '#475569',
    modalTitle: {
      en: 'Display any short text or coupon offline',
      fr: 'Affichez un texte ou code promo hors ligne',
      es: 'Muestra cualquier texto o cupón sin conexión',
    },
    modalDesc: {
      en: 'Encode welcome notes, promo codes, product care instructions, or short announcements directly inside the QR code.',
      fr: 'Intégrez un mot d’accueil, un code promo, une consigne d’entretien ou une information courte directement dans le QR code.',
      es: 'Guarda mensajes de bienvenida, cupones o instrucciones directamente dentro del QR.',
    },
    highlights: [
      { en: 'Instant display with zero internet needed', fr: 'Lecture immédiate sans connexion internet', es: 'Lectura sin internet' },
      { en: 'Great for promo codes & packaging notes', fr: 'Parfait pour codes promo et emballages', es: 'Ideal para cupones' },
      { en: 'Custom color & center logo supported', fr: 'Couleur personnalisée et logo central inclus', es: 'Color y logo personalizables' },
    ],
    previewTag: { en: 'LocalBoost Note', fr: 'LocalBoost Texte', es: 'LocalBoost Texto' },
    previewHeadline: { en: 'Offline note or promo code', fr: 'Message ou code promo direct', es: 'Nota o cupón directo' },
    previewSub: { en: 'Readable directly by any camera', fr: 'Lisible par toute caméra smartphone', es: 'Legible por cualquier cámara' },
    sampleQrValue: 'Code promo LocalBoost : BIENVENUE10',
  },
  {
    id: 'wifi',
    primary: false,
    dynamic: false,
    firestoreType: 'wifi',
    label: { en: 'Wi-Fi', fr: 'Wi-Fi', es: 'Wi-Fi' },
    placeholder: 'WIFI:T:WPA;S:ClientGuest;P:Welcome2026;;',
    accentHex: '#0284C7',
    modalTitle: {
      en: 'Let guests join your Wi-Fi in one scan',
      fr: 'Connectez vos clients au Wi-Fi en un scan',
      es: 'Conecta clientes a tu Wi-Fi en un escaneo',
    },
    modalDesc: {
      en: 'Share your guest Wi-Fi network without spelling long passwords at the counter. Guests scan and connect automatically.',
      fr: 'Partagez votre Wi-Fi invité sans épeler un mot de passe au comptoir : vos clients scannent et se connectent automatiquement.',
      es: 'Comparte tu Wi-Fi de invitados sin dictar contraseñas: escanean y se conectan solos.',
    },
    highlights: [
      { en: 'Automatic WPA / WEP / open network setup', fr: 'Compatible WPA, WEP et réseau ouvert', es: 'Compatible WPA / WEP / abierto' },
      { en: 'No typing passwords — works offline', fr: 'Aucun mot de passe à saisir — hors ligne', es: 'Sin escribir contraseña' },
      { en: 'Print cleanly for tables & waiting rooms', fr: 'Parfait pour tables et salles d’attente', es: 'Ideal para mesas y salas' },
    ],
    previewTag: { en: 'LocalBoost Wi-Fi', fr: 'LocalBoost Wi-Fi', es: 'LocalBoost Wi-Fi' },
    previewHeadline: { en: 'Scan to join Guest Wi-Fi', fr: 'Scannez pour vous connecter', es: 'Escanea para conectarte' },
    previewSub: { en: 'Automatic network sign-in · iOS & Android', fr: 'Connexion automatique · iOS & Android', es: 'Conexión automática' },
    sampleQrValue: 'WIFI:T:WPA;S:ClientGuest;P:Welcome2026;;',
  },
];

export function getQrServiceType(id: QrServiceTypeId): QrServiceTypeDef {
  return QR_SERVICE_TYPES.find((item) => item.id === id) || QR_SERVICE_TYPES[0];
}
