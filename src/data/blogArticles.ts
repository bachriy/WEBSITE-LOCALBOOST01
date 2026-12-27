import type { LocalizedText } from '../types/site';
import { ASSETS } from './assets';

export interface BlogArticle {
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  category: LocalizedText;
  date: string;
  readTime: string;
  image: string;
  toc: LocalizedText[];
  body: LocalizedText[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'google-maps-top-3-checklist',
    title: {
      en: 'The 116-Factor Checklist to Reach Google Maps Top 3',
      fr: 'La checklist des 116 facteurs pour atteindre le Top 3 Google Maps',
      es: 'La lista de 116 factores para llegar al Top 3 de Google Maps',
    },
    excerpt: {
      en: 'Practical categories, photo cadence, and NAP consistency fixes that lift local pack rankings faster.',
      fr: 'Catégories, rythme de photos et cohérence NAP : les correctifs concrets pour progresser sur Google Maps.',
      es: 'Categorías, frecuencia de fotos y coherencia NAP: ajustes clave para subir en el Map Pack.',
    },
    category: { en: 'Local SEO', fr: 'SEO Local', es: 'SEO Local' },
    date: '2026-11-18',
    readTime: '6 min',
    image: ASSETS.blogStreetfront,
    toc: [
      { en: '1. Audit categories and services', fr: '1. Auditer catégories et services', es: '1. Audita categorías y servicios' },
      { en: '2. Keep photos and posts active weekly', fr: '2. Publier photos et posts chaque semaine', es: '2. Publica fotos y posts semanalmente' },
      { en: '3. Align local directory citations', fr: '3. Aligner vos citations locales', es: '3. Alinea tus directorios locales' },
    ],
    body: [
      {
        en: 'Start by verifying that your primary Google Business Profile category matches the exact search intent of your highest-value local jobs, then list secondary services clearly.',
        fr: 'Commencez par vérifier que votre catégorie principale correspond exactement à la recherche de vos clients les plus rentables, puis détaillez vos services secondaires.',
        es: 'Empieza verificando que tu categoría principal coincide con la intención de búsqueda de tus servicios más rentables y añade categorías secundarias precisas.',
      },
      {
        en: 'Active profiles earn more clicks. Publishing 3 weekly Google Posts and uploading 3 authentic photos or short clips keeps your listing fresh in Maps and AI answers.',
        fr: 'Une fiche active génère davantage de clics. Publier 3 Google Posts et 3 photos ou clips vidéo par semaine entretient votre visibilité sur Maps et les IA.',
        es: 'Los perfiles activos generan más clics. Publicar 3 Google Posts y 3 fotos o vídeos cortos cada semana mantiene tu ficha fresca en Maps e IA.',
      },
      {
        en: 'Consistent phone numbers and addresses across 20, 45, and 120 local directories reinforce trust signals for both Google Maps and AI search assistants.',
        fr: 'Un numéro de téléphone et une adresse cohérents sur 20, 45 puis 120 annuaires locaux renforcent votre crédibilité auprès de Google Maps et des moteurs IA.',
        es: 'Mantener el teléfono y la dirección idénticos en 20, 45 y 120 directorios refuerza las señales de confianza para Google Maps y asistentes de IA.',
      },
    ],
  },
  {
    slug: 'automated-reviews-missed-calls',
    title: {
      en: 'How Missed-Call SMS and 5-Star Review Flows Work Together',
      fr: 'Comment le SMS appel manqué et les avis 5 étoiles travaillent ensemble',
      es: 'Cómo combinar SMS por llamada perdida y reseñas 5 estrellas',
    },
    excerpt: {
      en: 'Recover urgent local calls in seconds and turn finished jobs into steady Google reviews.',
      fr: 'Récupérez les appels urgents en quelques secondes et transformez chaque mission en avis Google.',
      es: 'Recupera llamadas urgentes en segundos y convierte cada trabajo en reseñas constantes.',
    },
    category: { en: 'Voice & Calls', fr: 'Voix & Appels', es: 'Voz y Llamadas' },
    date: '2026-11-04',
    readTime: '5 min',
    image: ASSETS.aiVoiceDesk,
    toc: [
      { en: '1. Catch every urgent ring', fr: '1. Ne manquer aucun appel urgent', es: '1. No pierdas llamadas urgentes' },
      { en: '2. Ask for reviews while trust is high', fr: '2. Demander un avis au bon moment', es: '2. Pide reseñas en el momento ideal' },
    ],
    body: [
      {
        en: 'When your team is on site or with a customer, an instant SMS reply lets callers know you saw their call and invites them to share their request right away.',
        fr: 'Lorsque votre équipe est en intervention, un SMS automatique rassure immédiatement l’appelant et l’invite à préciser sa demande.',
        es: 'Cuando tu equipo está ocupado, un SMS automático avisa al instante al cliente y le permite dejar su solicitud.',
      },
      {
        en: 'Pairing polite post-visit SMS/email review requests with dynamic QR codes makes leaving a 5-star Google review effortless on any phone.',
        fr: 'Associer des invitations SMS/e-mail après visite à un chevalet QR dynamique rend le dépôt d’avis simple et rapide depuis n’importe quel mobile.',
        es: 'Combinar invitaciones SMS/email tras la visita con códigos QR dinámicos facilita dejar reseñas 5 estrellas desde cualquier móvil.',
      },
    ],
  },
  {
    slug: 'simple-local-crm-workflow',
    title: {
      en: 'Building a Calm CRM Routine for Local Service Teams',
      fr: 'Mettre en place un CRM simple et efficace pour pros locaux',
      es: 'Cómo crear una rutina CRM sencilla para negocios locales',
    },
    excerpt: {
      en: 'Log calls in seconds, scan business cards accurately, and follow up quotes without spreadsheet chaos.',
      fr: 'Saisissez vos appels en quelques secondes, scannez les cartes de visite et relancez vos devis sans tableur.',
      es: 'Registra llamadas en segundos, escanea tarjetas y haz seguimiento sin hojas de cálculo.',
    },
    category: { en: 'Customer CRM', fr: 'CRM Clients', es: 'CRM Clientes' },
    date: '2026-10-22',
    readTime: '4 min',
    image: ASSETS.serviceCrmHero,
    toc: [
      { en: '1. Capture contacts cleanly', fr: '1. Enregistrer chaque contact proprement', es: '1. Captura contactos sin duplicados' },
      { en: '2. Turn completed jobs into referrals', fr: '2. Transformer les clients en recommandations', es: '2. Convierte clientes en recomendaciones' },
    ],
    body: [
      {
        en: 'A good local CRM stays out of your way: save caller details, map addresses, and scan paper cards in one tap so nothing falls through the cracks.',
        fr: 'Un bon CRM local reste discret : enregistrez appelants, adresses Maps et cartes papier en un clic pour ne rien oublier.',
        es: 'Un buen CRM local te ahorra tiempo: guarda llamadas, direcciones y tarjetas de visita en un toque.',
      },
      {
        en: 'Once a job is done, trigger a past-customer reactivation or review invite directly from the same contact timeline.',
        fr: 'Une fois l’intervention terminée, lancez la demande d’avis ou la relance client depuis la même fiche.',
        es: 'Al terminar el trabajo, envía la solicitud de reseña o reactivación desde la misma ficha de contacto.',
      },
    ],
  },
];
