import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  Bot,
  Plus,
  Search,
  Volume2,
  Play,
  Square,
  Phone,
  PhoneCall,
  Globe,
  Code2,
  Copy,
  Check,
  Mic,
  MicOff,
  Trash2,
  Edit3,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Sparkles,
  FileText,
  Layers,
  Send,
  X,
  ChevronDown,
  ChevronRight,
  Headphones,
  Loader2,
  Calendar,
  PhoneForwarded,
  Zap,
  Cpu,
  Info,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmConfig,
  type CrmSettings,
  type CrmCustomer,
  type CrmCommLog,
  type CrmVoiceAgent,
  type VoiceAgentLang,
  type VoiceCollectField,
  type VoiceWidgetPosition,
  type VoiceWidgetMode,
  VOICE_COLLECT_FIELDS,
  VOICE_LIBRARY,
  VOICE_LLM_MODELS,
  VOICE_AGENT_TEMPLATES,
  resolveVoiceLlmModel,
  buildDefaultVoicePrompt,
  formatUsDate,
} from '../../types/crm';
import { CrmModal, KpiStat, crmInputClass, crmLabelClass } from './CrmShared';
import { useCrmStore } from './useCrmStore';

const primaryBtn =
  'inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-4 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap shrink-0';

const VOICE_STUDIO_COPY = {
  fr: {
    title: 'Réceptionniste vocal IA',
    subtitle: 'Créez des agents vocaux pour répondre aux appels 24h/24, collecter les demandes clients et intégrer un bouton d’appel sur votre site web.',
    createAgent: 'Créer un agent',
    tabAgents: 'Mes agents',
    tabStart: 'Démarrage rapide',
    tabLogs: 'Tableau de bord',
    tabWidget: 'Widget site web',
    tabClone: 'Clonage vocal',
    searchPlaceholder: 'Rechercher un agent ou une entreprise...',
    sortUpdated: 'Récents',
    sortName: 'Nom (A–Z)',
    colName: 'Agent',
    colVoice: 'Voix & Langue',
    colChannels: 'Canaux',
    colStatus: 'Statut',
    colUpdated: 'Mise à jour',
    colActions: 'Actions',
    statusActive: 'Actif',
    statusDraft: 'Brouillon',
    channelPhone: 'Téléphone',
    channelWidget: 'Widget Web',
    channelBackup: 'Secours 24/7',
    noAgents: 'Aucun agent vocal créé pour le moment. Cliquez sur « Créer un agent » pour démarrer.',
    duplicate: 'Dupliquer',
    edit: 'Configurer',
    test: 'Tester',
    widget: 'Widget',
    confirmDelete: 'Supprimer ?',
    cancel: 'Annuler',
    startTitle: '3 étapes pour lancer votre réceptionniste vocal',
    startStep1Title: '1. Créer votre premier agent vocal IA',
    startStep1Desc: 'Partez d’un modèle métier prêt à l’emploi (plombier, dentiste, clim…) ou créez un agent sur mesure.',
    startStep2Title: '2. Tester et discuter avec votre agent',
    startStep2Desc: 'Lancez un appel de test gratuit dans votre navigateur pour entendre sa voix et vérifier les questions posées.',
    startStep3Title: '3. Préparer le widget site web & le numéro',
    startStep3Desc: 'Personnalisez la bulle d’appel pour votre futur site web et copiez le code d’intégration en 1 clic.',
    kpiAgents: 'Agents actifs',
    kpiAgentsSub: 'Prêts à répondre',
    kpiCalls: 'Appels enregistrés',
    kpiCallsSub: 'Entrants, sortants & tests',
    kpiMissed: 'Appels manqués',
    kpiMissedSub: 'À reprendre par l’assistant',
    kpiFollowUp: 'Rappels en attente',
    kpiFollowUpSub: 'Dossiers à traiter',
    logsTitle: 'Historique récent des appels',
    logsEmpty: 'Aucun appel enregistré pour le moment.',
    createModalTitle: 'Créer un agent vocal IA',
    createCustomTitle: 'Agent sur mesure',
    createCustomDesc: 'Partir d’une configuration vide et personnaliser chaque détail étape par étape.',
    createTemplateTitle: 'Utiliser un modèle métier',
    createTemplateDesc: 'Gagnez du temps avec un script et une FAQ prêts pour votre activité.',
    useTemplate: 'Choisir',
    continueBtn: 'Continuer',
    backToList: 'Retour aux agents',
    step1: 'Identité & Voix',
    step2: 'Objectifs & Infos',
    step3: 'Ligne, Horaires & Test',
    agentNameLabel: 'Nom de l’agent *',
    businessNameLabel: 'Nom de l’entreprise *',
    languageLabel: 'Langue',
    voiceLabel: 'Voix de l’agent',
    chooseVoice: 'Choisir une voix',
    listenPreview: 'Écouter',
    stopPreview: 'Arrêter',
    timezoneLabel: 'Fuseau horaire',
    modelLabel: 'Modèle LLM',
    recommendedBadge: 'Recommandé',
    estimatedChargeLabel: 'Coût total estimé par minute',
    modelNote: 'Tarifs affichés à titre indicatif — le routage temps réel et la facturation s’activeront lors du branchement des API.',
    initialMsgLabel: 'Message d’accueil initial *',
    insertVarLabel: 'Insérer une variable :',
    voiceModalTitle: 'Bibliothèque de voix',
    allLangs: 'Toutes les langues',
    allGenders: 'Tous',
    female: 'Femme',
    male: 'Homme',
    selectVoice: 'Choisir',
    selectedVoice: 'Sélectionnée',
    saveVoice: 'Valider la voix',
    searchVoice: 'Rechercher une voix...',
    voiceModalHint: 'Voix IA studio naturelles haute fidélité (24 kHz) avec mise en cache pour réécoute instantanée.',
    actionsTitle: 'Actions pendant l’appel',
    actionsEmpty: 'Aucune action créée pour le moment.',
    addAction: 'Nouvelle action',
    actionAppointment: 'Prendre un rendez-vous',
    actionTransfer: 'Transférer l’appel',
    actionSms: 'Envoyer un SMS',
    actionUpdate: 'Mettre à jour la fiche',
    actionLabelPlaceholder: 'Ex : Réserver un appel découverte',
    actionDetailPlaceholder: 'Ex : Calendrier principal / +33 6 12 34 56 78',
    actionAddConfirm: 'Ajouter',
    goalsTitle: 'Objectifs et informations à collecter',
    modeBasic: 'Mode simple',
    modeAdvanced: 'Mode avancé',
    collectLabel: 'Informations à demander à l’appelant',
    fieldName: 'Nom complet',
    fieldEmail: 'Adresse e-mail',
    fieldAddress: 'Adresse postale',
    fieldIssue: 'Motif / Problème',
    fieldPreferredDate: 'Date souhaitée',
    kbLabel: 'Base de connaissances / FAQ (tarifs, zone, services)',
    kbPlaceholder: 'Ex : Déplacement 79 €, devis gratuit, intervention du lundi au samedi…',
    postCallLabel: 'Actions après l’appel',
    optSummaryNote: 'Ajouter le résumé dans la fiche client',
    optEmailNotify: 'Recevoir un e-mail récapitulatif après l’appel',
    optWorkflow: 'Déclencher un suivi automatique (SMS / rappel)',
    promptLabel: 'Instructions système (prompt avancé)',
    resetPrompt: 'Régénérer un modèle',
    promptHelp: 'Expliquez simplement le rôle de l’agent, son ton et les informations qu’il doit confirmer.',
    phoneTitle: 'Numéro & disponibilité',
    phoneField: 'Numéro de téléphone / transfert',
    phoneNote: 'L’achat de numéros virtuels et le renvoi d’appel automatique seront branchés lors de la phase API.',
    backupToggle: 'Activer en secours si personne ne répond',
    backupDesc: 'L’assistant répond uniquement si votre équipe est occupée ou indisponible.',
    hoursToggle: 'Limiter aux horaires d’ouverture',
    hoursDesc: 'Désactivé = l’assistant reste actif 24h/24 et 7j/7.',
    hoursField: 'Plage horaire',
    statusField: 'Statut de l’agent',
    testTitle: 'Tester votre agent',
    testWebCall: 'Appel Web (Navigateur)',
    testPhoneInfo: 'Aperçu téléphonique',
    testStart: 'Démarrer le test',
    testReset: 'Recommencer',
    testPlaceholder: 'Tapez votre réponse comme si vous appeliez…',
    testSpeak: 'Parler (micro)',
    testListening: 'Écoute…',
    testSaveLog: 'Enregistrer ce test dans Appels & Messages',
    testSavedOk: 'Test enregistré dans l’historique des appels.',
    testDuration: 'Durée',
    testStatusLabel: 'Terminé',
    testSummaryLabel: 'Résumé généré',
    testTranscriptLabel: 'Transcription',
    testPhoneNotice: 'Les vrais appels entrants vers un numéro virtuel seront activés lors du branchement téléphonie (Twilio / SIP). Utilisez l’onglet « Appel Web » pour tester dès maintenant !',
    saveAgent: 'Enregistrer l’agent',
    savedOk: 'Agent vocal enregistré.',
    nextBtn: 'Suivant',
    prevBtn: 'Précédent',
    widgetTitleHeading: 'Widget vocal pour site web',
    widgetSubtitle: 'Préparez la bulle d’appel IA que vos visiteurs verront sur votre site web (et prête pour le futur module Sites Web).',
    widgetAgentLabel: 'Agent vocal associé',
    widgetEnableLabel: 'Activer le widget sur le site web',
    widgetTitleLabel: 'Texte du bouton / titre',
    widgetGreetingLabel: 'Bulle d’accueil',
    widgetPosLabel: 'Position sur la page',
    posBottomRight: 'Bas à droite',
    posTopRight: 'Haut à droite',
    posBottomLeft: 'Bas à gauche',
    widgetModeLabel: 'Type de widget',
    modeVoiceOnly: 'Voix uniquement',
    modeVoiceChat: 'Voix + Chat texte',
    widgetColorLabel: 'Couleur principale',
    widgetSaveBtn: 'Enregistrer le widget',
    widgetSavedOk: 'Widget site web sauvegardé.',
    getCodeBtn: 'Obtenir le code d’intégration',
    getCodeTitle: 'Intégrer sur un site web',
    getCodeCopy: 'Copier le code',
    copied: 'Copié !',
    getCodeDesc: 'Collez ce snippet dans l’en-tête (<head>) de n’importe quel site client — ou activez-le en 1 clic sans code lorsque le module Sites Web sera ajouté.',
    widgetPreviewLabel: 'Aperçu en direct sur un site client',
    widgetNoCodeNote: 'Option sans code : bientôt sélectionnable directement dans les réglages de votre futur site web.',
    cloneTitle: 'Clonage vocal (avec consentement)',
    cloneRequires: 'Connexion API vocale prévue plus tard',
    cloneDesc: 'Permettra d’utiliser une réplique vocale autorisée du dirigeant pour les messages d’accueil et rappels. L’enregistrement vocal nécessitera un accord écrit explicite.',
    cloneConsent: 'Je confirme que seule une voix autorisée avec consentement écrit explicite pourra être ajoutée lors de la connexion API.',
    cloneOk: 'Consentement noté localement — en attente de la connexion API vocale.',
    cloneLocked: 'Inscription verrouillée tant que le consentement n’est pas coché.',
    legacySaveBtn: 'Enregistrer les réglages généraux',
    savedGlobal: 'Enregistré.',
  },
  en: {
    title: 'AI Voice Receptionist',
    subtitle: 'Create voice agents that answer calls 24/7, collect caller details, and plug into any website with a simple call widget.',
    createAgent: 'Create Agent',
    tabAgents: 'Agent List',
    tabStart: 'Getting Started',
    tabLogs: 'Dashboard & Logs',
    tabWidget: 'Website Widget',
    tabClone: 'Voice Cloning',
    searchPlaceholder: 'Search agent or business name...',
    sortUpdated: 'Recently updated',
    sortName: 'Name (A–Z)',
    colName: 'Agent',
    colVoice: 'Voice & Language',
    colChannels: 'Channels',
    colStatus: 'Status',
    colUpdated: 'Last Updated',
    colActions: 'Actions',
    statusActive: 'Active',
    statusDraft: 'Draft',
    channelPhone: 'Phone',
    channelWidget: 'Web Widget',
    channelBackup: '24/7 Backup',
    noAgents: 'No voice agents yet. Click "Create Agent" to build your first receptionist.',
    duplicate: 'Duplicate',
    edit: 'Configure',
    test: 'Test',
    widget: 'Widget',
    confirmDelete: 'Delete?',
    cancel: 'Cancel',
    startTitle: '3 simple steps to launch your Voice AI agent',
    startStep1Title: '1. Create your first Voice AI agent',
    startStep1Desc: 'Start from a ready-made local business template (plumber, dentist, HVAC…) or build from scratch.',
    startStep2Title: '2. Test & talk to your agent',
    startStep2Desc: 'Run a free test call right inside your browser to hear the voice and verify every question.',
    startStep3Title: '3. Prepare the website widget & phone line',
    startStep3Desc: 'Customize your website call bubble and copy the embed snippet for your future website.',
    kpiAgents: 'Active Agents',
    kpiAgentsSub: 'Ready to answer calls',
    kpiCalls: 'Logged Calls',
    kpiCallsSub: 'Inbound, outbound & tests',
    kpiMissed: 'Missed Calls',
    kpiMissedSub: 'Ready for backup pickup',
    kpiFollowUp: 'Pending Callbacks',
    kpiFollowUpSub: 'Flagged for follow-up',
    logsTitle: 'Recent Call History',
    logsEmpty: 'No calls logged yet.',
    createModalTitle: 'Create Voice AI Agent',
    createCustomTitle: 'Create Custom Agent',
    createCustomDesc: 'Build your own AI receptionist from scratch with a guided 3-step setup.',
    createTemplateTitle: 'Start from a Template',
    createTemplateDesc: 'Use a proven script and FAQ tailored to common local businesses.',
    useTemplate: 'Choose',
    continueBtn: 'Continue',
    backToList: 'Back to agents',
    step1: 'Agent Details',
    step2: 'Agent Goals',
    step3: 'Phone & Test',
    agentNameLabel: 'Agent Name *',
    businessNameLabel: 'Business Name *',
    languageLabel: 'Language',
    voiceLabel: 'Voice',
    chooseVoice: 'Choose Voice',
    listenPreview: 'Listen',
    stopPreview: 'Stop',
    timezoneLabel: 'Timezone',
    modelLabel: 'LLM Model',
    recommendedBadge: 'Recommended',
    estimatedChargeLabel: 'Total estimated per minute charge',
    modelNote: 'Rates shown for reference — live routing and usage billing activate when APIs are connected.',
    initialMsgLabel: 'Agent Initial Message *',
    insertVarLabel: 'Insert variable:',
    voiceModalTitle: 'Voice Selection',
    allLangs: 'All languages',
    allGenders: 'All',
    female: 'Female',
    male: 'Male',
    selectVoice: 'Select',
    selectedVoice: 'Selected',
    saveVoice: 'Save Voice',
    searchVoice: 'Search voices by name...',
    voiceModalHint: 'Natural studio-grade AI voices (24 kHz) with instant replay caching.',
    actionsTitle: 'In-call Actions',
    actionsEmpty: 'No actions created yet.',
    addAction: 'New Action',
    actionAppointment: 'Book Appointment',
    actionTransfer: 'Transfer Call',
    actionSms: 'Send SMS',
    actionUpdate: 'Update Contact Field',
    actionLabelPlaceholder: 'e.g. Book discovery call',
    actionDetailPlaceholder: 'e.g. Main calendar / +1 555-0142',
    actionAddConfirm: 'Add',
    goalsTitle: 'Agent goals & caller details',
    modeBasic: 'Basic mode',
    modeAdvanced: 'Advanced mode',
    collectLabel: 'Details to collect from the caller',
    fieldName: 'Full name',
    fieldEmail: 'Email address',
    fieldAddress: 'Address',
    fieldIssue: 'Contact’s issue',
    fieldPreferredDate: 'Preferred date',
    kbLabel: 'Knowledge Base / FAQ (pricing, area, services)',
    kbPlaceholder: 'e.g. Service call fee $89, free estimates, Mon–Sat coverage…',
    postCallLabel: 'Post-call actions',
    optSummaryNote: 'Add call summary as a note on the customer profile',
    optEmailNotify: 'Receive email notification after call completion',
    optWorkflow: 'Trigger automated follow-up workflow',
    promptLabel: 'System prompt (advanced mode)',
    resetPrompt: 'Regenerate template',
    promptHelp: 'Describe your agent’s role, tone, and the exact details it should confirm.',
    phoneTitle: 'Phone & Availability',
    phoneField: 'Assigned / forwarding phone number',
    phoneNote: 'Buying virtual numbers and live SIP forwarding will be connected during the API phase.',
    backupToggle: 'Enable AI agent as backup when unanswered',
    backupDesc: 'Answers automatically if your team or forwarding phone does not pick up.',
    hoursToggle: 'Set working hours for the agent',
    hoursDesc: 'Turned off = active 24/7.',
    hoursField: 'Working hours',
    statusField: 'Agent status',
    testTitle: 'Test Your Agent',
    testWebCall: 'Web Call (Browser)',
    testPhoneInfo: 'Phone Call Preview',
    testStart: 'Start Test Call',
    testReset: 'Restart',
    testPlaceholder: 'Type your reply as a caller…',
    testSpeak: 'Speak (mic)',
    testListening: 'Listening…',
    testSaveLog: 'Save test to Calls & Messages',
    testSavedOk: 'Test call saved to your call history.',
    testDuration: 'Duration',
    testStatusLabel: 'Completed',
    testSummaryLabel: 'Summary',
    testTranscriptLabel: 'Transcript',
    testPhoneNotice: 'Live inbound phone tests activate once telephony (Twilio / SIP) is connected. Use "Web Call" to test right now!',
    saveAgent: 'Save Agent',
    savedOk: 'Voice agent saved.',
    nextBtn: 'Next',
    prevBtn: 'Back',
    widgetTitleHeading: 'Website Voice Widget',
    widgetSubtitle: 'Customize the floating Voice AI bubble for client websites (ready for the upcoming Website Builder service).',
    widgetAgentLabel: 'Linked Voice Agent',
    widgetEnableLabel: 'Enable widget on website',
    widgetTitleLabel: 'Widget title / button label',
    widgetGreetingLabel: 'Welcome bubble message',
    widgetPosLabel: 'Widget position',
    posBottomRight: 'Bottom right',
    posTopRight: 'Top right',
    posBottomLeft: 'Bottom left',
    widgetModeLabel: 'Widget mode',
    modeVoiceOnly: 'Voice only',
    modeVoiceChat: 'Voice + Text chat',
    widgetColorLabel: 'Accent color',
    widgetSaveBtn: 'Save Widget',
    widgetSavedOk: 'Website widget saved.',
    getCodeBtn: 'Get Embed Code',
    getCodeTitle: 'Embed on any Website',
    getCodeCopy: 'Copy Code',
    copied: 'Copied!',
    getCodeDesc: 'Paste this snippet inside the <head> tag of any client website — or attach it with 1 click once the Website Builder module is added.',
    widgetPreviewLabel: 'Live Website Preview',
    widgetNoCodeNote: 'No-code option: soon selectable directly inside your website settings.',
    cloneTitle: 'AI Voice Cloning (Consent-Gated)',
    cloneRequires: 'Requires Voice Provider API later',
    cloneDesc: 'Optionally use an authorized digital replica of the owner’s voice for greetings and callbacks. Enrollment requires explicit written consent.',
    cloneConsent: 'I confirm only authorized voices with explicit written consent may be enrolled once the voice API is connected.',
    cloneOk: 'Consent acknowledged locally — awaiting voice API connection.',
    cloneLocked: 'Enrollment locked until consent is confirmed.',
    legacySaveBtn: 'Save General Settings',
    savedGlobal: 'Saved.',
  },
  es: {
    title: 'Recepcionista de Voz IA',
    subtitle: 'Crea agentes de voz que atienden llamadas 24/7, recogen datos y se integran en cualquier sitio web.',
    createAgent: 'Crear agente',
    tabAgents: 'Mis agentes',
    tabStart: 'Inicio rápido',
    tabLogs: 'Panel y registros',
    tabWidget: 'Widget web',
    tabClone: 'Clonación de voz',
    searchPlaceholder: 'Buscar agente o negocio...',
    sortUpdated: 'Recientes',
    sortName: 'Nombre (A–Z)',
    colName: 'Agente',
    colVoice: 'Voz e idioma',
    colChannels: 'Canales',
    colStatus: 'Estado',
    colUpdated: 'Actualizado',
    colActions: 'Acciones',
    statusActive: 'Activo',
    statusDraft: 'Borrador',
    channelPhone: 'Teléfono',
    channelWidget: 'Widget Web',
    channelBackup: 'Respaldo 24/7',
    noAgents: 'Aún no tienes agentes de voz. Pulsa «Crear agente» para empezar.',
    duplicate: 'Duplicar',
    edit: 'Configurar',
    test: 'Probar',
    widget: 'Widget',
    confirmDelete: '¿Borrar?',
    cancel: 'Cancelar',
    startTitle: '3 pasos simples para lanzar tu recepcionista de voz',
    startStep1Title: '1. Crea tu primer agente de voz',
    startStep1Desc: 'Empieza con una plantilla lista (fontanero, dentista, clima…) o desde cero.',
    startStep2Title: '2. Prueba y habla con tu agente',
    startStep2Desc: 'Realiza una prueba gratuita desde el navegador para escuchar su voz y sus preguntas.',
    startStep3Title: '3. Prepara el widget web y tu línea',
    startStep3Desc: 'Personaliza el botón de llamada para tu futura web y copia el código en 1 clic.',
    kpiAgents: 'Agentes activos',
    kpiAgentsSub: 'Listos para atender',
    kpiCalls: 'Llamadas registradas',
    kpiCallsSub: 'Entrantes, salientes y pruebas',
    kpiMissed: 'Llamadas perdidas',
    kpiMissedSub: 'Listas para respaldo',
    kpiFollowUp: 'Seguimientos pendientes',
    kpiFollowUpSub: 'Por devolver llamada',
    logsTitle: 'Historial reciente',
    logsEmpty: 'No hay llamadas registradas todavía.',
    createModalTitle: 'Crear agente de voz IA',
    createCustomTitle: 'Agente personalizado',
    createCustomDesc: 'Crea tu asistente desde cero con un asistente guiado de 3 pasos.',
    createTemplateTitle: 'Usar plantilla',
    createTemplateDesc: 'Ahorra tiempo con guiones y preguntas listas para negocios locales.',
    useTemplate: 'Elegir',
    continueBtn: 'Continuar',
    backToList: 'Volver a agentes',
    step1: 'Detalles y voz',
    step2: 'Objetivos',
    step3: 'Línea y prueba',
    agentNameLabel: 'Nombre del agente *',
    businessNameLabel: 'Nombre del negocio *',
    languageLabel: 'Idioma',
    voiceLabel: 'Voz',
    chooseVoice: 'Elegir voz',
    listenPreview: 'Escuchar',
    stopPreview: 'Detener',
    timezoneLabel: 'Zona horaria',
    modelLabel: 'Modelo LLM',
    recommendedBadge: 'Recomendado',
    estimatedChargeLabel: 'Coste total estimado por minuto',
    modelNote: 'Tarifas mostradas como referencia — el enrutamiento y la facturación se activarán al conectar las API.',
    initialMsgLabel: 'Mensaje inicial *',
    insertVarLabel: 'Insertar variable:',
    voiceModalTitle: 'Biblioteca de voces',
    allLangs: 'Todos los idiomas',
    allGenders: 'Todos',
    female: 'Mujer',
    male: 'Hombre',
    selectVoice: 'Elegir',
    selectedVoice: 'Seleccionada',
    saveVoice: 'Guardar voz',
    searchVoice: 'Buscar voz...',
    voiceModalHint: 'Voces IA de estudio naturales (24 kHz) con caché para reproducción instantánea.',
    actionsTitle: 'Acciones durante la llamada',
    actionsEmpty: 'Aún no hay acciones creadas.',
    addAction: 'Nueva acción',
    actionAppointment: 'Agendar cita',
    actionTransfer: 'Transferir llamada',
    actionSms: 'Enviar SMS',
    actionUpdate: 'Actualizar contacto',
    actionLabelPlaceholder: 'Ej.: Reservar cita de diagnóstico',
    actionDetailPlaceholder: 'Ej.: Calendario principal / +34 600 123 456',
    actionAddConfirm: 'Añadir',
    goalsTitle: 'Objetivos y datos a recopilar',
    modeBasic: 'Modo simple',
    modeAdvanced: 'Modo avanzado',
    collectLabel: 'Datos a pedir al cliente',
    fieldName: 'Nombre completo',
    fieldEmail: 'Correo electrónico',
    fieldAddress: 'Dirección',
    fieldIssue: 'Motivo / Problema',
    fieldPreferredDate: 'Fecha preferida',
    kbLabel: 'Base de conocimiento / FAQ',
    kbPlaceholder: 'Ej.: Visita 69 €, presupuesto gratuito, horario lunes a sábado…',
    postCallLabel: 'Acciones tras la llamada',
    optSummaryNote: 'Añadir resumen a la ficha del cliente',
    optEmailNotify: 'Recibir correo tras finalizar la llamada',
    optWorkflow: 'Activar seguimiento automático',
    promptLabel: 'Instrucciones del sistema',
    resetPrompt: 'Regenerar plantilla',
    promptHelp: 'Define el rol del agente, su tono y los datos que debe confirmar.',
    phoneTitle: 'Teléfono y disponibilidad',
    phoneField: 'Número de teléfono / desvío',
    phoneNote: 'Los números virtuales y el desvío SIP se activarán en la fase API.',
    backupToggle: 'Activar como respaldo si no responden',
    backupDesc: 'Atiende automáticamente si nadie contesta.',
    hoursToggle: 'Definir horario de atención',
    hoursDesc: 'Desactivado = activo 24/7.',
    hoursField: 'Horario',
    statusField: 'Estado del agente',
    testTitle: 'Prueba tu agente',
    testWebCall: 'Llamada Web',
    testPhoneInfo: 'Vista previa teléfono',
    testStart: 'Iniciar prueba',
    testReset: 'Reiniciar',
    testPlaceholder: 'Escribe tu respuesta como cliente…',
    testSpeak: 'Hablar (micro)',
    testListening: 'Escuchando…',
    testSaveLog: 'Guardar prueba en Llamadas',
    testSavedOk: 'Prueba guardada en el historial.',
    testDuration: 'Duración',
    testStatusLabel: 'Completada',
    testSummaryLabel: 'Resumen',
    testTranscriptLabel: 'Transcripción',
    testPhoneNotice: 'Las llamadas reales se activarán al conectar la telefonía (Twilio / SIP). Usa «Llamada Web» para probar ahora.',
    saveAgent: 'Guardar agente',
    savedOk: 'Agente guardado.',
    nextBtn: 'Siguiente',
    prevBtn: 'Atrás',
    widgetTitleHeading: 'Widget de voz para web',
    widgetSubtitle: 'Prepara la burbuja de llamada IA para tu futura página web.',
    widgetAgentLabel: 'Agente vinculado',
    widgetEnableLabel: 'Activar widget en la web',
    widgetTitleLabel: 'Título del widget',
    widgetGreetingLabel: 'Mensaje de bienvenida',
    widgetPosLabel: 'Posición en la página',
    posBottomRight: 'Abajo derecha',
    posTopRight: 'Arriba derecha',
    posBottomLeft: 'Abajo izquierda',
    widgetModeLabel: 'Modo del widget',
    modeVoiceOnly: 'Solo voz',
    modeVoiceChat: 'Voz + Chat',
    widgetColorLabel: 'Color principal',
    widgetSaveBtn: 'Guardar widget',
    widgetSavedOk: 'Widget web guardado.',
    getCodeBtn: 'Obtener código',
    getCodeTitle: 'Integrar en una web',
    getCodeCopy: 'Copiar código',
    copied: '¡Copiado!',
    getCodeDesc: 'Pega este código en el <head> de cualquier web o actívalo en 1 clic desde el futuro módulo de sitios web.',
    widgetPreviewLabel: 'Vista previa en vivo',
    widgetNoCodeNote: 'Opción sin código: próximamente disponible en los ajustes de tu web.',
    cloneTitle: 'Clonación de voz (con consentimiento)',
    cloneRequires: 'Requiere API de voz más adelante',
    cloneDesc: 'Permite usar una réplica autorizada de la voz del propietario con consentimiento escrito.',
    cloneConsent: 'Confirmo que solo se usarán voces autorizadas con consentimiento explícito.',
    cloneOk: 'Consentimiento registrado localmente.',
    cloneLocked: 'Bloqueado hasta confirmar el consentimiento.',
    legacySaveBtn: 'Guardar ajustes',
    savedGlobal: 'Guardado.',
  },
};

const LANG_LABEL: Record<VoiceAgentLang, string> = {
  fr: 'Français',
  en: 'English',
  es: 'Español',
};

const TIMEZONES = [
  'Europe/Paris',
  'Europe/Madrid',
  'Europe/London',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Toronto',
];

function langToBcp47(lang: VoiceAgentLang): string {
  if (lang === 'en') return 'en-US';
  if (lang === 'es') return 'es-ES';
  return 'fr-FR';
}

function formatTimer(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function makeDraftFromDefaults(
  settings: CrmSettings,
  config: CrmConfig,
  lang: Lang,
): Omit<CrmVoiceAgent, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'> {
  const vLang: VoiceAgentLang = lang === 'fr' || lang === 'es' ? lang : 'en';
  const defaultVoice = VOICE_LIBRARY.find((v) => v.language === vLang) || VOICE_LIBRARY[0];
  const business = settings.companyName || 'My Business';
  const greeting =
    vLang === 'fr'
      ? `Bonjour {{contact.first_name}}, vous êtes bien chez ${business}. Comment puis-je vous aider aujourd’hui ?`
      : vLang === 'es'
        ? `Hola {{contact.first_name}}, has llamado a ${business}. ¿Cómo puedo ayudarte hoy?`
        : `Hey {{contact.first_name}}, you have reached ${business}. How can I help you today?`;
  const collect: VoiceCollectField[] = ['name', 'email', 'address', 'issue'];
  return {
    name: vLang === 'fr' ? 'Nouvel agent vocal' : vLang === 'es' ? 'Nuevo agente de voz' : 'New Voice Agent',
    businessName: business,
    language: vLang,
    voiceId: defaultVoice.id,
    voiceName: defaultVoice.name,
    timezone: settings.timezone || 'Europe/Paris',
    llmModel: 'gpt-4o',
    initialMessage: greeting,
    goalsMode: 'basic',
    collectFields: collect,
    knowledgeBase: config.receptionistFaq || '',
    customPrompt: buildDefaultVoicePrompt('Assistant', business, vLang, collect),
    addSummaryNote: true,
    notifyEmail: true,
    triggerWorkflow: false,
    phoneNumber: config.receptionistForwardPhone || settings.phone || '',
    backupEnabled: true,
    workingHoursEnabled: false,
    workingHours: config.receptionistHours || 'Mon–Fri · 9:00 – 18:00',
    status: 'draft',
    widgetEnabled: true,
    widgetTitle: vLang === 'fr' ? 'Parler à notre assistant' : vLang === 'es' ? 'Hablar con asistente' : 'Talk to our assistant',
    widgetGreeting:
      vLang === 'fr'
        ? 'Une question ? Appelez-nous directement depuis le site.'
        : vLang === 'es'
          ? '¿Tienes una duda? Llámanos desde la web.'
          : 'Have a question? Call our AI assistant right from this page.',
    widgetPosition: 'bottom-right',
    widgetColor: '#16B8A6',
    widgetMode: 'voice-chat',
  };
}

function makeEmbedSnippet(agent: CrmVoiceAgent): string {
  const safeTitle = agent.widgetTitle.replace(/"/g, '&quot;');
  const safeGreeting = agent.widgetGreeting.replace(/"/g, '&quot;');
  return `<script\n  src="https://app.localboost.example/widgets/voice-ai.js"\n  data-agent-id="${agent.id}"\n  data-business="${agent.businessName.replace(/"/g, '&quot;')}"\n  data-lang="${agent.language}"\n  data-position="${agent.widgetPosition}"\n  data-mode="${agent.widgetMode}"\n  data-color="${agent.widgetColor}"\n  data-title="${safeTitle}"\n  data-greeting="${safeGreeting}"\n  async\n></script>`;
}

interface SimMessage {
  role: 'agent' | 'caller';
  text: string;
}

type CallActionType = 'appointment' | 'transfer' | 'sms' | 'update';

interface AgentCallAction {
  id: string;
  type: CallActionType;
  label: string;
  detail: string;
}

export function VoiceAiStudioView({
  lang = 'fr',
  agents,
  comms,
  customers,
  settings,
  config,
  onSaveAgent,
  onDeleteAgent,
  onSaveConfig,
  onSaveComm,
}: {
  lang?: Lang;
  agents: CrmVoiceAgent[];
  comms: CrmCommLog[];
  customers: CrmCustomer[];
  settings: CrmSettings;
  config: CrmConfig;
  onSaveAgent: (
    input: Omit<CrmVoiceAgent, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmVoiceAgent>;
  onDeleteAgent: (id: string) => Promise<void>;
  onSaveConfig: (next: Omit<CrmConfig, 'ownerId' | 'updatedAtIso'>) => Promise<void>;
  onSaveComm: (
    input: Omit<CrmCommLog, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmCommLog>;
}) {
  const t = VOICE_STUDIO_COPY[lang] || VOICE_STUDIO_COPY.fr;
  const [studioTab, setStudioTab] = useState<'agents' | 'start' | 'logs' | 'widget' | 'clone'>('agents');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'updated' | 'name'>('updated');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  // Create modal (2-step: choose custom vs template, matching screenshot 05)
  const [createOpen, setCreateOpen] = useState(false);
  const [createChoice, setCreateChoice] = useState<'custom' | 'template'>('template');
  const [notifyRoles, setNotifyRoles] = useState({ admins: true, users: false, assigned: false, custom: false });
  const [openAccordion, setOpenAccordion] = useState<'transcript' | 'recording' | 'summary' | null>('transcript');

  // Wizard state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3>(1);
  const [draft, setDraft] = useState<Omit<CrmVoiceAgent, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>>(() =>
    makeDraftFromDefaults(settings, config, lang),
  );
  const [saving, setSaving] = useState(false);

  // Voice picker modal
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [voiceSearch, setVoiceSearch] = useState('');
  const [voiceLangFilter, setVoiceLangFilter] = useState<'all' | VoiceAgentLang>('all');
  const [voiceGenderFilter, setVoiceGenderFilter] = useState<'all' | 'female' | 'male'>('all');
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);
  const [loadingVoiceId, setLoadingVoiceId] = useState<string | null>(null);
  const [voiceEngineError, setVoiceEngineError] = useState('');
  const [pendingVoiceId, setPendingVoiceId] = useState<string>('claire');
  const [llmMenuOpen, setLlmMenuOpen] = useState(false);
  const llmMenuRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCacheRef = useRef<Map<string, string>>(new Map());

  // Step 2 Call Actions builder (matching GoHighLevel Actions card)
  const [agentActions, setAgentActions] = useState<AgentCallAction[]>([]);
  const [actionFormOpen, setActionFormOpen] = useState(false);
  const [newActionType, setNewActionType] = useState<CallActionType>('appointment');
  const [newActionLabel, setNewActionLabel] = useState('');
  const [newActionDetail, setNewActionDetail] = useState('');

  // Test simulator state (Step 3)
  const [testTab, setTestTab] = useState<'web' | 'phone'>('web');
  const [simStarted, setSimStarted] = useState(false);
  const [simMessages, setSimMessages] = useState<SimMessage[]>([]);
  const [simInput, setSimInput] = useState('');
  const [simStepIdx, setSimStepIdx] = useState(0);
  const [simCollected, setSimCollected] = useState<Record<string, string>>({});
  const [simDone, setSimDone] = useState(false);
  const [simSecs, setSimSecs] = useState(0);
  const [simRating, setSimRating] = useState<'up' | 'down' | null>(null);
  const [simSavedMsg, setSimSavedMsg] = useState('');
  const [lastSimAudioSrc, setLastSimAudioSrc] = useState('');
  const [listening, setListening] = useState(false);
  const simEndRef = useRef<HTMLDivElement>(null);

  // Website widget tab state
  const [widgetAgentId, setWidgetAgentId] = useState<string>(agents[0]?.id || '');
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Voice cloning consent
  const [voiceConsent, setVoiceConsent] = useState(false);

  const widgetAgent = useMemo(
    () => agents.find((a) => a.id === widgetAgentId) || agents[0] || null,
    [agents, widgetAgentId],
  );
  const [widgetForm, setWidgetForm] = useState({
    widgetEnabled: widgetAgent?.widgetEnabled ?? true,
    widgetTitle: widgetAgent?.widgetTitle || (lang === 'fr' ? 'Parler à notre assistant' : 'Talk to our assistant'),
    widgetGreeting: widgetAgent?.widgetGreeting || (lang === 'fr' ? 'Une question ? Appelez-nous en 1 clic.' : 'Have a question? Call us in 1 click.'),
    widgetPosition: (widgetAgent?.widgetPosition || 'bottom-right') as VoiceWidgetPosition,
    widgetColor: widgetAgent?.widgetColor || '#16B8A6',
    widgetMode: (widgetAgent?.widgetMode || 'voice-chat') as VoiceWidgetMode,
  });

  useEffect(() => {
    if (widgetAgent) {
      setWidgetForm({
        widgetEnabled: widgetAgent.widgetEnabled,
        widgetTitle: widgetAgent.widgetTitle,
        widgetGreeting: widgetAgent.widgetGreeting,
        widgetPosition: widgetAgent.widgetPosition,
        widgetColor: widgetAgent.widgetColor,
        widgetMode: widgetAgent.widgetMode,
      });
    }
  }, [widgetAgent?.id]);

  // Call simulator timer
  useEffect(() => {
    if (!simStarted || simDone) return;
    const id = window.setInterval(() => setSimSecs((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [simStarted, simDone]);

  useEffect(() => {
    simEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [simMessages]);

  useEffect(() => {
    if (!llmMenuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (llmMenuRef.current && !llmMenuRef.current.contains(e.target as Node)) {
        setLlmMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLlmMenuOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [llmMenuOpen]);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setPlayingVoiceId(null);
  };

  // Stop audio playback on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const flashNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 2600);
  };

  const copyText = (key: string, value: string) => {
    void navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const speakText = async (text: string, voiceId: string, vLang: VoiceAgentLang, isSim = false) => {
    setVoiceEngineError('');
    if (!isSim && playingVoiceId === voiceId) {
      stopAudio();
      return;
    }
    stopAudio();

    const clean = text
      .replace(/\{\{contact\.first_name\}\}/gi, '')
      .replace(/\{\{business\.name\}\}/gi, draft.businessName || settings.companyName)
      .replace(/\{\{business\.hours\}\}/gi, draft.workingHours || '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 400);
    if (!clean) return;

    const cacheKey = `${voiceId}|${vLang}|${clean}`;
    let src = audioCacheRef.current.get(cacheKey);

    if (!src) {
      setLoadingVoiceId(voiceId);
      try {
        const res = await fetch('/api/voice-preview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: clean, voiceId, language: vLang }),
        });
        const data = (await res.json()) as { audioBase64?: string; mimeType?: string; error?: string };
        if (!res.ok || !data.audioBase64) {
          setVoiceEngineError(
            data.error ||
              (lang === 'fr'
                ? 'Impossible de générer la voix IA studio pour le moment. Réessayez dans un instant.'
                : lang === 'es'
                  ? 'No se pudo generar la voz IA de estudio en este momento.'
                  : 'Unable to generate the studio AI voice right now. Please try again in a moment.'),
          );
          return;
        }
        src = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
        audioCacheRef.current.set(cacheKey, src);
      } catch {
        setVoiceEngineError(
          lang === 'fr'
            ? 'Connexion interrompue avec le moteur vocal studio. Vérifiez votre réseau et réessayez.'
            : lang === 'es'
              ? 'Conexión interrumpida con el motor de voz de estudio.'
              : 'Connection to the studio voice engine failed. Please try again.',
        );
        return;
      } finally {
        setLoadingVoiceId((cur) => (cur === voiceId ? null : cur));
      }
    }

    if (isSim) setLastSimAudioSrc(src);

    const audio = new Audio(src);
    audioRef.current = audio;
    setPlayingVoiceId(voiceId);
    audio.onended = () => {
      if (audioRef.current === audio) {
        audioRef.current = null;
        setPlayingVoiceId(null);
      }
    };
    audio.onerror = () => {
      if (audioRef.current === audio) {
        audioRef.current = null;
        setPlayingVoiceId(null);
      }
    };
    try {
      await audio.play();
    } catch {
      setPlayingVoiceId(null);
    }
  };

  const openCreateCustom = () => {
    setEditingId(null);
    setDraft(makeDraftFromDefaults(settings, config, lang));
    setWizardStep(1);
    setCreateOpen(false);
    resetSimulator();
    setWizardOpen(true);
  };

  const openCreateFromTemplate = (tplId: string) => {
    const tpl = VOICE_AGENT_TEMPLATES.find((x) => x.id === tplId);
    if (!tpl) return;
    const vLang: VoiceAgentLang = lang === 'fr' || lang === 'es' ? lang : 'en';
    const voice = VOICE_LIBRARY.find((v) => v.language === vLang) || VOICE_LIBRARY[0];
    const business = settings.companyName || 'My Business';
    const greeting = tpl.greeting[vLang].replace(/\{\{business\.name\}\}/g, business);
    setEditingId(null);
    setDraft({
      ...makeDraftFromDefaults(settings, config, lang),
      name: tpl.agentName[vLang],
      businessName: business,
      language: vLang,
      voiceId: voice.id,
      voiceName: voice.name,
      initialMessage: greeting,
      collectFields: [...tpl.collectFields],
      knowledgeBase: tpl.faq[vLang],
      customPrompt: buildDefaultVoicePrompt(tpl.agentName[vLang], business, vLang, tpl.collectFields),
      status: 'draft',
    });
    setWizardStep(1);
    setCreateOpen(false);
    resetSimulator();
    setWizardOpen(true);
  };

  const openEditAgent = (agent: CrmVoiceAgent, startStep: 1 | 2 | 3 = 1) => {
    setEditingId(agent.id);
    setDraft({
      name: agent.name,
      businessName: agent.businessName,
      language: agent.language,
      voiceId: agent.voiceId,
      voiceName: agent.voiceName,
      timezone: agent.timezone,
      llmModel: agent.llmModel,
      initialMessage: agent.initialMessage,
      goalsMode: agent.goalsMode,
      collectFields: [...agent.collectFields],
      knowledgeBase: agent.knowledgeBase,
      customPrompt: agent.customPrompt,
      addSummaryNote: agent.addSummaryNote,
      notifyEmail: agent.notifyEmail,
      triggerWorkflow: agent.triggerWorkflow,
      phoneNumber: agent.phoneNumber,
      backupEnabled: agent.backupEnabled,
      workingHoursEnabled: agent.workingHoursEnabled,
      workingHours: agent.workingHours,
      status: agent.status,
      widgetEnabled: agent.widgetEnabled,
      widgetTitle: agent.widgetTitle,
      widgetGreeting: agent.widgetGreeting,
      widgetPosition: agent.widgetPosition,
      widgetColor: agent.widgetColor,
      widgetMode: agent.widgetMode,
    });
    setWizardStep(startStep);
    resetSimulator();
    setWizardOpen(true);
  };

  const handleDuplicate = async (agent: CrmVoiceAgent) => {
    const saved = await onSaveAgent({
      ...agent,
      name: `${agent.name} (2)`.slice(0, 60),
      status: 'draft',
    });
    flashNotice(`${saved.name}`);
  };

  const handleSaveWizard = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!draft.name.trim() || !draft.businessName.trim()) return;
    setSaving(true);
    try {
      const saved = await onSaveAgent(draft, editingId || undefined);
      setEditingId(saved.id);
      setWidgetAgentId(saved.id);
      flashNotice(t.savedOk);
    } finally {
      setSaving(false);
    }
  };

  // Interactive Browser Simulator logic
  const fieldQuestion = (field: VoiceCollectField, vLang: VoiceAgentLang): string => {
    if (vLang === 'fr') {
      if (field === 'name') return 'Pour bien suivre votre demande, puis-je avoir votre nom complet ?';
      if (field === 'email') return 'Quelle est votre adresse e-mail pour la confirmation ?';
      if (field === 'address') return 'Quelle est l’adresse d’intervention ?';
      if (field === 'preferredDate') return 'Quel jour vous conviendrait le mieux ?';
      return 'Pouvez-vous me décrire brièvement votre besoin ?';
    }
    if (vLang === 'es') {
      if (field === 'name') return 'Para atenderte mejor, ¿me dices tu nombre completo?';
      if (field === 'email') return '¿Cuál es tu correo electrónico?';
      if (field === 'address') return '¿Cuál es la dirección del servicio?';
      if (field === 'preferredDate') return '¿Qué fecha te vendría mejor?';
      return '¿Puedes contarme brevemente qué necesitas?';
    }
    if (field === 'name') return 'Let me grab your details to follow up properly. Could I start with your full name?';
    if (field === 'email') return 'Thanks! Could you share your email address so we can send confirmation?';
    if (field === 'address') return 'Great! What is the service address?';
    if (field === 'preferredDate') return 'What day works best for you?';
    return 'How can our team help you specifically?';
  };

  const resetSimulator = () => {
    stopAudio();
    setSimStarted(false);
    setSimMessages([]);
    setSimInput('');
    setSimStepIdx(0);
    setSimCollected({});
    setSimDone(false);
    setSimSecs(0);
    setSimRating(null);
    setSimSavedMsg('');
    setLastSimAudioSrc('');
    setVoiceEngineError('');
    setListening(false);
  };

  const startSimulator = () => {
    const greeting = (draft.initialMessage || `Bonjour, vous êtes chez ${draft.businessName}.`)
      .replace(/\{\{contact\.first_name\}\}/gi, '')
      .replace(/\{\{business\.name\}\}/gi, draft.businessName || settings.companyName)
      .replace(/\{\{business\.hours\}\}/gi, draft.workingHours || '')
      .replace(/\s+/g, ' ')
      .trim();
    resetSimulator();
    setSimStarted(true);
    setSimMessages([{ role: 'agent', text: greeting }]);
    void speakText(greeting, draft.voiceId, draft.language, true);
  };

  const submitSimReply = (textRaw?: string) => {
    const reply = (textRaw ?? simInput).trim();
    if (!reply || simDone) return;
    const fields = draft.collectFields.length > 0 ? draft.collectFields : (['name', 'issue'] as VoiceCollectField[]);
    const nextMessages: SimMessage[] = [...simMessages, { role: 'caller', text: reply }];
    let nextCollected = { ...simCollected };

    let nextIdx = simStepIdx;
    if (simStepIdx === 0) {
      nextCollected = { ...nextCollected, initialReason: reply };
      const q = fieldQuestion(fields[0], draft.language);
      nextMessages.push({ role: 'agent', text: q });
      void speakText(q, draft.voiceId, draft.language, true);
      nextIdx = 1;
    } else if (simStepIdx <= fields.length) {
      const prevField = fields[simStepIdx - 1];
      nextCollected[prevField] = reply;
      if (simStepIdx < fields.length) {
        const confirm =
          draft.language === 'fr'
            ? `Noté : ${reply}. `
            : draft.language === 'es'
              ? `Anotado: ${reply}. `
              : `Got it: ${reply}. `;
        const q = confirm + fieldQuestion(fields[simStepIdx], draft.language);
        nextMessages.push({ role: 'agent', text: q });
        void speakText(q, draft.voiceId, draft.language, true);
        nextIdx = simStepIdx + 1;
      } else {
        const closing =
          draft.language === 'fr'
            ? `Parfait, merci ! Un membre de l’équipe ${draft.businessName} vous rappellera très vite. Bonne journée !`
            : draft.language === 'es'
              ? `¡Perfecto, gracias! Un miembro del equipo de ${draft.businessName} se pondrá en contacto contigo pronto.`
              : `Perfect! A team member from ${draft.businessName} will reach out shortly. Thanks for calling and have a great day!`;
        nextMessages.push({ role: 'agent', text: closing });
        void speakText(closing, draft.voiceId, draft.language, true);
        setSimDone(true);
        nextIdx = simStepIdx + 1;
      }
    }

    setSimMessages(nextMessages);
    setSimCollected(nextCollected);
    setSimStepIdx(nextIdx);
    setSimInput('');
  };

  const handleMicInput = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => { lang: string; onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; onend: () => void; onerror: () => void; start: () => void };
      webkitSpeechRecognition?: new () => { lang: string; onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; onend: () => void; onerror: () => void; start: () => void };
    };
    const SR = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = langToBcp47(draft.language);
    setListening(true);
    rec.onresult = (event) => {
      const txt = event.results?.[0]?.[0]?.transcript || '';
      if (txt) submitSimReply(txt);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    rec.start();
  };

  const handleSaveSimToComms = async () => {
    const targetCustomer = customers[0];
    if (!targetCustomer) return;
    const summary = `[Test ${draft.name}] ${Object.entries(simCollected)
      .map(([k, v]) => `${k}: ${v}`)
      .join(' · ') || 'Simulated voice call'} (${formatTimer(simSecs)})`;
    await onSaveComm({
      customerId: targetCustomer.id,
      customerName: simCollected.name || targetCustomer.name,
      channel: 'Call',
      direction: 'Inbound',
      status: 'Follow-up',
      summary: summary.slice(0, 600),
    });
    setSimSavedMsg(t.testSavedOk);
  };

  const filteredAgents = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = agents.filter(
      (a) =>
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.businessName.toLowerCase().includes(q) ||
        a.voiceName.toLowerCase().includes(q),
    );
    return sortBy === 'name'
      ? [...list].sort((a, b) => a.name.localeCompare(b.name))
      : [...list].sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso));
  }, [agents, search, sortBy]);

  const filteredVoices = VOICE_LIBRARY.filter((v) => {
    const matchLang = voiceLangFilter === 'all' || v.language === voiceLangFilter;
    const matchGender = voiceGenderFilter === 'all' || v.gender === voiceGenderFilter;
    const q = voiceSearch.trim().toLowerCase();
    const matchQ = !q || v.name.toLowerCase().includes(q) || v.accent.toLowerCase().includes(q);
    return matchLang && matchGender && matchQ;
  });

  const handleSaveWidget = async () => {
    if (!widgetAgent) return;
    const safeColor = /^#[0-9a-fA-F]{6}$/.test(widgetForm.widgetColor) ? widgetForm.widgetColor : '#16B8A6';
    await onSaveAgent(
      {
        name: widgetAgent.name,
        businessName: widgetAgent.businessName,
        language: widgetAgent.language,
        voiceId: widgetAgent.voiceId,
        voiceName: widgetAgent.voiceName,
        timezone: widgetAgent.timezone,
        llmModel: widgetAgent.llmModel,
        initialMessage: widgetAgent.initialMessage,
        goalsMode: widgetAgent.goalsMode,
        collectFields: widgetAgent.collectFields,
        knowledgeBase: widgetAgent.knowledgeBase,
        customPrompt: widgetAgent.customPrompt,
        addSummaryNote: widgetAgent.addSummaryNote,
        notifyEmail: widgetAgent.notifyEmail,
        triggerWorkflow: widgetAgent.triggerWorkflow,
        phoneNumber: widgetAgent.phoneNumber,
        backupEnabled: widgetAgent.backupEnabled,
        workingHoursEnabled: widgetAgent.workingHoursEnabled,
        workingHours: widgetAgent.workingHours,
        status: widgetAgent.status,
        widgetEnabled: widgetForm.widgetEnabled,
        widgetTitle: widgetForm.widgetTitle,
        widgetGreeting: widgetForm.widgetGreeting,
        widgetPosition: widgetForm.widgetPosition,
        widgetColor: safeColor,
        widgetMode: widgetForm.widgetMode,
      },
      widgetAgent.id,
    );
    flashNotice(t.widgetSavedOk);
  };

  const activeAgentsCount = agents.filter((a) => a.status === 'active').length;
  const callsCount = comms.filter((c) => c.channel === 'Call' || c.channel === 'Missed Call').length;
  const missedCount = comms.filter((c) => c.channel === 'Missed Call').length;
  const followUpCount = comms.filter((c) => c.status === 'Follow-up').length;

  const insertVariable = (token: string) => {
    setDraft((prev) => ({
      ...prev,
      initialMessage: `${prev.initialMessage}${prev.initialMessage.endsWith(' ') || !prev.initialMessage ? '' : ' '}${token}`.slice(0, 400),
    }));
  };

  const toggleCollectField = (field: VoiceCollectField) => {
    setDraft((prev) => ({
      ...prev,
      collectFields: prev.collectFields.includes(field)
        ? prev.collectFields.filter((f) => f !== field)
        : [...prev.collectFields, field],
    }));
  };

  const fieldLabel = (f: VoiceCollectField) => {
    if (f === 'name') return t.fieldName;
    if (f === 'email') return t.fieldEmail;
    if (f === 'address') return t.fieldAddress;
    if (f === 'preferredDate') return t.fieldPreferredDate;
    return t.fieldIssue;
  };

  // ── 3-STEP WIZARD VIEW ───────────────────────────────────────────────────
  if (wizardOpen) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => setWizardOpen(false)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t.backToList}</span>
            </button>
            <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white flex items-center gap-2">
              <Bot className="h-6 w-6 text-[#16B8A6]" />
              <span>{draft.name || t.agentNameLabel}</span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {notice && <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">{notice}</span>}
            <button type="button" onClick={() => void handleSaveWizard()} disabled={saving} className={primaryBtn}>
              <CheckCircle2 className="h-4 w-4" />
              <span>{t.saveAgent}</span>
            </button>
          </div>
        </div>

        {/* 3-Step Stepper */}
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-[#EEF2F6] dark:bg-slate-800 p-1.5">
          {([
            [1, t.step1],
            [2, t.step2],
            [3, t.step3],
          ] as const).map(([num, label]) => (
            <button
              key={num}
              type="button"
              onClick={() => setWizardStep(num)}
              className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                wizardStep === num
                  ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm'
                  : 'text-[#64748B] dark:text-slate-300'
              }`}
            >
              <span
                className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                  wizardStep === num
                    ? 'bg-[#16B8A6] text-[#0B1426]'
                    : wizardStep > num
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#CBD5E1] dark:bg-slate-700 text-[#14213D] dark:text-white'
                }`}
              >
                {num}
              </span>
              <span className="truncate">{label}</span>
            </button>
          ))}
        </div>

        {/* STEP 1: AGENT DETAILS */}
        {wizardStep === 1 && (
          <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between">
                  <label className={crmLabelClass}>{t.agentNameLabel}</label>
                  <span className="text-[11px] text-[#94A3B8] tabular-nums">{draft.name.length}/60</span>
                </div>
                <input
                  value={draft.name}
                  maxLength={60}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  className={crmInputClass}
                />
              </div>
              <div>
                <label className={crmLabelClass}>{t.businessNameLabel}</label>
                <input
                  value={draft.businessName}
                  maxLength={120}
                  onChange={(e) => setDraft({ ...draft, businessName: e.target.value })}
                  className={crmInputClass}
                />
              </div>
              <div>
                <label className={crmLabelClass}>{t.languageLabel}</label>
                <select
                  value={draft.language}
                  onChange={(e) => setDraft({ ...draft, language: e.target.value as VoiceAgentLang })}
                  className={crmInputClass}
                >
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </select>
              </div>
              <div>
                <label className={crmLabelClass}>{t.voiceLabel}</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPendingVoiceId(draft.voiceId);
                      setVoiceLangFilter('all');
                      setVoiceModalOpen(true);
                    }}
                    className={`${crmInputClass} flex items-center justify-between text-left hover:border-[#16B8A6]`}
                  >
                    <span className="font-semibold text-[#14213D] dark:text-white truncate">
                      {draft.voiceName} · {VOICE_LIBRARY.find((v) => v.id === draft.voiceId)?.accent || ''}
                    </span>
                    <span className="text-xs text-[#0E7A6E] dark:text-[#16B8A6] shrink-0 ml-2">{t.chooseVoice}</span>
                  </button>
                  <button
                    type="button"
                    disabled={loadingVoiceId === draft.voiceId}
                    onClick={() => void speakText(draft.initialMessage, draft.voiceId, draft.language)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] disabled:opacity-60 shrink-0"
                  >
                    {loadingVoiceId === draft.voiceId ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#16B8A6]" />
                    ) : playingVoiceId === draft.voiceId ? (
                      <Square className="h-3.5 w-3.5 text-rose-500" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5 text-[#16B8A6]" />
                    )}
                    <span>{playingVoiceId === draft.voiceId ? t.stopPreview : t.listenPreview}</span>
                  </button>
                </div>
                {voiceEngineError && (
                  <p className="mt-1.5 text-[11px] font-medium text-rose-600 dark:text-rose-400">{voiceEngineError}</p>
                )}
              </div>
              <div>
                <label className={crmLabelClass}>{t.timezoneLabel}</label>
                <select
                  value={draft.timezone}
                  onChange={(e) => setDraft({ ...draft, timezone: e.target.value })}
                  className={crmInputClass}
                >
                  {TIMEZONES.map((tz) => (
                    <option key={tz} value={tz}>{tz}</option>
                  ))}
                </select>
              </div>
              <div ref={llmMenuRef} className="relative">
                <label className={crmLabelClass}>{t.modelLabel}</label>
                {(() => {
                  const activeModel = resolveVoiceLlmModel(draft.llmModel);
                  return (
                    <>
                      <button
                        type="button"
                        onClick={() => setLlmMenuOpen((v) => !v)}
                        aria-expanded={llmMenuOpen}
                        className={`${crmInputClass} flex items-center justify-between gap-2 text-left hover:border-[#16B8A6]`}
                      >
                        <span className="inline-flex items-center gap-2 min-w-0">
                          <Cpu className="h-4 w-4 text-[#64748B] shrink-0" />
                          <span className="font-semibold text-[#14213D] dark:text-white truncate">{activeModel.label}</span>
                          <span className="text-xs text-[#64748B] tabular-nums shrink-0">{activeModel.pricePerMin}</span>
                        </span>
                        <ChevronDown className={`h-4 w-4 text-[#64748B] shrink-0 transition-transform ${llmMenuOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {llmMenuOpen && (
                        <div className="absolute left-0 right-0 z-30 mt-1.5 max-h-64 overflow-y-auto rounded-xl border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] shadow-xl py-1.5">
                          {VOICE_LLM_MODELS.map((m) => {
                            const selected = activeModel.id === m.id;
                            return (
                              <button
                                key={m.id}
                                type="button"
                                onClick={() => {
                                  setDraft({ ...draft, llmModel: m.id });
                                  setLlmMenuOpen(false);
                                }}
                                className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors ${
                                  selected
                                    ? 'bg-[#16B8A6]/8 text-[#14213D] dark:text-white'
                                    : 'text-[#334155] dark:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-slate-800'
                                }`}
                              >
                                <span className="inline-flex items-center gap-2.5 min-w-0 flex-wrap">
                                  <Cpu className="h-4 w-4 text-[#64748B] shrink-0" />
                                  <span className="font-semibold whitespace-nowrap">{m.label}</span>
                                  <span className="text-xs text-[#64748B] tabular-nums whitespace-nowrap">{m.pricePerMin}</span>
                                  {m.recommended && (
                                    <span className="inline-flex items-center rounded border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 whitespace-nowrap">
                                      {t.recommendedBadge}
                                    </span>
                                  )}
                                </span>
                                {selected && <Check className="h-4 w-4 text-[#0E7A6E] dark:text-[#16B8A6] shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] tabular-nums">
                        {activeModel.strikethroughPrice && (
                          <span className="text-[#94A3B8] line-through">{activeModel.strikethroughPrice}</span>
                        )}
                        <span className="font-semibold text-[#0E7A6E] dark:text-[#16B8A6]">{activeModel.pricePerMin}</span>
                        <span
                          title={t.modelNote}
                          className="inline-flex items-center gap-1 text-[#64748B] dark:text-slate-400"
                        >
                          <Info className="h-3 w-3 shrink-0" />
                          <span>{t.estimatedChargeLabel}</span>
                        </span>
                      </div>
                      <p className="mt-0.5 text-[10.5px] text-[#64748B] dark:text-slate-400">{t.modelNote}</p>
                    </>
                  );
                })()}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className={crmLabelClass}>{t.initialMsgLabel}</label>
                <span className="text-[11px] text-[#94A3B8] tabular-nums">{draft.initialMessage.length}/400</span>
              </div>
              <textarea
                rows={3}
                maxLength={400}
                value={draft.initialMessage}
                onChange={(e) => setDraft({ ...draft, initialMessage: e.target.value })}
                className={crmInputClass}
              />
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[11px] font-medium text-[#64748B]">{t.insertVarLabel}</span>
                {['{{contact.first_name}}', '{{business.name}}', '{{business.hours}}'].map((tok) => (
                  <button
                    key={tok}
                    type="button"
                    onClick={() => insertVariable(tok)}
                    className="rounded-md border border-[#D8E1EC] dark:border-slate-700 bg-[#F7F9FC] dark:bg-slate-800 px-2 py-1 text-[11px] font-mono text-[#0E7A6E] dark:text-[#16B8A6] hover:border-[#16B8A6]"
                  >
                    {tok}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button type="button" onClick={() => setWizardStep(2)} className={primaryBtn}>
                <span>{t.nextBtn}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: AGENT GOALS */}
        {wizardStep === 2 && (
          <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-bold text-[#14213D] dark:text-white">{t.goalsTitle}</h3>
              <div className="inline-flex rounded-lg bg-[#EEF2F6] dark:bg-slate-800 p-1">
                <button
                  type="button"
                  onClick={() => setDraft({ ...draft, goalsMode: 'basic' })}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold ${draft.goalsMode === 'basic' ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm' : 'text-[#64748B]'}`}
                >
                  {t.modeBasic}
                </button>
                <button
                  type="button"
                  onClick={() => setDraft({ ...draft, goalsMode: 'advanced' })}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold ${draft.goalsMode === 'advanced' ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm' : 'text-[#64748B]'}`}
                >
                  {t.modeAdvanced}
                </button>
              </div>
            </div>

            {draft.goalsMode === 'basic' ? (
              <div className="space-y-5">
                <div className="space-y-2">
                  <label className={crmLabelClass}>{t.collectLabel}</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                    {VOICE_COLLECT_FIELDS.map((field) => {
                      const active = draft.collectFields.includes(field);
                      return (
                        <button
                          key={field}
                          type="button"
                          onClick={() => toggleCollectField(field)}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[#16B8A6] bg-[#16B8A6]/10 text-[#0E7A6E] dark:text-[#16B8A6]'
                              : 'border-[#E5EAF1] dark:border-slate-700 text-[#475569] dark:text-slate-300'
                          }`}
                        >
                          <span className="truncate">{fieldLabel(field)}</span>
                          {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className={crmLabelClass}>{t.kbLabel}</label>
                  <textarea
                    rows={4}
                    maxLength={1500}
                    value={draft.knowledgeBase}
                    placeholder={t.kbPlaceholder}
                    onChange={(e) => setDraft({ ...draft, knowledgeBase: e.target.value })}
                    className={crmInputClass}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className={crmLabelClass}>{t.promptLabel}</label>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        customPrompt: buildDefaultVoicePrompt(draft.name, draft.businessName, draft.language, draft.collectFields),
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{t.resetPrompt}</span>
                  </button>
                </div>
                <textarea
                  rows={8}
                  maxLength={3000}
                  value={draft.customPrompt}
                  onChange={(e) => setDraft({ ...draft, customPrompt: e.target.value })}
                  className={`${crmInputClass} font-mono text-xs leading-relaxed`}
                />
                <p className="text-[11px] text-[#64748B] dark:text-slate-400">{t.promptHelp}</p>
              </div>
            )}

            {/* Actions card matching screenshot 23 */}
            <div className="border-t border-[#E5EAF1] dark:border-slate-800 pt-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold text-[#14213D] dark:text-white flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5 text-[#16B8A6]" />
                  <span>{t.actionsTitle}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setActionFormOpen((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:border-[#16B8A6]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{t.addAction}</span>
                </button>
              </div>

              {actionFormOpen && (
                <div className="rounded-xl border border-[#16B8A6]/40 bg-[#F7F9FC] dark:bg-slate-900 p-3.5 space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <select
                      value={newActionType}
                      onChange={(e) => setNewActionType(e.target.value as CallActionType)}
                      className={crmInputClass}
                    >
                      <option value="appointment">{t.actionAppointment}</option>
                      <option value="transfer">{t.actionTransfer}</option>
                      <option value="sms">{t.actionSms}</option>
                      <option value="update">{t.actionUpdate}</option>
                    </select>
                    <input
                      value={newActionLabel}
                      onChange={(e) => setNewActionLabel(e.target.value)}
                      placeholder={t.actionLabelPlaceholder}
                      className={crmInputClass}
                    />
                    <input
                      value={newActionDetail}
                      onChange={(e) => setNewActionDetail(e.target.value)}
                      placeholder={t.actionDetailPlaceholder}
                      className={crmInputClass}
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setActionFormOpen(false)}
                      className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#64748B]"
                    >
                      {t.cancel}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const typeLabel =
                          newActionType === 'appointment'
                            ? t.actionAppointment
                            : newActionType === 'transfer'
                              ? t.actionTransfer
                              : newActionType === 'sms'
                                ? t.actionSms
                                : t.actionUpdate;
                        const item: AgentCallAction = {
                          id: `${Date.now()}`,
                          type: newActionType,
                          label: newActionLabel.trim() || typeLabel,
                          detail: newActionDetail.trim(),
                        };
                        setAgentActions((prev) => [...prev, item]);
                        setNewActionLabel('');
                        setNewActionDetail('');
                        setActionFormOpen(false);
                      }}
                      className="rounded-lg bg-[#16B8A6] px-3 py-1.5 text-xs font-semibold text-[#0B1426]"
                    >
                      {t.actionAddConfirm}
                    </button>
                  </div>
                </div>
              )}

              {agentActions.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#D8E1EC] dark:border-slate-700 py-4 text-center text-xs text-[#64748B]">
                  {t.actionsEmpty}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {agentActions.map((act) => (
                    <div
                      key={act.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F7F9FC] dark:bg-slate-900 px-3 py-2.5"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {act.type === 'appointment' ? (
                          <Calendar className="h-4 w-4 text-[#16B8A6] shrink-0" />
                        ) : act.type === 'transfer' ? (
                          <PhoneForwarded className="h-4 w-4 text-[#16B8A6] shrink-0" />
                        ) : (
                          <Zap className="h-4 w-4 text-[#16B8A6] shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#14213D] dark:text-white truncate">{act.label}</p>
                          {act.detail && <p className="text-[11px] text-[#64748B] truncate">{act.detail}</p>}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAgentActions((prev) => prev.filter((x) => x.id !== act.id))}
                        className="text-[#94A3B8] hover:text-rose-500 p-1 shrink-0"
                        aria-label={t.cancel}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-[#E5EAF1] dark:border-slate-800 pt-4 space-y-2.5">
              <p className="text-xs font-bold text-[#14213D] dark:text-white">{t.postCallLabel}</p>
              <label className="flex items-center gap-2.5 text-xs text-[#334155] dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.addSummaryNote}
                  onChange={(e) => setDraft({ ...draft, addSummaryNote: e.target.checked })}
                  className="h-4 w-4 accent-[#16B8A6]"
                />
                <span>{t.optSummaryNote}</span>
              </label>
              <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 p-4 space-y-3">
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="text-xs font-bold text-[#14213D] dark:text-white">{t.optEmailNotify}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={draft.notifyEmail}
                    onClick={() => setDraft({ ...draft, notifyEmail: !draft.notifyEmail })}
                    className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${draft.notifyEmail ? 'bg-[#16B8A6]' : 'bg-[#CBD5E1] dark:bg-slate-700'}`}
                  >
                    <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transform transition-transform mt-0.5 ${draft.notifyEmail ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
                  </button>
                </label>
                {draft.notifyEmail && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[#E5EAF1] dark:border-slate-800 text-xs text-[#334155] dark:text-slate-300">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={notifyRoles.admins} onChange={(e) => setNotifyRoles({ ...notifyRoles, admins: e.target.checked })} className="h-3.5 w-3.5 accent-[#16B8A6]" />
                      <span>{lang === 'fr' ? 'Tous les administrateurs' : lang === 'es' ? 'Todos los admins' : 'All Admins'}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={notifyRoles.users} onChange={(e) => setNotifyRoles({ ...notifyRoles, users: e.target.checked })} className="h-3.5 w-3.5 accent-[#16B8A6]" />
                      <span>{lang === 'fr' ? 'Tous les utilisateurs' : lang === 'es' ? 'Todos los usuarios' : 'All Users'}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={notifyRoles.assigned} onChange={(e) => setNotifyRoles({ ...notifyRoles, assigned: e.target.checked })} className="h-3.5 w-3.5 accent-[#16B8A6]" />
                      <span>{lang === 'fr' ? 'Utilisateur assigné au contact' : lang === 'es' ? 'Usuario asignado' : "Contact's Assigned User"}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={notifyRoles.custom} onChange={(e) => setNotifyRoles({ ...notifyRoles, custom: e.target.checked })} className="h-3.5 w-3.5 accent-[#16B8A6]" />
                      <span>{lang === 'fr' ? 'E-mail personnalisé' : lang === 'es' ? 'Correo personalizado' : 'Custom Email'}</span>
                    </label>
                  </div>
                )}
              </div>
              <label className="flex items-center gap-2.5 text-xs text-[#334155] dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.triggerWorkflow}
                  onChange={(e) => setDraft({ ...draft, triggerWorkflow: e.target.checked })}
                  className="h-4 w-4 accent-[#16B8A6]"
                />
                <span>{t.optWorkflow}</span>
              </label>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setWizardStep(1)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#D8E1EC] dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-[#14213D] dark:text-slate-200"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t.prevBtn}</span>
              </button>
              <button type="button" onClick={() => setWizardStep(3)} className={primaryBtn}>
                <span>{t.nextBtn}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: PHONE & AVAILABILITY + INTERACTIVE TEST */}
        {wizardStep === 3 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-5">
              <h3 className="text-base font-bold text-[#14213D] dark:text-white flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#16B8A6]" />
                <span>{t.phoneTitle}</span>
              </h3>

              <div>
                <label className={crmLabelClass}>{t.phoneField}</label>
                <input
                  value={draft.phoneNumber}
                  onChange={(e) => setDraft({ ...draft, phoneNumber: e.target.value })}
                  placeholder="+33 6 12 34 56 78"
                  className={crmInputClass}
                />
                <p className="mt-1 text-[11px] text-[#64748B] dark:text-slate-400">{t.phoneNote}</p>
              </div>

              <div className="flex items-start justify-between gap-3 rounded-xl border border-[#E5EAF1] dark:border-slate-800 p-3.5">
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-[#14213D] dark:text-white">{t.backupToggle}</span>
                  <span className="block text-[11px] text-[#64748B] dark:text-slate-400 mt-0.5">{t.backupDesc}</span>
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={draft.backupEnabled}
                  onClick={() => setDraft({ ...draft, backupEnabled: !draft.backupEnabled })}
                  className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors mt-0.5 ${draft.backupEnabled ? 'bg-[#16B8A6]' : 'bg-[#CBD5E1] dark:bg-slate-700'}`}
                >
                  <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transform transition-transform mt-0.5 ${draft.backupEnabled ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
                </button>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3 rounded-xl border border-[#E5EAF1] dark:border-slate-800 p-3.5">
                  <span className="min-w-0">
                    <span className="block text-xs font-bold text-[#14213D] dark:text-white">{t.hoursToggle}</span>
                    <span className="block text-[11px] text-[#64748B] dark:text-slate-400 mt-0.5">{t.hoursDesc}</span>
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={draft.workingHoursEnabled}
                    onClick={() => setDraft({ ...draft, workingHoursEnabled: !draft.workingHoursEnabled })}
                    className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors mt-0.5 ${draft.workingHoursEnabled ? 'bg-[#16B8A6]' : 'bg-[#CBD5E1] dark:bg-slate-700'}`}
                  >
                    <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transform transition-transform mt-0.5 ${draft.workingHoursEnabled ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
                  </button>
                </div>
                {draft.workingHoursEnabled && (
                  <div>
                    <label className={crmLabelClass}>{t.hoursField}</label>
                    <input
                      value={draft.workingHours}
                      onChange={(e) => setDraft({ ...draft, workingHours: e.target.value })}
                      className={crmInputClass}
                    />
                  </div>
                )}
              </div>

              <div>
                <label className={crmLabelClass}>{t.statusField}</label>
                <div className="inline-flex rounded-lg bg-[#EEF2F6] dark:bg-slate-800 p-1">
                  <button
                    type="button"
                    onClick={() => setDraft({ ...draft, status: 'active' })}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold ${draft.status === 'active' ? 'bg-emerald-600 text-white' : 'text-[#64748B]'}`}
                  >
                    {t.statusActive}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraft({ ...draft, status: 'draft' })}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold ${draft.status === 'draft' ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm' : 'text-[#64748B]'}`}
                  >
                    {t.statusDraft}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setWizardStep(2)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D8E1EC] dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-[#14213D] dark:text-slate-200"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{t.prevBtn}</span>
                </button>
                <button type="button" onClick={() => void handleSaveWizard()} disabled={saving} className={primaryBtn}>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{t.saveAgent}</span>
                </button>
              </div>
            </div>

            {/* Test Your Agent Panel */}
            <div className="lg:col-span-6 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-hidden flex flex-col">
              <div className="bg-gradient-to-r from-[#14213D] to-[#1E3A5F] px-5 py-4 text-white flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold">{t.testTitle}</h3>
                  <p className="text-[11px] text-slate-300">{draft.voiceName} · {LANG_LABEL[draft.language]}</p>
                </div>
                {simStarted && (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white/15 px-2.5 py-1 text-xs font-semibold tabular-nums">
                    <Clock className="h-3.5 w-3.5 text-[#16B8A6]" />
                    {formatTimer(simSecs)}
                  </span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTestTab('web')}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border py-2 text-xs font-semibold ${testTab === 'web' ? 'border-[#16B8A6] bg-[#16B8A6]/10 text-[#0E7A6E] dark:text-[#16B8A6]' : 'border-[#E5EAF1] dark:border-slate-700 text-[#64748B]'}`}
                  >
                    <Globe className="h-3.5 w-3.5" />
                    <span>{t.testWebCall}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTestTab('phone')}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border py-2 text-xs font-semibold ${testTab === 'phone' ? 'border-[#16B8A6] bg-[#16B8A6]/10 text-[#0E7A6E] dark:text-[#16B8A6]' : 'border-[#E5EAF1] dark:border-slate-700 text-[#64748B]'}`}
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>{t.testPhoneInfo}</span>
                  </button>
                </div>

                {testTab === 'phone' ? (
                  <div className="rounded-xl bg-[#F7F9FC] dark:bg-slate-900 border border-[#E5EAF1] dark:border-slate-800 p-5 text-xs text-[#475569] dark:text-slate-300 leading-relaxed space-y-2">
                    <p className="font-bold text-[#14213D] dark:text-white flex items-center gap-2">
                      <Phone className="h-4 w-4 text-[#16B8A6]" />
                      <span>{draft.phoneNumber || '—'}</span>
                    </p>
                    <p>{t.testPhoneNotice}</p>
                  </div>
                ) : !simStarted ? (
                  <div className="flex-1 flex flex-col items-center justify-center py-8 gap-3 text-center">
                    <div className="h-14 w-14 rounded-full bg-[#16B8A6]/15 flex items-center justify-center text-[#0E7A6E] dark:text-[#16B8A6]">
                      <PhoneCall className="h-6 w-6" />
                    </div>
                    <button type="button" onClick={startSimulator} className={primaryBtn}>
                      <Play className="h-4 w-4" />
                      <span>{t.testStart}</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col space-y-3">
                    <div className="h-56 overflow-y-auto rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F7F9FC] dark:bg-slate-900 p-3 space-y-2.5">
                      {simMessages.map((m, idx) => (
                        <div key={idx} className={`flex ${m.role === 'caller' ? 'justify-end' : 'justify-start'}`}>
                          <div
                            className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                              m.role === 'caller'
                                ? 'bg-[#14213D] text-white'
                                : 'bg-white dark:bg-[#0D1117] border border-[#E5EAF1] dark:border-slate-700 text-[#1E293B] dark:text-slate-200'
                            }`}
                          >
                            {m.text}
                          </div>
                        </div>
                      ))}
                      {loadingVoiceId && (
                        <div className="flex items-center gap-1.5 text-[11px] text-[#0E7A6E] dark:text-[#16B8A6]">
                          <Loader2 className="h-3 w-3 animate-spin" />
                          <span>{lang === 'fr' ? 'Préparation de la voix studio…' : lang === 'es' ? 'Preparando voz de estudio…' : 'Preparing studio voice…'}</span>
                        </div>
                      )}
                      {voiceEngineError && (
                        <p className="text-[11px] font-medium text-rose-600 dark:text-rose-400">{voiceEngineError}</p>
                      )}
                      <div ref={simEndRef} />
                    </div>

                    {!simDone ? (
                      <div className="flex gap-2">
                        <input
                          value={simInput}
                          onChange={(e) => setSimInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              submitSimReply();
                            }
                          }}
                          placeholder={t.testPlaceholder}
                          className={crmInputClass}
                        />
                        <button
                          type="button"
                          onClick={handleMicInput}
                          title={t.testSpeak}
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border shrink-0 ${listening ? 'border-rose-500 bg-rose-50 text-rose-600' : 'border-[#D8E1EC] dark:border-slate-700 text-[#475569] dark:text-slate-300'}`}
                        >
                          {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => submitSimReply()}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#16B8A6] text-[#0B1426] shrink-0"
                        >
                          <Send className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F7F9FC] dark:bg-slate-900 p-4 space-y-2.5">
                        <div className="flex items-center justify-between text-xs pb-1 border-b border-[#E5EAF1] dark:border-slate-800">
                          <span className="font-bold text-[#14213D] dark:text-white">{t.testDuration}: {formatTimer(simSecs)} · {t.testStatusLabel}</span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setSimRating('up')}
                              className={`p-1.5 rounded-md ${simRating === 'up' ? 'bg-emerald-100 text-emerald-700' : 'text-[#64748B]'}`}
                            >
                              <ThumbsUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setSimRating('down')}
                              className={`p-1.5 rounded-md ${simRating === 'down' ? 'bg-rose-100 text-rose-700' : 'text-[#64748B]'}`}
                            >
                              <ThumbsDown className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Accordions matching screenshot 30: Transcript, Recording, Summary */}
                        <div className="space-y-1.5">
                          <button
                            type="button"
                            onClick={() => setOpenAccordion(openAccordion === 'transcript' ? null : 'transcript')}
                            className="w-full flex items-center justify-between rounded-lg border border-[#E5EAF1] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-white"
                          >
                            <span>{t.testTranscriptLabel}</span>
                            {openAccordion === 'transcript' ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                          </button>
                          {openAccordion === 'transcript' && (
                            <div className="rounded-lg bg-white dark:bg-[#0D1117] px-3 py-2 text-[11px] text-[#475569] dark:text-slate-300 space-y-1 max-h-28 overflow-y-auto">
                              {simMessages.map((m, i) => (
                                <p key={i}><span className="font-semibold">{m.role === 'agent' ? draft.name : 'Client'}:</span> {m.text}</p>
                              ))}
                            </div>
                          )}

                          <button
                            type="button"
                            onClick={() => setOpenAccordion(openAccordion === 'recording' ? null : 'recording')}
                            className="w-full flex items-center justify-between rounded-lg border border-[#E5EAF1] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-white"
                          >
                            <span className="inline-flex items-center gap-1.5"><Headphones className="h-3.5 w-3.5 text-[#16B8A6]" />{lang === 'fr' ? 'Enregistrement audio' : lang === 'es' ? 'Grabación' : 'Recording'}</span>
                            {openAccordion === 'recording' ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                          </button>
                          {openAccordion === 'recording' && (
                            <div className="rounded-lg bg-white dark:bg-[#0D1117] px-3 py-2.5 text-[11px] text-[#64748B] space-y-2">
                              {lastSimAudioSrc ? (
                                <audio controls src={lastSimAudioSrc} className="w-full h-9" />
                              ) : null}
                              <p>
                                {lang === 'fr'
                                  ? lastSimAudioSrc
                                    ? 'Dernière réplique de votre agent IA prête à réécouter. L’enregistrement double piste des vrais appels téléphoniques s’activera avec Twilio / SIP.'
                                    : 'L’enregistrement MP3 double piste des vrais appels sera disponible une fois la téléphonie (Twilio / SIP) connectée.'
                                  : lang === 'es'
                                    ? lastSimAudioSrc
                                      ? 'Última respuesta de tu agente lista para reproducir. La grabación telefónica completa se activará con Twilio / SIP.'
                                      : 'La grabación telefónica real se activará al conectar la telefonía.'
                                    : lastSimAudioSrc
                                      ? 'Latest AI agent reply ready to replay. Full dual-channel phone call recordings activate with Twilio / SIP.'
                                      : 'Live dual-channel phone recordings will activate once telephony (Twilio / SIP) is connected.'}
                              </p>
                            </div>
                          )}

                          <button
                            type="button"
                            onClick={() => setOpenAccordion(openAccordion === 'summary' ? null : 'summary')}
                            className="w-full flex items-center justify-between rounded-lg border border-[#E5EAF1] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-white"
                          >
                            <span>{t.testSummaryLabel}</span>
                            {openAccordion === 'summary' ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                          </button>
                          {openAccordion === 'summary' && (
                            <div className="rounded-lg bg-white dark:bg-[#0D1117] px-3 py-2 text-[11px] text-[#475569] dark:text-slate-300 space-y-1">
                              {Object.entries(simCollected).map(([k, v]) => (
                                <p key={k}><span className="font-semibold">{k}:</span> {v}</p>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button type="button" onClick={() => void handleSaveSimToComms()} disabled={!customers[0]} className="rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-3 py-1.5 text-xs font-semibold text-white dark:text-[#0B1426] disabled:opacity-50">
                            {t.testSaveLog}
                          </button>
                          <button type="button" onClick={startSimulator} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#475569] dark:text-slate-300">
                            {t.testReset}
                          </button>
                        </div>
                        {simSavedMsg && <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">{simSavedMsg}</p>}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Voice Selection Modal */}
        <CrmModal open={voiceModalOpen} title={t.voiceModalTitle} onClose={() => setVoiceModalOpen(false)}>
          <div className="space-y-4">
            <p className="text-[11px] text-[#64748B] dark:text-slate-400">{t.voiceModalHint}</p>
            {voiceEngineError && (
              <p className="text-[11px] font-medium text-rose-600 dark:text-rose-400">{voiceEngineError}</p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                value={voiceSearch}
                onChange={(e) => setVoiceSearch(e.target.value)}
                placeholder={t.searchVoice}
                className={crmInputClass}
              />
              <select value={voiceLangFilter} onChange={(e) => setVoiceLangFilter(e.target.value as 'all' | VoiceAgentLang)} className={crmInputClass}>
                <option value="all">{t.allLangs}</option>
                <option value="fr">Français</option>
                <option value="en">English</option>
                <option value="es">Español</option>
              </select>
              <select value={voiceGenderFilter} onChange={(e) => setVoiceGenderFilter(e.target.value as 'all' | 'female' | 'male')} className={crmInputClass}>
                <option value="all">{t.allGenders}</option>
                <option value="female">{t.female}</option>
                <option value="male">{t.male}</option>
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
              {filteredVoices.map((v) => {
                const picked = pendingVoiceId === v.id;
                return (
                  <div
                    key={v.id}
                    onClick={() => setPendingVoiceId(v.id)}
                    className={`cursor-pointer rounded-xl border p-3.5 transition-colors space-y-1.5 ${
                      picked ? 'border-[#16B8A6] bg-[#16B8A6]/10' : 'border-[#E5EAF1] dark:border-slate-800 hover:border-[#16B8A6]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-[#14213D] dark:text-white">{v.name}</p>
                        <p className="text-[11px] text-[#64748B]">{v.accent} · {v.gender === 'female' ? t.female : t.male}</p>
                      </div>
                      <button
                        type="button"
                        disabled={loadingVoiceId === v.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          const sample =
                            v.language === 'fr'
                              ? `Bonjour, je suis ${v.name}, votre réceptionniste vocal chez ${draft.businessName}. Comment puis-je vous aider aujourd'hui ?`
                              : v.language === 'es'
                                ? `Hola, soy ${v.name}, tu recepcionista de voz en ${draft.businessName}. ¿Cómo puedo ayudarte hoy?`
                                : `Hi, I am ${v.name}, your AI receptionist at ${draft.businessName}. How can I help you today?`;
                          void speakText(sample, v.id, v.language);
                        }}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] disabled:opacity-60"
                        aria-label={t.listenPreview}
                      >
                        {loadingVoiceId === v.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#16B8A6]" />
                        ) : playingVoiceId === v.id ? (
                          <Square className="h-3.5 w-3.5 text-rose-500" />
                        ) : (
                          <Play className="h-3.5 w-3.5 text-[#16B8A6]" />
                        )}
                      </button>
                    </div>
                    <p className="text-[11px] text-[#475569] dark:text-slate-300">{v.tone[lang]}</p>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setVoiceModalOpen(false)} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300">
                {t.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  const found = VOICE_LIBRARY.find((v) => v.id === pendingVoiceId);
                  if (found) setDraft((prev) => ({ ...prev, voiceId: found.id, voiceName: found.name }));
                  setVoiceModalOpen(false);
                }}
                className={primaryBtn}
              >
                {t.saveVoice}
              </button>
            </div>
          </div>
        </CrmModal>
      </div>
    );
  }

  // ── MAIN STUDIO SHELL (MATCHING AI AGENTS -> VOICE AI SCREENSHOTS) ───────
  return (
    <div className="space-y-5">
      {/* Top AI Agents module bar matching screenshots 33/05/10/16 */}
      <div className="flex flex-wrap items-center gap-6 border-b border-[#E5EAF1] dark:border-slate-800 pb-0">
        <span className="pb-3 font-display text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2 shrink-0">
          <Sparkles className="h-4 w-4 text-[#16B8A6]" />
          <span>{lang === 'fr' ? 'Agents IA' : lang === 'es' ? 'Agentes IA' : 'AI Agents'}</span>
        </span>
        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm">
          {([
            ['start', t.tabStart],
            ['agents', 'Voice AI'],
            ['logs', t.tabLogs],
            ['widget', t.tabWidget],
            ['clone', t.tabClone],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setStudioTab(id)}
              className={`pb-3 font-semibold border-b-2 transition-colors whitespace-nowrap ${
                studioTab === id
                  ? 'border-[#16B8A6] text-[#0E7A6E] dark:text-[#16B8A6]'
                  : 'border-transparent text-[#64748B] dark:text-slate-400 hover:text-[#14213D] dark:hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Header matching screenshot 33 */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white flex items-center gap-2">
            <Bot className="h-6 w-6 text-[#16B8A6]" />
            <span>{t.title}</span>
          </h2>
          <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400 max-w-2xl">{t.subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {notice && <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">{notice}</span>}
          <button
            type="button"
            onClick={() => setStudioTab('widget')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] whitespace-nowrap"
          >
            <Code2 className="h-4 w-4 text-[#16B8A6]" />
            <span>{t.tabWidget}</span>
          </button>
          <button type="button" onClick={() => setCreateOpen(true)} className={primaryBtn}>
            <Plus className="h-4 w-4" />
            <span>{t.createAgent}</span>
          </button>
        </div>
      </div>

      {/* Underline sub-tabs for Dashboard & Logs vs Agent List (matching screenshot 33) */}
      {(studioTab === 'agents' || studioTab === 'logs') && (
        <div className="flex items-center gap-6 border-b border-[#E5EAF1] dark:border-slate-800">
          <button
            type="button"
            onClick={() => setStudioTab('logs')}
            className={`pb-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
              studioTab === 'logs'
                ? 'border-[#16B8A6] text-[#0E7A6E] dark:text-[#16B8A6]'
                : 'border-transparent text-[#64748B] hover:text-[#14213D] dark:hover:text-white'
            }`}
          >
            {t.tabLogs}
          </button>
          <button
            type="button"
            onClick={() => setStudioTab('agents')}
            className={`pb-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
              studioTab === 'agents'
                ? 'border-[#16B8A6] text-[#0E7A6E] dark:text-[#16B8A6]'
                : 'border-transparent text-[#64748B] hover:text-[#14213D] dark:hover:text-white'
            }`}
          >
            {t.tabAgents} ({agents.length})
          </button>
        </div>
      )}

      {/* AGENT LIST TAB */}
      {studioTab === 'agents' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.searchPlaceholder}
                className={`${crmInputClass} pl-9`}
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'updated' | 'name')}
              className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200"
            >
              <option value="updated">{t.sortUpdated}</option>
              <option value="name">{t.sortName}</option>
            </select>
          </div>

          <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[740px]">
              <thead className="bg-[#F7F9FC] dark:bg-slate-900 text-xs font-semibold text-[#475569] dark:text-slate-300 border-b border-[#E5EAF1] dark:border-slate-800">
                <tr>
                  <th className="py-2.5 px-5">{t.colName}</th>
                  <th className="py-2.5 px-4">{t.colVoice}</th>
                  <th className="py-2.5 px-4">{t.colChannels}</th>
                  <th className="py-2.5 px-4">{t.colStatus}</th>
                  <th className="py-2.5 px-4">{t.colUpdated}</th>
                  <th className="py-2.5 px-5 text-right">{t.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
                {filteredAgents.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-xs text-[#64748B] dark:text-slate-400">
                      {t.noAgents}
                    </td>
                  </tr>
                ) : (
                  filteredAgents.map((agent) => (
                    <tr key={agent.id} className="hover:bg-[#F7F9FC] dark:hover:bg-slate-900/50">
                      <td className="py-3.5 px-5">
                        <button
                          type="button"
                          onClick={() => openEditAgent(agent, 1)}
                          className="text-left group"
                        >
                          <p className="text-xs font-bold text-[#0E7A6E] dark:text-[#16B8A6] group-hover:underline">{agent.name}</p>
                          <p className="text-[11px] text-[#64748B]">{agent.businessName}</p>
                        </button>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#334155] dark:text-slate-200 whitespace-nowrap">
                        {agent.voiceName} · {LANG_LABEL[agent.language]}
                      </td>
                      <td className="py-3.5 px-4 text-[11px] text-[#64748B] dark:text-slate-300">
                        <div className="flex flex-wrap gap-1.5">
                          {agent.phoneNumber && <span>{t.channelPhone}</span>}
                          {agent.widgetEnabled && <span>· {t.channelWidget}</span>}
                          {agent.backupEnabled && <span>· {t.channelBackup}</span>}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                            agent.status === 'active'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                              : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {agent.status === 'active' ? t.statusActive : t.statusDraft}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[11px] text-[#64748B] whitespace-nowrap">
                        {formatUsDate(agent.updatedAtIso)}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        {confirmDeleteId === agent.id ? (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setConfirmDeleteId(null);
                                void onDeleteAgent(agent.id);
                              }}
                              className="rounded-md bg-rose-600 px-2 py-1 text-[11px] font-semibold text-white"
                            >
                              {t.confirmDelete}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-md border border-[#D8E1EC] dark:border-slate-700 px-2 py-1 text-[11px] font-semibold text-[#64748B]"
                            >
                              {t.cancel}
                            </button>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditAgent(agent, 3)}
                              className="rounded-md border border-[#D8E1EC] dark:border-slate-700 px-2 py-1 text-[11px] font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:border-[#16B8A6]"
                            >
                              {t.test}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setWidgetAgentId(agent.id);
                                setStudioTab('widget');
                              }}
                              className="rounded-md border border-[#D8E1EC] dark:border-slate-700 px-2 py-1 text-[11px] font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                            >
                              {t.widget}
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDuplicate(agent)}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#64748B] hover:bg-[#EEF2F6] dark:hover:bg-slate-800"
                              title={t.duplicate}
                            >
                              <Layers className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditAgent(agent, 1)}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#64748B] hover:bg-[#EEF2F6] dark:hover:bg-slate-800"
                              title={t.edit}
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(agent.id)}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#64748B] hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                              title="Delete"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* GETTING STARTED TAB */}
      {studioTab === 'start' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#14213D] dark:text-white">{t.startTitle}</h3>
          <div className="space-y-3">
            {[
              {
                icon: Plus,
                title: t.startStep1Title,
                desc: t.startStep1Desc,
                action: () => setCreateOpen(true),
              },
              {
                icon: PhoneCall,
                title: t.startStep2Title,
                desc: t.startStep2Desc,
                action: () => (agents[0] ? openEditAgent(agents[0], 3) : setCreateOpen(true)),
              },
              {
                icon: Globe,
                title: t.startStep3Title,
                desc: t.startStep3Desc,
                action: () => setStudioTab('widget'),
              },
            ].map((step, i) => {
              const Icon = step.icon;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={step.action}
                  className="w-full text-left rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex items-center justify-between gap-4 hover:border-[#16B8A6] transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#16B8A6]/12 text-[#0E7A6E] dark:text-[#16B8A6] shrink-0">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#14213D] dark:text-white">{step.title}</p>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1">{step.desc}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#0E7A6E] dark:text-[#16B8A6] shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* DASHBOARD & LOGS TAB */}
      {studioTab === 'logs' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <KpiStat label={t.kpiAgents} value={activeAgentsCount} sub={t.kpiAgentsSub} />
            <KpiStat label={t.kpiCalls} value={callsCount} sub={t.kpiCallsSub} />
            <KpiStat label={t.kpiMissed} value={missedCount} sub={t.kpiMissedSub} />
            <KpiStat label={t.kpiFollowUp} value={followUpCount} sub={t.kpiFollowUpSub} />
          </div>
          <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-3">
            <h3 className="text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#16B8A6]" />
              <span>{t.logsTitle}</span>
            </h3>
            {comms.length === 0 ? (
              <p className="text-xs text-[#64748B]">{t.logsEmpty}</p>
            ) : (
              <div className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
                {comms.slice(0, 12).map((cm) => (
                  <div key={cm.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <p className="font-bold text-[#14213D] dark:text-white">{cm.customerName} · <span className="font-medium text-[#64748B]">{cm.channel}</span></p>
                      <p className="text-[#475569] dark:text-slate-300 mt-0.5">{cm.summary}</p>
                    </div>
                    <span className="text-[11px] text-[#64748B] shrink-0">{formatUsDate(cm.createdAtIso)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* WEBSITE VOICE WIDGET TAB */}
      {studioTab === 'widget' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-4">
            <div>
              <h3 className="text-base font-bold text-[#14213D] dark:text-white">{t.widgetTitleHeading}</h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1">{t.widgetSubtitle}</p>
            </div>

            {agents.length === 0 ? (
              <button type="button" onClick={() => setCreateOpen(true)} className={primaryBtn}>
                <Plus className="h-4 w-4" />
                <span>{t.createAgent}</span>
              </button>
            ) : (
              <>
                <div>
                  <label className={crmLabelClass}>{t.widgetAgentLabel}</label>
                  <select
                    value={widgetAgent?.id || ''}
                    onChange={(e) => setWidgetAgentId(e.target.value)}
                    className={crmInputClass}
                  >
                    {agents.map((a) => (
                      <option key={a.id} value={a.id}>{a.name} — {a.businessName}</option>
                    ))}
                  </select>
                </div>

                <label className="flex items-center gap-2 text-xs font-semibold text-[#14213D] dark:text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={widgetForm.widgetEnabled}
                    onChange={(e) => setWidgetForm({ ...widgetForm, widgetEnabled: e.target.checked })}
                    className="h-4 w-4 accent-[#16B8A6]"
                  />
                  <span>{t.widgetEnableLabel}</span>
                </label>

                <div>
                  <label className={crmLabelClass}>{t.widgetTitleLabel}</label>
                  <input
                    value={widgetForm.widgetTitle}
                    maxLength={80}
                    onChange={(e) => setWidgetForm({ ...widgetForm, widgetTitle: e.target.value })}
                    className={crmInputClass}
                  />
                </div>

                <div>
                  <label className={crmLabelClass}>{t.widgetGreetingLabel}</label>
                  <textarea
                    rows={2}
                    maxLength={200}
                    value={widgetForm.widgetGreeting}
                    onChange={(e) => setWidgetForm({ ...widgetForm, widgetGreeting: e.target.value })}
                    className={crmInputClass}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={crmLabelClass}>{t.widgetPosLabel}</label>
                    <select
                      value={widgetForm.widgetPosition}
                      onChange={(e) => setWidgetForm({ ...widgetForm, widgetPosition: e.target.value as VoiceWidgetPosition })}
                      className={crmInputClass}
                    >
                      <option value="bottom-right">{t.posBottomRight}</option>
                      <option value="top-right">{t.posTopRight}</option>
                      <option value="bottom-left">{t.posBottomLeft}</option>
                    </select>
                  </div>
                  <div>
                    <label className={crmLabelClass}>{t.widgetModeLabel}</label>
                    <select
                      value={widgetForm.widgetMode}
                      onChange={(e) => setWidgetForm({ ...widgetForm, widgetMode: e.target.value as VoiceWidgetMode })}
                      className={crmInputClass}
                    >
                      <option value="voice-chat">{t.modeVoiceChat}</option>
                      <option value="voice">{t.modeVoiceOnly}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={crmLabelClass}>{t.widgetColorLabel}</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={widgetForm.widgetColor}
                      onChange={(e) => setWidgetForm({ ...widgetForm, widgetColor: e.target.value })}
                      className="h-9 w-12 rounded-lg border border-[#D8E1EC] cursor-pointer"
                    />
                    <input
                      value={widgetForm.widgetColor}
                      maxLength={7}
                      onChange={(e) => setWidgetForm({ ...widgetForm, widgetColor: e.target.value })}
                      className={`${crmInputClass} font-mono`}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <button type="button" onClick={() => void handleSaveWidget()} className={primaryBtn}>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{t.widgetSaveBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCodeModalOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8E1EC] dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                  >
                    <Code2 className="h-4 w-4 text-[#16B8A6]" />
                    <span>{t.getCodeBtn}</span>
                  </button>
                </div>
                <p className="text-[11px] text-[#64748B] dark:text-slate-400">{t.widgetNoCodeNote}</p>
              </>
            )}
          </div>

          {/* Live Website Preview */}
          <div className="lg:col-span-7 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-3">
            <p className="text-xs font-bold text-[#14213D] dark:text-white">{t.widgetPreviewLabel}</p>
            <div className="relative h-[380px] rounded-xl border border-[#E5EAF1] dark:border-slate-700 bg-gradient-to-br from-[#F8FAFC] to-[#EEF2F6] dark:from-slate-900 dark:to-slate-950 overflow-hidden p-6">
              {/* Mock website header & content */}
              <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-slate-800 pb-3">
                <div className="text-sm font-bold text-[#14213D] dark:text-white">{widgetAgent?.businessName || settings.companyName}</div>
                <div className="flex gap-3 text-[11px] text-[#64748B]">
                  <span>Services</span>
                  <span>Avis</span>
                  <span>Contact</span>
                </div>
              </div>
              <div className="mt-8 space-y-3 max-w-sm">
                <div className="h-6 w-56 rounded-md bg-[#CBD5E1]/60 dark:bg-slate-800" />
                <div className="h-3.5 w-full rounded bg-[#E2E8F0] dark:bg-slate-800/70" />
                <div className="h-3.5 w-4/5 rounded bg-[#E2E8F0] dark:bg-slate-800/70" />
                <div className="mt-4 h-9 w-36 rounded-lg bg-[#14213D]/15 dark:bg-slate-700/60" />
              </div>

              {/* Floating Voice AI Widget */}
              {widgetForm.widgetEnabled && (
                <div
                  className={`absolute flex flex-col gap-2 max-w-[240px] ${
                    widgetForm.widgetPosition === 'top-right'
                      ? 'top-5 right-5 items-end'
                      : widgetForm.widgetPosition === 'bottom-left'
                        ? 'bottom-5 left-5 items-start'
                        : 'bottom-5 right-5 items-end'
                  }`}
                >
                  {widgetForm.widgetGreeting && (
                    <div className="rounded-xl bg-white dark:bg-[#0D1117] border border-[#E5EAF1] dark:border-slate-700 shadow-lg px-3.5 py-2.5 text-xs text-[#1E293B] dark:text-slate-200 leading-snug">
                      {widgetForm.widgetGreeting}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => widgetAgent && openEditAgent(widgetAgent, 3)}
                    style={{ backgroundColor: /^#[0-9a-fA-F]{6}$/.test(widgetForm.widgetColor) ? widgetForm.widgetColor : '#16B8A6' }}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-bold text-[#0B1426] shadow-xl hover:opacity-95 transition-opacity"
                  >
                    <PhoneCall className="h-4 w-4" />
                    <span>{widgetForm.widgetTitle || 'Call AI'}</span>
                    {widgetForm.widgetMode === 'voice-chat' && <MessageSquare className="h-3.5 w-3.5 opacity-80" />}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* VOICE CLONING TAB (#9) */}
      {studioTab === 'clone' && (
        <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-4 max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white flex items-center gap-2">
              <Mic className="h-4 w-4 text-[#16B8A6]" />
              <span>{t.cloneTitle}</span>
            </h3>
            <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">{t.cloneRequires}</span>
          </div>
          <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">{t.cloneDesc}</p>
          <label className="inline-flex items-start gap-2.5 text-xs text-[#334155] dark:text-slate-300 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={voiceConsent}
              onChange={(e) => setVoiceConsent(e.target.checked)}
              className="h-4 w-4 accent-[#16B8A6] mt-0.5"
            />
            <span>{t.cloneConsent}</span>
          </label>
          <p className="text-[11px] text-[#0E7A6E] dark:text-[#16B8A6] flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{voiceConsent ? t.cloneOk : t.cloneLocked}</span>
          </p>
        </div>
      )}

      {/* Create Agent Modal — 2 side-by-side selectable cards matching screenshot 05 */}
      <CrmModal open={createOpen} title={t.createModalTitle} onClose={() => setCreateOpen(false)}>
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={() => setCreateChoice('template')}
              className={`text-left rounded-xl border-2 p-4 transition-colors space-y-2 ${
                createChoice === 'template'
                  ? 'border-[#16B8A6] bg-[#16B8A6]/6'
                  : 'border-[#E5EAF1] dark:border-slate-800 hover:border-[#16B8A6]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <Sparkles className="h-5 w-5 text-[#0E7A6E] dark:text-[#16B8A6]" />
                <span className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${createChoice === 'template' ? 'border-[#16B8A6]' : 'border-[#CBD5E1]'}`}>
                  {createChoice === 'template' && <span className="h-2 w-2 rounded-full bg-[#16B8A6]" />}
                </span>
              </div>
              <p className="text-sm font-bold text-[#14213D] dark:text-white">{t.createTemplateTitle}</p>
              <p className="text-xs text-[#64748B] dark:text-slate-400 leading-snug">{t.createTemplateDesc}</p>
            </button>

            <button
              type="button"
              onClick={() => setCreateChoice('custom')}
              className={`text-left rounded-xl border-2 p-4 transition-colors space-y-2 ${
                createChoice === 'custom'
                  ? 'border-[#16B8A6] bg-[#16B8A6]/6'
                  : 'border-[#E5EAF1] dark:border-slate-800 hover:border-[#16B8A6]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <Plus className="h-5 w-5 text-[#0E7A6E] dark:text-[#16B8A6]" />
                <span className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${createChoice === 'custom' ? 'border-[#16B8A6]' : 'border-[#CBD5E1]'}`}>
                  {createChoice === 'custom' && <span className="h-2 w-2 rounded-full bg-[#16B8A6]" />}
                </span>
              </div>
              <p className="text-sm font-bold text-[#14213D] dark:text-white">{t.createCustomTitle}</p>
              <p className="text-xs text-[#64748B] dark:text-slate-400 leading-snug">{t.createCustomDesc}</p>
            </button>
          </div>

          {createChoice === 'template' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {VOICE_AGENT_TEMPLATES.map((tpl) => {
                const vLang: VoiceAgentLang = lang === 'fr' || lang === 'es' ? lang : 'en';
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => openCreateFromTemplate(tpl.id)}
                    className="text-left rounded-xl border border-[#E5EAF1] dark:border-slate-800 p-3.5 hover:border-[#16B8A6] transition-colors space-y-1"
                  >
                    <p className="text-xs font-bold text-[#14213D] dark:text-white">{tpl.label[vLang]}</p>
                    <p className="text-[11px] text-[#64748B] leading-snug">{tpl.desc[vLang]}</p>
                  </button>
                );
              })}
            </div>
          ) : null}

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E5EAF1] dark:border-slate-800">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300"
            >
              {t.cancel}
            </button>
            {createChoice === 'custom' && (
              <button type="button" onClick={openCreateCustom} className={primaryBtn}>
                <span>{t.continueBtn}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </CrmModal>

      {/* Embed Code Modal */}
      <CrmModal open={codeModalOpen} title={t.getCodeTitle} onClose={() => setCodeModalOpen(false)}>
        <div className="space-y-4">
          <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">{t.getCodeDesc}</p>
          {widgetAgent && (
            <>
              <pre className="rounded-xl bg-[#0B1426] text-[#E2E8F0] p-4 text-[11px] overflow-x-auto leading-relaxed font-mono">
                {makeEmbedSnippet({ ...widgetAgent, ...widgetForm })}
              </pre>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setCodeModalOpen(false)}
                  className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300"
                >
                  <X className="h-3.5 w-3.5 inline mr-1" />
                  {t.cancel}
                </button>
                <button
                  type="button"
                  onClick={() => copyText('embed', makeEmbedSnippet({ ...widgetAgent, ...widgetForm }))}
                  className={primaryBtn}
                >
                  {copiedKey === 'embed' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copiedKey === 'embed' ? t.copied : t.getCodeCopy}</span>
                </button>
              </div>
            </>
          )}
        </div>
      </CrmModal>
    </div>
  );
}

/**
 * Connected standalone entry point for the main "AI Voice & SMS" sidebar route
 * so users land straight inside the full AI Voice Studio without hunting inside CRM submenus.
 */
export function ConnectedVoiceAiStudio({
  lang = 'fr',
  onLog,
}: {
  lang?: Lang;
  onLog?: (title: string, category: 'Plateforme') => void;
}) {
  const store = useCrmStore(onLog);
  return (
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
  );
}

