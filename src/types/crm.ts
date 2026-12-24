export type CrmSection =
  | 'dashboard'
  | 'customers'
  | 'leads'
  | 'calendar'
  | 'jobs'
  | 'dispatch'
  | 'team'
  | 'estimates'
  | 'invoices'
  | 'portal'
  | 'comms'
  | 'ai-reception'
  | 'call-tracking'
  | 'missed-call-sms'
  | 'call-recordings'
  | 'social-dms'
  | 'email-automation'
  | 'reputation'
  | 'review-requests'
  | 'review-cards'
  | 'review-reminders'
  | 'past-campaigns'
  | 'gbp-integration'
  | 'ai-review-replies'
  | 'review-to-social'
  | 'review-alerts'
  | 'social-planner'
  | 'social-accounts'
  | 'reviews'
  | 'marketing'
  | 'automations'
  | 'insights'
  | 'reports'
  | 'settings';

export type CustomerStatus = 'active' | 'lead' | 'inactive';

export type LeadStatus =
  | 'New'
  | 'Contacted'
  | 'Qualified'
  | 'Estimate Sent'
  | 'Negotiation'
  | 'Won'
  | 'Lost';

export const LEAD_STATUSES: LeadStatus[] = [
  'New',
  'Contacted',
  'Qualified',
  'Estimate Sent',
  'Negotiation',
  'Won',
  'Lost',
];

export type JobStatus =
  | 'New'
  | 'Scheduled'
  | 'Dispatched'
  | 'In Progress'
  | 'Completed'
  | 'Cancelled';

export const JOB_STATUSES: JobStatus[] = [
  'New',
  'Scheduled',
  'Dispatched',
  'In Progress',
  'Completed',
  'Cancelled',
];

export type TeamRole =
  | 'Account Owner'
  | 'Administrator'
  | 'Manager'
  | 'Dispatcher'
  | 'Technician'
  | 'Sales Representative';

export const TEAM_ROLES: TeamRole[] = [
  'Account Owner',
  'Administrator',
  'Manager',
  'Dispatcher',
  'Technician',
  'Sales Representative',
];

export type EstimateStatus = 'Draft' | 'Sent' | 'Approved' | 'Declined';
export const ESTIMATE_STATUSES: EstimateStatus[] = ['Draft', 'Sent', 'Approved', 'Declined'];

export type InvoiceStatus = 'Draft' | 'Sent' | 'Paid' | 'Overdue';
export const INVOICE_STATUSES: InvoiceStatus[] = ['Draft', 'Sent', 'Paid', 'Overdue'];

export type CurrencyCode = 'USD' | 'CAD' | 'EUR';

export interface CrmCustomer {
  id: string;
  ownerId: string;
  name: string;
  phone: string;
  email: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  lat?: number;
  lng?: number;
  mapsUrl?: string;
  website?: string;
  facebook?: string;
  instagram?: string;
  whatsapp?: string;
  status: CustomerStatus;
  source: string;
  tags: string[];
  notes: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmLead {
  id: string;
  ownerId: string;
  name: string;
  phone: string;
  email: string;
  source: string;
  serviceNeeded: string;
  estimatedValue: number;
  status: LeadStatus;
  assigneeName: string;
  followUpDate: string;
  notes: string;
  convertedCustomerId?: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmJob {
  id: string;
  ownerId: string;
  customerId: string;
  customerName: string;
  title: string;
  description: string;
  address: string;
  technicianName: string;
  scheduledDate: string;
  scheduledTime: string;
  durationMins: number;
  status: JobStatus;
  laborCost: number;
  materialsCost: number;
  notes: string;
  signedBy: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmTeamMember {
  id: string;
  ownerId: string;
  name: string;
  role: TeamRole;
  phone: string;
  email: string;
  specialty: string;
  status: 'active' | 'off';
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmEstimate {
  id: string;
  ownerId: string;
  customerId: string;
  customerName: string;
  number: string;
  title: string;
  lineSummary: string;
  subtotal: number;
  discount: number;
  taxRate: number;
  total: number;
  status: EstimateStatus;
  notes: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmInvoice {
  id: string;
  ownerId: string;
  customerId: string;
  customerName: string;
  number: string;
  title: string;
  lineSummary: string;
  subtotal: number;
  discount: number;
  taxRate: number;
  total: number;
  amountPaid: number;
  status: InvoiceStatus;
  dueDate: string;
  notes: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmSettings {
  ownerId: string;
  companyName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  timezone: string;
  currency: CurrencyCode;
  taxRate: number;
  enabledModules: string[];
  updatedAtIso: string;
}

export type CommChannel = 'Call' | 'SMS' | 'Email' | 'Missed Call';
export const COMM_CHANNELS: CommChannel[] = ['Call', 'SMS', 'Email', 'Missed Call'];
export type CommDirection = 'Inbound' | 'Outbound';
export type CommStatus = 'Logged' | 'Draft' | 'Follow-up';

export interface CrmCommLog {
  id: string;
  ownerId: string;
  customerId: string;
  customerName: string;
  channel: CommChannel;
  direction: CommDirection;
  summary: string;
  status: CommStatus;
  createdAtIso: string;
  updatedAtIso: string;
}

export type ReviewChannel = 'SMS' | 'Email' | 'QR';
export const REVIEW_CHANNELS: ReviewChannel[] = ['SMS', 'Email', 'QR'];
export type ReviewStatus = 'Requested' | 'Clicked' | 'Received';
export const REVIEW_STATUSES: ReviewStatus[] = ['Requested', 'Clicked', 'Received'];

export interface CrmReviewRequest {
  id: string;
  ownerId: string;
  customerId: string;
  customerName: string;
  channel: ReviewChannel;
  status: ReviewStatus;
  rating: number;
  notes: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export type CampaignChannel = 'Google Post' | 'Facebook' | 'Instagram' | 'SMS Promo' | 'Email';
export const CAMPAIGN_CHANNELS: CampaignChannel[] = ['Google Post', 'Facebook', 'Instagram', 'SMS Promo', 'Email'];
export type CampaignStatus = 'Draft' | 'Scheduled' | 'Published';
export const CAMPAIGN_STATUSES: CampaignStatus[] = ['Draft', 'Scheduled', 'Published'];

export interface CrmCampaign {
  id: string;
  ownerId: string;
  title: string;
  channel: CampaignChannel;
  scheduledDate: string;
  status: CampaignStatus;
  caption: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmConfig {
  ownerId: string;
  automations: string[];
  receptionistEnabled: boolean;
  receptionistGreeting: string;
  receptionistHours: string;
  receptionistForwardPhone: string;
  receptionistFaq: string;
  googleReviewUrl: string;
  updatedAtIso: string;
}

export type VoiceAgentLang = 'fr' | 'en' | 'es';
export type VoiceAgentGoalsMode = 'basic' | 'advanced';
export type VoiceAgentStatus = 'active' | 'draft';
export type VoiceWidgetPosition = 'bottom-right' | 'top-right' | 'bottom-left';
export type VoiceWidgetMode = 'voice' | 'voice-chat';
export type VoiceCollectField = 'name' | 'email' | 'address' | 'issue' | 'preferredDate';

export const VOICE_COLLECT_FIELDS: VoiceCollectField[] = [
  'name',
  'email',
  'address',
  'issue',
  'preferredDate',
];

export interface CrmVoiceAgent {
  id: string;
  ownerId: string;
  name: string;
  businessName: string;
  language: VoiceAgentLang;
  voiceId: string;
  voiceName: string;
  timezone: string;
  llmModel: string;
  initialMessage: string;
  goalsMode: VoiceAgentGoalsMode;
  collectFields: VoiceCollectField[];
  knowledgeBase: string;
  customPrompt: string;
  addSummaryNote: boolean;
  notifyEmail: boolean;
  triggerWorkflow: boolean;
  phoneNumber: string;
  backupEnabled: boolean;
  workingHoursEnabled: boolean;
  workingHours: string;
  status: VoiceAgentStatus;
  widgetEnabled: boolean;
  widgetTitle: string;
  widgetGreeting: string;
  widgetPosition: VoiceWidgetPosition;
  widgetColor: string;
  widgetMode: VoiceWidgetMode;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface VoiceCatalogEntry {
  id: string;
  name: string;
  language: VoiceAgentLang;
  accent: string;
  gender: 'female' | 'male';
  tone: { fr: string; en: string; es: string };
  highQuality: boolean;
  speechPitch: number;
  speechRate: number;
}

export const VOICE_LIBRARY: VoiceCatalogEntry[] = [
  {
    id: 'claire',
    name: 'Claire',
    language: 'fr',
    accent: 'Français (FR)',
    gender: 'female',
    tone: { fr: 'Chaleureuse et naturelle', en: 'Warm & conversational', es: 'Cálida y natural' },
    highQuality: true,
    speechPitch: 1.05,
    speechRate: 0.98,
  },
  {
    id: 'lucas',
    name: 'Lucas',
    language: 'fr',
    accent: 'Français (FR)',
    gender: 'male',
    tone: { fr: 'Calme et professionnel', en: 'Calm & professional', es: 'Tranquilo y profesional' },
    highQuality: true,
    speechPitch: 0.92,
    speechRate: 0.96,
  },
  {
    id: 'amandine',
    name: 'Amandine',
    language: 'fr',
    accent: 'Français (QC / CA)',
    gender: 'female',
    tone: { fr: 'Souriante et claire', en: 'Friendly & clear', es: 'Amable y clara' },
    highQuality: true,
    speechPitch: 1.1,
    speechRate: 1.02,
  },
  {
    id: 'jessica',
    name: 'Jessica',
    language: 'en',
    accent: 'English (US)',
    gender: 'female',
    tone: { fr: 'Amicale et fluide', en: 'Friendly & conversational', es: 'Amigable y fluida' },
    highQuality: true,
    speechPitch: 1.05,
    speechRate: 0.98,
  },
  {
    id: 'christopher',
    name: 'Christopher',
    language: 'en',
    accent: 'English (US)',
    gender: 'male',
    tone: { fr: 'Rassurant et direct', en: 'Friendly Guy Next Door', es: 'Cercano y confiable' },
    highQuality: true,
    speechPitch: 0.94,
    speechRate: 0.97,
  },
  {
    id: 'phil',
    name: 'Phil',
    language: 'en',
    accent: 'English (UK)',
    gender: 'male',
    tone: { fr: 'Posé et élégant', en: 'Calm & articulate', es: 'Sereno y claro' },
    highQuality: true,
    speechPitch: 0.9,
    speechRate: 0.94,
  },
  {
    id: 'sofia',
    name: 'Sofía',
    language: 'es',
    accent: 'Español (ES)',
    gender: 'female',
    tone: { fr: 'Accueillante et dynamique', en: 'Warm & upbeat', es: 'Acogedora y dinámica' },
    highQuality: true,
    speechPitch: 1.08,
    speechRate: 1.0,
  },
  {
    id: 'carlos',
    name: 'Carlos',
    language: 'es',
    accent: 'Español (US / LATAM)',
    gender: 'male',
    tone: { fr: 'Posé et sérieux', en: 'Clear & trustworthy', es: 'Claro y profesional' },
    highQuality: true,
    speechPitch: 0.93,
    speechRate: 0.96,
  },
];

export const VOICE_LLM_MODELS: Array<{
  id: string;
  label: string;
  pricePerMin: string;
  strikethroughPrice?: string;
  recommended?: boolean;
  badge: { fr: string; en: string; es: string };
}> = [
  {
    id: 'gpt-5',
    label: 'GPT 5',
    pricePerMin: '$0.010/min',
    badge: { fr: 'Dernière génération', en: 'Latest', es: 'Última generación' },
  },
  {
    id: 'gpt-5-mini',
    label: 'GPT 5 mini',
    pricePerMin: '$0.002/min',
    badge: { fr: 'Rapide', en: 'Fast', es: 'Rápido' },
  },
  {
    id: 'gpt-5-nano',
    label: 'GPT 5 nano',
    pricePerMin: '$0.000/min',
    badge: { fr: 'Ultra-éco', en: 'Ultra-lite', es: 'Ultra ligero' },
  },
  {
    id: 'gpt-4.1',
    label: 'GPT 4.1',
    pricePerMin: '$0.016/min',
    badge: { fr: 'Précision', en: 'High Accuracy', es: 'Alta precisión' },
  },
  {
    id: 'gpt-4.1-mini',
    label: 'GPT 4.1 mini',
    pricePerMin: '$0.003/min',
    badge: { fr: 'Équilibré', en: 'Balanced', es: 'Equilibrado' },
  },
  {
    id: 'gpt-4.1-nano',
    label: 'GPT 4.1 nano',
    pricePerMin: '$0.001/min',
    badge: { fr: 'Économique', en: 'Lightweight', es: 'Ligero' },
  },
  {
    id: 'gpt-4o',
    label: 'GPT 4o',
    pricePerMin: '$0.020/min',
    strikethroughPrice: '$0.080/min',
    recommended: true,
    badge: { fr: 'Recommandé', en: 'Recommended', es: 'Recomendado' },
  },
  {
    id: 'gpt-4o-mini',
    label: 'GPT 4o mini',
    pricePerMin: '$0.001/min',
    badge: { fr: 'Économique', en: 'Lightweight', es: 'Ligero' },
  },
];

export function resolveVoiceLlmModel(id?: string) {
  const direct = VOICE_LLM_MODELS.find((m) => m.id === id);
  if (direct) return direct;
  if (id === 'balanced-pro') return VOICE_LLM_MODELS.find((m) => m.id === 'gpt-5') || VOICE_LLM_MODELS[6];
  if (id === 'economy-lite') return VOICE_LLM_MODELS.find((m) => m.id === 'gpt-4o-mini') || VOICE_LLM_MODELS[6];
  return VOICE_LLM_MODELS.find((m) => m.recommended) || VOICE_LLM_MODELS[6];
}

export function buildDefaultVoicePrompt(
  agentName: string,
  businessName: string,
  lang: VoiceAgentLang,
  collectFields: VoiceCollectField[],
): string {
  const fieldsText = collectFields.join(', ') || 'name, phone';
  if (lang === 'fr') {
    return `RÔLE & OBJECTIF :
Tu es ${agentName}, l'assistant vocal d'accueil de "${businessName}".
Ton objectif est d'accueillir chaleureusement chaque appelant, de répondre simplement aux questions fréquentes et de recueillir : ${fieldsText}.

RÈGLES DE CONVERSATION :
1. Sois poli, bref et naturel (1 à 2 phrases par réponse).
2. Demande une seule information à la fois puis confirme-la (épelle l'e-mail si nécessaire).
3. Termine en confirmant qu'un membre de l'équipe rappellera rapidement.`;
  }
  if (lang === 'es') {
    return `ROL Y OBJETIVO:
Eres ${agentName}, el asistente de voz de "${businessName}".
Tu objetivo es saludar amablemente a cada persona que llama, responder dudas frecuentes y recopilar: ${fieldsText}.

REGLAS:
1. Sé cordial, breve y natural (1 a 2 frases por respuesta).
2. Pide un dato a la vez y confírmalo antes de continuar.
3. Finaliza confirmando que el equipo se pondrá en contacto pronto.`;
  }
  return `AGENT ROLE & OBJECTIVE:
You are ${agentName}, a dedicated voice receptionist at "${businessName}".
Your goal is to warmly greet callers, answer common questions, and gather: ${fieldsText}.

HANDLING CALLER QUERIES:
1. Keep every reply concise, polite, and natural (1–2 sentences).
2. Collect one detail at a time and confirm accuracy back to the caller.
3. Close by confirming a team member will follow up shortly.`;
}

export interface VoiceAgentTemplate {
  id: string;
  label: { fr: string; en: string; es: string };
  desc: { fr: string; en: string; es: string };
  agentName: { fr: string; en: string; es: string };
  greeting: { fr: string; en: string; es: string };
  faq: { fr: string; en: string; es: string };
  collectFields: VoiceCollectField[];
}

export const VOICE_AGENT_TEMPLATES: VoiceAgentTemplate[] = [
  {
    id: 'plumber',
    label: { fr: 'Plombier / Dépannage', en: 'Plumber & Emergency', es: 'Fontanero / Urgencias' },
    desc: { fr: 'Fuites, débouchage, chauffe-eau et urgences 24/7', en: 'Leaks, clogs, water heaters & urgent dispatch', es: 'Fugas, desatascos y urgencias 24/7' },
    agentName: { fr: 'Assistant Plomberie', en: 'Plumbing Voice Agent', es: 'Asistente Fontanería' },
    greeting: {
      fr: 'Bonjour ! Vous êtes bien chez {{business.name}}. Avez-vous une urgence ou souhaitez-vous planifier une intervention ?',
      en: 'Hey {{contact.first_name}}, you have reached {{business.name}}. How can I help with your plumbing today?',
      es: '¡Hola! Has llamado a {{business.name}}. ¿Cómo podemos ayudarte con tu problema de fontanería hoy?',
    },
    faq: {
      fr: 'Déplacement standard : 79 € (déduit si réparation). Urgences 24h/24 et 7j/7. Devis gratuit avant travaux.',
      en: 'Service call fee: $89 (waived with repair). 24/7 emergency dispatch available. Free estimates before work begins.',
      es: 'Visita estándar: 69 € (descontada si se repara). Urgencias 24/7. Presupuesto claro antes de empezar.',
    },
    collectFields: ['name', 'email', 'address', 'issue'],
  },
  {
    id: 'dental',
    label: { fr: 'Dentiste / Cabinet médical', en: 'Dental / Clinic', es: 'Clínica dental' },
    desc: { fr: 'Prise de rendez-vous, détartrage, urgences dentaires', en: 'Cleanings, check-ups & urgent appointments', es: 'Limpiezas, revisiones y citas urgentes' },
    agentName: { fr: 'Accueil Cabinet', en: 'Clinic Reception Agent', es: 'Recepción Clínica' },
    greeting: {
      fr: 'Bonjour et bienvenue chez {{business.name}}. Souhaitez-vous prendre rendez-vous ou poser une question ?',
      en: 'Hello, thank you for calling {{business.name}}. Are you looking to schedule a visit or ask a question?',
      es: 'Hola, gracias por llamar a {{business.name}}. ¿Deseas agendar una cita o hacer una consulta?',
    },
    faq: {
      fr: 'Consultations du lundi au vendredi de 9h à 18h. Nouveaux patients acceptés. Merci d’apporter votre carte vitale ou assurance.',
      en: 'Open Mon–Fri 8 AM – 5 PM. New patients welcome. Most major dental insurance plans accepted.',
      es: 'Abierto de lunes a viernes de 9:00 a 18:00. Aceptamos nuevos pacientes y seguros principales.',
    },
    collectFields: ['name', 'email', 'preferredDate', 'issue'],
  },
  {
    id: 'hvac',
    label: { fr: 'Clim / Chauffage (HVAC)', en: 'HVAC & Heating', es: 'Clima y Calefacción' },
    desc: { fr: 'Entretien, panne de climatisation, devis pompe à chaleur', en: 'AC repair, tune-ups & system quotes', es: 'Reparación AC, mantenimiento y presupuestos' },
    agentName: { fr: 'Assistant Confort', en: 'HVAC Voice Agent', es: 'Asistente Clima' },
    greeting: {
      fr: 'Bonjour ! Vous avez joint {{business.name}}. Comment pouvons-nous vous aider pour votre chauffage ou climatisation ?',
      en: 'Hi! Thanks for calling {{business.name}}. How can we help with your heating or cooling today?',
      es: '¡Hola! Gracias por llamar a {{business.name}}. ¿Cómo podemos ayudarte con tu calefacción o aire acondicionado?',
    },
    faq: {
      fr: 'Entretien saisonnier dès 99 €. Interventions rapides sous 24–48h. Devis gratuit pour remplacement d’équipement.',
      en: 'Seasonal tune-up special: $89. Same-day emergency service available. Free replacement quotes.',
      es: 'Mantenimiento estacional desde 89 €. Servicio rápido en 24h. Presupuesto gratuito para equipos nuevos.',
    },
    collectFields: ['name', 'address', 'issue', 'preferredDate'],
  },
  {
    id: 'general',
    label: { fr: 'Commerce / Service local', en: 'General Local Business', es: 'Negocio local' },
    desc: { fr: 'Modèle polyvalent pour tout type de service de proximité', en: 'Flexible receptionist for any local business', es: 'Recepcionista versátil para cualquier negocio local' },
    agentName: { fr: 'Assistant Accueil', en: 'Main Voice Agent', es: 'Asistente Principal' },
    greeting: {
      fr: 'Bonjour {{contact.first_name}}, vous êtes bien chez {{business.name}}. Comment puis-je vous aider aujourd’hui ?',
      en: 'Hey {{contact.first_name}}, you have reached {{business.name}}. How can I help you today?',
      es: 'Hola {{contact.first_name}}, has llamado a {{business.name}}. ¿En qué puedo ayudarte hoy?',
    },
    faq: {
      fr: 'Ouvert du lundi au samedi. Nous répondons à toutes les demandes sous 2 heures ouvrées.',
      en: 'Open Mon–Sat. We return every call and quote request promptly during business hours.',
      es: 'Abierto de lunes a sábado. Devolvemos todas las llamadas durante el horario laboral.',
    },
    collectFields: ['name', 'email', 'address', 'issue'],
  },
];

export function createDemoVoiceAgents(
  ownerId = 'demo-tenant',
  businessName = 'Northside Home Services',
  phone = '+1 (512) 555-0148',
  hours = 'Mon–Sat · 7:30 AM – 6:30 PM',
): CrmVoiceAgent[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'va-demo-main',
      ownerId,
      name: 'Demo AI Voice Agent',
      businessName,
      language: 'fr',
      voiceId: 'claire',
      voiceName: 'Claire',
      timezone: 'Europe/Paris',
      llmModel: 'gpt-4o',
      initialMessage: `Bonjour {{contact.first_name}}, vous avez joint ${businessName}. Comment puis-je vous aider aujourd’hui ?`,
      goalsMode: 'basic',
      collectFields: ['name', 'email', 'address', 'issue'],
      knowledgeBase: 'Déplacement standard : 79 € (déduit si réparation). Devis gratuit avant travaux. Urgences 7j/7.',
      customPrompt: buildDefaultVoicePrompt('Demo AI Voice Agent', businessName, 'fr', ['name', 'email', 'address', 'issue']),
      addSummaryNote: true,
      notifyEmail: true,
      triggerWorkflow: false,
      phoneNumber: phone,
      backupEnabled: true,
      workingHoursEnabled: false,
      workingHours: hours,
      status: 'active',
      widgetEnabled: true,
      widgetTitle: 'Parler à notre assistant',
      widgetGreeting: 'Une question ? Appelez notre assistant vocal en 1 clic.',
      widgetPosition: 'bottom-right',
      widgetColor: '#16B8A6',
      widgetMode: 'voice-chat',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];
}

export const AUTOMATION_RULES: Array<{
  id: string;
  title: string;
  trigger: string;
  action: string;
  requires: string;
}> = [
  {
    id: 'missed-call-sms',
    title: 'Missed-Call Instant Text-Back',
    trigger: 'When an incoming US call goes unanswered',
    action: 'Prepare / send friendly SMS offering callback or booking link',
    requires: 'Twilio SMS API',
  },
  {
    id: 'appt-reminder-24h',
    title: '24-Hour Appointment Reminder',
    trigger: '24 hours before a Scheduled job',
    action: 'Send SMS/email confirmation with arrival window',
    requires: 'Twilio / Email API',
  },
  {
    id: 'estimate-followup-3d',
    title: 'Open Estimate Follow-Up (72h)',
    trigger: 'Estimate stays in Sent status for 3 days',
    action: 'Flag follow-up task and draft polite nudge message',
    requires: 'Active in CRM Insights',
  },
  {
    id: 'post-job-review',
    title: 'Post-Job Google Review Request',
    trigger: 'When a job status flips to Completed',
    action: 'Queue Google Review SMS/QR request in Reviews tab',
    requires: 'Active template + optional Twilio',
  },
  {
    id: 'overdue-invoice-nudge',
    title: 'Overdue Invoice Reminder',
    trigger: 'Invoice due date passes with unpaid balance',
    action: 'Surface in Smart Assistant and draft payment reminder',
    requires: 'Active in CRM Insights',
  },
  {
    id: 'seasonal-reactivation',
    title: 'Seasonal Maintenance Reactivation',
    trigger: '6 months after HVAC / Plumbing / Roof completion',
    action: 'Create seasonal tune-up campaign target list',
    requires: 'Marketing module',
  },
];

export interface CrmEntitlements {
  ownerId: string;
  suiteEnabled: boolean;
  enabledSuiteModules: string[];
  updatedAtIso: string;
}

export const SECTION_1_CORE_IDS: CrmSection[] = [
  'customers',
  'comms',
  'ai-reception',
  'reviews',
  'marketing',
];

export const SECTION_2_SUITE_MODULES: Array<{ id: CrmSection; label: string; desc: string }> = [
  { id: 'dashboard', label: 'Dashboard', desc: 'KPIs, revenue trend & team workload' },
  { id: 'leads', label: 'Leads Pipeline', desc: '7-stage Kanban sales pipeline' },
  { id: 'calendar', label: 'Calendar', desc: 'Day / Week / Month scheduling' },
  { id: 'jobs', label: 'Job Management', desc: 'Work orders, costs & sign-off' },
  { id: 'dispatch', label: 'Dispatch & Routes', desc: 'Crew board & Google Maps routes' },
  { id: 'team', label: 'Team & RBAC', desc: 'Staff directory & 6-role matrix' },
  { id: 'estimates', label: 'Estimates', desc: 'Quotes with tax/discount & conversion' },
  { id: 'invoices', label: 'Invoices', desc: 'Billing, balances & PDF print' },
  { id: 'portal', label: 'Customer Portal', desc: 'Client appointments & billing view' },
  { id: 'automations', label: 'Automations', desc: 'Jobber/HCP-style workflow rules' },
  { id: 'insights', label: 'Smart Assistant', desc: 'Live KPI action checklist' },
  { id: 'reports', label: 'Reports', desc: 'Analytics charts & CSV export' },
];

export const DEFAULT_ENABLED_MODULES = [
  'customers',
  'comms',
  'ai-reception',
  'reviews',
  'marketing',
  'dashboard',
  'leads',
  'calendar',
  'jobs',
  'dispatch',
  'team',
  'estimates',
  'invoices',
  'portal',
  'automations',
  'insights',
  'reports',
];

export const CRM_LIMITS = {
  name: 120,
  phone: 40,
  email: 160,
  street: 200,
  city: 80,
  state: 40,
  postalCode: 24,
  source: 60,
  notes: 1000,
  title: 160,
  description: 1000,
  address: 240,
  lineSummary: 600,
  number: 32,
  specialty: 80,
  assigneeName: 80,
  signedBy: 100,
  shortNotes: 600,
  summary: 600,
  caption: 800,
  maxTags: 8,
  maxModules: 20,
  socialUrl: 300,
  mapsUrl: 400,
};

export const ROLE_PERMISSIONS_MATRIX: Array<{
  role: TeamRole;
  customers: string;
  leads: string;
  schedule: string;
  jobs: string;
  billing: string;
  settings: string;
}> = [
  { role: 'Account Owner', customers: 'Full', leads: 'Full', schedule: 'Full', jobs: 'Full', billing: 'Full', settings: 'Full' },
  { role: 'Administrator', customers: 'Full', leads: 'Full', schedule: 'Full', jobs: 'Full', billing: 'Full', settings: 'Full' },
  { role: 'Manager', customers: 'Edit', leads: 'Full', schedule: 'Full', jobs: 'Full', billing: 'View / Send', settings: 'View' },
  { role: 'Dispatcher', customers: 'Edit', leads: 'View', schedule: 'Full', jobs: 'Assign', billing: 'None', settings: 'None' },
  { role: 'Technician', customers: 'Assigned', leads: 'None', schedule: 'Own Jobs', jobs: 'Update Status', billing: 'None', settings: 'None' },
  { role: 'Sales Representative', customers: 'Create / Edit', leads: 'Full', schedule: 'Book', jobs: 'View', billing: 'Estimates', settings: 'None' },
];

export function formatMoney(amount: number, currency: CurrencyCode = 'USD'): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(safe);
}

export function formatUsDate(dateStr?: string): string {
  if (!dateStr) return '—';
  const parts = dateStr.split('T')[0].split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[1]}/${parts[2]}/${parts[0]}`;
}

export function calcDocumentTotal(subtotal: number, discount: number, taxRate: number): number {
  const sub = Math.max(0, Number.isFinite(subtotal) ? subtotal : 0);
  const disc = Math.max(0, Math.min(sub, Number.isFinite(discount) ? discount : 0));
  const tax = Math.max(0, Math.min(50, Number.isFinite(taxRate) ? taxRate : 0));
  return Math.round((sub - disc) * (1 + tax / 100) * 100) / 100;
}

export function sanitizeSafeHttpUrl(raw: string | undefined, maxLen = 300): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  if (/^(javascript|data|vbscript|file):/i.test(trimmed)) return '';
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const u = new URL(withScheme);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
    return u.toString().slice(0, maxLen);
  } catch {
    return '';
  }
}

export function buildGoogleMapsUrl(
  customer: Pick<CrmCustomer, 'street' | 'city' | 'state' | 'postalCode' | 'lat' | 'lng' | 'mapsUrl'>,
): string {
  const safeMaps = sanitizeSafeHttpUrl(customer.mapsUrl, CRM_LIMITS.mapsUrl);
  if (safeMaps) return safeMaps;
  if (typeof customer.lat === 'number' && typeof customer.lng === 'number' && Number.isFinite(customer.lat) && Number.isFinite(customer.lng)) {
    return `https://www.google.com/maps/search/?api=1&query=${customer.lat},${customer.lng}`;
  }
  const addr = [customer.street, customer.city, customer.state, customer.postalCode].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr || 'Austin, TX')}`;
}

export function buildGoogleMapsDirectionsUrl(
  customer: Pick<CrmCustomer, 'street' | 'city' | 'state' | 'postalCode' | 'lat' | 'lng'>,
): string {
  if (typeof customer.lat === 'number' && typeof customer.lng === 'number' && Number.isFinite(customer.lat) && Number.isFinite(customer.lng)) {
    return `https://www.google.com/maps/dir/?api=1&destination=${customer.lat},${customer.lng}`;
  }
  const addr = [customer.street, customer.city, customer.state, customer.postalCode].filter(Boolean).join(', ');
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addr || 'Austin, TX')}`;
}

export function todayIsoDate(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function createDefaultSettings(ownerId = 'demo-tenant'): CrmSettings {
  return {
    ownerId,
    companyName: 'Northside Home Services',
    phone: '+1 (512) 555-0148',
    email: 'dispatch@northsidehome.example',
    address: '412 Congress Ave, Suite 300',
    city: 'Austin',
    state: 'TX',
    postalCode: '78701',
    timezone: 'America/Chicago',
    currency: 'USD',
    taxRate: 8.25,
    enabledModules: [...DEFAULT_ENABLED_MODULES],
    updatedAtIso: new Date().toISOString(),
  };
}

export function createDefaultConfig(ownerId = 'demo-tenant'): CrmConfig {
  return {
    ownerId,
    automations: ['missed-call-sms', 'estimate-followup-3d', 'post-job-review', 'overdue-invoice-nudge'],
    receptionistEnabled: true,
    receptionistGreeting:
      'Thank you for calling Northside Home Services in Austin, TX. How can we help with your HVAC, plumbing, or home repair today?',
    receptionistHours: 'Mon–Sat · 7:30 AM – 6:30 PM CST (Emergency dispatch 24/7)',
    receptionistForwardPhone: '+1 (512) 555-0148',
    receptionistFaq:
      'Service call fee: $89 (waived with repair). Coverage: Austin, Round Rock, Cedar Park, South Congress. Licensed & insured in Texas.',
    googleReviewUrl: 'https://g.page/r/example-review-link/review',
    updatedAtIso: new Date().toISOString(),
  };
}

export function buildDemoSeedData(ownerId = 'demo-tenant'): {
  customers: CrmCustomer[];
  leads: CrmLead[];
  jobs: CrmJob[];
  team: CrmTeamMember[];
  estimates: CrmEstimate[];
  invoices: CrmInvoice[];
  comms: CrmCommLog[];
  reviews: CrmReviewRequest[];
  campaigns: CrmCampaign[];
} {
  const now = new Date().toISOString();
  const customers: CrmCustomer[] = [
    {
      id: 'cust-sarah-miller',
      ownerId,
      name: 'Sarah Miller',
      phone: '+1 (512) 555-0182',
      email: 'sarah.miller@example.com',
      street: '1408 S Congress Ave',
      city: 'Austin',
      state: 'TX',
      postalCode: '78704',
      lat: 30.2491,
      lng: -97.7495,
      status: 'active',
      source: 'Google Maps',
      tags: ['HVAC', 'Priority'],
      notes: 'Annual AC maintenance plan. Gate code #4421.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'cust-david-brooks',
      ownerId,
      name: 'David Brooks',
      phone: '+1 (512) 555-0134',
      email: 'david.brooks@example.com',
      street: '3204 Bee Cave Rd',
      city: 'Austin',
      state: 'TX',
      postalCode: '78746',
      lat: 30.2738,
      lng: -97.7989,
      status: 'active',
      source: 'Missed-Call SMS',
      tags: ['Plumbing', 'Repeat'],
      notes: 'Tankless water heater installed last spring.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'cust-sofia-navarro',
      ownerId,
      name: 'Sofia Navarro',
      phone: '+1 (214) 555-0167',
      email: 'sofia.navarro@example.com',
      street: '4512 McKinney Ave',
      city: 'Dallas',
      state: 'TX',
      postalCode: '75205',
      lat: 32.8152,
      lng: -96.7945,
      status: 'active',
      source: 'QR Stand',
      tags: ['Cleaning', 'Bi-weekly'],
      notes: 'Prefers Tuesday morning arrivals between 9–11 AM.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'cust-michael-reed',
      ownerId,
      name: 'Michael Reed',
      phone: '+1 (312) 555-0193',
      email: 'michael.reed@example.com',
      street: '218 W Superior St',
      city: 'Chicago',
      state: 'IL',
      postalCode: '60654',
      status: 'active',
      source: 'Website Form',
      tags: ['Roofing', 'Commercial'],
      notes: 'Two-story property. Call 15 mins prior to arrival.',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const team: CrmTeamMember[] = [
    {
      id: 'tm-owner',
      ownerId,
      name: 'Jordan Hayes',
      role: 'Account Owner',
      phone: '+1 (512) 555-0101',
      email: 'jordan@northsidehome.example',
      specialty: 'Operations',
      status: 'active',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'tm-carlos',
      ownerId,
      name: 'Carlos Ramirez',
      role: 'Technician',
      phone: '+1 (512) 555-0114',
      email: 'carlos@northsidehome.example',
      specialty: 'HVAC & Electrical',
      status: 'active',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'tm-hannah',
      ownerId,
      name: 'Hannah Brooks',
      role: 'Dispatcher',
      phone: '+1 (512) 555-0128',
      email: 'hannah@northsidehome.example',
      specialty: 'Scheduling & Calls',
      status: 'active',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'tm-tyler',
      ownerId,
      name: 'Tyler Grant',
      role: 'Technician',
      phone: '+1 (512) 555-0139',
      email: 'tyler@northsidehome.example',
      specialty: 'Plumbing & Water',
      status: 'active',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const leads: CrmLead[] = [
    {
      id: 'lead-rachel',
      ownerId,
      name: 'Rachel Foster',
      phone: '+1 (512) 555-0177',
      email: 'rachel.f@example.com',
      source: 'Google Maps',
      serviceNeeded: 'Central AC Replacement',
      estimatedValue: 4850,
      status: 'Estimate Sent',
      assigneeName: 'Jordan Hayes',
      followUpDate: todayIsoDate(1),
      notes: 'Requested financing comparison on 3-ton unit.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'lead-kevin',
      ownerId,
      name: 'Kevin Patel',
      phone: '+1 (512) 555-0161',
      email: 'kevin.patel@example.com',
      source: 'Phone Call',
      serviceNeeded: 'EV Charger Panel Upgrade',
      estimatedValue: 1650,
      status: 'New',
      assigneeName: 'Hannah Brooks',
      followUpDate: todayIsoDate(0),
      notes: 'Captured mid-call. Wants Saturday quote visit.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'lead-emily',
      ownerId,
      name: 'Emily Parker',
      phone: '+1 (512) 555-0144',
      email: 'emily.p@example.com',
      source: 'Missed-Call SMS',
      serviceNeeded: 'Emergency Leak Detection',
      estimatedValue: 420,
      status: 'Qualified',
      assigneeName: 'Tyler Grant',
      followUpDate: todayIsoDate(0),
      notes: 'Replied to automated SMS within 2 minutes.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'lead-ben',
      ownerId,
      name: 'Ben Morales',
      phone: '+1 (214) 555-0190',
      email: 'ben.m@example.com',
      source: 'Website Form',
      serviceNeeded: 'Full Home Deep Cleaning',
      estimatedValue: 380,
      status: 'Contacted',
      assigneeName: 'Hannah Brooks',
      followUpDate: todayIsoDate(2),
      notes: 'Move-out clean scheduled after closing.',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const jobs: CrmJob[] = [
    {
      id: 'job-101',
      ownerId,
      customerId: 'cust-sarah-miller',
      customerName: 'Sarah Miller',
      title: 'HVAC Seasonal Tune-Up',
      description: 'Inspect condenser coil, refrigerant levels, filter swap, thermostat calibration.',
      address: '1408 S Congress Ave, Austin, TX 78704',
      technicianName: 'Carlos Ramirez',
      scheduledDate: todayIsoDate(0),
      scheduledTime: '09:30',
      durationMins: 90,
      status: 'In Progress',
      laborCost: 145,
      materialsCost: 42,
      notes: 'Customer home all morning.',
      signedBy: '',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'job-102',
      ownerId,
      customerId: 'cust-david-brooks',
      customerName: 'David Brooks',
      title: 'Water Heater Valve Repair',
      description: 'Replace pressure relief valve and flush tank.',
      address: '3204 Bee Cave Rd, Austin, TX 78746',
      technicianName: 'Tyler Grant',
      scheduledDate: todayIsoDate(1),
      scheduledTime: '13:00',
      durationMins: 120,
      status: 'Scheduled',
      laborCost: 220,
      materialsCost: 95,
      notes: 'Bring 3/4" brass valve kit.',
      signedBy: '',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'job-103',
      ownerId,
      customerId: 'cust-sofia-navarro',
      customerName: 'Sofia Navarro',
      title: 'Bi-Weekly Home Cleaning',
      description: 'Kitchen, 3 baths, floors, baseboard dusting.',
      address: '4512 McKinney Ave, Dallas, TX 75205',
      technicianName: 'Hannah Brooks',
      scheduledDate: todayIsoDate(2),
      scheduledTime: '10:00',
      durationMins: 150,
      status: 'Dispatched',
      laborCost: 185,
      materialsCost: 25,
      notes: 'Eco-friendly detergent requested.',
      signedBy: '',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'job-104',
      ownerId,
      customerId: 'cust-michael-reed',
      customerName: 'Michael Reed',
      title: 'Roof Flashing Inspection',
      description: 'Check skylight seals, gutters, and ridge vents after storm.',
      address: '218 W Superior St, Chicago, IL 60654',
      technicianName: 'Carlos Ramirez',
      scheduledDate: todayIsoDate(-3),
      scheduledTime: '14:30',
      durationMins: 90,
      status: 'Completed',
      laborCost: 260,
      materialsCost: 65,
      notes: 'Photos logged; minor sealant patch applied.',
      signedBy: 'Michael Reed',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const estimates: CrmEstimate[] = [
    {
      id: 'est-1001',
      ownerId,
      customerId: 'cust-sarah-miller',
      customerName: 'Sarah Miller',
      number: 'EST-1001',
      title: 'Smart Thermostat & Duct Sealing',
      lineSummary: 'Ecobee Pro thermostat ($290) + Ductwork sealing labor ($480)',
      subtotal: 770,
      discount: 40,
      taxRate: 8.25,
      total: calcDocumentTotal(770, 40, 8.25),
      status: 'Sent',
      notes: 'Valid for 30 days. Includes 2-year workmanship warranty.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'est-1002',
      ownerId,
      customerId: 'cust-david-brooks',
      customerName: 'David Brooks',
      number: 'EST-1002',
      title: 'Whole-Home Water Filtration',
      lineSummary: 'Carbon filter system ($1,150) + Copper piping install ($640)',
      subtotal: 1790,
      discount: 0,
      taxRate: 8.25,
      total: calcDocumentTotal(1790, 0, 8.25),
      status: 'Approved',
      notes: 'Ready to convert to scheduled job or invoice.',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const invoices: CrmInvoice[] = [
    {
      id: 'inv-2001',
      ownerId,
      customerId: 'cust-michael-reed',
      customerName: 'Michael Reed',
      number: 'INV-2001',
      title: 'Roof Flashing Inspection & Seal',
      lineSummary: 'Diagnostic inspection ($260) + Flashing sealant materials ($65)',
      subtotal: 325,
      discount: 0,
      taxRate: 8.25,
      total: calcDocumentTotal(325, 0, 8.25),
      amountPaid: calcDocumentTotal(325, 0, 8.25),
      status: 'Paid',
      dueDate: todayIsoDate(-1),
      notes: 'Paid via card at completion.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'inv-2002',
      ownerId,
      customerId: 'cust-sarah-miller',
      customerName: 'Sarah Miller',
      number: 'INV-2002',
      title: 'Spring HVAC Service Plan',
      lineSummary: 'Priority service membership + seasonal coil tune-up',
      subtotal: 490,
      discount: 25,
      taxRate: 8.25,
      total: calcDocumentTotal(490, 25, 8.25),
      amountPaid: 0,
      status: 'Sent',
      dueDate: todayIsoDate(10),
      notes: 'Net 10 terms.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'inv-2003',
      ownerId,
      customerId: 'cust-sofia-navarro',
      customerName: 'Sofia Navarro',
      number: 'INV-2003',
      title: 'Monthly Cleaning Package',
      lineSummary: '2× standard home cleaning visits',
      subtotal: 420,
      discount: 0,
      taxRate: 8.25,
      total: calcDocumentTotal(420, 0, 8.25),
      amountPaid: 0,
      status: 'Overdue',
      dueDate: todayIsoDate(-5),
      notes: 'Reminder pending.',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const comms: CrmCommLog[] = [
    {
      id: 'comm-1',
      ownerId,
      customerId: 'cust-sarah-miller',
      customerName: 'Sarah Miller',
      channel: 'Call',
      direction: 'Inbound',
      summary: 'Confirmed morning arrival window for seasonal HVAC tune-up; gate code #4421.',
      status: 'Logged',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'comm-2',
      ownerId,
      customerId: 'cust-david-brooks',
      customerName: 'David Brooks',
      channel: 'Missed Call',
      direction: 'Inbound',
      summary: 'Missed call at 4:12 PM. Drafted text-back asking about water heater valve leak.',
      status: 'Follow-up',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'comm-3',
      ownerId,
      customerId: 'cust-sofia-navarro',
      customerName: 'Sofia Navarro',
      channel: 'SMS',
      direction: 'Outbound',
      summary: 'Sent bi-weekly cleaning confirmation reminder for Dallas property.',
      status: 'Logged',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const reviews: CrmReviewRequest[] = [
    {
      id: 'rev-1',
      ownerId,
      customerId: 'cust-michael-reed',
      customerName: 'Michael Reed',
      channel: 'SMS',
      status: 'Received',
      rating: 5,
      notes: 'Fast roof flashing seal after the storm. Tech sent photos right away!',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'rev-2',
      ownerId,
      customerId: 'cust-sarah-miller',
      customerName: 'Sarah Miller',
      channel: 'QR',
      status: 'Requested',
      rating: 0,
      notes: 'Shared review QR on completed tune-up summary.',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const campaigns: CrmCampaign[] = [
    {
      id: 'camp-1',
      ownerId,
      title: 'Spring AC Tune-Up Special ($89)',
      channel: 'Google Post',
      scheduledDate: todayIsoDate(3),
      status: 'Scheduled',
      caption: 'Beat the Texas heat! Book your 21-point HVAC seasonal check in Austin before Friday and save $40 on annual care.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'camp-2',
      ownerId,
      title: 'Before & After Roof Flashing Seal',
      channel: 'Instagram',
      scheduledDate: todayIsoDate(5),
      status: 'Draft',
      caption: 'Quick skylight & flashing inspection caught a leak before the weekend rain. Need a roof check? Call our US dispatch line.',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  return { customers, leads, jobs, team, estimates, invoices, comms, reviews, campaigns };
}

// ── SERVICE N° 10 : SUIVI DES APPELS & ATTRIBUTION (CALL TRACKING) ───────────
export type TrackingSourceChannel =
  | 'google-profile'
  | 'website'
  | 'qr-flyers'
  | 'paid-ads'
  | 'social'
  | 'direct';

export const TRACKING_SOURCE_CHANNELS: TrackingSourceChannel[] = [
  'google-profile',
  'website',
  'qr-flyers',
  'paid-ads',
  'social',
  'direct',
];

export type TrackedCallDirection = 'inbound' | 'outbound';

export type TrackedCallOutcome = 'answered' | 'missed' | 'voicemail' | 'converted';

export const TRACKED_CALL_OUTCOMES: TrackedCallOutcome[] = [
  'answered',
  'missed',
  'voicemail',
  'converted',
];

export interface CrmTrackingNumber {
  id: string;
  ownerId: string;
  label: string;
  phoneNumber: string;
  forwardTo: string;
  sourceChannel: TrackingSourceChannel;
  active: boolean;
  whisperText: string;
  recordCalls: boolean;
  smsAutoReply: boolean;
  notes: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmTrackedCall {
  id: string;
  ownerId: string;
  trackingNumberId: string;
  trackingNumberLabel: string;
  sourceChannel: TrackingSourceChannel;
  callerName: string;
  callerPhone: string;
  direction: TrackedCallDirection;
  outcome: TrackedCallOutcome;
  durationSec: number;
  smsTextBackSent: boolean;
  needsFollowUp: boolean;
  summary: string;
  customerId?: string;
  calledAtIso: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export const CALL_TRACKING_LIMITS = {
  label: 80,
  phone: 40,
  whisperText: 160,
  notes: 500,
  callerName: 120,
  summary: 600,
  maxDurationSec: 14400,
};

export function createDemoTrackingNumbers(ownerId = 'demo-tenant'): CrmTrackingNumber[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'trk-gbp-1',
      ownerId,
      label: 'Fiche Google (Maps)',
      phoneNumber: '+33 1 84 60 12 01',
      forwardTo: '+33 6 42 18 90 11',
      sourceChannel: 'google-profile',
      active: true,
      whisperText: 'Appel provenant de votre fiche Google.',
      recordCalls: true,
      smsAutoReply: true,
      notes: 'Numéro principal affiché sur Google Business Profile.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'trk-web-1',
      ownerId,
      label: 'Site web principal',
      phoneNumber: '+33 1 84 60 12 02',
      forwardTo: '+33 6 42 18 90 11',
      sourceChannel: 'website',
      active: true,
      whisperText: 'Appel depuis le site web.',
      recordCalls: true,
      smsAutoReply: true,
      notes: 'Bouton d’appel en haut du site et page contact.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'trk-qr-1',
      ownerId,
      label: 'Flyers & Chevalets QR',
      phoneNumber: '+33 1 84 60 12 03',
      forwardTo: '+33 6 42 18 90 11',
      sourceChannel: 'qr-flyers',
      active: true,
      whisperText: 'Appel depuis un flyer ou chevalet QR.',
      recordCalls: false,
      smsAutoReply: true,
      notes: 'Supports imprimés et véhicules de chantier.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'trk-ads-1',
      ownerId,
      label: 'Publicités locales',
      phoneNumber: '+33 1 84 60 12 04',
      forwardTo: '+33 6 42 18 90 11',
      sourceChannel: 'paid-ads',
      active: true,
      whisperText: 'Appel depuis campagne publicitaire.',
      recordCalls: true,
      smsAutoReply: true,
      notes: 'Campagnes saisonnières d’urgence et devis rapides.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'trk-social-1',
      ownerId,
      label: 'Facebook & Instagram',
      phoneNumber: '+33 1 84 60 12 05',
      forwardTo: '+33 6 42 18 90 11',
      sourceChannel: 'social',
      active: false,
      whisperText: 'Appel depuis les réseaux sociaux.',
      recordCalls: false,
      smsAutoReply: false,
      notes: 'Ligne dédiée aux posts promotionnels.',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];
}

function isoHoursAgo(hoursAgo: number): string {
  return new Date(Date.now() - hoursAgo * 3600 * 1000).toISOString();
}

export function createDemoTrackedCalls(ownerId = 'demo-tenant'): CrmTrackedCall[] {
  return [
    {
      id: 'call-101',
      ownerId,
      trackingNumberId: 'trk-gbp-1',
      trackingNumberLabel: 'Fiche Google (Maps)',
      sourceChannel: 'google-profile',
      callerName: 'Claire Moreau',
      callerPhone: '+33 6 71 23 45 67',
      direction: 'inbound',
      outcome: 'converted',
      durationSec: 215,
      smsTextBackSent: false,
      needsFollowUp: false,
      summary: 'Demande de dépannage chaudière mardi matin. Rendez-vous confirmé et fiche client créée.',
      calledAtIso: isoHoursAgo(2),
      createdAtIso: isoHoursAgo(2),
      updatedAtIso: isoHoursAgo(2),
    },
    {
      id: 'call-102',
      ownerId,
      trackingNumberId: 'trk-web-1',
      trackingNumberLabel: 'Site web principal',
      sourceChannel: 'website',
      callerName: 'Thomas Lefèvre',
      callerPhone: '+33 6 19 88 32 10',
      direction: 'inbound',
      outcome: 'missed',
      durationSec: 0,
      smsTextBackSent: true,
      needsFollowUp: true,
      summary: 'Appel manqué pendant un chantier. SMS automatique envoyé avec lien de demande de devis.',
      calledAtIso: isoHoursAgo(5),
      createdAtIso: isoHoursAgo(5),
      updatedAtIso: isoHoursAgo(5),
    },
    {
      id: 'call-103',
      ownerId,
      trackingNumberId: 'trk-ads-1',
      trackingNumberLabel: 'Publicités locales',
      sourceChannel: 'paid-ads',
      callerName: 'Nadia Benali',
      callerPhone: '+33 6 52 44 19 03',
      direction: 'inbound',
      outcome: 'converted',
      durationSec: 304,
      smsTextBackSent: false,
      needsFollowUp: false,
      summary: 'Entretien climatisation annuel suite à l’annonce locale. Créneau validé pour jeudi 14h.',
      calledAtIso: isoHoursAgo(19),
      createdAtIso: isoHoursAgo(19),
      updatedAtIso: isoHoursAgo(19),
    },
    {
      id: 'call-104',
      ownerId,
      trackingNumberId: 'trk-gbp-1',
      trackingNumberLabel: 'Fiche Google (Maps)',
      sourceChannel: 'google-profile',
      callerName: 'Marc Dubois',
      callerPhone: '+33 6 84 11 09 42',
      direction: 'inbound',
      outcome: 'answered',
      durationSec: 128,
      smsTextBackSent: false,
      needsFollowUp: true,
      summary: 'Demande de tarif indicatif pour recherche de fuite. Envoyer un devis par e-mail.',
      calledAtIso: isoHoursAgo(26),
      createdAtIso: isoHoursAgo(26),
      updatedAtIso: isoHoursAgo(26),
    },
    {
      id: 'call-105',
      ownerId,
      trackingNumberId: 'trk-qr-1',
      trackingNumberLabel: 'Flyers & Chevalets QR',
      sourceChannel: 'qr-flyers',
      callerName: 'Sophie Garnier',
      callerPhone: '+33 6 33 70 55 18',
      direction: 'inbound',
      outcome: 'voicemail',
      durationSec: 46,
      smsTextBackSent: true,
      needsFollowUp: true,
      summary: 'Message vocal laissé après avoir vu le véhicule de l’entreprise. Rappeler entre 17h et 19h.',
      calledAtIso: isoHoursAgo(48),
      createdAtIso: isoHoursAgo(48),
      updatedAtIso: isoHoursAgo(48),
    },
    {
      id: 'call-106',
      ownerId,
      trackingNumberId: 'trk-gbp-1',
      trackingNumberLabel: 'Fiche Google (Maps)',
      sourceChannel: 'google-profile',
      callerName: 'Antoine Mercier',
      callerPhone: '+33 6 60 22 87 91',
      direction: 'outbound',
      outcome: 'converted',
      durationSec: 162,
      smsTextBackSent: false,
      needsFollowUp: false,
      summary: 'Rappel de suivi suite à un appel manqué. Devis accepté par téléphone.',
      calledAtIso: isoHoursAgo(74),
      createdAtIso: isoHoursAgo(74),
      updatedAtIso: isoHoursAgo(74),
    },
    {
      id: 'call-107',
      ownerId,
      trackingNumberId: 'trk-web-1',
      trackingNumberLabel: 'Site web principal',
      sourceChannel: 'website',
      callerName: 'Julie Bernard',
      callerPhone: '+33 6 95 41 26 30',
      direction: 'inbound',
      outcome: 'answered',
      durationSec: 185,
      smsTextBackSent: false,
      needsFollowUp: false,
      summary: 'Renseignement sur les horaires d’ouverture et la zone d’intervention.',
      calledAtIso: isoHoursAgo(118),
      createdAtIso: isoHoursAgo(118),
      updatedAtIso: isoHoursAgo(118),
    },
    {
      id: 'call-108',
      ownerId,
      trackingNumberId: 'trk-ads-1',
      trackingNumberLabel: 'Publicités locales',
      sourceChannel: 'paid-ads',
      callerName: 'David Laurent',
      callerPhone: '+33 6 28 63 74 05',
      direction: 'inbound',
      outcome: 'missed',
      durationSec: 0,
      smsTextBackSent: true,
      needsFollowUp: false,
      summary: 'Rattrapé par SMS automatique — client recontacté et intervention planifiée.',
      calledAtIso: isoHoursAgo(142),
      createdAtIso: isoHoursAgo(142),
      updatedAtIso: isoHoursAgo(142),
    },
  ];
}

// ── SERVICE N° 11 : RAPPEL SMS AUTOMATIQUE APRÈS APPEL MANQUÉ ────────────────
export type MissedSmsTrigger =
  | 'during-hours'
  | 'after-hours'
  | 'weekend'
  | 'no-reply-followup';

export const MISSED_SMS_TRIGGERS: MissedSmsTrigger[] = [
  'during-hours',
  'after-hours',
  'weekend',
  'no-reply-followup',
];

export type MissedSmsLogStatus = 'sent' | 'replied' | 'booked' | 'opted-out';

export const MISSED_SMS_LOG_STATUSES: MissedSmsLogStatus[] = [
  'sent',
  'replied',
  'booked',
  'opted-out',
];

export interface CrmMissedSmsRule {
  id: string;
  ownerId: string;
  name: string;
  trigger: MissedSmsTrigger;
  delaySeconds: number;
  messageTemplate: string;
  includeBookingLink: boolean;
  bookingUrl: string;
  active: boolean;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmMissedSmsLog {
  id: string;
  ownerId: string;
  ruleId: string;
  ruleName: string;
  trigger: MissedSmsTrigger;
  callerName: string;
  callerPhone: string;
  messageSent: string;
  replyText: string;
  status: MissedSmsLogStatus;
  delaySeconds: number;
  customerId?: string;
  sentAtIso: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export const MISSED_SMS_LIMITS = {
  name: 80,
  phone: 40,
  callerName: 120,
  template: 600,
  bookingUrl: 300,
  replyText: 500,
  maxDelaySeconds: 172800,
};

export function renderMissedSmsTemplate(
  template: string,
  vars: { companyName?: string; callerName?: string; hours?: string; bookingUrl?: string },
): string {
  const company = vars.companyName?.trim() || 'votre entreprise';
  const name = vars.callerName?.trim() || '';
  const hours = vars.hours?.trim() || 'lun–ven 8h30–18h30';
  const booking = vars.bookingUrl?.trim() || '';
  return template
    .replace(/\{entreprise\}|\{company\}/gi, company)
    .replace(/\{nom\}|\{name\}/gi, name || 'Bonjour')
    .replace(/\{horaires\}|\{hours\}/gi, hours)
    .replace(/\{lien_rdv\}|\{booking_link\}/gi, booking)
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function createDemoMissedSmsRules(ownerId = 'demo-tenant'): CrmMissedSmsRule[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'sms-rule-day',
      ownerId,
      name: 'Appel manqué en journée',
      trigger: 'during-hours',
      delaySeconds: 15,
      messageTemplate:
        'Bonjour, désolé d’avoir manqué votre appel chez {entreprise} — nous sommes actuellement en intervention. Dites-nous ce dont vous avez besoin par SMS ou choisissez un créneau : {lien_rdv}',
      includeBookingLink: true,
      bookingUrl: 'https://localboost.app/rdv',
      active: true,
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'sms-rule-night',
      ownerId,
      name: 'Soir & hors horaires',
      trigger: 'after-hours',
      delaySeconds: 10,
      messageTemplate:
        'Bonjour ! {entreprise} est actuellement fermé ({horaires}). Répondez à ce SMS avec votre demande et nous vous rappellerons dès notre ouverture. Réservation : {lien_rdv}',
      includeBookingLink: true,
      bookingUrl: 'https://localboost.app/rdv',
      active: true,
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'sms-rule-weekend',
      ownerId,
      name: 'Week-end & urgence',
      trigger: 'weekend',
      delaySeconds: 10,
      messageTemplate:
        'Bonjour ! Merci d’avoir appelé {entreprise}. Répondez « URGENT » suivi de votre ville pour une astreinte, ou laissez votre demande : nous vous recontactons en priorité lundi.',
      includeBookingLink: false,
      bookingUrl: '',
      active: true,
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'sms-rule-followup',
      ownerId,
      name: 'Relance douce après 24h',
      trigger: 'no-reply-followup',
      delaySeconds: 86400,
      messageTemplate:
        'Bonjour, suite à votre appel d’hier chez {entreprise}, avez-vous encore besoin d’un renseignement ou d’un devis rapide ? Répondez simplement ici. STOP pour ne plus recevoir de SMS.',
      includeBookingLink: false,
      bookingUrl: '',
      active: false,
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];
}

export function createDemoMissedSmsLogs(ownerId = 'demo-tenant'): CrmMissedSmsLog[] {
  return [
    {
      id: 'sms-log-1',
      ownerId,
      ruleId: 'sms-rule-day',
      ruleName: 'Appel manqué en journée',
      trigger: 'during-hours',
      callerName: 'Thomas Lefèvre',
      callerPhone: '+33 6 19 88 32 10',
      messageSent:
        'Bonjour, désolé d’avoir manqué votre appel chez Northside Home Services — nous sommes actuellement en intervention. Dites-nous ce dont vous avez besoin par SMS ou choisissez un créneau : https://localboost.app/rdv',
      replyText: 'Bonjour, c’est pour un dépannage fuite sous évier demain matin si possible.',
      status: 'booked',
      delaySeconds: 14,
      sentAtIso: isoHoursAgo(3),
      createdAtIso: isoHoursAgo(3),
      updatedAtIso: isoHoursAgo(2),
    },
    {
      id: 'sms-log-2',
      ownerId,
      ruleId: 'sms-rule-night',
      ruleName: 'Soir & hors horaires',
      trigger: 'after-hours',
      callerName: 'Camille Laurent',
      callerPhone: '+33 6 44 12 89 50',
      messageSent:
        'Bonjour ! Northside Home Services est actuellement fermé (lun–ven 8h30–18h30). Répondez à ce SMS avec votre demande et nous vous rappellerons dès notre ouverture.',
      replyText: 'Merci ! Je cherche un devis pour entretien annuel climatisation.',
      status: 'replied',
      delaySeconds: 9,
      sentAtIso: isoHoursAgo(15),
      createdAtIso: isoHoursAgo(15),
      updatedAtIso: isoHoursAgo(14),
    },
    {
      id: 'sms-log-3',
      ownerId,
      ruleId: 'sms-rule-day',
      ruleName: 'Appel manqué en journée',
      trigger: 'during-hours',
      callerName: 'Karim Haddad',
      callerPhone: '+33 6 77 30 21 09',
      messageSent:
        'Bonjour, désolé d’avoir manqué votre appel chez Northside Home Services — nous sommes actuellement en intervention. Dites-nous ce dont vous avez besoin par SMS.',
      replyText: '',
      status: 'sent',
      delaySeconds: 16,
      sentAtIso: isoHoursAgo(22),
      createdAtIso: isoHoursAgo(22),
      updatedAtIso: isoHoursAgo(22),
    },
    {
      id: 'sms-log-4',
      ownerId,
      ruleId: 'sms-rule-weekend',
      ruleName: 'Week-end & urgence',
      trigger: 'weekend',
      callerName: 'Sophie Garnier',
      callerPhone: '+33 6 33 70 55 18',
      messageSent:
        'Bonjour ! Merci d’avoir appelé Northside Home Services. Répondez « URGENT » suivi de votre ville pour une astreinte, ou laissez votre demande.',
      replyText: 'Pas urgent, merci de me rappeler lundi vers 10h pour un devis.',
      status: 'booked',
      delaySeconds: 11,
      sentAtIso: isoHoursAgo(46),
      createdAtIso: isoHoursAgo(46),
      updatedAtIso: isoHoursAgo(45),
    },
    {
      id: 'sms-log-5',
      ownerId,
      ruleId: 'sms-rule-day',
      ruleName: 'Appel manqué en journée',
      trigger: 'during-hours',
      callerName: 'David Laurent',
      callerPhone: '+33 6 28 63 74 05',
      messageSent:
        'Bonjour, désolé d’avoir manqué votre appel chez Northside Home Services — nous sommes actuellement en intervention. Répondez ici pour être rappelé.',
      replyText: 'STOP',
      status: 'opted-out',
      delaySeconds: 15,
      sentAtIso: isoHoursAgo(90),
      createdAtIso: isoHoursAgo(90),
      updatedAtIso: isoHoursAgo(89),
    },
  ];
}

// ── SERVICE N° 12 : ENREGISTREMENT & TRANSCRIPTION DES APPELS ────────────────
export type CallRecordingSentiment = 'positive' | 'neutral' | 'urgent' | 'issue';

export const CALL_RECORDING_SENTIMENTS: CallRecordingSentiment[] = [
  'positive',
  'neutral',
  'urgent',
  'issue',
];

export interface CrmCallRecording {
  id: string;
  ownerId: string;
  callerName: string;
  callerPhone: string;
  direction: TrackedCallDirection;
  sourceChannel: TrackingSourceChannel;
  durationSec: number;
  consentRecorded: boolean;
  sentiment: CallRecordingSentiment;
  summary: string;
  transcript: string;
  actionItems: string[];
  tags: string[];
  reviewed: boolean;
  customerId?: string;
  recordedAtIso: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export const CALL_RECORDING_LIMITS = {
  callerName: 120,
  phone: 40,
  summary: 800,
  transcript: 4000,
  maxDurationSec: 14400,
  maxActionItems: 8,
  maxTags: 6,
};

export function createDemoCallRecordings(ownerId = 'demo-tenant'): CrmCallRecording[] {
  return [
    {
      id: 'rec-201',
      ownerId,
      callerName: 'Claire Moreau',
      callerPhone: '+33 6 71 23 45 67',
      direction: 'inbound',
      sourceChannel: 'google-profile',
      durationSec: 215,
      consentRecorded: true,
      sentiment: 'urgent',
      summary: 'Panne de chaudière sans eau chaude depuis ce matin. Rendez-vous de dépannage demandé mardi entre 8h30 et 10h30. Code portail fourni.',
      transcript: `Équipe : Bonjour, merci d'avoir appelé. Pour le suivi de votre demande, cet appel peut être enregistré et transcrit. Cela vous convient ?
Client : Oui, sans problème. Bonjour, ma chaudière ne s'allume plus depuis ce matin et nous n'avons plus d'eau chaude.
Équipe : Je comprends, on va regarder ça rapidement. Pouvez-vous me donner votre ville et la marque de la chaudière ?
Client : Je suis au centre-ville, c'est une chaudière murale à condensation installée il y a cinq ans.
Équipe : Très bien. Nous avons un créneau prioritaire demain matin entre 8h30 et 10h30. Est-ce que cela vous convient ?
Client : Parfait, je serai sur place. Le code du portail est 4821A.
Équipe : C'est noté, vous recevrez un SMS de confirmation dans quelques minutes.`,
      actionItems: [
        'Confirmer l’intervention mardi 8h30–10h30 par SMS',
        'Vérifier les pièces de rechange courantes avant départ',
        'Transmettre le code portail 4821A au technicien',
      ],
      tags: ['Urgence', 'Chaudière', 'RDV confirmé'],
      reviewed: false,
      recordedAtIso: isoHoursAgo(2),
      createdAtIso: isoHoursAgo(2),
      updatedAtIso: isoHoursAgo(2),
    },
    {
      id: 'rec-202',
      ownerId,
      callerName: 'Nadia Benali',
      callerPhone: '+33 6 52 44 19 03',
      direction: 'inbound',
      sourceChannel: 'paid-ads',
      durationSec: 304,
      consentRecorded: true,
      sentiment: 'positive',
      summary: 'Appel très positif suite à une annonce locale pour l’entretien annuel de climatisation (2 unités intérieures). Devis validé oralement, envoi écrit demandé.',
      transcript: `Équipe : Bonjour, cet appel est enregistré avec votre accord afin de préparer votre devis. Comment puis-je vous aider ?
Client : Oui merci, j'ai vu votre offre pour l'entretien annuel de climatisation. J'ai deux unités intérieures à vérifier avant l'été.
Équipe : Avec plaisir. Notre forfait couvre le nettoyage des filtres, la désinfection et le contrôle du circuit. Souhaitez-vous un créneau en fin de semaine ?
Client : Jeudi après 14h serait idéal. Pouvez-vous aussi m'envoyer un récapitulatif écrit par e-mail ?
Équipe : Bien sûr, je vous envoie ça tout de suite et je bloque jeudi 14h sur le planning.
Client : Merci pour votre réactivité !`,
      actionItems: [
        'Envoyer le devis récapitulatif (2 unités)',
        'Bloquer jeudi 14h dans le planning équipe',
      ],
      tags: ['Devis', 'Climatisation'],
      reviewed: true,
      recordedAtIso: isoHoursAgo(18),
      createdAtIso: isoHoursAgo(18),
      updatedAtIso: isoHoursAgo(17),
    },
    {
      id: 'rec-203',
      ownerId,
      callerName: 'Marc Dubois',
      callerPhone: '+33 6 84 11 09 42',
      direction: 'inbound',
      sourceChannel: 'google-profile',
      durationSec: 128,
      consentRecorded: true,
      sentiment: 'neutral',
      summary: 'Demande de tarif indicatif pour une recherche de fuite discrète sous la terrasse. Le client souhaite comparer avant de confirmer la visite.',
      transcript: `Équipe : Bonjour, merci pour votre appel. L'échange peut être transcrit pour ne manquer aucun détail.
Client : Oui d'accord. J'aimerais connaître le tarif d'une recherche de fuite non destructive sous une terrasse en carrelage.
Équipe : Le diagnostic complet démarre sur un forfait fixe avec rapport photo inclus. Je peux vous envoyer le détail précis selon la surface.
Client : Oui merci, envoyez-moi ça par SMS et je vous rappellerai vendredi.`,
      actionItems: [
        'Envoyer la grille tarifaire diagnostic fuite',
        'Relancer vendredi si pas de retour',
      ],
      tags: ['Tarif', 'À relancer'],
      reviewed: false,
      recordedAtIso: isoHoursAgo(26),
      createdAtIso: isoHoursAgo(26),
      updatedAtIso: isoHoursAgo(26),
    },
    {
      id: 'rec-204',
      ownerId,
      callerName: 'Antoine Mercier',
      callerPhone: '+33 6 60 22 87 91',
      direction: 'outbound',
      sourceChannel: 'website',
      durationSec: 162,
      consentRecorded: true,
      sentiment: 'positive',
      summary: 'Rappel de suivi suite à l’envoi du devis de rénovation partielle. Le client valide la date de début de chantier et demande les modalités d’acompte.',
      transcript: `Équipe : Bonjour monsieur Mercier, je vous rappelle au sujet du devis envoyé lundi. L'appel est noté dans votre dossier avec votre accord.
Client : Oui parfait. Nous avons relu le devis avec mon épouse et tout est clair, nous souhaitons démarrer la semaine prochaine.
Équipe : Excellente nouvelle. Je vous envoie le lien de validation et les modalités d'acompte dès que nous raccrochons.
Client : Merci beaucoup, à la semaine prochaine.`,
      actionItems: [
        'Envoyer la facture d’acompte',
        'Commander les fournitures chantier',
      ],
      tags: ['Signé', 'Suivi devis'],
      reviewed: true,
      recordedAtIso: isoHoursAgo(54),
      createdAtIso: isoHoursAgo(54),
      updatedAtIso: isoHoursAgo(52),
    },
    {
      id: 'rec-205',
      ownerId,
      callerName: 'Julie Bernard',
      callerPhone: '+33 6 95 41 26 30',
      direction: 'inbound',
      sourceChannel: 'qr-flyers',
      durationSec: 194,
      consentRecorded: true,
      sentiment: 'issue',
      summary: 'Léger retard signalé sur la visite prévue ce matin. Client rassurée après nouveau créneau garanti à 15h00 avec geste commercial sur le déplacement.',
      transcript: `Équipe : Bonjour madame Bernard, je prends votre appel avec enregistrement qualité pour traiter votre demande en priorité.
Client : Bonjour, le technicien était prévu à 10h et je n'ai toujours pas de nouvelles.
Équipe : Je suis sincèrement désolé pour ce contretemps. Notre intervention précédente a pris plus de temps que prévu. Je peux vous garantir un passage à 15h00 précises aujourd'hui et nous vous offrons les frais de déplacement.
Client : D'accord, merci d'avoir réagi vite. Je m'organise pour 15h.`,
      actionItems: [
        'Prévenir le technicien pour passage garanti 15h00',
        'Appliquer la remise déplacement sur la facture finale',
      ],
      tags: ['SAV', 'Prioritaire'],
      reviewed: false,
      recordedAtIso: isoHoursAgo(76),
      createdAtIso: isoHoursAgo(76),
      updatedAtIso: isoHoursAgo(75),
    },
  ];
}

// ── SERVICE N° 13 : MESSAGERIE SOCIALE UNIFIÉE (SOCIAL DMs) ──────────────────
export type SocialDmChannel = 'instagram' | 'facebook' | 'whatsapp' | 'google';

export const SOCIAL_DM_CHANNELS: SocialDmChannel[] = [
  'instagram',
  'facebook',
  'whatsapp',
  'google',
];

export type SocialDmStatus = 'open' | 'waiting' | 'booked' | 'archived';

export const SOCIAL_DM_STATUSES: SocialDmStatus[] = [
  'open',
  'waiting',
  'booked',
  'archived',
];

export type SocialDmSender = 'contact' | 'team';

export interface CrmSocialThread {
  id: string;
  ownerId: string;
  channel: SocialDmChannel;
  contactName: string;
  contactHandle: string;
  contactPhone?: string;
  status: SocialDmStatus;
  unreadCount: number;
  lastMessagePreview: string;
  lastMessageAtIso: string;
  tags: string[];
  customerId?: string;
  assignedTo?: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmSocialMessage {
  id: string;
  ownerId: string;
  sender: SocialDmSender;
  body: string;
  sentAtIso: string;
  createdAtIso: string;
}

export const SOCIAL_DM_LIMITS = {
  contactName: 120,
  contactHandle: 80,
  contactPhone: 40,
  lastMessagePreview: 300,
  assignedTo: 80,
  messageBody: 1200,
  maxUnread: 999,
  maxTags: 6,
  tagLen: 40,
};

export function createDemoSocialThreads(ownerId = 'demo-tenant'): CrmSocialThread[] {
  return [
    {
      id: 'dm-301',
      ownerId,
      channel: 'instagram',
      contactName: 'Léa Fontaine',
      contactHandle: '@lea.fontaine.deco',
      contactPhone: '+33 6 44 19 88 12',
      status: 'open',
      unreadCount: 2,
      lastMessagePreview: 'Bonjour, est-ce que vous intervenez cette semaine pour un remplacement de robinet cuisine ?',
      lastMessageAtIso: isoHoursAgo(1),
      tags: ['Devis', 'Cuisine'],
      assignedTo: 'Marc',
      createdAtIso: isoHoursAgo(3),
      updatedAtIso: isoHoursAgo(1),
    },
    {
      id: 'dm-302',
      ownerId,
      channel: 'whatsapp',
      contactName: 'Karim Belkacem',
      contactHandle: '+33 6 12 78 54 90',
      contactPhone: '+33 6 12 78 54 90',
      status: 'booked',
      unreadCount: 0,
      lastMessagePreview: 'Parfait pour jeudi à 9h30, merci pour la rapidité !',
      lastMessageAtIso: isoHoursAgo(5),
      tags: ['RDV confirmé', 'Urgence'],
      assignedTo: 'Sophie',
      createdAtIso: isoHoursAgo(12),
      updatedAtIso: isoHoursAgo(5),
    },
    {
      id: 'dm-303',
      ownerId,
      channel: 'facebook',
      contactName: 'Olivier Garnier',
      contactHandle: 'Olivier Garnier',
      contactPhone: '+33 6 88 30 14 75',
      status: 'waiting',
      unreadCount: 1,
      lastMessagePreview: 'Je vous envoie la photo du tableau électrique ce soir dès que je rentre.',
      lastMessageAtIso: isoHoursAgo(9),
      tags: ['Photo attendue', 'Électricité'],
      assignedTo: 'Marc',
      createdAtIso: isoHoursAgo(20),
      updatedAtIso: isoHoursAgo(9),
    },
    {
      id: 'dm-304',
      ownerId,
      channel: 'google',
      contactName: 'Camille Laurent',
      contactHandle: 'Messages Google',
      status: 'open',
      unreadCount: 1,
      lastMessagePreview: 'Avez-vous un forfait pour l’entretien annuel d’une pompe à chaleur ?',
      lastMessageAtIso: isoHoursAgo(16),
      tags: ['Entretien', 'PAC'],
      createdAtIso: isoHoursAgo(16),
      updatedAtIso: isoHoursAgo(16),
    },
    {
      id: 'dm-305',
      ownerId,
      channel: 'whatsapp',
      contactName: 'Hélène Marchand',
      contactHandle: '+33 6 59 03 41 28',
      contactPhone: '+33 6 59 03 41 28',
      status: 'archived',
      unreadCount: 0,
      lastMessagePreview: 'Merci pour l’intervention d’hier, je viens de laisser un avis 5 étoiles sur Google !',
      lastMessageAtIso: isoHoursAgo(48),
      tags: ['Avis 5★', 'Terminé'],
      createdAtIso: isoHoursAgo(72),
      updatedAtIso: isoHoursAgo(48),
    },
  ];
}

export function createDemoSocialMessages(ownerId = 'demo-tenant'): Record<string, CrmSocialMessage[]> {
  return {
    'dm-301': [
      {
        id: 'msg-301-1',
        ownerId,
        sender: 'contact',
        body: 'Bonjour, j’ai vu vos réalisations sur Instagram, c’est très propre.',
        sentAtIso: isoHoursAgo(3),
        createdAtIso: isoHoursAgo(3),
      },
      {
        id: 'msg-301-2',
        ownerId,
        sender: 'team',
        body: 'Merci beaucoup Léa ! Comment puis-je vous aider pour votre projet ?',
        sentAtIso: isoHoursAgo(2.5),
        createdAtIso: isoHoursAgo(2.5),
      },
      {
        id: 'msg-301-3',
        ownerId,
        sender: 'contact',
        body: 'Bonjour, est-ce que vous intervenez cette semaine pour un remplacement de robinet cuisine ?',
        sentAtIso: isoHoursAgo(1),
        createdAtIso: isoHoursAgo(1),
      },
    ],
    'dm-302': [
      {
        id: 'msg-302-1',
        ownerId,
        sender: 'contact',
        body: 'Bonsoir, nous avons un léger goutte-à-goutte sous le lavabo de la salle de bain.',
        sentAtIso: isoHoursAgo(12),
        createdAtIso: isoHoursAgo(12),
      },
      {
        id: 'msg-302-2',
        ownerId,
        sender: 'team',
        body: 'Bonjour Karim, nous pouvons passer jeudi matin à 9h30 pour vérifier et réparer. Est-ce que cela vous convient ?',
        sentAtIso: isoHoursAgo(7),
        createdAtIso: isoHoursAgo(7),
      },
      {
        id: 'msg-302-3',
        ownerId,
        sender: 'contact',
        body: 'Parfait pour jeudi à 9h30, merci pour la rapidité !',
        sentAtIso: isoHoursAgo(5),
        createdAtIso: isoHoursAgo(5),
      },
    ],
    'dm-303': [
      {
        id: 'msg-303-1',
        ownerId,
        sender: 'contact',
        body: 'Bonjour, est-il possible d’avoir une estimation pour ajouter une prise renforcée au garage ?',
        sentAtIso: isoHoursAgo(20),
        createdAtIso: isoHoursAgo(20),
      },
      {
        id: 'msg-303-2',
        ownerId,
        sender: 'team',
        body: 'Bien sûr Olivier ! Pour vous donner un tarif précis, pouvez-vous m’envoyer une photo de votre tableau électrique ?',
        sentAtIso: isoHoursAgo(14),
        createdAtIso: isoHoursAgo(14),
      },
      {
        id: 'msg-303-3',
        ownerId,
        sender: 'contact',
        body: 'Je vous envoie la photo du tableau électrique ce soir dès que je rentre.',
        sentAtIso: isoHoursAgo(9),
        createdAtIso: isoHoursAgo(9),
      },
    ],
    'dm-304': [
      {
        id: 'msg-304-1',
        ownerId,
        sender: 'contact',
        body: 'Avez-vous un forfait pour l’entretien annuel d’une pompe à chaleur ?',
        sentAtIso: isoHoursAgo(16),
        createdAtIso: isoHoursAgo(16),
      },
    ],
    'dm-305': [
      {
        id: 'msg-305-1',
        ownerId,
        sender: 'team',
        body: 'Bonjour Hélène, merci pour votre confiance hier. Tout fonctionne parfaitement depuis notre passage ?',
        sentAtIso: isoHoursAgo(52),
        createdAtIso: isoHoursAgo(52),
      },
      {
        id: 'msg-305-2',
        ownerId,
        sender: 'contact',
        body: 'Merci pour l’intervention d’hier, je viens de laisser un avis 5 étoiles sur Google !',
        sentAtIso: isoHoursAgo(48),
        createdAtIso: isoHoursAgo(48),
      },
    ],
  };
}

// ── SERVICE N° 14 : AUTOMATISATION DES E-MAILS ───────────────────────────────
export type EmailAutoTrigger =
  | 'welcome'
  | 'estimate-followup'
  | 'appointment-reminder'
  | 'invoice-reminder'
  | 'review-request'
  | 'seasonal-reengage';

export const EMAIL_AUTO_TRIGGERS: EmailAutoTrigger[] = [
  'welcome',
  'estimate-followup',
  'appointment-reminder',
  'invoice-reminder',
  'review-request',
  'seasonal-reengage',
];

export type EmailAutoLogStatus =
  | 'scheduled'
  | 'sent'
  | 'opened'
  | 'replied'
  | 'unsubscribed';

export const EMAIL_AUTO_LOG_STATUSES: EmailAutoLogStatus[] = [
  'scheduled',
  'sent',
  'opened',
  'replied',
  'unsubscribed',
];

export interface CrmEmailSequence {
  id: string;
  ownerId: string;
  name: string;
  trigger: EmailAutoTrigger;
  delayHours: number;
  subject: string;
  bodyTemplate: string;
  includeReviewLink: boolean;
  active: boolean;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmEmailLog {
  id: string;
  ownerId: string;
  sequenceId: string;
  sequenceName: string;
  trigger: EmailAutoTrigger;
  recipientName: string;
  recipientEmail: string;
  subject: string;
  bodySent: string;
  status: EmailAutoLogStatus;
  customerId?: string;
  sentAtIso: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export const EMAIL_AUTO_LIMITS = {
  name: 120,
  subject: 180,
  body: 2000,
  recipientName: 120,
  recipientEmail: 160,
  maxDelayHours: 2160,
};

export function renderEmailAutoTemplate(
  template: string,
  vars: {
    firstName?: string;
    company?: string;
    service?: string;
    phone?: string;
    reviewUrl?: string;
  },
): string {
  const firstName = vars.firstName?.trim() || 'Client';
  const company = vars.company?.trim() || 'Votre équipe';
  const service = vars.service?.trim() || 'votre demande';
  const phone = vars.phone?.trim() || '';
  const reviewUrl = vars.reviewUrl?.trim() || '';
  return template
    .replaceAll('{{prenom}}', firstName)
    .replaceAll('{{entreprise}}', company)
    .replaceAll('{{service}}', service)
    .replaceAll('{{telephone}}', phone)
    .replaceAll('{{lien_avis}}', reviewUrl)
    .trim();
}

export function createDemoEmailSequences(ownerId = 'demo-tenant'): CrmEmailSequence[] {
  return [
    {
      id: 'eseq-401',
      ownerId,
      name: 'Relance devis sans réponse (48h)',
      trigger: 'estimate-followup',
      delayHours: 48,
      subject: 'Votre devis pour {{service}} — une question ?',
      bodyTemplate: `Bonjour {{prenom}},

Nous espérons que vous allez bien. Suite à l’envoi de notre devis pour {{service}}, nous voulions vérifier si vous aviez la moindre question ou besoin d’un ajustement.

Nous pouvons bloquer un créneau dès la semaine prochaine si le projet vous convient.

Belle journée,
{{entreprise}}
{{telephone}}`,
      includeReviewLink: false,
      active: true,
      createdAtIso: isoHoursAgo(120),
      updatedAtIso: isoHoursAgo(48),
    },
    {
      id: 'eseq-402',
      ownerId,
      name: 'Rappel de rendez-vous (la veille)',
      trigger: 'appointment-reminder',
      delayHours: 24,
      subject: 'Rappel : notre passage prévu demain ({{entreprise}})',
      bodyTemplate: `Bonjour {{prenom}},

Ceci est un petit rappel pour confirmer notre rendez-vous prévu demain concernant {{service}}.

En cas d’imprévu ou pour nous transmettre un code d’accès, il vous suffit de répondre à cet e-mail ou d’appeler le {{telephone}}.

À très vite,
{{entreprise}}`,
      includeReviewLink: false,
      active: true,
      createdAtIso: isoHoursAgo(110),
      updatedAtIso: isoHoursAgo(36),
    },
    {
      id: 'eseq-403',
      ownerId,
      name: 'Demande d’avis Google après chantier',
      trigger: 'review-request',
      delayHours: 24,
      subject: 'Merci {{prenom}} ! Comment s’est passée notre intervention ?',
      bodyTemplate: `Bonjour {{prenom}},

Merci encore d’avoir fait confiance à {{entreprise}} pour {{service}}.

Votre avis compte énormément pour notre petite équipe locale. Si tout s’est bien passé, pourriez-vous prendre 30 secondes pour partager votre retour sur Google ?
{{lien_avis}}

Un grand merci et à bientôt !
{{entreprise}}`,
      includeReviewLink: true,
      active: true,
      createdAtIso: isoHoursAgo(96),
      updatedAtIso: isoHoursAgo(24),
    },
    {
      id: 'eseq-404',
      ownerId,
      name: 'Bienvenue nouveau contact',
      trigger: 'welcome',
      delayHours: 0,
      subject: 'Merci pour votre demande — {{entreprise}}',
      bodyTemplate: `Bonjour {{prenom}},

Nous avons bien reçu votre demande concernant {{service}}. Un membre de l’équipe {{entreprise}} revient vers vous très rapidement pour organiser la suite.

Si c’est urgent, vous pouvez nous joindre directement au {{telephone}}.

Cordialement,
{{entreprise}}`,
      includeReviewLink: false,
      active: true,
      createdAtIso: isoHoursAgo(84),
      updatedAtIso: isoHoursAgo(84),
    },
    {
      id: 'eseq-405',
      ownerId,
      name: 'Rappel doux de facture (J+7)',
      trigger: 'invoice-reminder',
      delayHours: 168,
      subject: 'Suivi de votre facture — {{entreprise}}',
      bodyTemplate: `Bonjour {{prenom}},

Sauf erreur de notre part, le règlement de votre dernière intervention ({{service}}) n’a pas encore été enregistré. Si le paiement est déjà parti, merci de ne pas tenir compte de ce message.

Pour toute question ou besoin d’un duplicata, répondez simplement à cet e-mail.

Merci d’avance,
{{entreprise}}`,
      includeReviewLink: false,
      active: false,
      createdAtIso: isoHoursAgo(72),
      updatedAtIso: isoHoursAgo(72),
    },
    {
      id: 'eseq-406',
      ownerId,
      name: 'Entretien saisonnier (anciens clients)',
      trigger: 'seasonal-reengage',
      delayHours: 2160,
      subject: 'Pensez à votre entretien annuel avant la saison !',
      bodyTemplate: `Bonjour {{prenom}},

Il y a bientôt un an, {{entreprise}} intervenait chez vous pour {{service}}. Pour garder un confort optimal et éviter les pannes surprises, nous ouvrons dès maintenant nos créneaux d’entretien annuel.

Répondez à cet e-mail ou appelez le {{telephone}} pour réserver votre date.

À bientôt,
{{entreprise}}`,
      includeReviewLink: false,
      active: true,
      createdAtIso: isoHoursAgo(60),
      updatedAtIso: isoHoursAgo(12),
    },
  ];
}

export function createDemoEmailLogs(ownerId = 'demo-tenant'): CrmEmailLog[] {
  return [
    {
      id: 'elog-401',
      ownerId,
      sequenceId: 'eseq-401',
      sequenceName: 'Relance devis sans réponse (48h)',
      trigger: 'estimate-followup',
      recipientName: 'Claire Moreau',
      recipientEmail: 'claire.moreau@exemple.fr',
      subject: 'Votre devis pour remplacement chaudière — une question ?',
      bodySent: 'Bonjour Claire, suite à l’envoi de notre devis pour remplacement chaudière, nous voulions vérifier si vous aviez des questions.',
      status: 'replied',
      sentAtIso: isoHoursAgo(4),
      createdAtIso: isoHoursAgo(4),
      updatedAtIso: isoHoursAgo(2),
    },
    {
      id: 'elog-402',
      ownerId,
      sequenceId: 'eseq-403',
      sequenceName: 'Demande d’avis Google après chantier',
      trigger: 'review-request',
      recipientName: 'Antoine Mercier',
      recipientEmail: 'antoine.mercier@exemple.fr',
      subject: 'Merci Antoine ! Comment s’est passée notre intervention ?',
      bodySent: 'Bonjour Antoine, merci encore d’avoir fait confiance à notre équipe. Un petit avis sur Google nous aide beaucoup !',
      status: 'opened',
      sentAtIso: isoHoursAgo(11),
      createdAtIso: isoHoursAgo(11),
      updatedAtIso: isoHoursAgo(8),
    },
    {
      id: 'elog-403',
      ownerId,
      sequenceId: 'eseq-402',
      sequenceName: 'Rappel de rendez-vous (la veille)',
      trigger: 'appointment-reminder',
      recipientName: 'Nadia Benali',
      recipientEmail: 'nadia.benali@exemple.fr',
      subject: 'Rappel : notre passage prévu demain',
      bodySent: 'Bonjour Nadia, petit rappel pour confirmer notre rendez-vous prévu demain pour votre entretien de climatisation.',
      status: 'sent',
      sentAtIso: isoHoursAgo(19),
      createdAtIso: isoHoursAgo(19),
      updatedAtIso: isoHoursAgo(19),
    },
    {
      id: 'elog-404',
      ownerId,
      sequenceId: 'eseq-406',
      sequenceName: 'Entretien saisonnier (anciens clients)',
      trigger: 'seasonal-reengage',
      recipientName: 'Marc Dubois',
      recipientEmail: 'marc.dubois@exemple.fr',
      subject: 'Pensez à votre entretien annuel avant la saison !',
      bodySent: 'Bonjour Marc, nous ouvrons dès maintenant nos créneaux d’entretien annuel avant la haute saison.',
      status: 'opened',
      sentAtIso: isoHoursAgo(34),
      createdAtIso: isoHoursAgo(34),
      updatedAtIso: isoHoursAgo(30),
    },
    {
      id: 'elog-405',
      ownerId,
      sequenceId: 'eseq-405',
      sequenceName: 'Rappel doux de facture (J+7)',
      trigger: 'invoice-reminder',
      recipientName: 'Julie Bernard',
      recipientEmail: 'julie.bernard@exemple.fr',
      subject: 'Suivi de votre facture',
      bodySent: 'Bonjour Julie, sauf erreur de notre part, le règlement de votre dernière intervention n’a pas encore été enregistré.',
      status: 'scheduled',
      sentAtIso: isoHoursAgo(52),
      createdAtIso: isoHoursAgo(52),
      updatedAtIso: isoHoursAgo(52),
    },
  ];
}

// ── SERVICE N° 15 : GESTION DE LA RÉPUTATION MULTI-PLATEFORMES ──────────────
export type ReputationPlatform =
  | 'google'
  | 'facebook'
  | 'trustpilot'
  | 'yelp'
  | 'pagesjaunes';

export const REPUTATION_PLATFORMS: ReputationPlatform[] = [
  'google',
  'facebook',
  'trustpilot',
  'yelp',
  'pagesjaunes',
];

export type ReputationStatus = 'pending' | 'replied' | 'escalated' | 'resolved';

export const REPUTATION_STATUSES: ReputationStatus[] = [
  'pending',
  'replied',
  'escalated',
  'resolved',
];

export type ReputationSentiment = 'positive' | 'neutral' | 'negative';

export const REPUTATION_SENTIMENTS: ReputationSentiment[] = [
  'positive',
  'neutral',
  'negative',
];

export interface CrmReputationEntry {
  id: string;
  ownerId: string;
  platform: ReputationPlatform;
  authorName: string;
  rating: number;
  comment: string;
  replyText: string;
  status: ReputationStatus;
  sentiment: ReputationSentiment;
  verified: boolean;
  customerId?: string;
  reviewedAtIso: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export const REPUTATION_LIMITS = {
  authorName: 120,
  comment: 1500,
  replyText: 1200,
};

export function inferReputationSentiment(rating: number): ReputationSentiment {
  if (rating >= 4) return 'positive';
  if (rating === 3) return 'neutral';
  return 'negative';
}

export function createDemoReputationEntries(ownerId = 'demo-tenant'): CrmReputationEntry[] {
  return [
    {
      id: 'rep-501',
      ownerId,
      platform: 'google',
      authorName: 'Claire Moreau',
      rating: 5,
      comment: 'Intervention ultra rapide suite à ma panne de chaudière. Technicien ponctuel, souriant et chantier impeccable. Je recommande les yeux fermés !',
      replyText: 'Un immense merci Claire pour votre confiance ! Toute l’équipe est ravie d’avoir pu vous dépanner rapidement.',
      status: 'replied',
      sentiment: 'positive',
      verified: true,
      reviewedAtIso: isoHoursAgo(5),
      createdAtIso: isoHoursAgo(5),
      updatedAtIso: isoHoursAgo(3),
    },
    {
      id: 'rep-502',
      ownerId,
      platform: 'facebook',
      authorName: 'Karim Belkacem',
      rating: 5,
      comment: 'Devis clair envoyé le jour même et travail très soigné pour notre salle de bain. Rien à redire.',
      replyText: '',
      status: 'pending',
      sentiment: 'positive',
      verified: true,
      reviewedAtIso: isoHoursAgo(14),
      createdAtIso: isoHoursAgo(14),
      updatedAtIso: isoHoursAgo(14),
    },
    {
      id: 'rep-503',
      ownerId,
      platform: 'google',
      authorName: 'Julie Bernard',
      rating: 2,
      comment: 'Travail correct mais passage décalé de deux heures le matin sans être prévenue assez tôt.',
      replyText: '',
      status: 'escalated',
      sentiment: 'negative',
      verified: true,
      reviewedAtIso: isoHoursAgo(22),
      createdAtIso: isoHoursAgo(22),
      updatedAtIso: isoHoursAgo(21),
    },
    {
      id: 'rep-504',
      ownerId,
      platform: 'trustpilot',
      authorName: 'Antoine Mercier',
      rating: 5,
      comment: 'Excellent suivi du début à la fin. Les rappels par SMS avant la visite sont vraiment pratiques.',
      replyText: 'Merci beaucoup Antoine ! C’est un plaisir d’accompagner des clients aussi sympathiques.',
      status: 'replied',
      sentiment: 'positive',
      verified: true,
      reviewedAtIso: isoHoursAgo(38),
      createdAtIso: isoHoursAgo(38),
      updatedAtIso: isoHoursAgo(32),
    },
    {
      id: 'rep-505',
      ownerId,
      platform: 'pagesjaunes',
      authorName: 'Marc Dubois',
      rating: 3,
      comment: 'Diagnostic efficace pour la recherche de fuite. Tarif un peu élevé mais le rapport photo est complet.',
      replyText: '',
      status: 'pending',
      sentiment: 'neutral',
      verified: false,
      reviewedAtIso: isoHoursAgo(64),
      createdAtIso: isoHoursAgo(64),
      updatedAtIso: isoHoursAgo(64),
    },
    {
      id: 'rep-506',
      ownerId,
      platform: 'yelp',
      authorName: 'Nadia Benali',
      rating: 4,
      comment: 'Entretien de climatisation effectué proprement en moins d’une heure. Très bonne communication.',
      replyText: 'Merci Nadia pour ce retour ! À l’année prochaine pour le suivi de vos unités.',
      status: 'resolved',
      sentiment: 'positive',
      verified: true,
      reviewedAtIso: isoHoursAgo(96),
      createdAtIso: isoHoursAgo(96),
      updatedAtIso: isoHoursAgo(90),
    },
  ];
}

// ── SERVICE #17: CUSTOM BRANDED REVIEW CARD WITH LOGO ─────────────────────
export type ReviewCardTheme = 'light' | 'navy' | 'teal';
export const REVIEW_CARD_THEMES: ReviewCardTheme[] = ['light', 'navy', 'teal'];

export interface CrmReviewCard {
  id: string;
  ownerId: string;
  name: string;
  headline: string;
  message: string;
  ctaLabel: string;
  accentColor: string;
  theme: ReviewCardTheme;
  showStars: boolean;
  showPhone: boolean;
  showWebsite: boolean;
  logoUrl: string;
  reviewUrl: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export const REVIEW_CARD_LIMITS = {
  name: 120,
  headline: 120,
  message: 400,
  ctaLabel: 80,
  logoUrl: 400,
  reviewUrl: 400,
};

export function createDemoReviewCards(ownerId = 'demo-tenant'): CrmReviewCard[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'rcard-101',
      ownerId,
      name: 'Carte comptoir & accueil',
      headline: 'Merci pour votre confiance !',
      message: 'Votre avis en 30 secondes aide les habitants de notre région à choisir un professionnel local fiable.',
      ctaLabel: 'Scannez pour laisser un avis Google',
      accentColor: '#16B8A6',
      theme: 'light',
      showStars: true,
      showPhone: true,
      showWebsite: true,
      logoUrl: '',
      reviewUrl: '',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'rcard-102',
      ownerId,
      name: 'Carte intervention terrain',
      headline: 'Satisfait de notre passage ?',
      message: 'Partagez votre expérience sur Google — chaque étoile compte énormément pour toute l’équipe.',
      ctaLabel: 'Scanner le QR Code',
      accentColor: '#16B8A6',
      theme: 'navy',
      showStars: true,
      showPhone: true,
      showWebsite: false,
      logoUrl: '',
      reviewUrl: '',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];
}

// ── SERVICE #18: AUTOMATED REVIEW REMINDERS ──────────────────────────────
export type ReviewReminderChannel = 'sms' | 'email' | 'whatsapp';
export const REVIEW_REMINDER_CHANNELS: ReviewReminderChannel[] = ['sms', 'email', 'whatsapp'];

export interface CrmReviewReminder {
  id: string;
  ownerId: string;
  name: string;
  channel: ReviewReminderChannel;
  delayDays: number;
  maxAttempts: number;
  stopOnClick: boolean;
  stopOnReview: boolean;
  quietHours: string;
  messageTemplate: string;
  active: boolean;
  createdAtIso: string;
  updatedAtIso: string;
}

export const REVIEW_REMINDER_LIMITS = {
  name: 120,
  quietHours: 40,
  messageTemplate: 800,
};

export function createDemoReviewReminders(ownerId = 'demo-tenant'): CrmReviewReminder[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'rrem-101',
      ownerId,
      name: 'Relance douce SMS J+3',
      channel: 'sms',
      delayDays: 3,
      maxAttempts: 2,
      stopOnClick: true,
      stopOnReview: true,
      quietHours: '09:00–19:00',
      messageTemplate:
        'Bonjour {nom}, petit rappel amical suite à votre visite chez {entreprise}. Votre avis Google en 30 secondes nous aide beaucoup : {lien} Merci !',
      active: true,
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'rrem-102',
      ownerId,
      name: 'Rappel final E-mail J+7',
      channel: 'email',
      delayDays: 7,
      maxAttempts: 1,
      stopOnClick: true,
      stopOnReview: true,
      quietHours: '09:00–18:00',
      messageTemplate:
        'Bonjour {nom},\n\nNous espérons que notre intervention vous a donné entière satisfaction. Si vous avez une minute, partager votre expérience sur Google aide d’autres clients à faire confiance à {entreprise} :\n{lien}\n\nUn grand merci,\nL’équipe {entreprise}',
      active: true,
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'rrem-103',
      ownerId,
      name: 'Suivi WhatsApp J+5',
      channel: 'whatsapp',
      delayDays: 5,
      maxAttempts: 1,
      stopOnClick: true,
      stopOnReview: true,
      quietHours: '10:00–19:00',
      messageTemplate:
        'Bonjour {nom} ! Merci encore pour votre confiance envers {entreprise}. Si tout était parfait, vous pouvez nous laisser un avis rapide ici : {lien}',
      active: false,
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];
}

// ── SERVICE #19: PAST-CUSTOMER REVIEW CAMPAIGNS ──────────────────────────
export type PastCampaignAudience = 'all_unreviewed' | 'completed' | 'vip' | 'recent_90d';
export const PAST_CAMPAIGN_AUDIENCES: PastCampaignAudience[] = [
  'all_unreviewed',
  'completed',
  'vip',
  'recent_90d',
];
export type PastCampaignStatus = 'draft' | 'active' | 'paused' | 'completed';
export const PAST_CAMPAIGN_STATUSES: PastCampaignStatus[] = [
  'draft',
  'active',
  'paused',
  'completed',
];

export interface CrmPastReviewCampaign {
  id: string;
  ownerId: string;
  name: string;
  channel: ReviewReminderChannel;
  audienceFilter: PastCampaignAudience;
  batchSizePerDay: number;
  status: PastCampaignStatus;
  messageTemplate: string;
  invitedCount: number;
  convertedCount: number;
  createdAtIso: string;
  updatedAtIso: string;
}

export const PAST_CAMPAIGN_LIMITS = {
  name: 120,
  messageTemplate: 1000,
};

export function createDemoPastReviewCampaigns(ownerId = 'demo-tenant'): CrmPastReviewCampaign[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'pcamp-101',
      ownerId,
      name: 'Relance clients satisfaits (Printemps)',
      channel: 'sms',
      audienceFilter: 'all_unreviewed',
      batchSizePerDay: 15,
      status: 'active',
      messageTemplate:
        'Bonjour {nom}, merci d’avoir fait appel à {entreprise} ! Si vous êtes satisfait de notre service, un petit avis Google nous aide énormément : {lien} Merci beaucoup !',
      invitedCount: 24,
      convertedCount: 9,
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'pcamp-102',
      ownerId,
      name: 'Clients fidèles & VIP',
      channel: 'email',
      audienceFilter: 'vip',
      batchSizePerDay: 10,
      status: 'draft',
      messageTemplate:
        'Bonjour {nom},\n\nMerci pour votre fidélité envers {entreprise}. Votre retour sur Google fait toute la différence pour notre entreprise locale :\n{lien}\n\nÀ très bientôt,\nL’équipe {entreprise}',
      invitedCount: 0,
      convertedCount: 0,
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];
}

// ── SERVICE #20: GOOGLE BUSINESS PROFILE INTEGRATION ─────────────────────
export type GbpConnectionStatus = 'not_connected' | 'pending_verification' | 'connected';
export const GBP_CONNECTION_STATUSES: GbpConnectionStatus[] = [
  'not_connected',
  'pending_verification',
  'connected',
];

export interface CrmGbpProfile {
  ownerId: string;
  businessName: string;
  primaryCategory: string;
  phone: string;
  websiteUrl: string;
  reviewUrl: string;
  mapsUrl: string;
  address: string;
  openingHours: string;
  description: string;
  connectionStatus: GbpConnectionStatus;
  syncReviewsEnabled: boolean;
  syncPostsEnabled: boolean;
  syncQaEnabled: boolean;
  syncHoursEnabled: boolean;
  updatedAtIso: string;
}

export const GBP_LIMITS = {
  businessName: 120,
  primaryCategory: 100,
  phone: 40,
  url: 400,
  address: 200,
  openingHours: 300,
  description: 750,
};

export function createDefaultGbpProfile(ownerId = 'demo-tenant'): CrmGbpProfile {
  return {
    ownerId,
    businessName: 'Northside Home Services',
    primaryCategory: 'Services à domicile & dépannage',
    phone: '',
    websiteUrl: '',
    reviewUrl: '',
    mapsUrl: '',
    address: '',
    openingHours: 'Lun–Ven 08:00–19:00 · Sam 09:00–13:00',
    description: '',
    connectionStatus: 'not_connected',
    syncReviewsEnabled: true,
    syncPostsEnabled: true,
    syncQaEnabled: false,
    syncHoursEnabled: true,
    updatedAtIso: new Date().toISOString(),
  };
}

// ── Service #21: AI Review Reply Drafts & Reusable Templates ───────────
export type ReplyDraftTone = 'warm' | 'professional' | 'apologetic' | 'concise';
export type ReplyRatingBand = 'high' | 'neutral' | 'low';
export type ReplyTemplateLang = 'fr' | 'en' | 'es';

export const REPLY_DRAFT_TONES: ReplyDraftTone[] = [
  'warm',
  'professional',
  'apologetic',
  'concise',
];

export const REPLY_RATING_BANDS: ReplyRatingBand[] = ['high', 'neutral', 'low'];
export const REPLY_TEMPLATE_LANGS: ReplyTemplateLang[] = ['fr', 'en', 'es'];

export interface CrmReplyTemplate {
  id: string;
  ownerId: string;
  name: string;
  tone: ReplyDraftTone;
  language: ReplyTemplateLang;
  ratingBand: ReplyRatingBand;
  body: string;
  signature: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export const REPLY_TEMPLATE_LIMITS = {
  name: 100,
  body: 1000,
  signature: 160,
};

export function createDemoReplyTemplates(ownerId = 'demo-tenant'): CrmReplyTemplate[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'tpl-warm-5star-fr',
      ownerId,
      name: 'Remerciement chaleureux 4–5★',
      tone: 'warm',
      language: 'fr',
      ratingBand: 'high',
      body: 'Merci beaucoup {client} pour votre confiance et ce superbe retour ! Toute l’équipe de {entreprise} est ravie que notre intervention vous ait donné entière satisfaction. Au plaisir de vous revoir bientôt !',
      signature: '— L’équipe {entreprise}',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'tpl-neutral-3star-fr',
      ownerId,
      name: 'Réponse équilibrée 3★',
      tone: 'professional',
      language: 'fr',
      ratingBand: 'neutral',
      body: 'Merci {client} d’avoir pris le temps de partager votre avis. Nous sommes heureux d’avoir pu intervenir et restons à votre écoute pour améliorer ce qui peut l’être. N’hésitez pas à nous appeler au {telephone} si vous souhaitez échanger.',
      signature: '— La direction, {entreprise}',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'tpl-apology-low-fr',
      ownerId,
      name: 'Désescalade empathique 1–2★',
      tone: 'apologetic',
      language: 'fr',
      ratingBand: 'low',
      body: 'Bonjour {client}, nous sommes sincèrement désolés que votre expérience n’ait pas été à la hauteur de vos attentes. Votre satisfaction est notre priorité : contactez-nous directement au {telephone} afin que nous puissions régler cela rapidement avec vous.',
      signature: '— La direction, {entreprise}',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];
}

// ── Service #23: Review & Reputation Alerts ────────────────────────────
export interface CrmReviewAlertRule {
  ownerId: string;
  alertLowRatingEnabled: boolean;
  lowRatingThreshold: number;
  alertNewReviewEnabled: boolean;
  alertUnrepliedHours: number;
  alertMissedCallEnabled: boolean;
  notifyEmail: boolean;
  notifySms: boolean;
  notifyInApp: boolean;
  recipientEmail: string;
  recipientPhone: string;
  quietHoursStart: string;
  quietHoursEnd: string;
  weeklyDigestEnabled: boolean;
  updatedAtIso: string;
}

export const REVIEW_ALERT_LIMITS = {
  recipientEmail: 160,
  recipientPhone: 40,
  quietTime: 10,
};

export function createDefaultReviewAlertRule(ownerId = 'demo-tenant'): CrmReviewAlertRule {
  return {
    ownerId,
    alertLowRatingEnabled: true,
    lowRatingThreshold: 3,
    alertNewReviewEnabled: true,
    alertUnrepliedHours: 24,
    alertMissedCallEnabled: true,
    notifyEmail: true,
    notifySms: false,
    notifyInApp: true,
    recipientEmail: '',
    recipientPhone: '',
    quietHoursStart: '21:00',
    quietHoursEnd: '08:00',
    weeklyDigestEnabled: true,
    updatedAtIso: new Date().toISOString(),
  };
}

// ── Service #25: Social Accounts Manager ───────────────────────────────
export type SocialAccountPlatform =
  | 'google'
  | 'facebook'
  | 'instagram'
  | 'tiktok'
  | 'linkedin'
  | 'youtube'
  | 'x';

export type SocialAccountStatus = 'not_connected' | 'pending_oauth' | 'connected';

export const SOCIAL_ACCOUNT_PLATFORMS: SocialAccountPlatform[] = [
  'google',
  'facebook',
  'instagram',
  'tiktok',
  'linkedin',
  'youtube',
  'x',
];

export const SOCIAL_ACCOUNT_STATUSES: SocialAccountStatus[] = [
  'not_connected',
  'pending_oauth',
  'connected',
];

export interface CrmSocialAccount {
  id: string;
  ownerId: string;
  platform: SocialAccountPlatform;
  displayName: string;
  handle: string;
  profileUrl: string;
  status: SocialAccountStatus;
  postsPerWeekTarget: number;
  autoCrosspostEnabled: boolean;
  notes: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export const SOCIAL_ACCOUNT_LIMITS = {
  displayName: 100,
  handle: 80,
  profileUrl: 400,
  notes: 400,
};

export function createDemoSocialAccounts(ownerId = 'demo-tenant'): CrmSocialAccount[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'sacc-gbp',
      ownerId,
      platform: 'google',
      displayName: 'Google Business Profile',
      handle: 'Northside Home Services',
      profileUrl: '',
      status: 'pending_oauth',
      postsPerWeekTarget: 1,
      autoCrosspostEnabled: true,
      notes: 'Google Posts & avis clients',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'sacc-fb',
      ownerId,
      platform: 'facebook',
      displayName: 'Facebook Page',
      handle: '@northsidehomeservices',
      profileUrl: '',
      status: 'not_connected',
      postsPerWeekTarget: 2,
      autoCrosspostEnabled: true,
      notes: 'Publications locales et messages',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'sacc-ig',
      ownerId,
      platform: 'instagram',
      displayName: 'Instagram Business',
      handle: '@northside.services',
      profileUrl: '',
      status: 'not_connected',
      postsPerWeekTarget: 2,
      autoCrosspostEnabled: false,
      notes: 'Avant / après, Reels et Stories 9:16',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'sacc-tt',
      ownerId,
      platform: 'tiktok',
      displayName: 'TikTok Business',
      handle: '',
      profileUrl: '',
      status: 'not_connected',
      postsPerWeekTarget: 1,
      autoCrosspostEnabled: false,
      notes: 'Courtes vidéos métier',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];
}








