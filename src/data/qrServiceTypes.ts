import type { LocalizedText } from '../types/site';

export type FirestoreQrType =
  | 'url'
  | 'review'
  | 'menu'
  | 'booking'
  | 'vcard'
  | 'wifi'
  | 'whatsapp'
  | 'email'
  | 'sms'
  | 'location'
  | 'text';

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

export interface QrServiceTypeDef {
  id: QrServiceTypeId;
  firestoreType: FirestoreQrType;
  primary: boolean;
  dynamic: boolean;
  accentHex: string;
  label: LocalizedText;
  placeholder: string;
  sampleQrValue: string;
  previewTag: LocalizedText;
  modalTitle: LocalizedText;
  modalDesc: LocalizedText;
  previewHeadline: LocalizedText;
  previewSub: LocalizedText;
  highlights: LocalizedText[];
}

export const QR_SERVICE_TYPES: QrServiceTypeDef[] = [
  {
    id: 'review',
    firestoreType: 'review',
    primary: true,
    dynamic: true,
    accentHex: '#0E7A6E',
    label: { en: 'Google Review', fr: 'Avis Google', es: 'Reseña Google' },
    placeholder: 'https://g.page/r/your-business/review',
    sampleQrValue: 'https://g.page/r/localboost-demo/review',
    previewTag: { en: 'Dynamic QR · Reviews', fr: 'QR dynamique · Avis', es: 'QR dinámico · Reseñas' },
    modalTitle: { en: 'Collect more 5-star Google reviews', fr: 'Récoltez plus d’avis Google 5 étoiles', es: 'Consigue más reseñas 5 estrellas' },
    modalDesc: {
      en: 'Place a branded QR stand at checkout or on invoices so happy customers reach your Google review box in one scan.',
      fr: 'Placez un chevalet QR sur votre comptoir ou vos factures pour ouvrir directement votre fiche d’avis Google.',
      es: 'Coloca un QR en mostrador o facturas para abrir directamente tu formulario de reseñas de Google.',
    },
    previewHeadline: { en: 'Leave us a quick review', fr: 'Laissez-nous un avis rapide', es: 'Déjanos tu reseña rápida' },
    previewSub: { en: 'Takes less than 20 seconds on Google', fr: 'En moins de 20 secondes sur Google', es: 'Menos de 20 segundos en Google' },
    highlights: [
      { en: 'Editable destination link anytime', fr: 'Lien de destination modifiable sans réimpression', es: 'Enlace editable sin reimprimir' },
      { en: 'HD PNG and SVG print downloads', fr: 'Export HD PNG et SVG prêt à imprimer', es: 'Descargas HD en PNG y SVG' },
    ],
  },
  {
    id: 'booking',
    firestoreType: 'booking',
    primary: true,
    dynamic: true,
    accentHex: '#3B6BFF',
    label: { en: 'Booking', fr: 'Rendez-vous', es: 'Reservas' },
    placeholder: 'https://localboost.app/book/your-business',
    sampleQrValue: 'https://localboost.app/book/demo',
    previewTag: { en: 'Dynamic QR · Bookings', fr: 'QR dynamique · RDV', es: 'QR dinámico · Citas' },
    modalTitle: { en: 'Turn walk-ins into booked appointments', fr: 'Transformez vos visites en rendez-vous', es: 'Convierte visitas en citas' },
    modalDesc: {
      en: 'Let visitors reserve their next time slot directly from window decals, flyers, or business cards.',
      fr: 'Permettez à vos clients de réserver en un scan depuis vos vitrines, flyers ou cartes.',
      es: 'Permite reservar citas al instante desde escaparates, folletos o tarjetas.',
    },
    previewHeadline: { en: 'Book your next visit', fr: 'Réservez votre prochain créneau', es: 'Reserva tu próxima cita' },
    previewSub: { en: 'Instant online scheduling', fr: 'Prise de rendez-vous immédiate', es: 'Reserva online al instante' },
    highlights: [
      { en: 'Works with any booking URL', fr: 'Compatible avec tout lien de réservation', es: 'Compatible con cualquier agenda' },
      { en: 'Update links without reprinting', fr: 'Modifiez le lien sans réimprimer', es: 'Actualiza el enlace sin reimprimir' },
    ],
  },
  {
    id: 'menu',
    firestoreType: 'menu',
    primary: true,
    dynamic: true,
    accentHex: '#B45309',
    label: { en: 'Menu', fr: 'Menu / Carte', es: 'Menú' },
    placeholder: 'https://localboost.app/menu/your-business',
    sampleQrValue: 'https://localboost.app/menu/demo',
    previewTag: { en: 'Dynamic QR · Menu', fr: 'QR dynamique · Menu', es: 'QR dinámico · Menú' },
    modalTitle: { en: 'Keep menus and price lists always current', fr: 'Gardez vos menus et tarifs toujours à jour', es: 'Mantén menús y precios al día' },
    modalDesc: {
      en: 'Swap seasonal PDFs, daily specials, or service menus without replacing table stands.',
      fr: 'Changez vos cartes PDF, suggestions ou tarifs sans jamais remplacer vos chevalets.',
      es: 'Actualiza cartas PDF o menús del día sin reimprimir soportes.',
    },
    previewHeadline: { en: 'View our live menu', fr: 'Découvrez notre carte du jour', es: 'Ver nuestro menú actual' },
    previewSub: { en: 'Always up to date on your phone', fr: 'Toujours à jour sur mobile', es: 'Siempre actualizado en el móvil' },
    highlights: [
      { en: 'Zero reprinting cost for price changes', fr: 'Zéro frais de réimpression', es: 'Sin costes de reimpresión' },
      { en: 'Clean print-ready contrast', fr: 'Contraste net pour l’impression', es: 'Alto contraste para impresión' },
    ],
  },
  {
    id: 'vcard',
    firestoreType: 'vcard',
    primary: true,
    dynamic: false,
    accentHex: '#14213D',
    label: { en: 'vCard', fr: 'vCard', es: 'vCard' },
    placeholder: 'BEGIN:VCARD\nVERSION:3.0\nFN:Your Name\nEND:VCARD',
    sampleQrValue: 'https://localboost.app/vcard/demo',
    previewTag: { en: 'Contact QR · vCard', fr: 'QR contact · vCard', es: 'QR contacto · vCard' },
    modalTitle: { en: 'One-tap contact saving', fr: 'Enregistrement contact en un geste', es: 'Guarda contactos en un toque' },
    modalDesc: {
      en: 'Share phone, email, address, and website cleanly offline in standard vCard format.',
      fr: 'Partagez téléphone, e-mail, adresse et site au format vCard standard.',
      es: 'Comparte teléfono, email, dirección y web en formato vCard estándar.',
    },
    previewHeadline: { en: 'Save my contact card', fr: 'Ajouter ma fiche contact', es: 'Guardar mi contacto' },
    previewSub: { en: 'Works on iPhone & Android', fr: 'Compatible iPhone & Android', es: 'Funciona en iPhone y Android' },
    highlights: [
      { en: 'No app installation required', fr: 'Aucune application requise', es: 'No requiere instalar apps' },
      { en: 'Direct offline contact import', fr: 'Ajout direct même hors ligne', es: 'Importación directa sin conexión' },
    ],
  },
  {
    id: 'whatsapp',
    firestoreType: 'whatsapp',
    primary: true,
    dynamic: true,
    accentHex: '#15803D',
    label: { en: 'WhatsApp', fr: 'WhatsApp', es: 'WhatsApp' },
    placeholder: 'https://wa.me/15125550148',
    sampleQrValue: 'https://wa.me/15125550148',
    previewTag: { en: 'Dynamic QR · WhatsApp', fr: 'QR dynamique · WhatsApp', es: 'QR dinámico · WhatsApp' },
    modalTitle: { en: 'Start a WhatsApp chat instantly', fr: 'Ouvrez une conversation WhatsApp', es: 'Inicia un chat de WhatsApp' },
    modalDesc: {
      en: 'Let local leads message your business directly with one scan from flyers, trucks, or signage.',
      fr: 'Permettez à vos clients de vous écrire sur WhatsApp en un seul scan.',
      es: 'Permite que los clientes te escriban por WhatsApp en un solo escaneo.',
    },
    previewHeadline: { en: 'Message us on WhatsApp', fr: 'Écrivez-nous sur WhatsApp', es: 'Escríbenos por WhatsApp' },
    previewSub: { en: 'Fast replies for quotes & questions', fr: 'Réponse rapide devis & infos', es: 'Respuestas rápidas para presupuestos' },
    highlights: [
      { en: 'Pre-filled message supported', fr: 'Message pré-rempli possible', es: 'Admite mensaje predefinido' },
      { en: 'Ideal for vehicles & print flyers', fr: 'Idéal sur véhicules et flyers', es: 'Ideal para vehículos y folletos' },
    ],
  },
  {
    id: 'location',
    firestoreType: 'location',
    primary: true,
    dynamic: true,
    accentHex: '#0F766E',
    label: { en: 'Location', fr: 'Localisation', es: 'Ubicación' },
    placeholder: 'https://maps.google.com/?q=30.267153,-97.743061',
    sampleQrValue: 'https://maps.google.com/?q=30.267153,-97.743061',
    previewTag: { en: 'Dynamic QR · Maps', fr: 'QR dynamique · Maps', es: 'QR dinámico · Maps' },
    modalTitle: { en: 'Open directions in Google Maps', fr: 'Ouvrir l’itinéraire Google Maps', es: 'Abrir ruta en Google Maps' },
    modalDesc: {
      en: 'Guide customers straight to your storefront or event entrance with a direct Maps pin.',
      fr: 'Guidez vos clients jusqu’à votre établissement avec un lien Maps direct.',
      es: 'Guía a los clientes directamente hasta tu local con un pin de Maps.',
    },
    previewHeadline: { en: 'Get directions', fr: 'Itinéraire direct', es: 'Cómo llegar' },
    previewSub: { en: 'Opens Google Maps instantly', fr: 'Ouvre Google Maps immédiatement', es: 'Abre Google Maps al instante' },
    highlights: [
      { en: 'GPS coordinates or Maps URL', fr: 'Coordonnées GPS ou lien Maps', es: 'Coordenadas GPS o URL Maps' },
    ],
  },
  {
    id: 'url',
    firestoreType: 'url',
    primary: true,
    dynamic: true,
    accentHex: '#1E293B',
    label: { en: 'Website URL', fr: 'Site Web', es: 'Sitio Web' },
    placeholder: 'https://your-business.com',
    sampleQrValue: 'https://localboost.app',
    previewTag: { en: 'Dynamic QR · Link', fr: 'QR dynamique · Lien', es: 'QR dinámico · Enlace' },
    modalTitle: { en: 'Link any webpage with editable routing', fr: 'Redirigez vers n’importe quelle page', es: 'Enlaza cualquier página editable' },
    modalDesc: {
      en: 'Point printed QR codes to promos, landing pages, or quotes — and change the target URL anytime.',
      fr: 'Pointez vos supports imprimés vers une offre ou page devis et modifiez l’URL librement.',
      es: 'Apunta tus QR impresos a promociones o formularios y cambia la URL cuando quieras.',
    },
    previewHeadline: { en: 'Visit our website', fr: 'Visitez notre site web', es: 'Visita nuestra web' },
    previewSub: { en: 'Editable anytime in your studio', fr: 'Modifiable à tout moment', es: 'Editable en cualquier momento' },
    highlights: [
      { en: 'Update URLs without reprinting', fr: 'Changez la cible sans réimprimer', es: 'Cambia el destino sin reimprimir' },
    ],
  },
  {
    id: 'wifi',
    firestoreType: 'wifi',
    primary: true,
    dynamic: false,
    accentHex: '#0E7A6E',
    label: { en: 'Guest Wi-Fi', fr: 'Wi-Fi client', es: 'Wi-Fi' },
    placeholder: 'WIFI:T:WPA;S:ClientGuest;P:Welcome2026;;',
    sampleQrValue: 'WIFI:T:WPA;S:LocalBoostGuest;P:Welcome2026;;',
    previewTag: { en: 'Direct QR · Wi-Fi', fr: 'QR direct · Wi-Fi', es: 'QR directo · Wi-Fi' },
    modalTitle: { en: 'Instant guest Wi-Fi connection', fr: 'Connexion Wi-Fi client instantanée', es: 'Conexión Wi-Fi instantánea' },
    modalDesc: {
      en: 'Let guests join your Wi-Fi with zero password typing.',
      fr: 'Connectez vos visiteurs au Wi-Fi sans saisir de mot de passe.',
      es: 'Permite conectarse al Wi-Fi sin escribir la contraseña.',
    },
    previewHeadline: { en: 'Scan to join Wi-Fi', fr: 'Scannez pour le Wi-Fi', es: 'Escanea para Wi-Fi' },
    previewSub: { en: 'Works offline in one tap', fr: 'Connexion hors ligne en 1 geste', es: 'Funciona sin conexión' },
    highlights: [
      { en: 'WPA/WPA2 secure format', fr: 'Format WPA/WPA2 standard', es: 'Formato estándar WPA/WPA2' },
    ],
  },
  {
    id: 'email',
    firestoreType: 'email',
    primary: false,
    dynamic: false,
    accentHex: '#3B6BFF',
    label: { en: 'Email', fr: 'E-mail', es: 'Correo' },
    placeholder: 'mailto:hello@your-business.com',
    sampleQrValue: 'mailto:hello@localboost.app',
    previewTag: { en: 'Direct QR · Email', fr: 'QR direct · E-mail', es: 'QR directo · Email' },
    modalTitle: { en: 'Open a pre-addressed email', fr: 'Ouvrir un e-mail pré-rempli', es: 'Abrir email predefinido' },
    modalDesc: {
      en: 'Make contacting your team by email effortless on printed brochures.',
      fr: 'Facilitez la prise de contact par e-mail depuis vos supports papier.',
      es: 'Facilita el contacto por correo desde tus folletos.',
    },
    previewHeadline: { en: 'Send us an email', fr: 'Envoyez-nous un e-mail', es: 'Envíanos un correo' },
    previewSub: { en: 'Opens your default mail app', fr: 'Ouvre votre messagerie', es: 'Abre tu app de correo' },
    highlights: [{ en: 'Zero typing errors', fr: 'Zéro erreur d’adresse', es: 'Sin errores al escribir' }],
  },
  {
    id: 'sms',
    firestoreType: 'sms',
    primary: false,
    dynamic: false,
    accentHex: '#0E7A6E',
    label: { en: 'SMS', fr: 'SMS', es: 'SMS' },
    placeholder: 'sms:+15125550148',
    sampleQrValue: 'sms:+15125550148',
    previewTag: { en: 'Direct QR · SMS', fr: 'QR direct · SMS', es: 'QR directo · SMS' },
    modalTitle: { en: 'Trigger an instant text message', fr: 'Envoyer un SMS en un scan', es: 'Enviar un SMS al instante' },
    modalDesc: {
      en: 'Ideal for quick quote requests and after-hours inquiries.',
      fr: 'Idéal pour les demandes de devis rapides.',
      es: 'Ideal para solicitudes rápidas de presupuesto.',
    },
    previewHeadline: { en: 'Text us now', fr: 'Envoyez un SMS', es: 'Envíanos un SMS' },
    previewSub: { en: 'Direct mobile messaging', fr: 'Messagerie mobile directe', es: 'Mensaje móvil directo' },
    highlights: [{ en: 'Works on every phone', fr: 'Compatible tout téléphone', es: 'Compatible con cualquier móvil' }],
  },
  {
    id: 'text',
    firestoreType: 'text',
    primary: false,
    dynamic: false,
    accentHex: '#475569',
    label: { en: 'Plain Text', fr: 'Texte', es: 'Texto' },
    placeholder: 'Welcome message or promo code',
    sampleQrValue: 'LOCALBOOST-WELCOME',
    previewTag: { en: 'Direct QR · Text', fr: 'QR direct · Texte', es: 'QR directo · Texto' },
    modalTitle: { en: 'Display offline text or coupon codes', fr: 'Afficher un texte ou code promo', es: 'Mostrar texto o cupón offline' },
    modalDesc: {
      en: 'Share short instructions, discount codes, or signage notes without requiring internet.',
      fr: 'Partagez un code promo ou une consigne sans connexion internet.',
      es: 'Comparte instrucciones o códigos descuento sin conexión.',
    },
    previewHeadline: { en: 'Read message', fr: 'Lire le message', es: 'Leer mensaje' },
    previewSub: { en: 'Instant offline display', fr: 'Affichage hors ligne immédiat', es: 'Lectura sin conexión' },
    highlights: [{ en: 'Always accessible offline', fr: 'Accessible même sans réseau', es: 'Disponible sin internet' }],
  },
  {
    id: 'facebook',
    firestoreType: 'url',
    primary: false,
    dynamic: true,
    accentHex: '#1877F2',
    label: { en: 'Facebook', fr: 'Facebook', es: 'Facebook' },
    placeholder: 'https://facebook.com/your-business',
    sampleQrValue: 'https://facebook.com/localboost',
    previewTag: { en: 'Dynamic QR · Social', fr: 'QR dynamique · Social', es: 'QR dinámico · Social' },
    modalTitle: { en: 'Grow your Facebook community', fr: 'Développez votre page Facebook', es: 'Haz crecer tu página de Facebook' },
    modalDesc: { en: 'Send visitors straight to your Facebook page.', fr: 'Redirigez directement vers votre page Facebook.', es: 'Dirige visitantes a tu página de Facebook.' },
    previewHeadline: { en: 'Follow us on Facebook', fr: 'Suivez-nous sur Facebook', es: 'Síguenos en Facebook' },
    previewSub: { en: 'One-scan social follow', fr: 'Abonnement en un scan', es: 'Síguenos en un escaneo' },
    highlights: [{ en: 'Editable URL anytime', fr: 'Lien modifiable librement', es: 'URL editable' }],
  },
  {
    id: 'instagram',
    firestoreType: 'url',
    primary: false,
    dynamic: true,
    accentHex: '#E1306C',
    label: { en: 'Instagram', fr: 'Instagram', es: 'Instagram' },
    placeholder: 'https://instagram.com/your-business',
    sampleQrValue: 'https://instagram.com/localboost',
    previewTag: { en: 'Dynamic QR · Social', fr: 'QR dynamique · Social', es: 'QR dinámico · Social' },
    modalTitle: { en: 'Turn foot traffic into Instagram followers', fr: 'Convertissez vos visiteurs en abonnés Instagram', es: 'Convierte visitas en seguidores de Instagram' },
    modalDesc: { en: 'Place on mirrors, menus, or packaging.', fr: 'Idéal sur miroirs, menus ou emballages.', es: 'Ideal en espejos, menús o envases.' },
    previewHeadline: { en: 'Follow us on Instagram', fr: 'Suivez-nous sur Instagram', es: 'Síguenos en Instagram' },
    previewSub: { en: 'Share your latest work', fr: 'Montrez vos réalisations', es: 'Comparte tus trabajos' },
    highlights: [{ en: 'Editable URL anytime', fr: 'Lien modifiable librement', es: 'URL editable' }],
  },
  {
    id: 'youtube',
    firestoreType: 'url',
    primary: false,
    dynamic: true,
    accentHex: '#DC2626',
    label: { en: 'YouTube', fr: 'YouTube', es: 'YouTube' },
    placeholder: 'https://youtube.com/@your-business',
    sampleQrValue: 'https://youtube.com/@localboost',
    previewTag: { en: 'Dynamic QR · Video', fr: 'QR dynamique · Vidéo', es: 'QR dinámico · Vídeo' },
    modalTitle: { en: 'Share video demos or tutorials', fr: 'Partagez vos vidéos ou démos', es: 'Comparte vídeos o demos' },
    modalDesc: { en: 'Link directly to your YouTube channel or video.', fr: 'Pointez vers votre chaîne ou vidéo YouTube.', es: 'Enlaza tu canal o vídeo de YouTube.' },
    previewHeadline: { en: 'Watch on YouTube', fr: 'Voir sur YouTube', es: 'Ver en YouTube' },
    previewSub: { en: 'Instant video showcase', fr: 'Présentation vidéo directe', es: 'Vídeo al instante' },
    highlights: [{ en: 'Editable URL anytime', fr: 'Lien modifiable librement', es: 'URL editable' }],
  },
  {
    id: 'tiktok',
    firestoreType: 'url',
    primary: false,
    dynamic: true,
    accentHex: '#0F172A',
    label: { en: 'TikTok', fr: 'TikTok', es: 'TikTok' },
    placeholder: 'https://tiktok.com/@your-business',
    sampleQrValue: 'https://tiktok.com/@localboost',
    previewTag: { en: 'Dynamic QR · Social', fr: 'QR dynamique · Social', es: 'QR dinámico · Social' },
    modalTitle: { en: 'Send visitors to your TikTok', fr: 'Envoyez vers votre compte TikTok', es: 'Lleva visitas a tu TikTok' },
    modalDesc: { en: 'Boost short-form video views locally.', fr: 'Boostez la portée de vos vidéos courtes.', es: 'Impulsa tus vídeos cortos locales.' },
    previewHeadline: { en: 'Follow on TikTok', fr: 'Suivre sur TikTok', es: 'Síguenos en TikTok' },
    previewSub: { en: 'Quick mobile redirect', fr: 'Ouverture mobile rapide', es: 'Redirección rápida' },
    highlights: [{ en: 'Editable URL anytime', fr: 'Lien modifiable librement', es: 'URL editable' }],
  },
  {
    id: 'x',
    firestoreType: 'url',
    primary: false,
    dynamic: true,
    accentHex: '#111827',
    label: { en: 'X / Twitter', fr: 'X / Twitter', es: 'X / Twitter' },
    placeholder: 'https://x.com/your-business',
    sampleQrValue: 'https://x.com/localboost',
    previewTag: { en: 'Dynamic QR · Social', fr: 'QR dynamique · Social', es: 'QR dinámico · Social' },
    modalTitle: { en: 'Share live updates on X', fr: 'Partagez vos actualités sur X', es: 'Comparte novedades en X' },
    modalDesc: { en: 'Connect print materials to your X profile.', fr: 'Reliez vos supports papier à votre profil X.', es: 'Conecta tus impresos con tu perfil X.' },
    previewHeadline: { en: 'Follow us on X', fr: 'Suivez-nous sur X', es: 'Síguenos en X' },
    previewSub: { en: 'Fast social link', fr: 'Lien social rapide', es: 'Enlace rápido' },
    highlights: [{ en: 'Editable URL anytime', fr: 'Lien modifiable librement', es: 'URL editable' }],
  },
  {
    id: 'pinterest',
    firestoreType: 'url',
    primary: false,
    dynamic: true,
    accentHex: '#BD081C',
    label: { en: 'Pinterest', fr: 'Pinterest', es: 'Pinterest' },
    placeholder: 'https://pinterest.com/your-business',
    sampleQrValue: 'https://pinterest.com/localboost',
    previewTag: { en: 'Dynamic QR · Social', fr: 'QR dynamique · Social', es: 'QR dinámico · Social' },
    modalTitle: { en: 'Showcase inspiration boards', fr: 'Présentez vos tableaux Pinterest', es: 'Muestra tus tableros de Pinterest' },
    modalDesc: { en: 'Ideal for salons, events, and home design pros.', fr: 'Idéal pour salons, déco et événementiel.', es: 'Ideal para salones, decoración y eventos.' },
    previewHeadline: { en: 'Explore on Pinterest', fr: 'Voir sur Pinterest', es: 'Explorar en Pinterest' },
    previewSub: { en: 'Visual portfolio link', fr: 'Portfolio visuel direct', es: 'Portafolio visual' },
    highlights: [{ en: 'Editable URL anytime', fr: 'Lien modifiable librement', es: 'URL editable' }],
  },
];

export function getQrServiceType(id: QrServiceTypeId): QrServiceTypeDef {
  return QR_SERVICE_TYPES.find((item) => item.id === id) ?? QR_SERVICE_TYPES[0];
}
