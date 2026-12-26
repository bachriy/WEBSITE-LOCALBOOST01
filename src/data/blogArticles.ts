import type { LocalizedText } from '../types/site';
import { ASSETS } from './assets';

export interface BlogArticle {
  slug: string;
  category: LocalizedText;
  date: string;
  readTime: string;
  image: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  toc: LocalizedText[];
  body: LocalizedText[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'google-maps-local-pack-checklist',
    category: { en: 'Local SEO & Maps', fr: 'SEO Local & Maps', es: 'SEO Local y Maps' },
    date: '2026-11-18',
    readTime: '6 min',
    image: ASSETS.blogStreetfront,
    title: {
      en: 'How to Rank in the Google Maps Top 3 Without Guesswork',
      fr: 'Comment atteindre le Top 3 Google Maps sans improviser',
      es: 'Cómo entrar en el Top 3 de Google Maps paso a paso',
    },
    excerpt: {
      en: 'A practical checklist covering primary categories, service areas, photos, posts, and review velocity.',
      fr: 'Une checklist pratique couvrant catégories principales, zones desservies, photos, posts et rythme d’avis.',
      es: 'Una guía práctica sobre categorías principales, zonas de servicio, fotos, publicaciones y reseñas.',
    },
    toc: [
      { en: 'Choose the right primary category', fr: 'Choisir la bonne catégorie principale', es: 'Elige la categoría principal correcta' },
      { en: 'Keep NAP details identical everywhere', fr: 'Harmoniser votre NAP partout', es: 'Mantén datos NAP consistentes' },
      { en: 'Build steady review momentum', fr: 'Maintenir un flux régulier d’avis', es: 'Genera reseñas de forma constante' },
    ],
    body: [
      {
        en: 'Your primary Google Business Profile category sends one of the strongest relevance signals for Map Pack rankings. Match it to the exact core service customers search for first, then add focused secondary categories.',
        fr: 'Votre catégorie principale Google Business Profile est l’un des signaux les plus forts pour le pack local. Alignez-la sur votre cœur de métier exact puis complétez avec des catégories secondaires pertinentes.',
        es: 'Tu categoría principal en Google Business Profile es una de las señales más importantes para posicionar en el Map Pack. Elige el servicio central y añade categorías secundarias precisas.',
      },
      {
        en: 'Make sure your business name, street address, and phone number match identically across your website footer, Google profile, and key local directories.',
        fr: 'Assurez-vous que votre nom, adresse et téléphone sont strictement identiques sur votre site, votre fiche Google et les annuaires majeurs.',
        es: 'Verifica que el nombre, dirección y teléfono coincidan exactamente en tu web, perfil de Google y directorios clave.',
      },
      {
        en: 'Consistent weekly reviews paired with thoughtful owner replies signal active customer trust. Use printed QR stands and automated SMS reminders after each completed job.',
        fr: 'Des avis hebdomadaires accompagnés de réponses personnalisées renforcent la confiance. Utilisez des chevalets QR et des rappels SMS après chaque intervention.',
        es: 'Reseñas semanales constantes con respuestas personalizadas demuestran confianza activa. Apóyate en códigos QR y recordatorios por SMS.',
      },
    ],
  },
  {
    slug: 'missed-call-text-back-local-pros',
    category: { en: 'AI Voice & Calls', fr: 'IA Vocale & Appels', es: 'IA de Voz y Llamadas' },
    date: '2026-10-29',
    readTime: '5 min',
    image: ASSETS.aiVoiceDesk,
    title: {
      en: 'Why Missed-Call SMS Is the Fastest Win for Service Teams',
      fr: 'Pourquoi le SMS sur appel manqué est le gain le plus rapide',
      es: 'Por qué el SMS ante llamadas perdidas es la mejora más rápida',
    },
    excerpt: {
      en: 'When callers hit voicemail, most call the next listing on Google Maps. An instant text keeps the job in your pipeline.',
      fr: 'Quand un prospect tombe sur la messagerie, il appelle le concurrent suivant. Un SMS instantané retient la demande.',
      es: 'Cuando un cliente cae al buzón, llama al siguiente negocio. Un SMS inmediato conserva la oportunidad.',
    },
    toc: [
      { en: 'The hidden cost of voicemail', fr: 'Le coût caché de la messagerie', es: 'El coste oculto del buzón' },
      { en: 'Writing a warm first text', fr: 'Rédiger un premier SMS rassurant', es: 'Redactar un primer mensaje cercano' },
    ],
    body: [
      {
        en: 'Field crews cannot answer every ring while driving, quoting, or working with tools. Responding by SMS within seconds reassures the caller that you saw their request.',
        fr: 'Sur le terrain, impossible de répondre à chaque appel. Un SMS envoyé en quelques secondes rassure immédiatement le prospect.',
        es: 'Cuando estás trabajando en campo no puedes contestar siempre. Responder por SMS en segundos tranquiliza al cliente.',
      },
      {
        en: 'Keep your automated message short, polite, and action-oriented: ask what service they need and share your booking or WhatsApp link.',
        fr: 'Gardez un message court et chaleureux : demandez le besoin principal et proposez votre lien de prise de rendez-vous ou WhatsApp.',
        es: 'Mantén el mensaje breve y amable: pregunta qué necesita y comparte tu enlace de reservas o WhatsApp.',
      },
    ],
  },
  {
    slug: 'qr-codes-customer-reviews-crm',
    category: { en: 'Customer CRM & Reviews', fr: 'CRM & Avis Clients', es: 'CRM y Reseñas' },
    date: '2026-10-12',
    readTime: '4 min',
    image: ASSETS.qrStand,
    title: {
      en: 'Connecting QR Stands, vCards, and Your Local CRM',
      fr: 'Connecter vos chevalets QR, vCards et votre CRM local',
      es: 'Conectar códigos QR, vCards y tu CRM local',
    },
    excerpt: {
      en: 'Turn every in-person interaction into a saved contact and an easy Google review invite.',
      fr: 'Transformez chaque rencontre terrain en fiche client enregistrée et demande d’avis Google simple.',
      es: 'Convierte cada visita en un contacto guardado y una invitación sencilla para reseñas en Google.',
    },
    toc: [
      { en: 'Place QR stands where trust peaks', fr: 'Placer vos QR aux moments clés', es: 'Coloca el QR en el momento ideal' },
      { en: 'Keep links dynamic', fr: 'Privilégier des liens dynamiques', es: 'Usa enlaces dinámicos' },
    ],
    body: [
      {
        en: 'The best time to ask for a review is right after a job finishes or at checkout, while satisfaction is top of mind.',
        fr: 'Le meilleur moment pour demander un avis se situe juste après l’intervention ou lors du paiement.',
        es: 'El mejor momento para pedir una reseña es justo al finalizar el trabajo o en el mostrador.',
      },
      {
        en: 'Dynamic QR codes let you update campaigns, booking links, or review destinations anytime without reprinting signage.',
        fr: 'Les QR codes dynamiques vous permettent de mettre à jour vos destinations à tout moment sans réimprimer vos supports.',
        es: 'Los códigos QR dinámicos permiten actualizar el destino cuando quieras sin volver a imprimir.',
      },
    ],
  },
];
