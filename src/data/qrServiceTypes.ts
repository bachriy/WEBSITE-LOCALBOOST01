import type { LocalizedText } from '../types/site';

export type FirestoreQrType = 'url' | 'review' | 'booking' | 'menu' | 'vcard' | 'wifi';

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
  highlights: LocalizedText[];
  previewHeadline: LocalizedText;
  previewSub: LocalizedText;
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
    sampleQrValue: 'https://localboost.app/review-demo',
    previewTag: { en: 'Dynamic · Editable anytime', fr: 'Dynamique · Modifiable', es: 'Dinámico · Editable' },
    modalTitle: { en: 'Collect 5-Star Google Reviews', fr: 'Collecter des avis Google 5 étoiles', es: 'Consigue reseñas 5 estrellas' },
    modalDesc: {
      en: 'Send happy customers straight to your Google review box with one quick phone scan at checkout or on your receipt.',
      fr: 'Envoyez vos clients satisfaits directement vers votre formulaire d’avis Google en un seul scan.',
      es: 'Dirige a tus clientes satisfechos directamente a tu formulario de reseñas en Google.',
    },
    highlights: [
      { en: 'Update destination link without reprinting cards', fr: 'Modifiez le lien sans réimprimer vos supports', es: 'Cambia el enlace sin reimprimir' },
      { en: 'Track scan counts directly in your workspace', fr: 'Suivez le nombre de scans en direct', es: 'Mide los escaneos en tiempo real' },
      { en: 'Export crisp PNG & vector SVG for stands', fr: 'Export PNG HD & SVG vectoriel pour chevalets', es: 'Exporta PNG HD y SVG para soportes' },
    ],
    previewHeadline: { en: 'Scan to leave us a 5★ review', fr: 'Scannez pour laisser un avis 5★', es: 'Escanea para dejarnos 5★' },
    previewSub: { en: 'Takes less than 20 seconds on Google Maps.', fr: 'Moins de 20 secondes sur Google Maps.', es: 'Tarda menos de 20 segundos.' },
  },
  {
    id: 'booking',
    firestoreType: 'booking',
    primary: true,
    dynamic: true,
    accentHex: '#14213D',
    label: { en: 'Booking', fr: 'Réservation', es: 'Reservas' },
    placeholder: 'https://localboost.app/book/your-business',
    sampleQrValue: 'https://localboost.app/book-demo',
    previewTag: { en: 'Dynamic · Booking Link', fr: 'Dynamique · Lien RDV', es: 'Dinámico · Citas' },
    modalTitle: { en: 'Instant Appointment Booking QR', fr: 'QR de prise de rendez-vous', es: 'QR de reservas instantáneas' },
    modalDesc: {
      en: 'Let walk-in customers, storefront passersby, and flyer readers reserve a time slot instantly.',
      fr: 'Permettez à vos clients et passants de réserver un créneau immédiatement depuis leur mobile.',
      es: 'Permite que cualquier visitante reserve una cita al instante desde su móvil.',
    },
    highlights: [
      { en: 'Works with Calendly, Doctolib, Planity, or custom forms', fr: 'Compatible Calendly, Planity, Doctolib ou site web', es: 'Compatible con cualquier agenda web' },
      { en: 'Swap booking links anytime without changing prints', fr: 'Changez de page de réservation à volonté', es: 'Actualiza el enlace cuando quieras' },
    ],
    previewHeadline: { en: 'Book your next visit in seconds', fr: 'Réservez votre créneau en 1 clic', es: 'Reserva tu próxima cita' },
    previewSub: { en: 'Pick a day and confirm instantly.', fr: 'Choisissez votre horaire et confirmez.', es: 'Elige horario y confirma al instante.' },
  },
  {
    id: 'menu',
    firestoreType: 'menu',
    primary: true,
    dynamic: true,
    accentHex: '#B45309',
    label: { en: 'Menu / Price List', fr: 'Menu / Tarifs', es: 'Menú / Tarifas' },
    placeholder: 'https://localboost.app/menu/your-business',
    sampleQrValue: 'https://localboost.app/menu-demo',
    previewTag: { en: 'Dynamic · Printable Menu', fr: 'Dynamique · Carte / Tarifs', es: 'Dinámico · Carta digital' },
    modalTitle: { en: 'Digital Menu & Services QR', fr: 'QR Menu & Grille tarifaire', es: 'QR de menú y tarifas' },
    modalDesc: {
      en: 'Update seasonal items, services, or pricing instantly while keeping the exact same table QR code.',
      fr: 'Mettez à jour vos plats, prestations ou tarifs sans jamais réimprimer vos QR codes de table.',
      es: 'Actualiza platos, servicios o precios al instante manteniendo el mismo código QR.',
    },
    highlights: [
      { en: 'Mobile-friendly PDF or web menu destinations', fr: 'Compatible menu PDF ou page web mobile', es: 'Compatible con PDF o web móvil' },
      { en: 'Clean branding with custom logo center overlay', fr: 'Personnalisation aux couleurs et logo de votre marque', es: 'Personaliza colores y logotipo' },
    ],
    previewHeadline: { en: 'Scan to view our live menu', fr: 'Scannez pour voir notre carte', es: 'Escanea para ver nuestra carta' },
    previewSub: { en: 'Always up to date on your phone.', fr: 'Toujours à jour sur votre mobile.', es: 'Siempre actualizada en tu móvil.' },
  },
  {
    id: 'vcard',
    firestoreType: 'vcard',
    primary: true,
    dynamic: true,
    accentHex: '#0F766E',
    label: { en: 'vCard', fr: 'vCard', es: 'vCard' },
    placeholder: 'https://localboost.app/?vcard=demo',
    sampleQrValue: 'https://localboost.app/?vcard=demo',
    previewTag: { en: 'Dynamic · Contact Card', fr: 'Dynamique · Carte Contact', es: 'Dinámico · Tarjeta digital' },
    modalTitle: { en: 'One-Tap Contact Saving QR', fr: 'QR Carte de visite digitale', es: 'QR de contacto digital' },
    modalDesc: {
      en: 'Share your phone, email, website, address, and socials in one scan straight to the client address book.',
      fr: 'Partagez téléphone, email, site web et réseaux en un scan directement dans le répertoire.',
      es: 'Comparte teléfono, email, web y redes en un solo escaneo.',
    },
    highlights: [
      { en: 'Pair directly with LocalBoost vCard Studio', fr: 'Connecté au Studio vCard LocalBoost', es: 'Integrado con vCard Studio' },
      { en: 'Zero app required for iPhone & Android', fr: 'Sans application sur iPhone et Android', es: 'Sin apps en iPhone ni Android' },
    ],
    previewHeadline: { en: 'Save our contact in 1 tap', fr: 'Enregistrez notre contact en 1 clic', es: 'Guarda nuestro contacto' },
    previewSub: { en: 'Phone, WhatsApp, email & map pin included.', fr: 'Téléphone, WhatsApp, email et itinéraire inclus.', es: 'Teléfono, WhatsApp y mapa incluidos.' },
  },
  {
    id: 'whatsapp',
    firestoreType: 'url',
    primary: true,
    dynamic: true,
    accentHex: '#15803D',
    label: { en: 'WhatsApp', fr: 'WhatsApp', es: 'WhatsApp' },
    placeholder: 'https://wa.me/15125550148',
    sampleQrValue: 'https://wa.me/15125550148',
    previewTag: { en: 'Dynamic · Direct Chat', fr: 'Dynamique · Chat direct', es: 'Dinámico · Chat directo' },
    modalTitle: { en: 'Start a WhatsApp Chat in One Scan', fr: 'Ouvrir WhatsApp en un scan', es: 'Inicia un chat en WhatsApp' },
    modalDesc: {
      en: 'Remove typing friction on storefront signs, vehicles, and flyers by opening a pre-filled WhatsApp thread.',
      fr: 'Supprimez la saisie du numéro sur vos vitrines et véhicules avec un message pré-rempli.',
      es: 'Evita que el cliente copie el número abriendo WhatsApp directamente.',
    },
    highlights: [
      { en: 'Optional pre-filled greeting message', fr: 'Message d’accueil pré-rempli en option', es: 'Mensaje inicial opcional' },
      { en: 'Works on flyers, vans, and counter cards', fr: 'Idéal sur flyers, véhicules et comptoirs', es: 'Ideal para carteles y furgonetas' },
    ],
    previewHeadline: { en: 'Message us on WhatsApp', fr: 'Écrivez-nous sur WhatsApp', es: 'Escríbenos por WhatsApp' },
    previewSub: { en: 'Fast quote & photo sharing from your phone.', fr: 'Devis rapide et envoi de photos.', es: 'Presupuestos rápidos por chat.' },
  },
  {
    id: 'url',
    firestoreType: 'url',
    primary: true,
    dynamic: true,
    accentHex: '#1D4ED8',
    label: { en: 'Website URL', fr: 'Site web', es: 'Sitio web' },
    placeholder: 'https://your-business.com',
    sampleQrValue: 'https://localboost.app',
    previewTag: { en: 'Dynamic · Any Web Link', fr: 'Dynamique · Lien web', es: 'Dinámico · Enlace web' },
    modalTitle: { en: 'Branded Website Link QR', fr: 'QR vers votre site web', es: 'QR a tu sitio web' },
    modalDesc: {
      en: 'Send people from print materials, vehicles, or packaging directly to any landing page or promotion.',
      fr: 'Redirigez vos supports papier et emballages vers n’importe quelle page ou offre spéciale.',
      es: 'Dirige folletos, empaques o carteles hacia cualquier página web.',
    },
    highlights: [
      { en: 'Change destination campaign anytime', fr: 'Modifiez l’URL de destination à tout moment', es: 'Cambia la URL cuando lo necesites' },
      { en: 'Branded colors and center logo', fr: 'Couleurs et logo personnalisés', es: 'Colores y logotipo propios' },
    ],
    previewHeadline: { en: 'Visit our website', fr: 'Visitez notre site web', es: 'Visita nuestra web' },
    previewSub: { en: 'Services, quotes, and local coverage.', fr: 'Services, devis et zones d’intervention.', es: 'Servicios y presupuestos.' },
  },
  {
    id: 'location',
    firestoreType: 'url',
    primary: true,
    dynamic: true,
    accentHex: '#0E7A6E',
    label: { en: 'Google Maps', fr: 'Itinéraire Maps', es: 'Google Maps' },
    placeholder: 'https://maps.google.com/?q=30.267153,-97.743061',
    sampleQrValue: 'https://maps.google.com/?q=30.267153,-97.743061',
    previewTag: { en: 'Dynamic · Map Pin', fr: 'Dynamique · GPS Maps', es: 'Dinámico · Ubicación' },
    modalTitle: { en: 'Direct Google Maps Directions QR', fr: 'QR Itinéraire Google Maps', es: 'QR de ruta en Google Maps' },
    modalDesc: {
      en: 'Open turn-by-turn navigation directly to your shop, clinic, or showroom entrance.',
      fr: 'Lancez le guidage GPS direct jusqu’à votre boutique, cabinet ou showroom.',
      es: 'Abre la navegación GPS directa hasta tu local.',
    },
    highlights: [
      { en: 'Supports exact GPS coordinates or Maps links', fr: 'Coordonnées GPS exactes ou lien Maps', es: 'Coordenadas GPS o enlace Maps' },
    ],
    previewHeadline: { en: 'Find us on Google Maps', fr: 'Nous trouver sur Google Maps', es: 'Encuéntranos en Google Maps' },
    previewSub: { en: 'Open GPS directions in one tap.', fr: 'Lancez votre itinéraire en un clic.', es: 'Abre el GPS en un toque.' },
  },
  {
    id: 'wifi',
    firestoreType: 'wifi',
    primary: true,
    dynamic: false,
    accentHex: '#334155',
    label: { en: 'Guest Wi-Fi', fr: 'Wi-Fi Client', es: 'Wi-Fi Clientes' },
    placeholder: 'WIFI:T:WPA;S:ClientGuest;P:Welcome2026;;',
    sampleQrValue: 'WIFI:T:WPA;S:ClientGuest;P:Welcome2026;;',
    previewTag: { en: 'Direct · Works Offline', fr: 'Direct · Hors ligne', es: 'Directo · Sin conexión' },
    modalTitle: { en: 'Instant Guest Wi-Fi QR Code', fr: 'QR Wi-Fi Invité instantané', es: 'QR Wi-Fi para clientes' },
    modalDesc: {
      en: 'Let guests join your Wi-Fi network without typing long passwords at the counter or table.',
      fr: 'Permettez à vos clients de se connecter au Wi-Fi sans recopier de mot de passe.',
      es: 'Conecta a tus clientes al Wi-Fi sin escribir contraseñas.',
    },
    highlights: [
      { en: 'Built-in WPA/WEP formatting', fr: 'Format standard WPA/WEP intégré', es: 'Formato estándar WPA/WEP' },
    ],
    previewHeadline: { en: 'Join Guest Wi-Fi instantly', fr: 'Connectez-vous au Wi-Fi', es: 'Conéctate al Wi-Fi' },
    previewSub: { en: 'No password typing required.', fr: 'Sans mot de passe à saisir.', es: 'Sin escribir contraseña.' },
  },
  {
    id: 'email',
    firestoreType: 'url',
    primary: false,
    dynamic: false,
    accentHex: '#0F766E',
    label: { en: 'Email', fr: 'E-mail', es: 'Correo' },
    placeholder: 'mailto:hello@your-business.com',
    sampleQrValue: 'mailto:hello@localboost.app',
    previewTag: { en: 'Direct · Pre-addressed', fr: 'Direct · Pré-rempli', es: 'Directo · Pre-rellenado' },
    modalTitle: { en: 'Pre-Addressed Email QR', fr: 'QR E-mail pré-rempli', es: 'QR de correo electrónico' },
    modalDesc: { en: 'Open the visitor email app with your address and subject ready to send.', fr: 'Ouvre la messagerie avec votre adresse prête.', es: 'Abre el correo listo para enviar.' },
    highlights: [{ en: 'Zero typo risk on print cards', fr: 'Zéro erreur de saisie', es: 'Sin errores al copiar el email' }],
    previewHeadline: { en: 'Send us an email', fr: 'Envoyez-nous un e-mail', es: 'Envíanos un correo' },
    previewSub: { en: 'Pre-filled subject and recipient.', fr: 'Objet et destinataire prêts.', es: 'Asunto y destino listos.' },
  },
  {
    id: 'sms',
    firestoreType: 'url',
    primary: false,
    dynamic: false,
    accentHex: '#0284C7',
    label: { en: 'SMS Text', fr: 'SMS', es: 'SMS' },
    placeholder: 'sms:+15125550148',
    sampleQrValue: 'sms:+15125550148',
    previewTag: { en: 'Direct · SMS Compose', fr: 'Direct · SMS rapide', es: 'Directo · SMS rápido' },
    modalTitle: { en: 'Instant SMS Request QR', fr: 'QR de demande par SMS', es: 'QR para enviar SMS' },
    modalDesc: { en: 'Trigger a ready-to-send SMS to request quotes or callbacks.', fr: 'Déclenche un SMS prêt à envoyer.', es: 'Abre un SMS listo para enviar.' },
    highlights: [{ en: 'Works on every mobile phone', fr: 'Compatible tous téléphones', es: 'Funciona en cualquier móvil' }],
    previewHeadline: { en: 'Text us for a callback', fr: 'Envoyez-nous un SMS', es: 'Envíanos un SMS' },
    previewSub: { en: 'Fast callback from our team.', fr: 'Rappel rapide de notre équipe.', es: 'Te devolvemos la llamada.' },
  },
  {
    id: 'facebook',
    firestoreType: 'url',
    primary: false,
    dynamic: true,
    accentHex: '#1877F2',
    label: { en: 'Facebook', fr: 'Facebook', es: 'Facebook' },
    placeholder: 'https://facebook.com/yourpage',
    sampleQrValue: 'https://facebook.com/localboost',
    previewTag: { en: 'Dynamic · Social Link', fr: 'Dynamique · Réseau social', es: 'Dinámico · Red social' },
    modalTitle: { en: 'Grow Your Facebook Page', fr: 'Développer votre page Facebook', es: 'Haz crecer tu Facebook' },
    modalDesc: { en: 'Turn in-store visits into local Facebook followers and messages.', fr: 'Transformez vos visiteurs en abonnés Facebook.', es: 'Convierte visitas en seguidores.' },
    highlights: [{ en: 'Editable handle anytime', fr: 'Lien modifiable à volonté', es: 'Enlace editable siempre' }],
    previewHeadline: { en: 'Follow us on Facebook', fr: 'Suivez-nous sur Facebook', es: 'Síguenos en Facebook' },
    previewSub: { en: 'Latest news and local offers.', fr: 'Actualités et offres locales.', es: 'Noticias y promociones.' },
  },
  {
    id: 'instagram',
    firestoreType: 'url',
    primary: false,
    dynamic: true,
    accentHex: '#C13584',
    label: { en: 'Instagram', fr: 'Instagram', es: 'Instagram' },
    placeholder: 'https://instagram.com/yourhandle',
    sampleQrValue: 'https://instagram.com/localboost',
    previewTag: { en: 'Dynamic · Social Link', fr: 'Dynamique · Réseau social', es: 'Dinámico · Red social' },
    modalTitle: { en: 'Instagram Profile QR Code', fr: 'QR Profil Instagram', es: 'QR de Instagram' },
    modalDesc: { en: 'Showcase your portfolio and before/after work in one scan.', fr: 'Présentez vos réalisations en un scan.', es: 'Muestra tu portafolio en un escaneo.' },
    highlights: [{ en: 'Scan-ready for mirrors, counters, and flyers', fr: 'Parfait sur comptoirs et flyers', es: 'Perfecto para mostradores y flyers' }],
    previewHeadline: { en: 'Follow us on Instagram', fr: 'Suivez-nous sur Instagram', es: 'Síguenos en Instagram' },
    previewSub: { en: 'See our latest local work.', fr: 'Découvrez nos dernières réalisations.', es: 'Mira nuestros trabajos recientes.' },
  },
  {
    id: 'youtube',
    firestoreType: 'url',
    primary: false,
    dynamic: true,
    accentHex: '#DC2626',
    label: { en: 'YouTube', fr: 'YouTube', es: 'YouTube' },
    placeholder: 'https://youtube.com/@yourchannel',
    sampleQrValue: 'https://youtube.com/@localboost',
    previewTag: { en: 'Dynamic · Video Channel', fr: 'Dynamique · Chaîne vidéo', es: 'Dinámico · Canal vídeo' },
    modalTitle: { en: 'YouTube Channel QR Code', fr: 'QR Chaîne YouTube', es: 'QR de YouTube' },
    modalDesc: { en: 'Link directly to tutorials, walkthroughs, or your brand video.', fr: 'Liez directement vos vidéos et démonstrations.', es: 'Enlaza tutoriales o vídeos.' },
    highlights: [{ en: 'Switch featured video anytime', fr: 'Changez de vidéo à tout moment', es: 'Cambia el vídeo destacado' }],
    previewHeadline: { en: 'Watch on YouTube', fr: 'Regarder sur YouTube', es: 'Ver en YouTube' },
    previewSub: { en: 'Helpful guides & demos.', fr: 'Guides pratiques et démos.', es: 'Guías y demostraciones.' },
  },
  {
    id: 'tiktok',
    firestoreType: 'url',
    primary: false,
    dynamic: true,
    accentHex: '#111827',
    label: { en: 'TikTok', fr: 'TikTok', es: 'TikTok' },
    placeholder: 'https://tiktok.com/@yourhandle',
    sampleQrValue: 'https://tiktok.com/@localboost',
    previewTag: { en: 'Dynamic · Social Link', fr: 'Dynamique · Réseau social', es: 'Dinámico · Red social' },
    modalTitle: { en: 'TikTok Profile QR Code', fr: 'QR Profil TikTok', es: 'QR de TikTok' },
    modalDesc: { en: 'Drive local shoppers straight to your short-form videos.', fr: 'Attirez vos clients sur vos vidéos courtes.', es: 'Lleva clientes a tus vídeos cortos.' },
    highlights: [{ en: 'Dynamic short link included', fr: 'Lien dynamique court inclus', es: 'Enlace corto dinámico' }],
    previewHeadline: { en: 'Follow us on TikTok', fr: 'Suivez-nous sur TikTok', es: 'Síguenos en TikTok' },
    previewSub: { en: 'Behind-the-scenes clips.', fr: 'Coulisses et conseils rapides.', es: 'Consejos y proyectos.' },
  },
  {
    id: 'x',
    firestoreType: 'url',
    primary: false,
    dynamic: true,
    accentHex: '#0F172A',
    label: { en: 'X (Twitter)', fr: 'X (Twitter)', es: 'X (Twitter)' },
    placeholder: 'https://x.com/yourhandle',
    sampleQrValue: 'https://x.com/localboost',
    previewTag: { en: 'Dynamic · Social Link', fr: 'Dynamique · Réseau social', es: 'Dinámico · Red social' },
    modalTitle: { en: 'X Profile QR Code', fr: 'QR Profil X', es: 'QR de X' },
    modalDesc: { en: 'Share live updates and announcements with your local community.', fr: 'Partagez vos annonces et actualités en direct.', es: 'Comparte novedades al instante.' },
    highlights: [{ en: 'Editable URL anytime', fr: 'Lien modifiable à volonté', es: 'URL editable' }],
    previewHeadline: { en: 'Connect on X', fr: 'Retrouvez-nous sur X', es: 'Conecta en X' },
    previewSub: { en: 'Updates and local tips.', fr: 'Actualités et conseils.', es: 'Novedades locales.' },
  },
  {
    id: 'pinterest',
    firestoreType: 'url',
    primary: false,
    dynamic: true,
    accentHex: '#E60023',
    label: { en: 'Pinterest', fr: 'Pinterest', es: 'Pinterest' },
    placeholder: 'https://pinterest.com/yourhandle',
    sampleQrValue: 'https://pinterest.com/localboost',
    previewTag: { en: 'Dynamic · Inspiration', fr: 'Dynamique · Galerie', es: 'Dinámico · Galería' },
    modalTitle: { en: 'Pinterest Boards QR Code', fr: 'QR Tableaux Pinterest', es: 'QR de Pinterest' },
    modalDesc: { en: 'Let renovation, design, and beauty clients browse inspiration boards.', fr: 'Idéal pour partager vos planches d’inspiration.', es: 'Comparte tableros de inspiración.' },
    highlights: [{ en: 'Great for showrooms & portfolios', fr: 'Parfait pour showrooms et portfolios', es: 'Ideal para showrooms' }],
    previewHeadline: { en: 'Explore our ideas', fr: 'Explorez nos idées', es: 'Explora nuestras ideas' },
    previewSub: { en: 'Curated inspiration boards.', fr: 'Inspirations et réalisations.', es: 'Tableros seleccionados.' },
  },
  {
    id: 'text',
    firestoreType: 'url',
    primary: false,
    dynamic: false,
    accentHex: '#475569',
    label: { en: 'Plain Text', fr: 'Texte simple', es: 'Texto' },
    placeholder: 'Special offer code or short message',
    sampleQrValue: 'Welcome to LocalBoost',
    previewTag: { en: 'Direct · Offline Text', fr: 'Direct · Hors ligne', es: 'Directo · Texto libre' },
    modalTitle: { en: 'Offline Plain Text QR', fr: 'QR Texte hors ligne', es: 'QR de texto simple' },
    modalDesc: { en: 'Display coupon codes, gate instructions, or short notices without needing internet.', fr: 'Affichez un code promo ou une consigne sans connexion internet.', es: 'Muestra códigos o notas sin internet.' },
    highlights: [{ en: 'Instant offline display', fr: 'Affichage hors ligne immédiat', es: 'Lectura sin conexión' }],
    previewHeadline: { en: 'Quick message display', fr: 'Affichage instantané', es: 'Mensaje instantáneo' },
    previewSub: { en: 'Works anywhere offline.', fr: 'Fonctionne sans réseau.', es: 'Funciona sin datos.' },
  },
];

export function getQrServiceType(id: QrServiceTypeId): QrServiceTypeDef {
  return QR_SERVICE_TYPES.find((item) => item.id === id) ?? QR_SERVICE_TYPES[0];
}
