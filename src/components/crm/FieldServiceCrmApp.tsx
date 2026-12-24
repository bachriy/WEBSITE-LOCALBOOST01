import { useState, useEffect, type FormEvent } from 'react';
import {
  Home,
  LayoutDashboard,
  Users,
  TrendingUp,
  Calendar,
  Briefcase,
  Truck,
  UserCog,
  FileText,
  Receipt,
  UserCheck,
  MessageSquare,
  Bot,
  Star,
  Megaphone,
  Workflow,
  Sparkles,
  BarChart3,
  Settings,
  PhoneCall,
  PhoneMissed,
  Headphones,
  Mail,
  ShieldCheck,
  Send,
  BellRing,
  MapPin,
  Wand2,
  Share2,
  Bell,
  CalendarDays,
  Globe,
  RefreshCw,
  Database,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Grid2x2,
  X,
  Navigation,
  Clock,
  MessageCircle,
  UserPlus,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmSection,
  type CrmCustomer,
  type CrmLead,
  type CrmJob,
  type CrmEstimate,
  type CrmReviewRequest,
  type CommChannel,
  type CommDirection,
  todayIsoDate,
} from '../../types/crm';
import { normalizeSafeUrl, normalizeWhatsAppInput } from './cardOcr';
import { CustomerAddressAutocomplete, type PickedPlaceAddress } from './CustomerGoogleMap';
import { useCrmStore } from './useCrmStore';
import { CrmModal, crmInputClass, crmLabelClass } from './CrmShared';
import { CrmDashboardView, CrmCustomersView, CrmLeadsView } from './CrmCoreViews';
import { CrmCalendarView, CrmJobsView, CrmTeamView } from './CrmOpsViews';
import {
  CrmEstimatesView,
  CrmInvoicesView,
  CrmReportsView,
  CrmSettingsView,
} from './CrmFinanceViews';
import {
  CrmDispatchView,
  CrmPortalView,
  CrmAutomationsView,
  CrmInsightsView,
} from './CrmGrowthViews';
import {
  CoreCommsHubView,
  CoreReviewsSuiteView,
  CoreSocialSuiteView,
} from './CrmCoreServicesViews';
import { VoiceAiStudioView } from './VoiceAiStudioView';
import { CallTrackingView } from './CallTrackingView';
import { MissedCallSmsView } from './MissedCallSmsView';
import { CallRecordingsView } from './CallRecordingsView';
import { SocialDmsView } from './SocialDmsView';
import { EmailAutomationView } from './EmailAutomationView';
import { ReputationView } from './ReputationView';
import { ReviewRequestsView } from './ReviewRequestsView';
import { ReviewCardStudioView } from './ReviewCardStudioView';
import { ReviewRemindersView } from './ReviewRemindersView';
import { PastCustomerCampaignsView } from './PastCustomerCampaignsView';
import { GbpIntegrationView } from './GbpIntegrationView';
import { AiReviewRepliesView } from './AiReviewRepliesView';
import { ReviewToSocialView } from './ReviewToSocialView';
import { ReviewAlertsView } from './ReviewAlertsView';
import { SocialPlannerView } from './SocialPlannerView';
import { SocialAccountsView } from './SocialAccountsView';
import { PWAInstallButton } from '../pwa/PWAInstallButton';

interface FieldServiceCrmAppProps {
  lang?: Lang;
  onLog?: (title: string, category: 'Plateforme') => void;
}

type CrmViewId = 'home' | 'more' | CrmSection;

const COPY = {
  en: {
    title: 'Your Customer & Reviews Space',
    syncLive: 'Synced live across phone and computer',
    syncDemo: 'Preview mode — sign in to save across devices',
    newCall: 'New Phone Call',
    refresh: 'Refresh',
    sampleData: 'Load Sample Data',
    backHome: 'Back to Home',
    navHome: 'Home',
    navReviews: 'Google Reviews',
    navCustomers: 'Customers',
    navMessages: 'Calls & SMS',
    navAiVoice: 'AI Voice',
    navPosts: 'Social Posts',
    navMore: 'More Tools',
    homeQuestion: 'What would you like to do today?',
    homeSubtitle: 'Pick one simple task below. Everything saves automatically.',
    cardReviewsTitle: 'Get Google Reviews',
    cardReviewsDesc: 'Send review links, customize your card, reply to feedback, or invite past clients.',
    cardCustomersTitle: 'Manage Customers',
    cardCustomersDesc: 'Find or add clients, open their address on Google Maps, or scan a card.',
    cardMessagesTitle: 'Calls & Messages',
    cardMessagesDesc: 'Log phone calls, copy ready-made SMS and email replies, and track follow-ups.',
    cardPostsTitle: 'Share a Post',
    cardPostsDesc: 'Turn a 5-star Google review into a post for Google, Facebook, or Instagram.',
    open: 'Open',
    moreTitle: 'All Tools',
    moreSubtitle: 'Choose any extra tool below. Business tools appear here when enabled by your administrator.',
    essentialsTitle: 'Core Extras',
    businessTitle: 'Business Operations (Enabled by Admin)',
    businessEmpty: 'No extra business modules enabled. You only see the simple tools you need.',
    voiceTitle: 'Voice Receptionist',
    voiceDesc: 'Create AI voice agents, test calls, and prepare your website voice widget.',
    callTrackTitle: 'Call Tracking',
    callTrackDesc: 'See which channel brings every call, recover missed calls by SMS, and track conversions.',
    missedSmsTitle: 'Missed-Call SMS',
    missedSmsDesc: 'Send an automatic friendly SMS seconds after any missed call to capture the booking.',
    recordingsTitle: 'Call Recordings',
    recordingsDesc: 'Read summaries, action items, and full transcripts of every call with consent tracking.',
    socialDmsTitle: 'Social DMs Inbox',
    socialDmsDesc: 'Reply to Instagram, Facebook, WhatsApp, and Google messages in one calm inbox.',
    emailAutoTitle: 'Email Automation',
    emailAutoDesc: 'Follow up quotes, remind visits, and ask for Google reviews automatically.',
    reputationTitle: 'Reputation',
    reputationDesc: 'Monitor Google, Facebook, Trustpilot, Yelp, and directory reviews with fast replies.',
    reviewReqTitle: 'Review Requests',
    reviewReqDesc: 'Send one-click Google review invites via SMS, WhatsApp, email, or printable QR code.',
    reviewCardTitle: 'Branded Review Card',
    reviewCardDesc: 'Design printable Google review cards with your logo, colors, and HD PNG download.',
    reviewRemTitle: 'Review Reminders',
    reviewRemDesc: 'Schedule friendly day 3, 5, and 7 follow-ups that stop once a customer posts a review.',
    pastCampTitle: 'Past-Customer Campaigns',
    pastCampDesc: 'Re-engage satisfied past customers in steady daily batches to grow Google reviews.',
    gbpTitle: 'Google Business Profile',
    gbpDesc: 'Optimize your Google listing checklist, links, hours, and review sync preferences.',
    aiReplyTitle: 'AI Review Replies',
    aiReplyDesc: 'Draft warm, empathetic review replies with AI and save your favorite reusable templates.',
    revSocialTitle: '5★ Review → Social Post',
    revSocialDesc: 'Turn top customer reviews into HD PNG social graphics and save captions to your planner.',
    revAlertsTitle: 'Review Alerts',
    revAlertsDesc: 'Track low-rating reviews, overdue replies, and unrecovered missed calls in one calm inbox.',
    socialPlannerTitle: 'Social Planner',
    socialPlannerDesc: 'Plan Google Posts, Instagram, Facebook, email, and SMS on a visual monthly calendar.',
    socialAccTitle: 'Social Accounts',
    socialAccDesc: 'Manage your official social handles, links, OAuth readiness, and weekly posting goals.',
    settingsTitle: 'Settings',
    settingsDesc: 'Company name, phone number, address, currency, and integrations.',
    reviewsStat: (n: number, avg: string) => `${n} review requests · ${avg}`,
    customersStat: (n: number) => `${n} saved customers`,
    messagesStat: (n: number) => `${n} logged calls & messages`,
    postsStat: (n: number) => `${n} post drafts`,
    quickCallBannerTitle: 'On a phone call right now?',
    quickCallBannerDesc: 'Write down the caller name, number, and address in seconds.',
    moreShortcut: 'View AI Voice, Settings & more',
    modalTitle: 'New Phone Call',
    modalSubtitle: 'Capture caller details fast while speaking on the phone.',
    modeCall: 'Save Customer & Call',
    modeLead: 'Also Create Lead',
    modeJob: 'Also Book Visit',
    callInbound: 'Inbound Call',
    callOutbound: 'Outbound Call',
    callMissed: 'Missed Call',
    timerLabel: 'Call time',
    followUpToggle: 'Mark for follow-up / callback',
    whatsappToggle: 'Same number on WhatsApp',
    matchedBanner: (name: string) => `Existing customer found: ${name}`,
    matchedHint: 'The call will be logged on this profile without creating a duplicate.',
    createNewAnyway: 'Create as new',
    useExisting: 'Use existing',
    callerName: 'Caller Full Name *',
    callerPhone: 'Phone Number *',
    serviceNeeded: 'Reason / Service (optional)',
    estValue: 'Estimated Value',
    addressSearch: 'Search Address (Google Maps)',
    street: 'Street Address',
    city: 'City',
    state: 'State',
    zip: 'ZIP',
    mapsLink: 'Google Maps Link (optional)',
    useGps: 'Use GPS',
    visitDate: 'Visit Date',
    visitTime: 'Arrival Time',
    email: 'Email (optional)',
    notes: 'Notes from the call',
    cancel: 'Cancel',
    saving: 'Saving...',
    saveCall: 'Save Customer & Call Log',
    saveLead: 'Save Customer, Call & Lead',
    saveJob: 'Save Customer, Call & Visit',
    savedCallNotice: (name: string) => `Saved call log for "${name}".`,
    savedLeadNotice: (name: string) => `Saved caller "${name}" with call log and lead.`,
    savedJobNotice: (name: string) => `Saved caller "${name}", logged call, and booked visit.`,
    gpsUnsupported: 'Geolocation is not supported in this browser.',
    gpsDenied: 'Location permission denied.',
  },
  fr: {
    title: 'Espace Clients & Avis Google',
    syncLive: 'Synchronisé en direct (téléphone & ordinateur)',
    syncDemo: 'Mode aperçu — connectez-vous pour tout sauvegarder',
    newCall: 'Nouvel appel',
    refresh: 'Actualiser',
    sampleData: 'Charger un exemple',
    backHome: 'Retour à l’accueil',
    navHome: 'Accueil',
    navReviews: 'Avis Google',
    navCustomers: 'Clients',
    navMessages: 'Appels & SMS',
    navAiVoice: 'IA Vocale',
    navPosts: 'Posts',
    navMore: 'Plus d’outils',
    homeQuestion: 'Que voulez-vous faire ?',
    homeSubtitle: 'Choisissez une action simple ci-dessous. Tout est enregistré au même endroit.',
    cardReviewsTitle: 'Obtenir des avis Google',
    cardReviewsDesc: 'Envoyez un lien d’avis, personnalisez votre carte, répondez aux clients ou relancez les anciens.',
    cardCustomersTitle: 'Gérer mes clients',
    cardCustomersDesc: 'Ajoutez ou retrouvez un client, ouvrez son adresse sur Google Maps ou scannez une carte.',
    cardMessagesTitle: 'Appels & messages',
    cardMessagesDesc: 'Notez vos appels, copiez des SMS/e-mails prêts à l’emploi et suivez vos rappels.',
    cardPostsTitle: 'Publier un post',
    cardPostsDesc: 'Transformez un avis 5★ en publication pour Google, Facebook ou Instagram.',
    open: 'Ouvrir',
    moreTitle: 'Tous les outils',
    moreSubtitle: 'Les outils de gestion avancée apparaissent uniquement si l’administrateur les active.',
    essentialsTitle: 'Outils complémentaires',
    businessTitle: 'Gestion d’entreprise (activée par l’admin)',
    businessEmpty: 'Aucun module avancé activé. Votre écran reste simple et épuré.',
    voiceTitle: 'Réceptionniste vocal',
    voiceDesc: 'Créez vos agents vocaux IA, testez les appels et préparez le widget pour votre site web.',
    callTrackTitle: 'Suivi des appels',
    callTrackDesc: 'Identifiez quel canal génère chaque appel (Google, site, QR, pubs) et rattrapez les appels manqués.',
    missedSmsTitle: 'Rappel SMS auto',
    missedSmsDesc: 'Envoyez automatiquement un SMS chaleureux quelques secondes après un appel manqué.',
    recordingsTitle: 'Transcriptions d’appels',
    recordingsDesc: 'Retrouvez le résumé, les points d’action et le texte complet de chaque appel.',
    socialDmsTitle: 'Messagerie sociale',
    socialDmsDesc: 'Répondez à vos messages Instagram, Facebook, WhatsApp et Google au même endroit.',
    emailAutoTitle: 'E-mails automatiques',
    emailAutoDesc: 'Relancez vos devis, rappelez vos rendez-vous et demandez des avis automatiquement.',
    reputationTitle: 'Réputation',
    reputationDesc: 'Suivez et répondez à vos avis Google, Facebook, Trustpilot, Yelp et PagesJaunes au même endroit.',
    reviewReqTitle: 'Demandes d’avis Google',
    reviewReqDesc: 'Invitez vos clients en un clic par SMS, WhatsApp, e-mail ou QR code imprimable.',
    reviewCardTitle: 'Carte d’avis personnalisée',
    reviewCardDesc: 'Créez des cartes imprimables avec votre logo, vos couleurs et export PNG HD.',
    reviewRemTitle: 'Relances d’avis',
    reviewRemDesc: 'Programmez vos rappels amicaux (J+3, J+5, J+7) qui s’arrêtent dès réception de l’avis.',
    pastCampTitle: 'Campagnes anciens clients',
    pastCampDesc: 'Réactivez vos anciens clients par petits lots quotidiens pour obtenir plus d’avis Google.',
    gbpTitle: 'Fiche Google (GBP)',
    gbpDesc: 'Optimisez votre fiche Google, vos liens, vos horaires et vos options de synchronisation.',
    aiReplyTitle: 'Réponses IA aux avis',
    aiReplyDesc: 'Générez des réponses humaines et adaptées à chaque note avec l’IA et vos modèles favoris.',
    revSocialTitle: 'Avis 5★ → Post social',
    revSocialDesc: 'Transformez vos meilleurs avis en visuels PNG HD prêts à partager et en légendes CRM.',
    revAlertsTitle: 'Alertes d’avis',
    revAlertsDesc: 'Surveillez les avis sensibles, les retards de réponse et les appels manqués en un seul endroit.',
    socialPlannerTitle: 'Planificateur social',
    socialPlannerDesc: 'Organisez Google Posts, Instagram, Facebook, e-mails et SMS sur un calendrier mensuel clair.',
    socialAccTitle: 'Comptes sociaux',
    socialAccDesc: 'Centralisez vos profils officiels, identifiants, liens et objectifs hebdomadaires.',
    settingsTitle: 'Réglages',
    settingsDesc: 'Nom de l’entreprise, téléphone, adresse, devise et connexions.',
    reviewsStat: (n: number, avg: string) => `${n} demandes · ${avg}`,
    customersStat: (n: number) => `${n} clients enregistrés`,
    messagesStat: (n: number) => `${n} appels et messages`,
    postsStat: (n: number) => `${n} brouillons de posts`,
    quickCallBannerTitle: 'Vous êtes au téléphone avec un client ?',
    quickCallBannerDesc: 'Notez son nom, son numéro et son adresse en quelques secondes.',
    moreShortcut: 'Réceptionniste vocal, Réglages et autres',
    modalTitle: 'Nouvel appel téléphonique',
    modalSubtitle: 'Notez les infos du client pendant la conversation. L’appel est ajouté à son historique.',
    modeCall: 'Client + Appel',
    modeLead: '+ Prospect',
    modeJob: '+ RDV',
    callInbound: 'Appel entrant',
    callOutbound: 'Appel sortant',
    callMissed: 'Appel manqué',
    timerLabel: 'Durée',
    followUpToggle: 'À rappeler / suivi nécessaire',
    whatsappToggle: 'Même numéro sur WhatsApp',
    matchedBanner: (name: string) => `Client déjà enregistré : ${name}`,
    matchedHint: 'L’appel sera ajouté à sa fiche sans créer de doublon.',
    createNewAnyway: 'Créer un nouveau client',
    useExisting: 'Utiliser cette fiche',
    callerName: 'Nom complet du client *',
    callerPhone: 'Numéro de téléphone *',
    serviceNeeded: 'Demande / service (optionnel)',
    estValue: 'Montant estimé',
    addressSearch: 'Rechercher une adresse (Google Maps)',
    street: 'Adresse',
    city: 'Ville',
    state: 'État / Région',
    zip: 'Code postal',
    mapsLink: 'Lien Google Maps (optionnel)',
    useGps: 'Ma position GPS',
    visitDate: 'Date de visite',
    visitTime: 'Heure d’arrivée',
    email: 'E-mail (optionnel)',
    notes: 'Notes de l’appel',
    cancel: 'Annuler',
    saving: 'Enregistrement...',
    saveCall: 'Enregistrer le client & l’appel',
    saveLead: 'Enregistrer client, appel & prospect',
    saveJob: 'Enregistrer, appel & planifier RDV',
    savedCallNotice: (name: string) => `Appel enregistré sur la fiche de « ${name} ».`,
    savedLeadNotice: (name: string) => `Client « ${name} », appel et prospect enregistrés.`,
    savedJobNotice: (name: string) => `Client « ${name} », appel et rendez-vous enregistrés.`,
    gpsUnsupported: 'La géolocalisation n’est pas disponible sur cet appareil.',
    gpsDenied: 'Accès à la position refusé.',
  },
  es: {
    title: 'Espacio de Clientes y Reseñas',
    syncLive: 'Sincronizado en tiempo real (móvil y ordenador)',
    syncDemo: 'Vista previa — inicia sesión para guardar',
    newCall: 'Nueva llamada',
    refresh: 'Actualizar',
    sampleData: 'Cargar ejemplos',
    backHome: 'Volver al inicio',
    navHome: 'Inicio',
    navReviews: 'Reseñas',
    navCustomers: 'Clientes',
    navMessages: 'Llamadas y SMS',
    navAiVoice: 'Voz IA',
    navPosts: 'Publicaciones',
    navMore: 'Más herramientas',
    homeQuestion: '¿Qué quieres hacer hoy?',
    homeSubtitle: 'Elige una tarea sencilla abajo. Todo se guarda automáticamente.',
    cardReviewsTitle: 'Conseguir reseñas Google',
    cardReviewsDesc: 'Envía enlaces, personaliza tu tarjeta, responde reseñas o invita a clientes anteriores.',
    cardCustomersTitle: 'Gestionar clientes',
    cardCustomersDesc: 'Busca o añade clientes, abre su dirección en Google Maps o escanea una tarjeta.',
    cardMessagesTitle: 'Llamadas y mensajes',
    cardMessagesDesc: 'Registra llamadas y copia respuestas listas por SMS o correo.',
    cardPostsTitle: 'Publicar un post',
    cardPostsDesc: 'Convierte una reseña 5★ en una publicación para Google, Facebook o Instagram.',
    open: 'Abrir',
    moreTitle: 'Todas las herramientas',
    moreSubtitle: 'Los módulos de gestión aparecen aquí cuando el administrador los activa.',
    essentialsTitle: 'Extras principales',
    businessTitle: 'Gestión del negocio (activada por admin)',
    businessEmpty: 'No hay módulos extra activados. Tu vista se mantiene limpia.',
    voiceTitle: 'Recepcionista de voz',
    voiceDesc: 'Crea agentes de voz IA, prueba llamadas y prepara el widget para tu web.',
    callTrackTitle: 'Seguimiento de llamadas',
    callTrackDesc: 'Descubre qué canal genera cada llamada, recupera perdidas por SMS y mide conversiones.',
    missedSmsTitle: 'SMS llamada perdida',
    missedSmsDesc: 'Envía un SMS amable automáticamente segundos después de cualquier llamada perdida.',
    recordingsTitle: 'Transcripciones',
    recordingsDesc: 'Consulta el resumen, las tareas y el texto completo de cada llamada con permiso.',
    socialDmsTitle: 'Mensajes sociales',
    socialDmsDesc: 'Responde mensajes de Instagram, Facebook, WhatsApp y Google en una sola bandeja.',
    emailAutoTitle: 'Correos automáticos',
    emailAutoDesc: 'Haz seguimiento de presupuestos, citas y reseñas de Google automáticamente.',
    reputationTitle: 'Reputación',
    reputationDesc: 'Supervisa y responde reseñas de Google, Facebook, Trustpilot, Yelp y directorios.',
    reviewReqTitle: 'Solicitudes de reseñas',
    reviewReqDesc: 'Invita a tus clientes en un clic por SMS, WhatsApp, correo o código QR imprimible.',
    reviewCardTitle: 'Tarjeta con logo',
    reviewCardDesc: 'Diseña tarjetas imprimibles con tu logo, colores y descarga PNG HD.',
    reviewRemTitle: 'Recordatorios de reseñas',
    reviewRemDesc: 'Configura recordatorios amables (día 3, 5 y 7) que se detienen al recibir la reseña.',
    pastCampTitle: 'Campañas clientes',
    pastCampDesc: 'Reactiva a clientes anteriores en pequeños lotes diarios para sumar reseñas Google.',
    gbpTitle: 'Ficha de Google (GBP)',
    gbpDesc: 'Optimiza tu ficha de Google, enlaces, horarios y preferencias de sincronización.',
    aiReplyTitle: 'Respuestas IA a reseñas',
    aiReplyDesc: 'Redacta respuestas empáticas con IA adaptadas a cada nota y guarda tus plantillas.',
    revSocialTitle: 'Reseña 5★ → Post social',
    revSocialDesc: 'Convierte tus mejores reseñas en gráficos PNG HD y guarda textos en tu calendario social.',
    revAlertsTitle: 'Alertas de reseñas',
    revAlertsDesc: 'Controla reseñas bajas, retrasos de respuesta y llamadas perdidas en una sola bandeja.',
    socialPlannerTitle: 'Planificador social',
    socialPlannerDesc: 'Organiza Google Posts, Instagram, Facebook, correo y SMS en un calendario mensual.',
    socialAccTitle: 'Cuentas sociales',
    socialAccDesc: 'Centraliza tus perfiles oficiales, enlaces, estado OAuth y objetivos semanales.',
    settingsTitle: 'Ajustes',
    settingsDesc: 'Datos de empresa, moneda, impuestos y conexiones.',
    reviewsStat: (n: number, avg: string) => `${n} solicitudes · ${avg}`,
    customersStat: (n: number) => `${n} clientes`,
    messagesStat: (n: number) => `${n} mensajes registrados`,
    postsStat: (n: number) => `${n} borradores`,
    quickCallBannerTitle: '¿Estás en una llamada ahora?',
    quickCallBannerDesc: 'Anota el nombre, teléfono y dirección en segundos.',
    moreShortcut: 'Voz IA, Ajustes y más',
    modalTitle: 'Nueva llamada',
    modalSubtitle: 'Guarda los datos del cliente mientras hablas por teléfono.',
    modeCall: 'Cliente + Llamada',
    modeLead: '+ Prospecto',
    modeJob: '+ Cita',
    callInbound: 'Entrante',
    callOutbound: 'Saliente',
    callMissed: 'Perdida',
    timerLabel: 'Duración',
    followUpToggle: 'Marcar para devolver llamada / seguimiento',
    whatsappToggle: 'Mismo número en WhatsApp',
    matchedBanner: (name: string) => `Cliente ya registrado: ${name}`,
    matchedHint: 'La llamada se guardará en su ficha sin duplicar.',
    createNewAnyway: 'Crear nuevo',
    useExisting: 'Usar ficha',
    callerName: 'Nombre completo *',
    callerPhone: 'Teléfono *',
    serviceNeeded: 'Motivo / servicio (opcional)',
    estValue: 'Valor estimado',
    addressSearch: 'Buscar dirección (Google Maps)',
    street: 'Dirección',
    city: 'Ciudad',
    state: 'Estado',
    zip: 'Código postal',
    mapsLink: 'Enlace de Google Maps (opcional)',
    useGps: 'Usar GPS',
    visitDate: 'Fecha',
    visitTime: 'Hora',
    email: 'Correo (opcional)',
    notes: 'Notas',
    cancel: 'Cancelar',
    saving: 'Guardando...',
    saveCall: 'Guardar cliente y llamada',
    saveLead: 'Guardar cliente, llamada y prospecto',
    saveJob: 'Guardar, llamada y agendar',
    savedCallNotice: (name: string) => `Llamada guardada para «${name}».`,
    savedLeadNotice: (name: string) => `Cliente «${name}», llamada y prospecto guardados.`,
    savedJobNotice: (name: string) => `Cliente «${name}», llamada y cita guardados.`,
    gpsUnsupported: 'La geolocalización no está disponible.',
    gpsDenied: 'Permiso de ubicación denegado.',
  },
};

const SUITE_META: Array<{
  id: CrmSection;
  icon: typeof LayoutDashboard;
  label: { en: string; fr: string; es: string };
  desc: { en: string; fr: string; es: string };
}> = [
  {
    id: 'dashboard',
    icon: LayoutDashboard,
    label: { en: 'Dashboard', fr: 'Tableau de bord', es: 'Panel' },
    desc: { en: 'Quick overview of jobs, sales & team', fr: 'Vue globale de l’activité et revenus', es: 'Resumen de trabajos y ventas' },
  },
  {
    id: 'leads',
    icon: TrendingUp,
    label: { en: 'Leads', fr: 'Prospects', es: 'Prospectos' },
    desc: { en: 'Follow new requests until they book', fr: 'Suivez vos demandes jusqu’à la vente', es: 'Sigue solicitudes hasta la venta' },
  },
  {
    id: 'calendar',
    icon: Calendar,
    label: { en: 'Calendar', fr: 'Calendrier', es: 'Calendario' },
    desc: { en: 'Daily, weekly, and monthly schedule', fr: 'Organisez vos rendez-vous', es: 'Organiza citas' },
  },
  {
    id: 'jobs',
    icon: Briefcase,
    label: { en: 'Jobs', fr: 'Interventions', es: 'Trabajos' },
    desc: { en: 'Track work orders, notes & sign-off', fr: 'Suivez chaque chantier et signature', es: 'Controla trabajos y firmas' },
  },
  {
    id: 'dispatch',
    icon: Truck,
    label: { en: 'Dispatch', fr: 'Dispatch', es: 'Despacho' },
    desc: { en: 'Assign technicians & open map routes', fr: 'Répartissez les techniciens', es: 'Asigna técnicos y rutas' },
  },
  {
    id: 'team',
    icon: UserCog,
    label: { en: 'Team', fr: 'Équipe', es: 'Equipo' },
    desc: { en: 'Staff accounts and access roles', fr: 'Membres et droits d’accès', es: 'Personal y permisos' },
  },
  {
    id: 'estimates',
    icon: FileText,
    label: { en: 'Estimates', fr: 'Devis', es: 'Presupuestos' },
    desc: { en: 'Create quotes and send for approval', fr: 'Créez et suivez vos devis', es: 'Crea cotizaciones' },
  },
  {
    id: 'invoices',
    icon: Receipt,
    label: { en: 'Invoices', fr: 'Factures', es: 'Facturas' },
    desc: { en: 'Send bills and track paid balances', fr: 'Facturez et suivez les paiements', es: 'Factura y controla cobros' },
  },
  {
    id: 'portal',
    icon: UserCheck,
    label: { en: 'Customer Portal', fr: 'Portail client', es: 'Portal cliente' },
    desc: { en: 'Client view of appointments & bills', fr: 'Vue des RDV et factures du client', es: 'Vista del cliente' },
  },
  {
    id: 'automations',
    icon: Workflow,
    label: { en: 'Automations', fr: 'Automatisations', es: 'Automatizaciones' },
    desc: { en: 'Automatic follow-up rule checklist', fr: 'Règles de rappels automatiques', es: 'Reglas de seguimiento' },
  },
  {
    id: 'insights',
    icon: Sparkles,
    label: { en: 'Smart Checklist', fr: 'Assistant', es: 'Asistente' },
    desc: { en: 'See overdue bills and pending quotes', fr: 'Actions prioritaires du jour', es: 'Acciones pendientes' },
  },
  {
    id: 'reports',
    icon: BarChart3,
    label: { en: 'Reports', fr: 'Rapports', es: 'Informes' },
    desc: { en: 'Revenue charts and CSV export', fr: 'Chiffres clés et export CSV', es: 'Gráficos y CSV' },
  },
];

export function FieldServiceCrmApp({ lang = 'en', onLog }: FieldServiceCrmAppProps) {
  const c = COPY[lang] || COPY.en;
  const store = useCrmStore(onLog);
  const [activeView, setActiveView] = useState<CrmViewId>('home');
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Cross-tab modal seeds
  const [seedCounter, setSeedCounter] = useState(1);
  const [jobModalSeed, setJobModalSeed] = useState<{
    key: number;
    customerId?: string;
    customerName?: string;
    scheduledDate?: string;
    existing?: CrmJob;
  } | null>(null);
  const [estimateCustomerSeed, setEstimateCustomerSeed] = useState<{
    key: number;
    customerId: string;
  } | null>(null);
  const [invoiceCustomerSeed, setInvoiceCustomerSeed] = useState<{
    key: number;
    customerId: string;
  } | null>(null);

  // Quick Call Intake modal state
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [callSaving, setCallSaving] = useState(false);
  const [callSeconds, setCallSeconds] = useState(0);
  const [callErr, setCallErr] = useState('');
  const [ignoreMatchId, setIgnoreMatchId] = useState<string | null>(null);
  const [callForm, setCallForm] = useState({
    name: '',
    phone: '',
    email: '',
    serviceNeeded: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    lat: '',
    lng: '',
    mapsUrl: '',
    estimatedValue: '',
    scheduledDate: todayIsoDate(0),
    scheduledTime: '10:00',
    mode: 'call' as 'call' | 'lead' | 'job',
    callType: 'inbound' as 'inbound' | 'outbound' | 'missed',
    needsFollowUp: true,
    sameWhatsApp: true,
    notes: '',
  });

  useEffect(() => {
    if (!callModalOpen) {
      setCallSeconds(0);
      return;
    }
    const timer = window.setInterval(() => setCallSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [callModalOpen]);

  const formatCallDuration = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const phoneDigits = callForm.phone.replace(/\D+/g, '');
  const matchedCaller =
    phoneDigits.length >= 7
      ? store.customers.find((cust) => {
          const existingDigits = cust.phone.replace(/\D+/g, '');
          return (
            existingDigits.length >= 7 &&
            (existingDigits === phoneDigits ||
              existingDigits.endsWith(phoneDigits.slice(-7)) ||
              phoneDigits.endsWith(existingDigits.slice(-7)))
          );
        }) || null
      : null;

  const activeMatchedCustomer =
    matchedCaller && matchedCaller.id !== ignoreMatchId ? matchedCaller : null;

  const pushNotice = (type: 'ok' | 'err', text: string) => setNotice({ type, text });

  const isSuiteAllowed = (id: CrmSection) =>
    store.entitlements.suiteEnabled && store.entitlements.enabledSuiteModules.includes(id);

  const enabledSuiteItems = store.entitlements.suiteEnabled
    ? SUITE_META.filter((item) => isSuiteAllowed(item.id))
    : [];

  // Guard activeView against disabled Section 2 modules
  const isCoreOrHome =
    activeView === 'home' ||
    activeView === 'more' ||
    activeView === 'reviews' ||
    activeView === 'customers' ||
    activeView === 'comms' ||
    activeView === 'ai-reception' ||
    activeView === 'call-tracking' ||
    activeView === 'missed-call-sms' ||
    activeView === 'call-recordings' ||
    activeView === 'social-dms' ||
    activeView === 'email-automation' ||
    activeView === 'reputation' ||
    activeView === 'review-requests' ||
    activeView === 'review-cards' ||
    activeView === 'review-reminders' ||
    activeView === 'past-campaigns' ||
    activeView === 'gbp-integration' ||
    activeView === 'ai-review-replies' ||
    activeView === 'review-to-social' ||
    activeView === 'review-alerts' ||
    activeView === 'social-planner' ||
    activeView === 'social-accounts' ||
    activeView === 'marketing' ||
    activeView === 'settings';

  const currentView: CrmViewId =
    isCoreOrHome || isSuiteAllowed(activeView as CrmSection) ? activeView : 'home';

  const primaryNav: Array<{ id: CrmViewId; label: string; icon: typeof Home }> = [
    { id: 'home', label: c.navHome, icon: Home },
    { id: 'ai-reception', label: c.navAiVoice, icon: Bot },
    { id: 'reviews', label: c.navReviews, icon: Star },
    { id: 'customers', label: c.navCustomers, icon: Users },
    { id: 'comms', label: c.navMessages, icon: MessageSquare },
    { id: 'marketing', label: c.navPosts, icon: Megaphone },
    { id: 'more', label: c.navMore, icon: Grid2x2 },
  ];

  // Live friendly summary counts for the 4 Home cards
  const ratedReviews = store.reviews.filter((r) => r.rating > 0);
  const avgStars =
    ratedReviews.length > 0
      ? `${(ratedReviews.reduce((s, r) => s + r.rating, 0) / ratedReviews.length).toFixed(1)} ★`
      : '—';

  // Cross-tab actions
  const openJobForCustomer = (cust: CrmCustomer) => {
    const next = seedCounter + 1;
    setSeedCounter(next);
    setJobModalSeed({ key: next, customerId: cust.id, customerName: cust.name, scheduledDate: todayIsoDate(0) });
    setActiveView(isSuiteAllowed('jobs') ? 'jobs' : 'customers');
  };

  const openJobFromCalendarDate = (dateIso: string) => {
    const next = seedCounter + 1;
    setSeedCounter(next);
    setJobModalSeed({ key: next, scheduledDate: dateIso });
    setActiveView('jobs');
  };

  const openExistingJob = (job: CrmJob) => {
    const next = seedCounter + 1;
    setSeedCounter(next);
    setJobModalSeed({ key: next, existing: job });
    setActiveView('jobs');
  };

  const openEstimateForCustomer = (cust: CrmCustomer) => {
    const next = seedCounter + 1;
    setSeedCounter(next);
    setEstimateCustomerSeed({ key: next, customerId: cust.id });
    setActiveView(isSuiteAllowed('estimates') ? 'estimates' : 'customers');
  };

  const openInvoiceForCustomer = (cust: CrmCustomer) => {
    const next = seedCounter + 1;
    setSeedCounter(next);
    setInvoiceCustomerSeed({ key: next, customerId: cust.id });
    setActiveView(isSuiteAllowed('invoices') ? 'invoices' : 'customers');
  };

  const handleConvertLead = async (lead: CrmLead) => {
    try {
      const customer = await store.saveCustomer({
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        street: '',
        city: store.settings.city || 'Austin',
        state: store.settings.state || 'TX',
        postalCode: store.settings.postalCode || '',
        status: 'active',
        source: lead.source || 'Lead Conversion',
        tags: lead.serviceNeeded ? [lead.serviceNeeded.slice(0, 28)] : ['Converted Lead'],
        notes: lead.notes,
      });
      await store.saveLead(
        {
          name: lead.name,
          phone: lead.phone,
          email: lead.email,
          source: lead.source,
          serviceNeeded: lead.serviceNeeded,
          estimatedValue: lead.estimatedValue,
          status: 'Won',
          assigneeName: lead.assigneeName,
          followUpDate: lead.followUpDate,
          notes: lead.notes,
          convertedCustomerId: customer.id,
        },
        lead.id,
      );
      pushNotice('ok', `Converted "${lead.name}" to an active customer record.`);
      setActiveView('customers');
    } catch (err) {
      pushNotice('err', err instanceof Error ? err.message : 'Could not convert lead.');
    }
  };

  const handleConvertEstimateToInvoice = async (est: CrmEstimate) => {
    try {
      await store.saveInvoice({
        customerId: est.customerId,
        customerName: est.customerName,
        number: `INV-${Math.floor(2000 + Math.random() * 7999)}`,
        title: est.title,
        lineSummary: est.lineSummary,
        subtotal: est.subtotal,
        discount: est.discount,
        taxRate: est.taxRate,
        amountPaid: 0,
        status: 'Sent',
        dueDate: todayIsoDate(14),
        notes: `Converted from ${est.number}. ${est.notes}`.trim(),
      });
      pushNotice('ok', `Invoice created from estimate ${est.number}.`);
      setActiveView('invoices');
    } catch (err) {
      pushNotice('err', err instanceof Error ? err.message : 'Could not convert estimate to invoice.');
    }
  };

  const handleConvertEstimateToJob = (est: CrmEstimate) => {
    const next = seedCounter + 1;
    setSeedCounter(next);
    setJobModalSeed({
      key: next,
      customerId: est.customerId,
      customerName: est.customerName,
      scheduledDate: todayIsoDate(1),
    });
    setActiveView('jobs');
    pushNotice('ok', `Schedule details opened for "${est.title}" (${est.customerName}).`);
  };

  const handleCreateSocialDraft = async (r: CrmReviewRequest) => {
    try {
      await store.saveCampaign({
        title: `${r.rating}★ Review: ${r.customerName}`,
        channel: 'Google Post',
        scheduledDate: todayIsoDate(1),
        status: 'Draft',
        caption: `"${r.notes || 'Great service from start to finish!'}" — ${r.customerName} (${r.rating}★ on Google Maps)`,
      });
      pushNotice('ok', `Post draft created for "${r.customerName}" (${r.rating}★).`);
      setActiveView('marketing');
    } catch (err) {
      pushNotice('err', err instanceof Error ? err.message : 'Could not create social post draft.');
    }
  };

  const handleCallUseGps = () => {
    if (!navigator.geolocation) {
      setCallErr(c.gpsUnsupported);
      return;
    }
    setCallErr('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCallForm((prev) => ({
          ...prev,
          lat: pos.coords.latitude.toFixed(6),
          lng: pos.coords.longitude.toFixed(6),
        }));
      },
      () => setCallErr(c.gpsDenied),
    );
  };

  const resetCallForm = () => {
    setCallErr('');
    setIgnoreMatchId(null);
    setCallForm({
      name: '',
      phone: '',
      email: '',
      serviceNeeded: '',
      street: '',
      city: store.settings.city || '',
      state: store.settings.state || '',
      postalCode: store.settings.postalCode || '',
      lat: '',
      lng: '',
      mapsUrl: '',
      estimatedValue: '',
      scheduledDate: todayIsoDate(0),
      scheduledTime: '10:00',
      mode: 'call',
      callType: 'inbound',
      needsFollowUp: true,
      sameWhatsApp: true,
      notes: '',
    });
  };

  const openCallModal = () => {
    resetCallForm();
    setCallModalOpen(true);
  };

  const handleQuickCallSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const resolvedName = (activeMatchedCustomer?.name || callForm.name).trim();
    if (!resolvedName) {
      setCallErr(c.callerName);
      return;
    }
    setCallSaving(true);
    setCallErr('');
    try {
      const latNum = callForm.lat.trim() ? Number(callForm.lat) : undefined;
      const lngNum = callForm.lng.trim() ? Number(callForm.lng) : undefined;
      const cleanPhone = callForm.phone.trim() || activeMatchedCustomer?.phone || '';
      const whatsappUrl = callForm.sameWhatsApp
        ? normalizeWhatsAppInput(cleanPhone) || activeMatchedCustomer?.whatsapp || ''
        : activeMatchedCustomer?.whatsapp || '';

      const customer = await store.saveCustomer(
        {
          name: resolvedName,
          phone: cleanPhone,
          email: callForm.email.trim() || activeMatchedCustomer?.email || '',
          street: callForm.street.trim() || activeMatchedCustomer?.street || '',
          city: callForm.city.trim() || activeMatchedCustomer?.city || '',
          state: callForm.state.trim() || activeMatchedCustomer?.state || '',
          postalCode: callForm.postalCode.trim() || activeMatchedCustomer?.postalCode || '',
          ...(typeof latNum === 'number' && Number.isFinite(latNum)
            ? { lat: latNum }
            : typeof activeMatchedCustomer?.lat === 'number'
              ? { lat: activeMatchedCustomer.lat }
              : {}),
          ...(typeof lngNum === 'number' && Number.isFinite(lngNum)
            ? { lng: lngNum }
            : typeof activeMatchedCustomer?.lng === 'number'
              ? { lng: activeMatchedCustomer.lng }
              : {}),
          mapsUrl: normalizeSafeUrl(callForm.mapsUrl, 400) || activeMatchedCustomer?.mapsUrl || '',
          website: activeMatchedCustomer?.website || '',
          facebook: activeMatchedCustomer?.facebook || '',
          instagram: activeMatchedCustomer?.instagram || '',
          whatsapp: whatsappUrl,
          status:
            activeMatchedCustomer?.status ||
            (callForm.mode === 'job' ? 'active' : 'lead'),
          source: activeMatchedCustomer?.source || 'Phone Call',
          tags:
            activeMatchedCustomer?.tags?.length
              ? activeMatchedCustomer.tags
              : callForm.serviceNeeded.trim()
                ? [callForm.serviceNeeded.trim().slice(0, 28)]
                : ['Phone Intake'],
          notes: callForm.notes.trim()
            ? [activeMatchedCustomer?.notes, callForm.notes.trim()].filter(Boolean).join('\n').slice(0, 1000)
            : activeMatchedCustomer?.notes || '',
        },
        activeMatchedCustomer?.id,
      );

      // Always log the call in Calls & Messages (crmComms)
      const channel: CommChannel = callForm.callType === 'missed' ? 'Missed Call' : 'Call';
      const direction: CommDirection = callForm.callType === 'outbound' ? 'Outbound' : 'Inbound';
      const durLabel = callSeconds > 0 ? ` (${formatCallDuration(callSeconds)})` : '';
      const summaryParts = [
        `${channel === 'Missed Call' ? 'Missed call' : `${direction} call`}${durLabel}`,
        callForm.serviceNeeded.trim() ? `Service: ${callForm.serviceNeeded.trim()}` : '',
        callForm.notes.trim(),
      ].filter(Boolean);

      await store.saveComm({
        customerId: customer.id,
        customerName: customer.name,
        channel,
        direction,
        summary: summaryParts.join(' · ').slice(0, 600),
        status: callForm.needsFollowUp || callForm.callType === 'missed' ? 'Follow-up' : 'Logged',
      });

      if (callForm.mode === 'lead' && isSuiteAllowed('leads')) {
        await store.saveLead({
          name: customer.name,
          phone: customer.phone,
          email: customer.email,
          source: 'Phone Call',
          serviceNeeded: callForm.serviceNeeded.trim() || 'Service Inquiry',
          estimatedValue: Math.max(0, Number(callForm.estimatedValue) || 0),
          status: 'New',
          assigneeName: store.team[0]?.name || '',
          followUpDate: todayIsoDate(0),
          notes: callForm.notes.trim(),
          convertedCustomerId: customer.id,
        });
        pushNotice('ok', c.savedLeadNotice(customer.name));
        setActiveView('leads');
      } else if (callForm.mode === 'job' && isSuiteAllowed('jobs')) {
        const address = [customer.street, customer.city, customer.state, customer.postalCode]
          .filter(Boolean)
          .join(', ');
        await store.saveJob({
          customerId: customer.id,
          customerName: customer.name,
          title: callForm.serviceNeeded.trim() || 'Service Visit',
          description: callForm.notes.trim(),
          address,
          technicianName: store.team.find((m) => m.role === 'Technician')?.name || store.team[0]?.name || '',
          scheduledDate: callForm.scheduledDate,
          scheduledTime: callForm.scheduledTime,
          durationMins: 90,
          status: 'Scheduled',
          laborCost: Math.max(0, Number(callForm.estimatedValue) || 150),
          materialsCost: 0,
          notes: callForm.notes.trim(),
          signedBy: '',
        });
        pushNotice('ok', c.savedJobNotice(customer.name));
        setActiveView('jobs');
      } else {
        pushNotice('ok', c.savedCallNotice(customer.name));
        setActiveView('customers');
      }

      setCallModalOpen(false);
      resetCallForm();
    } catch (err) {
      setCallErr(err instanceof Error ? err.message : 'Could not save call details.');
    } finally {
      setCallSaving(false);
    }
  };

  const isNavActive = (id: CrmViewId) => {
    if (id === 'more') {
      return (
        currentView === 'more' ||
        currentView === 'settings' ||
        currentView === 'call-tracking' ||
        currentView === 'missed-call-sms' ||
        currentView === 'call-recordings' ||
        currentView === 'social-dms' ||
        currentView === 'email-automation' ||
        currentView === 'reputation' ||
        currentView === 'review-requests' ||
        currentView === 'review-cards' ||
        currentView === 'review-reminders' ||
        currentView === 'past-campaigns' ||
        currentView === 'gbp-integration' ||
        currentView === 'ai-review-replies' ||
        currentView === 'review-to-social' ||
        currentView === 'review-alerts' ||
        currentView === 'social-planner' ||
        currentView === 'social-accounts' ||
        enabledSuiteItems.some((item) => item.id === currentView)
      );
    }
    return currentView === id;
  };

  return (
    <div className="space-y-6">
      {/* Calm, Simple Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E5EAF1] dark:border-slate-800">
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-bold text-[#14213D] dark:text-white tracking-tight">
            {c.title}
          </h1>
          <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
            {store.isLive ? c.syncLive : c.syncDemo}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <PWAInstallButton lang={lang} />
          {store.isLive && !store.loading && store.customers.length === 0 && (
            <button
              type="button"
              onClick={() => void store.seedDemoDataToFirestore()}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-4 py-2.5 text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] transition-colors whitespace-nowrap"
            >
              <Database className="h-4 w-4 text-[#16B8A6]" />
              <span>{c.sampleData}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => void store.reload()}
            disabled={store.loading}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] text-[#475569] dark:text-slate-300 hover:border-[#16B8A6] disabled:opacity-50 transition-colors"
            title={c.refresh}
            aria-label={c.refresh}
          >
            <RefreshCw className={`h-4 w-4 ${store.loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            type="button"
            onClick={openCallModal}
            className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-5 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap"
          >
            <PhoneCall className="h-4 w-4" />
            <span>{c.newCall}</span>
          </button>
        </div>
      </div>

      {/* Simple, Clean Main Bar (zero cramped overflow scrolling) */}
      <nav aria-label="CRM navigation" className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {primaryNav.map((item) => {
          const Icon = item.icon;
          const active = isNavActive(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveView(item.id)}
              className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#14213D] text-white dark:bg-[#16B8A6] dark:text-[#0B1426]'
                  : 'bg-white dark:bg-[#0D1117] text-[#334155] dark:text-slate-200 border border-[#E5EAF1] dark:border-slate-800 hover:border-[#16B8A6]'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Inline Feedback Notice */}
      {(notice || store.error) && (
        <div
          className={`rounded-xl border px-4 py-3 flex items-center justify-between gap-3 text-sm font-medium ${
            store.error || notice?.type === 'err'
              ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200'
              : 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200'
          }`}
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            {store.error || notice?.type === 'err' ? (
              <AlertCircle className="h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            )}
            <span className="truncate">{store.error || notice?.text}</span>
          </span>
          {notice && (
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="opacity-70 hover:opacity-100 shrink-0"
              aria-label="Dismiss"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      {/* Quiet Back to Home link when inside any sub-page */}
      {currentView !== 'home' && (
        <div>
          <button
            type="button"
            onClick={() => setActiveView('home')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{c.backHome}</span>
          </button>
        </div>
      )}

      {/* ── SIMPLE HOME HUB ───────────────────────────────────────────────── */}
      {currentView === 'home' && (
        <div className="space-y-8 pt-1">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D] dark:text-white">
              {c.homeQuestion}
            </h2>
            <p className="text-base text-[#64748B] dark:text-slate-400">
              {c.homeSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {([
              {
                id: 'ai-reception' as CrmViewId,
                icon: Bot,
                title: c.voiceTitle,
                desc: c.voiceDesc,
                stat: `${store.voiceAgents.length} ${lang === 'fr' ? 'agents' : lang === 'es' ? 'agentes' : 'agents'}`,
              },
              {
                id: 'call-tracking' as CrmViewId,
                icon: PhoneCall,
                title: c.callTrackTitle,
                desc: c.callTrackDesc,
                stat: `${store.trackedCalls.length} ${lang === 'fr' ? 'appels suivis' : lang === 'es' ? 'llamadas' : 'tracked calls'}`,
              },
              {
                id: 'missed-call-sms' as CrmViewId,
                icon: PhoneMissed,
                title: c.missedSmsTitle,
                desc: c.missedSmsDesc,
                stat: `${store.missedSmsLogs.length} ${lang === 'fr' ? 'SMS envoyés' : lang === 'es' ? 'SMS' : 'SMS sent'}`,
              },
              {
                id: 'call-recordings' as CrmViewId,
                icon: Headphones,
                title: c.recordingsTitle,
                desc: c.recordingsDesc,
                stat: `${store.callRecordings.length} ${lang === 'fr' ? 'transcriptions' : lang === 'es' ? 'transcripciones' : 'transcripts'}`,
              },
              {
                id: 'social-dms' as CrmViewId,
                icon: MessageCircle,
                title: c.socialDmsTitle,
                desc: c.socialDmsDesc,
                stat: `${store.socialThreads.length} ${lang === 'fr' ? 'conversations' : lang === 'es' ? 'conversaciones' : 'threads'}`,
              },
              {
                id: 'email-automation' as CrmViewId,
                icon: Mail,
                title: c.emailAutoTitle,
                desc: c.emailAutoDesc,
                stat: `${store.emailSequences.filter((s) => s.active).length} ${lang === 'fr' ? 'scénarios actifs' : lang === 'es' ? 'activas' : 'active'}`,
              },
              {
                id: 'reputation' as CrmViewId,
                icon: ShieldCheck,
                title: c.reputationTitle,
                desc: c.reputationDesc,
                stat: `${store.reputationEntries.filter((r) => r.status === 'pending' || r.status === 'escalated').length} ${lang === 'fr' ? 'à traiter' : lang === 'es' ? 'pendientes' : 'open'}`,
              },
              {
                id: 'review-requests' as CrmViewId,
                icon: Send,
                title: c.reviewReqTitle,
                desc: c.reviewReqDesc,
                stat: `${store.reviews.filter((r) => r.status !== 'Received').length} ${lang === 'fr' ? 'en attente' : lang === 'es' ? 'pendientes' : 'pending'}`,
              },
              {
                id: 'review-cards' as CrmViewId,
                icon: Sparkles,
                title: c.reviewCardTitle,
                desc: c.reviewCardDesc,
                stat: `${store.reviewCards.length} ${lang === 'fr' ? 'modèles' : lang === 'es' ? 'diseños' : 'designs'}`,
              },
              {
                id: 'review-reminders' as CrmViewId,
                icon: BellRing,
                title: c.reviewRemTitle,
                desc: c.reviewRemDesc,
                stat: `${store.reviewReminders.filter((r) => r.active).length} ${lang === 'fr' ? 'actives' : lang === 'es' ? 'activas' : 'active'}`,
              },
              {
                id: 'past-campaigns' as CrmViewId,
                icon: UserCheck,
                title: c.pastCampTitle,
                desc: c.pastCampDesc,
                stat: `${store.pastReviewCampaigns.filter((x) => x.status === 'active').length} ${lang === 'fr' ? 'actives' : lang === 'es' ? 'activas' : 'active'}`,
              },
              {
                id: 'gbp-integration' as CrmViewId,
                icon: MapPin,
                title: c.gbpTitle,
                desc: c.gbpDesc,
                stat: `${[
                  store.gbpProfile.businessName,
                  store.gbpProfile.primaryCategory,
                  store.gbpProfile.phone,
                  store.gbpProfile.address,
                  store.gbpProfile.openingHours,
                  store.gbpProfile.websiteUrl,
                  store.gbpProfile.reviewUrl,
                  store.gbpProfile.mapsUrl,
                  store.gbpProfile.description.length >= 100 ? 'ok' : '',
                ].filter(Boolean).length}/9 ${lang === 'fr' ? 'prêts' : lang === 'es' ? 'listos' : 'ready'}`,
              },
              {
                id: 'ai-review-replies' as CrmViewId,
                icon: Wand2,
                title: c.aiReplyTitle,
                desc: c.aiReplyDesc,
                stat: `${store.reputationEntries.filter((x) => x.status === 'pending' || x.status === 'escalated').length} ${lang === 'fr' ? 'à répondre' : lang === 'es' ? 'pendientes' : 'pending'}`,
              },
              {
                id: 'review-to-social' as CrmViewId,
                icon: Share2,
                title: c.revSocialTitle,
                desc: c.revSocialDesc,
                stat: `${store.reputationEntries.filter((x) => x.rating === 5 && x.comment.trim()).length} ${lang === 'fr' ? 'avis 5★' : lang === 'es' ? 'reseñas 5★' : '5★ reviews'}`,
              },
              {
                id: 'review-alerts' as CrmViewId,
                icon: Bell,
                title: c.revAlertsTitle,
                desc: c.revAlertsDesc,
                stat: `${store.reputationEntries.filter((x) => x.status === 'escalated' || (x.status === 'pending' && x.rating <= store.reviewAlertRule.lowRatingThreshold)).length} ${lang === 'fr' ? 'urgentes' : lang === 'es' ? 'urgentes' : 'urgent'}`,
              },
              {
                id: 'social-planner' as CrmViewId,
                icon: CalendarDays,
                title: c.socialPlannerTitle,
                desc: c.socialPlannerDesc,
                stat: `${store.campaigns.filter((x) => x.status === 'Scheduled').length} ${lang === 'fr' ? 'programmés' : lang === 'es' ? 'programados' : 'scheduled'}`,
              },
              {
                id: 'social-accounts' as CrmViewId,
                icon: Globe,
                title: c.socialAccTitle,
                desc: c.socialAccDesc,
                stat: `${store.socialAccounts.length} ${lang === 'fr' ? 'comptes' : lang === 'es' ? 'cuentas' : 'accounts'}`,
              },
              {
                id: 'reviews' as CrmViewId,
                icon: Star,
                title: c.cardReviewsTitle,
                desc: c.cardReviewsDesc,
                stat: c.reviewsStat(store.reviews.length, avgStars),
              },
              {
                id: 'customers' as CrmViewId,
                icon: Users,
                title: c.cardCustomersTitle,
                desc: c.cardCustomersDesc,
                stat: c.customersStat(store.customers.length),
              },
              {
                id: 'comms' as CrmViewId,
                icon: MessageSquare,
                title: c.cardMessagesTitle,
                desc: c.cardMessagesDesc,
                stat: c.messagesStat(store.comms.length),
              },
              {
                id: 'marketing' as CrmViewId,
                icon: Megaphone,
                title: c.cardPostsTitle,
                desc: c.cardPostsDesc,
                stat: c.postsStat(store.campaigns.length),
              },
            ]).map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveView(card.id)}
                  className={`group text-left rounded-2xl border bg-white dark:bg-[#0D1117] p-7 hover:border-[#16B8A6] transition-colors flex flex-col justify-between gap-5 ${
                    card.id === 'ai-reception' || card.id === 'call-tracking'
                      ? 'border-[#16B8A6]/40 bg-[#16B8A6]/[0.03]'
                      : 'border-[#E5EAF1] dark:border-slate-800'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#16B8A6]/12 text-[#0E7A6E] dark:text-[#16B8A6]">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="text-sm font-medium text-[#64748B] dark:text-slate-400 tabular-nums">
                        {card.stat}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#14213D] dark:text-white">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569] dark:text-slate-300 max-w-md">
                      {card.desc}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E7A6E] dark:text-[#16B8A6] group-hover:gap-2.5 transition-all">
                    <span>{c.open}</span>
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Calm bottom helper strip */}
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-display text-base font-bold text-[#14213D] dark:text-white">
                {c.quickCallBannerTitle}
              </p>
              <p className="text-sm text-[#64748B] dark:text-slate-400">
                {c.quickCallBannerDesc}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveView('more')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#D8E1EC] dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] transition-colors"
              >
                <Grid2x2 className="h-4 w-4" />
                <span>{c.moreShortcut}</span>
              </button>
              <button
                type="button"
                onClick={openCallModal}
                className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-5 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
              >
                <PhoneCall className="h-4 w-4" />
                <span>{c.newCall}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── ALL TOOLS DIRECTORY (NO CROWDED TABS) ─────────────────────────── */}
      {currentView === 'more' && (
        <div className="space-y-8">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">
              {c.moreTitle}
            </h2>
            <p className="text-sm text-[#64748B] dark:text-slate-400">
              {c.moreSubtitle}
            </p>
          </div>

          <section className="space-y-4">
            <h3 className="text-sm font-bold text-[#14213D] dark:text-slate-200">
              {c.essentialsTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                type="button"
                onClick={() => setActiveView('ai-reception')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <Bot className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.voiceTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.voiceDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('call-tracking')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <PhoneCall className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.callTrackTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.callTrackDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('missed-call-sms')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <PhoneMissed className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.missedSmsTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.missedSmsDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('call-recordings')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <Headphones className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.recordingsTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.recordingsDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('social-dms')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <MessageCircle className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.socialDmsTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.socialDmsDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('email-automation')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <Mail className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.emailAutoTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.emailAutoDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('reputation')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <ShieldCheck className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.reputationTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.reputationDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('review-requests')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <Send className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.reviewReqTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.reviewReqDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('review-cards')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <Sparkles className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.reviewCardTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.reviewCardDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('review-reminders')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <BellRing className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.reviewRemTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.reviewRemDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('past-campaigns')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <UserCheck className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.pastCampTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.pastCampDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('gbp-integration')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <MapPin className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.gbpTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.gbpDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('ai-review-replies')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <Wand2 className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.aiReplyTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.aiReplyDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('review-to-social')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <Share2 className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.revSocialTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.revSocialDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('review-alerts')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <Bell className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.revAlertsTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.revAlertsDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('social-planner')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <CalendarDays className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.socialPlannerTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.socialPlannerDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('social-accounts')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <Globe className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.socialAccTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.socialAccDesc}</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('settings')}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 hover:border-[#16B8A6] transition-colors space-y-2"
              >
                <Settings className="h-6 w-6 text-[#16B8A6]" />
                <p className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.settingsTitle}
                </p>
                <p className="text-sm text-[#475569] dark:text-slate-300">{c.settingsDesc}</p>
              </button>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-sm font-bold text-[#14213D] dark:text-slate-200">
              {c.businessTitle}
            </h3>
            {enabledSuiteItems.length === 0 ? (
              <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 text-sm text-[#64748B] dark:text-slate-400">
                {c.businessEmpty}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {enabledSuiteItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveView(item.id)}
                      className="text-left rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 hover:border-[#16B8A6] transition-colors space-y-2"
                    >
                      <Icon className="h-5 w-5 text-[#16B8A6]" />
                      <p className="font-display text-base font-bold text-[#14213D] dark:text-white">
                        {item.label[lang]}
                      </p>
                      <p className="text-sm text-[#475569] dark:text-slate-300">
                        {item.desc[lang]}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* ── ACTIVE SUB-PAGE ───────────────────────────────────────────────── */}
      <div>
        {currentView === 'dashboard' && (
          <CrmDashboardView
            customers={store.customers}
            leads={store.leads}
            jobs={store.jobs}
            estimates={store.estimates}
            invoices={store.invoices}
            team={store.team}
            settings={store.settings}
            onQuickNavigate={(tab) => setActiveView(tab)}
          />
        )}

        {currentView === 'customers' && (
          <CrmCustomersView
            lang={lang}
            customers={store.customers}
            comms={store.comms}
            reviews={store.reviews}
            jobs={store.jobs}
            estimates={store.estimates}
            invoices={store.invoices}
            settings={store.settings}
            showJobs={isSuiteAllowed('jobs')}
            showEstimates={isSuiteAllowed('estimates')}
            showInvoices={isSuiteAllowed('invoices')}
            onSave={store.saveCustomer}
            onDelete={store.deleteCustomer}
            onSaveComm={store.saveComm}
            onSaveReview={store.saveReview}
            onCreateJobFor={openJobForCustomer}
            onCreateEstimateFor={openEstimateForCustomer}
            onCreateInvoiceFor={openInvoiceForCustomer}
          />
        )}

        {currentView === 'leads' && (
          <CrmLeadsView
            leads={store.leads}
            team={store.team}
            settings={store.settings}
            onSave={store.saveLead}
            onDelete={store.deleteLead}
            onConvertLead={handleConvertLead}
          />
        )}

        {currentView === 'calendar' && (
          <CrmCalendarView
            jobs={store.jobs}
            team={store.team}
            onBookNew={openJobFromCalendarDate}
            onSelectJob={openExistingJob}
          />
        )}

        {currentView === 'jobs' && (
          <CrmJobsView
            key={jobModalSeed ? `job-seed-${jobModalSeed.key}` : 'jobs-default'}
            jobs={store.jobs}
            customers={store.customers}
            team={store.team}
            settings={store.settings}
            onSave={store.saveJob}
            onDelete={store.deleteJob}
            initialModalJob={jobModalSeed}
            onClearInitialModal={() => setJobModalSeed(null)}
          />
        )}

        {currentView === 'dispatch' && (
          <CrmDispatchView jobs={store.jobs} team={store.team} onUpdateJob={store.saveJob} />
        )}

        {currentView === 'team' && (
          <CrmTeamView
            team={store.team}
            jobs={store.jobs}
            onSave={store.saveTeamMember}
            onDelete={store.deleteTeamMember}
          />
        )}

        {currentView === 'estimates' && (
          <CrmEstimatesView
            key={estimateCustomerSeed ? `est-seed-${estimateCustomerSeed.key}` : 'estimates-default'}
            estimates={store.estimates}
            customers={store.customers}
            settings={store.settings}
            onSave={store.saveEstimate}
            onDelete={store.deleteEstimate}
            onConvertToInvoice={handleConvertEstimateToInvoice}
            onConvertToJob={handleConvertEstimateToJob}
            initialCustomerId={estimateCustomerSeed?.customerId || null}
            onClearInitial={() => setEstimateCustomerSeed(null)}
          />
        )}

        {currentView === 'invoices' && (
          <CrmInvoicesView
            key={invoiceCustomerSeed ? `inv-seed-${invoiceCustomerSeed.key}` : 'invoices-default'}
            invoices={store.invoices}
            customers={store.customers}
            settings={store.settings}
            onSave={store.saveInvoice}
            onDelete={store.deleteInvoice}
            initialCustomerId={invoiceCustomerSeed?.customerId || null}
            onClearInitial={() => setInvoiceCustomerSeed(null)}
          />
        )}

        {currentView === 'portal' && (
          <CrmPortalView
            customers={store.customers}
            jobs={store.jobs}
            estimates={store.estimates}
            invoices={store.invoices}
            settings={store.settings}
          />
        )}

        {currentView === 'comms' && (
          <CoreCommsHubView
            lang={lang}
            comms={store.comms}
            customers={store.customers}
            settings={store.settings}
            config={store.config}
            onSave={store.saveComm}
            onDelete={store.deleteComm}
            onSaveSettings={store.saveSettings}
            onSaveConfig={store.saveConfig}
          />
        )}

        {currentView === 'ai-reception' && (
          <VoiceAiStudioView
            lang={lang}
            agents={store.voiceAgents}
            comms={store.comms}
            customers={store.customers}
            settings={store.settings}
            config={store.config}
            onSaveAgent={store.saveVoiceAgent}
            onDeleteAgent={store.deleteVoiceAgent}
            onSaveConfig={store.saveConfig}
            onSaveComm={store.saveComm}
          />
        )}

        {currentView === 'call-tracking' && (
          <CallTrackingView
            lang={lang}
            trackingNumbers={store.trackingNumbers}
            trackedCalls={store.trackedCalls}
            customers={store.customers}
            onSaveNumber={store.saveTrackingNumber}
            onDeleteNumber={store.deleteTrackingNumber}
            onSaveCall={store.saveTrackedCall}
            onDeleteCall={store.deleteTrackedCall}
            onConvertCallerToCustomer={async (call) => {
              const customer = await store.saveCustomer({
                name: call.callerName || call.callerPhone,
                phone: call.callerPhone,
                email: '',
                street: '',
                city: store.settings.city || '',
                state: store.settings.state || '',
                postalCode: store.settings.postalCode || '',
                status: 'lead',
                source: call.trackingNumberLabel || call.sourceChannel,
                tags: ['Call Tracking'],
                notes: call.summary,
              });
              await store.saveTrackedCall(
                {
                  trackingNumberId: call.trackingNumberId,
                  trackingNumberLabel: call.trackingNumberLabel,
                  sourceChannel: call.sourceChannel,
                  callerName: call.callerName || customer.name,
                  callerPhone: call.callerPhone,
                  direction: call.direction,
                  outcome: 'converted',
                  durationSec: call.durationSec,
                  smsTextBackSent: call.smsTextBackSent,
                  needsFollowUp: false,
                  summary: call.summary,
                  customerId: customer.id,
                  calledAtIso: call.calledAtIso,
                },
                call.id,
              );
            }}
          />
        )}

        {currentView === 'missed-call-sms' && (
          <MissedCallSmsView
            lang={lang}
            rules={store.missedSmsRules}
            logs={store.missedSmsLogs}
            customers={store.customers}
            settings={store.settings}
            config={store.config}
            onSaveRule={store.saveMissedSmsRule}
            onDeleteRule={store.deleteMissedSmsRule}
            onSaveLog={store.saveMissedSmsLog}
            onDeleteLog={store.deleteMissedSmsLog}
            onConvertCallerToCustomer={async (log) => {
              const customer = await store.saveCustomer({
                name: log.callerName || log.callerPhone,
                phone: log.callerPhone,
                email: '',
                street: '',
                city: store.settings.city || '',
                state: store.settings.state || '',
                postalCode: store.settings.postalCode || '',
                status: 'lead',
                source: log.ruleName || 'Missed-Call SMS',
                tags: ['Missed-Call SMS'],
                notes: log.replyText || log.messageSent,
              });
              await store.saveMissedSmsLog(
                {
                  ruleId: log.ruleId,
                  ruleName: log.ruleName,
                  trigger: log.trigger,
                  callerName: log.callerName || customer.name,
                  callerPhone: log.callerPhone,
                  messageSent: log.messageSent,
                  replyText: log.replyText,
                  status: 'booked',
                  delaySeconds: log.delaySeconds,
                  customerId: customer.id,
                  sentAtIso: log.sentAtIso,
                },
                log.id,
              );
            }}
          />
        )}

        {currentView === 'call-recordings' && (
          <CallRecordingsView
            lang={lang}
            recordings={store.callRecordings}
            customers={store.customers}
            onSaveRecording={store.saveCallRecording}
            onDeleteRecording={store.deleteCallRecording}
            onConvertCallerToCustomer={async (rec) => {
              const customer = await store.saveCustomer({
                name: rec.callerName || rec.callerPhone,
                phone: rec.callerPhone,
                email: '',
                street: '',
                city: store.settings.city || '',
                state: store.settings.state || '',
                postalCode: store.settings.postalCode || '',
                status: 'lead',
                source: rec.sourceChannel || 'Call Recording',
                tags: rec.tags.slice(0, 6),
                notes: rec.summary || rec.transcript.slice(0, 300),
              });
              await store.saveCallRecording(
                {
                  callerName: rec.callerName || customer.name,
                  callerPhone: rec.callerPhone,
                  direction: rec.direction,
                  sourceChannel: rec.sourceChannel,
                  durationSec: rec.durationSec,
                  consentRecorded: rec.consentRecorded,
                  sentiment: rec.sentiment,
                  summary: rec.summary,
                  transcript: rec.transcript,
                  actionItems: rec.actionItems,
                  tags: rec.tags,
                  reviewed: true,
                  customerId: customer.id,
                  recordedAtIso: rec.recordedAtIso,
                },
                rec.id,
              );
            }}
          />
        )}

        {currentView === 'social-dms' && (
          <SocialDmsView
            lang={lang}
            threads={store.socialThreads}
            messagesByThread={store.socialMessages}
            customers={store.customers}
            config={store.config}
            subscribeMessages={store.subscribeSocialMessages}
            onSaveThread={store.saveSocialThread}
            onSendMessage={store.sendSocialMessage}
            onDeleteThread={store.deleteSocialThread}
            onConvertToCustomer={async (thread) => {
              const customer = await store.saveCustomer({
                name: thread.contactName,
                phone: thread.contactPhone || '',
                email: '',
                street: '',
                city: store.settings.city || '',
                state: store.settings.state || '',
                postalCode: store.settings.postalCode || '',
                status: 'lead',
                source: `Social DM (${thread.channel})`,
                tags: thread.tags.slice(0, 6),
                notes: thread.lastMessagePreview,
                ...(thread.channel === 'instagram' && thread.contactHandle ? { instagram: thread.contactHandle } : {}),
                ...(thread.channel === 'facebook' && thread.contactHandle ? { facebook: thread.contactHandle } : {}),
                ...(thread.channel === 'whatsapp' && thread.contactPhone ? { whatsapp: thread.contactPhone } : {}),
              });
              await store.saveSocialThread(
                {
                  channel: thread.channel,
                  contactName: thread.contactName,
                  contactHandle: thread.contactHandle,
                  ...(thread.contactPhone ? { contactPhone: thread.contactPhone } : {}),
                  status: 'booked',
                  unreadCount: 0,
                  lastMessagePreview: thread.lastMessagePreview,
                  lastMessageAtIso: thread.lastMessageAtIso,
                  tags: thread.tags,
                  customerId: customer.id,
                  ...(thread.assignedTo ? { assignedTo: thread.assignedTo } : {}),
                },
                thread.id,
              );
            }}
          />
        )}

        {currentView === 'email-automation' && (
          <EmailAutomationView
            lang={lang}
            sequences={store.emailSequences}
            logs={store.emailLogs}
            customers={store.customers}
            settings={store.settings}
            config={store.config}
            onSaveSequence={store.saveEmailSequence}
            onDeleteSequence={store.deleteEmailSequence}
            onSaveLog={store.saveEmailLog}
            onDeleteLog={store.deleteEmailLog}
            onConvertRecipientToCustomer={async (log) => {
              const customer = await store.saveCustomer({
                name: log.recipientName || log.recipientEmail,
                phone: '',
                email: log.recipientEmail,
                street: '',
                city: store.settings.city || '',
                state: store.settings.state || '',
                postalCode: store.settings.postalCode || '',
                status: 'lead',
                source: log.sequenceName || 'Email Automation',
                tags: ['Email Auto'],
                notes: log.subject,
              });
              await store.saveEmailLog(
                {
                  sequenceId: log.sequenceId,
                  sequenceName: log.sequenceName,
                  trigger: log.trigger,
                  recipientName: log.recipientName || customer.name,
                  recipientEmail: log.recipientEmail,
                  subject: log.subject,
                  bodySent: log.bodySent,
                  status: log.status,
                  customerId: customer.id,
                  sentAtIso: log.sentAtIso,
                },
                log.id,
              );
            }}
          />
        )}

        {currentView === 'reputation' && (
          <ReputationView
            lang={lang}
            entries={store.reputationEntries}
            customers={store.customers}
            settings={store.settings}
            onSaveEntry={store.saveReputationEntry}
            onDeleteEntry={store.deleteReputationEntry}
            onConvertAuthorToCustomer={async (entry) => {
              const customer = await store.saveCustomer({
                name: entry.authorName,
                phone: '',
                email: '',
                street: '',
                city: store.settings.city || '',
                state: store.settings.state || '',
                postalCode: store.settings.postalCode || '',
                status: 'lead',
                source: `Reputation (${entry.platform})`,
                tags: ['Réputation'],
                notes: entry.comment,
              });
              await store.saveReputationEntry(
                {
                  platform: entry.platform,
                  authorName: entry.authorName,
                  rating: entry.rating,
                  comment: entry.comment,
                  replyText: entry.replyText,
                  status: entry.status,
                  sentiment: entry.sentiment,
                  verified: entry.verified,
                  customerId: customer.id,
                  reviewedAtIso: entry.reviewedAtIso,
                },
                entry.id,
              );
            }}
          />
        )}

        {currentView === 'review-requests' && (
          <ReviewRequestsView
            lang={lang}
            reviews={store.reviews}
            customers={store.customers}
            settings={store.settings}
            config={store.config}
            onSaveReview={store.saveReview}
            onDeleteReview={store.deleteReview}
            onSaveConfig={store.saveConfig}
            onCreateSocialDraft={handleCreateSocialDraft}
          />
        )}

        {currentView === 'review-cards' && (
          <ReviewCardStudioView
            lang={lang}
            cards={store.reviewCards}
            settings={store.settings}
            config={store.config}
            onSaveCard={store.saveReviewCard}
            onDeleteCard={store.deleteReviewCard}
          />
        )}

        {currentView === 'review-reminders' && (
          <ReviewRemindersView
            lang={lang}
            reminders={store.reviewReminders}
            reviews={store.reviews}
            customers={store.customers}
            settings={store.settings}
            config={store.config}
            onSaveReminder={store.saveReviewReminder}
            onDeleteReminder={store.deleteReviewReminder}
            onSaveReview={store.saveReview}
          />
        )}

        {currentView === 'past-campaigns' && (
          <PastCustomerCampaignsView
            lang={lang}
            campaigns={store.pastReviewCampaigns}
            customers={store.customers}
            reviews={store.reviews}
            settings={store.settings}
            config={store.config}
            onSaveCampaign={store.savePastReviewCampaign}
            onDeleteCampaign={store.deletePastReviewCampaign}
            onSaveReview={store.saveReview}
          />
        )}

        {currentView === 'gbp-integration' && (
          <GbpIntegrationView
            lang={lang}
            profile={store.gbpProfile}
            settings={store.settings}
            config={store.config}
            reputationEntries={store.reputationEntries}
            onSaveProfile={store.saveGbpProfile}
            onSaveConfig={store.saveConfig}
          />
        )}

        {currentView === 'ai-review-replies' && (
          <AiReviewRepliesView
            lang={lang}
            reputationEntries={store.reputationEntries}
            templates={store.replyTemplates}
            settings={store.settings}
            onSaveEntry={store.saveReputationEntry}
            onSaveTemplate={store.saveReplyTemplate}
            onDeleteTemplate={store.deleteReplyTemplate}
          />
        )}

        {currentView === 'review-to-social' && (
          <ReviewToSocialView
            lang={lang}
            reputationEntries={store.reputationEntries}
            reviewRequests={store.reviews}
            campaigns={store.campaigns}
            settings={store.settings}
            onSaveCampaign={store.saveCampaign}
            onDeleteCampaign={store.deleteCampaign}
          />
        )}

        {currentView === 'review-alerts' && (
          <ReviewAlertsView
            lang={lang}
            rule={store.reviewAlertRule}
            reputationEntries={store.reputationEntries}
            missedSmsLogs={store.missedSmsLogs}
            settings={store.settings}
            onSaveRule={store.saveReviewAlertRule}
            onSaveEntry={store.saveReputationEntry}
            onNavigate={setActiveView}
          />
        )}

        {currentView === 'social-planner' && (
          <SocialPlannerView
            lang={lang}
            campaigns={store.campaigns}
            onSaveCampaign={store.saveCampaign}
            onDeleteCampaign={store.deleteCampaign}
            onNavigate={setActiveView}
          />
        )}

        {currentView === 'social-accounts' && (
          <SocialAccountsView
            lang={lang}
            accounts={store.socialAccounts}
            campaigns={store.campaigns}
            onSaveAccount={store.saveSocialAccount}
            onDeleteAccount={store.deleteSocialAccount}
            onNavigate={setActiveView}
          />
        )}

        {currentView === 'reviews' && (
          <CoreReviewsSuiteView
            reviews={store.reviews}
            customers={store.customers}
            settings={store.settings}
            config={store.config}
            onSaveReview={store.saveReview}
            onDeleteReview={store.deleteReview}
            onSaveConfig={store.saveConfig}
            onCreateSocialDraft={handleCreateSocialDraft}
          />
        )}

        {currentView === 'marketing' && (
          <CoreSocialSuiteView
            campaigns={store.campaigns}
            onSave={store.saveCampaign}
            onDelete={store.deleteCampaign}
          />
        )}

        {currentView === 'automations' && (
          <CrmAutomationsView config={store.config} onSaveConfig={store.saveConfig} />
        )}

        {currentView === 'insights' && (
          <CrmInsightsView
            leads={store.leads}
            jobs={store.jobs}
            estimates={store.estimates}
            invoices={store.invoices}
            settings={store.settings}
            onNavigateTab={(tab) => setActiveView(tab)}
          />
        )}

        {currentView === 'reports' && (
          <CrmReportsView
            customers={store.customers}
            leads={store.leads}
            jobs={store.jobs}
            estimates={store.estimates}
            invoices={store.invoices}
            team={store.team}
            settings={store.settings}
          />
        )}

        {currentView === 'settings' && (
          <CrmSettingsView settings={store.settings} onSave={store.saveSettings} />
        )}
      </div>

      {/* Mid-Phone-Call Intake Modal */}
      <CrmModal
        open={callModalOpen}
        title={c.modalTitle}
        subtitle={c.modalSubtitle}
        onClose={() => setCallModalOpen(false)}
      >
        <form onSubmit={handleQuickCallSubmit} className="space-y-4">
          {callErr && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 dark:border-rose-900/60 dark:bg-rose-950/40 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-200">
              {callErr}
            </div>
          )}

          {/* Call Type + Live Duration Timer */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex flex-1 min-w-[220px] rounded-xl bg-[#EEF2F6] dark:bg-slate-800 p-1">
              {([
                ['inbound', c.callInbound],
                ['outbound', c.callOutbound],
                ['missed', c.callMissed],
              ] as const).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() =>
                    setCallForm({
                      ...callForm,
                      callType: val,
                      needsFollowUp: val === 'missed' ? true : callForm.needsFollowUp,
                    })
                  }
                  className={`flex-1 rounded-lg px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    callForm.callType === val
                      ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm'
                      : 'text-[#64748B] dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAF1] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200 tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#16B8A6]" />
              <span>{c.timerLabel}:</span>
              <span className="font-mono-data">{formatCallDuration(callSeconds)}</span>
            </div>
          </div>

          {/* Save Mode (only shows Lead / Visit when enabled in Section 2) */}
          {(isSuiteAllowed('leads') || isSuiteAllowed('jobs')) && (
            <div className="inline-flex w-full rounded-xl bg-[#EEF2F6] dark:bg-slate-800 p-1">
              <button
                type="button"
                onClick={() => setCallForm({ ...callForm, mode: 'call' })}
                className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-colors ${
                  callForm.mode === 'call'
                    ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm'
                    : 'text-[#64748B] dark:text-slate-300'
                }`}
              >
                {c.modeCall}
              </button>
              {isSuiteAllowed('leads') && (
                <button
                  type="button"
                  onClick={() => setCallForm({ ...callForm, mode: 'lead' })}
                  className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-colors ${
                    callForm.mode === 'lead'
                      ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm'
                      : 'text-[#64748B] dark:text-slate-300'
                  }`}
                >
                  {c.modeLead}
                </button>
              )}
              {isSuiteAllowed('jobs') && (
                <button
                  type="button"
                  onClick={() => setCallForm({ ...callForm, mode: 'job' })}
                  className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-colors ${
                    callForm.mode === 'job'
                      ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm'
                      : 'text-[#64748B] dark:text-slate-300'
                  }`}
                >
                  {c.modeJob}
                </button>
              )}
            </div>
          )}

          {/* Duplicate Detection Banner when Phone Matches Existing Customer */}
          {matchedCaller && (
            <div className="rounded-xl border border-[#16B8A6]/40 bg-[#F0FDFA] dark:bg-[#16B8A6]/10 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="space-y-0.5 min-w-0">
                <p className="font-bold text-[#0E7A6E] dark:text-[#16B8A6] inline-flex items-center gap-1.5">
                  <UserPlus className="h-3.5 w-3.5 shrink-0" />
                  <span>{c.matchedBanner(matchedCaller.name)}</span>
                </p>
                {activeMatchedCustomer && (
                  <p className="text-[#475569] dark:text-slate-300">{c.matchedHint}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  setIgnoreMatchId(activeMatchedCustomer ? matchedCaller.id : null)
                }
                className="font-semibold text-[#14213D] dark:text-white underline hover:no-underline shrink-0"
              >
                {activeMatchedCustomer ? c.createNewAnyway : c.useExisting}
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className={crmLabelClass}>{c.callerPhone}</label>
              <input
                autoFocus
                type="tel"
                value={callForm.phone}
                onChange={(e) => {
                  setIgnoreMatchId(null);
                  setCallForm({ ...callForm, phone: e.target.value });
                }}
                placeholder="+1 (512) 555-0199"
                className={`${crmInputClass} tabular-nums`}
                required
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.callerName}</label>
              <input
                value={activeMatchedCustomer ? activeMatchedCustomer.name : callForm.name}
                onChange={(e) => setCallForm({ ...callForm, name: e.target.value })}
                disabled={Boolean(activeMatchedCustomer)}
                placeholder="e.g. Laura Bennett"
                className={`${crmInputClass} disabled:opacity-75`}
                required={!activeMatchedCustomer}
              />
            </div>

            <div className="sm:col-span-2 flex flex-wrap gap-4 text-xs font-medium text-[#334155] dark:text-slate-300">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={callForm.sameWhatsApp}
                  onChange={(e) => setCallForm({ ...callForm, sameWhatsApp: e.target.checked })}
                  className="rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
                />
                <MessageCircle className="h-3.5 w-3.5 text-[#16B8A6]" />
                <span>{c.whatsappToggle}</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={callForm.needsFollowUp}
                  onChange={(e) => setCallForm({ ...callForm, needsFollowUp: e.target.checked })}
                  className="rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
                />
                <span>{c.followUpToggle}</span>
              </label>
            </div>

            <div className={callForm.mode === 'call' ? 'sm:col-span-2' : ''}>
              <label className={crmLabelClass}>{c.serviceNeeded}</label>
              <input
                value={callForm.serviceNeeded}
                onChange={(e) => setCallForm({ ...callForm, serviceNeeded: e.target.value })}
                placeholder="e.g. AC Repair, Leak Check"
                className={crmInputClass}
              />
            </div>
            {callForm.mode !== 'call' && (
              <div>
                <label className={crmLabelClass}>
                  {c.estValue} ({store.settings.currency})
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={callForm.estimatedValue}
                  onChange={(e) => setCallForm({ ...callForm, estimatedValue: e.target.value })}
                  placeholder="350"
                  className={`${crmInputClass} tabular-nums`}
                />
              </div>
            )}

            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{c.addressSearch}</label>
              <CustomerAddressAutocomplete
                onSelectPlace={(addr: PickedPlaceAddress) =>
                  setCallForm((prev) => ({
                    ...prev,
                    street: addr.street || prev.street,
                    city: addr.city || prev.city,
                    state: addr.state || prev.state,
                    postalCode: addr.postalCode || prev.postalCode,
                    lat: addr.lat || prev.lat,
                    lng: addr.lng || prev.lng,
                    mapsUrl: addr.mapsUrl || prev.mapsUrl,
                  }))
                }
              />
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-end gap-2">
              <div className="flex-1 min-w-[200px]">
                <label className={crmLabelClass}>{c.street}</label>
                <input
                  value={callForm.street}
                  onChange={(e) => setCallForm({ ...callForm, street: e.target.value })}
                  placeholder="e.g. 812 Lamar Blvd"
                  className={crmInputClass}
                />
              </div>
              <button
                type="button"
                onClick={handleCallUseGps}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] whitespace-nowrap"
              >
                <Navigation className="h-3.5 w-3.5 text-[#16B8A6]" />
                <span>{c.useGps}</span>
              </button>
            </div>
            <div>
              <label className={crmLabelClass}>{c.city}</label>
              <input
                value={callForm.city}
                onChange={(e) => setCallForm({ ...callForm, city: e.target.value })}
                placeholder="Austin"
                className={crmInputClass}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={crmLabelClass}>{c.state}</label>
                <input
                  value={callForm.state}
                  onChange={(e) => setCallForm({ ...callForm, state: e.target.value })}
                  placeholder="TX"
                  className={crmInputClass}
                />
              </div>
              <div>
                <label className={crmLabelClass}>{c.zip}</label>
                <input
                  value={callForm.postalCode}
                  onChange={(e) => setCallForm({ ...callForm, postalCode: e.target.value })}
                  placeholder="78701"
                  className={crmInputClass}
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{c.mapsLink}</label>
              <input
                value={callForm.mapsUrl}
                onChange={(e) => setCallForm({ ...callForm, mapsUrl: e.target.value })}
                placeholder="https://maps.app.goo.gl/..."
                className={crmInputClass}
              />
            </div>

            {callForm.mode === 'job' && isSuiteAllowed('jobs') && (
              <>
                <div>
                  <label className={crmLabelClass}>{c.visitDate}</label>
                  <input
                    type="date"
                    value={callForm.scheduledDate}
                    onChange={(e) => setCallForm({ ...callForm, scheduledDate: e.target.value })}
                    className={crmInputClass}
                  />
                </div>
                <div>
                  <label className={crmLabelClass}>{c.visitTime}</label>
                  <input
                    type="time"
                    value={callForm.scheduledTime}
                    onChange={(e) => setCallForm({ ...callForm, scheduledTime: e.target.value })}
                    className={crmInputClass}
                  />
                </div>
              </>
            )}

            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{c.email}</label>
              <input
                type="email"
                value={callForm.email}
                onChange={(e) => setCallForm({ ...callForm, email: e.target.value })}
                placeholder="caller@example.com"
                className={crmInputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{c.notes}</label>
              <textarea
                rows={2}
                value={callForm.notes}
                onChange={(e) => setCallForm({ ...callForm, notes: e.target.value })}
                placeholder="Gate code, urgency, preferred callback time..."
                className={crmInputClass}
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setCallModalOpen(false)}
              className="rounded-xl border border-[#D8E1EC] dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-[#475569] dark:text-slate-300"
            >
              {c.cancel}
            </button>
            <button
              type="submit"
              disabled={callSaving}
              className="rounded-xl bg-[#16B8A6] px-6 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] disabled:opacity-50"
            >
              {callSaving
                ? c.saving
                : callForm.mode === 'job' && isSuiteAllowed('jobs')
                  ? c.saveJob
                  : callForm.mode === 'lead' && isSuiteAllowed('leads')
                    ? c.saveLead
                    : c.saveCall}
            </button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}
