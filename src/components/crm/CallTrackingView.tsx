import { useMemo, useState, type FormEvent } from 'react';
import {
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  PhoneMissed,
  Voicemail,
  CheckCircle2,
  Plus,
  Search,
  Copy,
  Check,
  Edit3,
  Trash2,
  Download,
  UserPlus,
  MessageSquare,
  Globe,
  QrCode,
  Megaphone,
  Share2,
  MapPin,
  Phone,
  Clock,
  TrendingUp,
  Flag,
  Info,
  X,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmCustomer,
  type CrmTrackingNumber,
  type CrmTrackedCall,
  type TrackingSourceChannel,
  type TrackedCallDirection,
  type TrackedCallOutcome,
  TRACKING_SOURCE_CHANNELS,
  TRACKED_CALL_OUTCOMES,
} from '../../types/crm';
import { CrmModal, KpiStat, crmInputClass, crmLabelClass } from './CrmShared';

interface CallTrackingViewProps {
  lang: Lang;
  trackingNumbers: CrmTrackingNumber[];
  trackedCalls: CrmTrackedCall[];
  customers: CrmCustomer[];
  onSaveNumber: (
    input: Omit<CrmTrackingNumber, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmTrackingNumber>;
  onDeleteNumber: (id: string) => Promise<void>;
  onSaveCall: (
    input: Omit<CrmTrackedCall, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmTrackedCall>;
  onDeleteCall: (id: string) => Promise<void>;
  onConvertCallerToCustomer: (call: CrmTrackedCall) => Promise<void>;
}

type TabId = 'overview' | 'numbers' | 'calls';

const CHANNEL_LABELS: Record<TrackingSourceChannel, { fr: string; en: string; es: string }> = {
  'google-profile': { fr: 'Fiche Google (Maps)', en: 'Google Profile (Maps)', es: 'Perfil Google (Maps)' },
  website: { fr: 'Site web', en: 'Website', es: 'Sitio web' },
  'qr-flyers': { fr: 'QR & Flyers', en: 'QR & Flyers', es: 'QR y Folletos' },
  'paid-ads': { fr: 'Publicités locales', en: 'Local Paid Ads', es: 'Anuncios locales' },
  social: { fr: 'Réseaux sociaux', en: 'Social Media', es: 'Redes sociales' },
  direct: { fr: 'Appel direct', en: 'Direct Line', es: 'Línea directa' },
};

const CHANNEL_COLORS: Record<TrackingSourceChannel, string> = {
  'google-profile': 'bg-[#16B8A6]',
  website: 'bg-[#14213D] dark:bg-sky-400',
  'qr-flyers': 'bg-amber-500',
  'paid-ads': 'bg-indigo-500',
  social: 'bg-rose-500',
  direct: 'bg-slate-400',
};

const CHANNEL_BADGE_COLORS: Record<TrackingSourceChannel, string> = {
  'google-profile': 'bg-[#16B8A6]/12 text-[#0E7A6E] dark:text-[#16B8A6]',
  website: 'bg-slate-100 text-[#14213D] dark:bg-slate-800 dark:text-sky-300',
  'qr-flyers': 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
  'paid-ads': 'bg-indigo-50 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300',
  social: 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300',
  direct: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
};

function ChannelIcon({ channel, className = 'h-4 w-4' }: { channel: TrackingSourceChannel; className?: string }) {
  switch (channel) {
    case 'google-profile':
      return <MapPin className={className} />;
    case 'website':
      return <Globe className={className} />;
    case 'qr-flyers':
      return <QrCode className={className} />;
    case 'paid-ads':
      return <Megaphone className={className} />;
    case 'social':
      return <Share2 className={className} />;
    default:
      return <Phone className={className} />;
  }
}

const COPY = {
  fr: {
    title: 'Suivi des appels & attribution',
    subtitle: 'Identifiez quels canaux génèrent vos appels (Google, site web, QR, publicités), suivez les appels manqués et mesurez vos conversions.',
    addCall: 'Enregistrer un appel',
    addNumber: 'Ajouter un numéro',
    tabOverview: 'Vue d’ensemble',
    tabNumbers: 'Numéros suivis',
    tabCalls: 'Journal des appels',
    telephonyNotice: 'Les numéros opérateur réels, l’enregistrement audio et les webhooks automatiques seront branchés lors de la mise en production téléphonique. Toutes les lignes, attributions et appels enregistrés ici sont sauvegardés en direct.',
    kpiTotal: 'Appels suivis',
    kpiTotalSub: (n: number) => `${n} convertis en client/RDV`,
    kpiAnswerRate: 'Taux de réponse',
    kpiAnswerRateSub: (ans: number, missed: number) => `${ans} répondus · ${missed} manqués`,
    kpiRecovered: 'Rattrapés par SMS',
    kpiRecoveredSub: 'Sur appels manqués ou messagerie',
    kpiAvgDuration: 'Durée moyenne',
    kpiAvgDurationSub: 'Appels aboutis uniquement',
    sourceTitle: 'Attribution par canal d’origine',
    sourceSubtitle: 'Répartition des appels entrants et sortants selon le numéro composé.',
    sourceEmpty: 'Aucun appel enregistré pour le moment.',
    callsShort: 'appels',
    convertedShort: 'convertis',
    dailyTitle: 'Volume des 7 derniers jours',
    dailySubtitle: 'Évolution quotidienne des appels suivis.',
    followUpTitle: 'Rappels prioritaires',
    followUpEmpty: 'Aucun rappel en attente. Tous les appelants ont été traités.',
    openCalls: 'Voir tout le journal',
    markDone: 'Traité',
    smsSent: 'SMS envoyé',
    sendSmsFlag: 'Marquer SMS envoyé',
    numbersTitle: 'Vos numéros de suivi',
    numbersSubtitle: 'Attribuez un numéro dédié à chaque support pour mesurer exactement ce qui fonctionne.',
    noNumbers: 'Aucun numéro de suivi configuré.',
    active: 'Actif',
    paused: 'En pause',
    forwardTo: 'Renvoi vers',
    autoSmsOn: 'SMS auto actif',
    recordOn: 'Enregistrement',
    callsCount: (n: number) => `${n} appel${n > 1 ? 's' : ''}`,
    copied: 'Copié',
    copyNumber: 'Copier le numéro',
    edit: 'Modifier',
    delete: 'Supprimer',
    confirmDelete: 'Confirmer',
    cancel: 'Annuler',
    searchPlaceholder: 'Rechercher un nom, téléphone ou note...',
    allSources: 'Tous les canaux',
    allOutcomes: 'Tous les statuts',
    exportCsv: 'Exporter CSV',
    noCallsMatch: 'Aucun appel ne correspond à vos filtres.',
    outcomeAnswered: 'Répondu',
    outcomeMissed: 'Manqué',
    outcomeVoicemail: 'Messagerie',
    outcomeConverted: 'Converti',
    dirInbound: 'Entrant',
    dirOutbound: 'Sortant',
    toCustomer: 'Créer fiche client',
    customerLinked: 'Client lié',
    followUpBadge: 'À rappeler',
    numModalCreate: 'Ajouter un numéro suivi',
    numModalEdit: 'Modifier le numéro suivi',
    numLabel: 'Nom du canal / libellé *',
    numPhone: 'Numéro de suivi *',
    numForward: 'Numéro de renvoi',
    numSource: 'Source d’attribution',
    numWhisper: 'Annonce discrète (avant décroché)',
    numNotes: 'Notes internes',
    numActive: 'Numéro actif',
    numRecord: 'Prévoir l’enregistrement des appels',
    numSms: 'SMS automatique si appel manqué',
    save: 'Enregistrer',
    saving: 'Enregistrement...',
    callModalCreate: 'Enregistrer ou simuler un appel',
    callModalEdit: 'Modifier la fiche d’appel',
    callNumber: 'Numéro composé (source)',
    callCallerName: 'Nom de l’appelant',
    callCallerPhone: 'Téléphone de l’appelant *',
    callDirection: 'Direction',
    callOutcome: 'Issue de l’appel',
    callDuration: 'Durée (en secondes)',
    callSms: 'SMS de rattrapage envoyé',
    callFollowUp: 'À rappeler / suivi requis',
    callSummary: 'Résumé / notes de l’appel',
    noticeNumberSaved: 'Numéro suivi enregistré.',
    noticeNumberDeleted: 'Numéro supprimé.',
    noticeCallSaved: 'Appel enregistré et attribué.',
    noticeCallDeleted: 'Appel supprimé.',
    noticeCustomerCreated: (name: string) => `Fiche client créée pour ${name}.`,
    csvDone: 'Export CSV téléchargé.',
  },
  en: {
    title: 'Call Tracking & Attribution',
    subtitle: 'See which channels drive every phone call (Google, website, QR, ads), recover missed calls, and measure real conversions.',
    addCall: 'Log a Call',
    addNumber: 'Add Tracking Number',
    tabOverview: 'Overview',
    tabNumbers: 'Tracking Numbers',
    tabCalls: 'Call Log',
    telephonyNotice: 'Live carrier phone numbers, call recording audio, and automatic webhooks connect at telephony launch. Every number, source mapping, and call logged here saves live.',
    kpiTotal: 'Tracked Calls',
    kpiTotalSub: (n: number) => `${n} converted to customer/booking`,
    kpiAnswerRate: 'Answer Rate',
    kpiAnswerRateSub: (ans: number, missed: number) => `${ans} answered · ${missed} missed`,
    kpiRecovered: 'Recovered by SMS',
    kpiRecoveredSub: 'Out of missed or voicemail calls',
    kpiAvgDuration: 'Avg. Duration',
    kpiAvgDurationSub: 'Completed conversations only',
    sourceTitle: 'Attribution by Source Channel',
    sourceSubtitle: 'Breakdown of calls based on which tracking number rang.',
    sourceEmpty: 'No tracked calls logged yet.',
    callsShort: 'calls',
    convertedShort: 'converted',
    dailyTitle: '7-Day Call Volume',
    dailySubtitle: 'Daily trend across all active tracking lines.',
    followUpTitle: 'Priority Callbacks',
    followUpEmpty: 'No pending callbacks. Every caller has been handled.',
    openCalls: 'View full call log',
    markDone: 'Done',
    smsSent: 'SMS sent',
    sendSmsFlag: 'Mark SMS sent',
    numbersTitle: 'Your Tracking Numbers',
    numbersSubtitle: 'Assign one dedicated number per channel to know exactly what generates leads.',
    noNumbers: 'No tracking numbers configured yet.',
    active: 'Active',
    paused: 'Paused',
    forwardTo: 'Forwards to',
    autoSmsOn: 'Auto SMS on',
    recordOn: 'Recording',
    callsCount: (n: number) => `${n} call${n === 1 ? '' : 's'}`,
    copied: 'Copied',
    copyNumber: 'Copy number',
    edit: 'Edit',
    delete: 'Delete',
    confirmDelete: 'Confirm',
    cancel: 'Cancel',
    searchPlaceholder: 'Search caller name, phone, or notes...',
    allSources: 'All channels',
    allOutcomes: 'All outcomes',
    exportCsv: 'Export CSV',
    noCallsMatch: 'No calls match your current filters.',
    outcomeAnswered: 'Answered',
    outcomeMissed: 'Missed',
    outcomeVoicemail: 'Voicemail',
    outcomeConverted: 'Converted',
    dirInbound: 'Inbound',
    dirOutbound: 'Outbound',
    toCustomer: 'Create Customer',
    customerLinked: 'Customer linked',
    followUpBadge: 'Callback',
    numModalCreate: 'Add Tracking Number',
    numModalEdit: 'Edit Tracking Number',
    numLabel: 'Channel Label *',
    numPhone: 'Tracking Number *',
    numForward: 'Forwarding Number',
    numSource: 'Attribution Source',
    numWhisper: 'Whisper Prompt (before answer)',
    numNotes: 'Internal Notes',
    numActive: 'Line active',
    numRecord: 'Plan call recording',
    numSms: 'Auto SMS text-back on missed call',
    save: 'Save',
    saving: 'Saving...',
    callModalCreate: 'Log or Simulate a Call',
    callModalEdit: 'Edit Call Record',
    callNumber: 'Dialed Number (Source)',
    callCallerName: 'Caller Name',
    callCallerPhone: 'Caller Phone *',
    callDirection: 'Direction',
    callOutcome: 'Call Outcome',
    callDuration: 'Duration (seconds)',
    callSms: 'Missed-call SMS sent',
    callFollowUp: 'Needs follow-up / callback',
    callSummary: 'Call summary / notes',
    noticeNumberSaved: 'Tracking number saved.',
    noticeNumberDeleted: 'Tracking number deleted.',
    noticeCallSaved: 'Call logged and attributed.',
    noticeCallDeleted: 'Call deleted.',
    noticeCustomerCreated: (name: string) => `Customer record created for ${name}.`,
    csvDone: 'CSV export downloaded.',
  },
  es: {
    title: 'Seguimiento de llamadas y atribución',
    subtitle: 'Descubre qué canales generan tus llamadas (Google, web, QR, anuncios), recupera llamadas perdidas y mide conversiones.',
    addCall: 'Registrar llamada',
    addNumber: 'Añadir número',
    tabOverview: 'Resumen',
    tabNumbers: 'Números rastreados',
    tabCalls: 'Historial de llamadas',
    telephonyNotice: 'Los números reales de operador, grabación de audio y webhooks automáticos se conectarán al activar la telefonía. Todos los registros creados aquí se guardan en tiempo real.',
    kpiTotal: 'Llamadas rastreadas',
    kpiTotalSub: (n: number) => `${n} convertidas en cliente/cita`,
    kpiAnswerRate: 'Tasa de respuesta',
    kpiAnswerRateSub: (ans: number, missed: number) => `${ans} atendidas · ${missed} perdidas`,
    kpiRecovered: 'Recuperadas por SMS',
    kpiRecoveredSub: 'De llamadas perdidas o buzón',
    kpiAvgDuration: 'Duración media',
    kpiAvgDurationSub: 'Solo llamadas atendidas',
    sourceTitle: 'Atribución por canal de origen',
    sourceSubtitle: 'Distribución de llamadas según el número marcado.',
    sourceEmpty: 'Aún no hay llamadas registradas.',
    callsShort: 'llamadas',
    convertedShort: 'convertidas',
    dailyTitle: 'Volumen de los últimos 7 días',
    dailySubtitle: 'Tendencia diaria en tus líneas activas.',
    followUpTitle: 'Devoluciones pendientes',
    followUpEmpty: 'Sin devoluciones pendientes. Todo está al día.',
    openCalls: 'Ver todo el historial',
    markDone: 'Hecho',
    smsSent: 'SMS enviado',
    sendSmsFlag: 'Marcar SMS enviado',
    numbersTitle: 'Tus números de seguimiento',
    numbersSubtitle: 'Asigna un número único a cada canal para medir con precisión qué funciona.',
    noNumbers: 'No hay números configurados todavía.',
    active: 'Activo',
    paused: 'Pausado',
    forwardTo: 'Desvío a',
    autoSmsOn: 'SMS auto activo',
    recordOn: 'Grabación',
    callsCount: (n: number) => `${n} llamada${n === 1 ? '' : 's'}`,
    copied: 'Copiado',
    copyNumber: 'Copiar número',
    edit: 'Editar',
    delete: 'Eliminar',
    confirmDelete: 'Confirmar',
    cancel: 'Cancelar',
    searchPlaceholder: 'Buscar nombre, teléfono o nota...',
    allSources: 'Todos los canales',
    allOutcomes: 'Todos los estados',
    exportCsv: 'Exportar CSV',
    noCallsMatch: 'Ninguna llamada coincide con tus filtros.',
    outcomeAnswered: 'Atendida',
    outcomeMissed: 'Perdida',
    outcomeVoicemail: 'Buzón',
    outcomeConverted: 'Convertida',
    dirInbound: 'Entrante',
    dirOutbound: 'Saliente',
    toCustomer: 'Crear cliente',
    customerLinked: 'Cliente vinculado',
    followUpBadge: 'Devolver',
    numModalCreate: 'Añadir número de seguimiento',
    numModalEdit: 'Editar número de seguimiento',
    numLabel: 'Etiqueta del canal *',
    numPhone: 'Número de seguimiento *',
    numForward: 'Número de desvío',
    numSource: 'Canal de atribución',
    numWhisper: 'Aviso previo (antes de contestar)',
    numNotes: 'Notas internas',
    numActive: 'Línea activa',
    numRecord: 'Activar grabación de llamadas',
    numSms: 'SMS automático si se pierde',
    save: 'Guardar',
    saving: 'Guardando...',
    callModalCreate: 'Registrar o simular llamada',
    callModalEdit: 'Editar llamada',
    callNumber: 'Número marcado (origen)',
    callCallerName: 'Nombre',
    callCallerPhone: 'Teléfono *',
    callDirection: 'Dirección',
    callOutcome: 'Resultado',
    callDuration: 'Duración (segundos)',
    callSms: 'SMS de seguimiento enviado',
    callFollowUp: 'Requiere devolución',
    callSummary: 'Resumen / notas',
    noticeNumberSaved: 'Número guardado.',
    noticeNumberDeleted: 'Número eliminado.',
    noticeCallSaved: 'Llamada registrada y atribuida.',
    noticeCallDeleted: 'Llamada eliminada.',
    noticeCustomerCreated: (name: string) => `Ficha de cliente creada para ${name}.`,
    csvDone: 'Exportación CSV descargada.',
  },
};

function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

function formatShortDateTime(iso: string, lang: Lang): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
    const locale = lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'en-US';
    return d.toLocaleString(locale, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso.slice(0, 10);
  }
}

export function CallTrackingView({
  lang,
  trackingNumbers,
  trackedCalls,
  customers,
  onSaveNumber,
  onDeleteNumber,
  onSaveCall,
  onDeleteCall,
  onConvertCallerToCustomer,
}: CallTrackingViewProps) {
  const c = COPY[lang] || COPY.fr;
  const [tab, setTab] = useState<TabId>('overview');
  const [notice, setNotice] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDeleteNumberId, setConfirmDeleteNumberId] = useState<string | null>(null);
  const [confirmDeleteCallId, setConfirmDeleteCallId] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState('');
  const [sourceFilter, setSourceFilter] = useState<'all' | TrackingSourceChannel>('all');
  const [outcomeFilter, setOutcomeFilter] = useState<'all' | TrackedCallOutcome>('all');

  // Number Modal
  const [numModalOpen, setNumModalOpen] = useState(false);
  const [editingNumberId, setEditingNumberId] = useState<string | null>(null);
  const [numSaving, setNumSaving] = useState(false);
  const [numErr, setNumErr] = useState('');
  const [numForm, setNumForm] = useState({
    label: '',
    phoneNumber: '',
    forwardTo: '',
    sourceChannel: 'google-profile' as TrackingSourceChannel,
    whisperText: '',
    notes: '',
    active: true,
    recordCalls: true,
    smsAutoReply: true,
  });

  // Call Modal
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [editingCallId, setEditingCallId] = useState<string | null>(null);
  const [callSaving, setCallSaving] = useState(false);
  const [callErr, setCallErr] = useState('');
  const [callForm, setCallForm] = useState({
    trackingNumberId: '',
    sourceChannel: 'google-profile' as TrackingSourceChannel,
    callerName: '',
    callerPhone: '',
    direction: 'inbound' as TrackedCallDirection,
    outcome: 'answered' as TrackedCallOutcome,
    durationSec: '120',
    smsTextBackSent: false,
    needsFollowUp: false,
    summary: '',
  });

  const flashNotice = (text: string) => {
    setNotice(text);
    window.setTimeout(() => setNotice((prev) => (prev === text ? '' : prev)), 3500);
  };

  // Metrics & attribution
  const stats = useMemo(() => {
    const total = trackedCalls.length;
    const answered = trackedCalls.filter((x) => x.outcome === 'answered' || x.outcome === 'converted').length;
    const converted = trackedCalls.filter((x) => x.outcome === 'converted').length;
    const missedOrVm = trackedCalls.filter((x) => x.outcome === 'missed' || x.outcome === 'voicemail');
    const recoveredBySms = missedOrVm.filter((x) => x.smsTextBackSent).length;
    const answerRate = total > 0 ? Math.round((answered / total) * 100) : 0;
    const answeredDurations = trackedCalls.filter((x) => x.durationSec > 0).map((x) => x.durationSec);
    const avgSec =
      answeredDurations.length > 0
        ? Math.round(answeredDurations.reduce((a, b) => a + b, 0) / answeredDurations.length)
        : 0;

    const bySource = TRACKING_SOURCE_CHANNELS.map((ch) => {
      const list = trackedCalls.filter((x) => x.sourceChannel === ch);
      return {
        channel: ch,
        count: list.length,
        converted: list.filter((x) => x.outcome === 'converted').length,
        share: total > 0 ? Math.round((list.length / total) * 100) : 0,
      };
    })
      .filter((row) => row.count > 0)
      .sort((a, b) => b.count - a.count);

    const dayBuckets: Array<{ key: string; label: string; count: number }> = [];
    const locale = lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'en-US';
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString(locale, { weekday: 'short' }).slice(0, 3);
      const count = trackedCalls.filter((call) => call.calledAtIso.slice(0, 10) === key).length;
      dayBuckets.push({ key, label, count });
    }
    const maxDay = Math.max(1, ...dayBuckets.map((b) => b.count));

    const pendingFollowUps = trackedCalls.filter((x) => x.needsFollowUp);

    return {
      total,
      answered,
      converted,
      missedCount: missedOrVm.length,
      recoveredBySms,
      answerRate,
      avgSec,
      bySource,
      dayBuckets,
      maxDay,
      pendingFollowUps,
    };
  }, [trackedCalls, lang]);

  const callCountByNumber = useMemo(() => {
    const map: Record<string, number> = {};
    for (const call of trackedCalls) {
      if (call.trackingNumberId) {
        map[call.trackingNumberId] = (map[call.trackingNumberId] || 0) + 1;
      }
    }
    return map;
  }, [trackedCalls]);

  const filteredCalls = useMemo(() => {
    const q = search.trim().toLowerCase();
    return trackedCalls.filter((call) => {
      if (sourceFilter !== 'all' && call.sourceChannel !== sourceFilter) return false;
      if (outcomeFilter !== 'all' && call.outcome !== outcomeFilter) return false;
      if (!q) return true;
      return (
        call.callerName.toLowerCase().includes(q) ||
        call.callerPhone.toLowerCase().includes(q) ||
        call.summary.toLowerCase().includes(q) ||
        call.trackingNumberLabel.toLowerCase().includes(q)
      );
    });
  }, [trackedCalls, search, sourceFilter, outcomeFilter]);

  const outcomeLabel = (o: TrackedCallOutcome) => {
    if (o === 'answered') return c.outcomeAnswered;
    if (o === 'missed') return c.outcomeMissed;
    if (o === 'voicemail') return c.outcomeVoicemail;
    return c.outcomeConverted;
  };

  const outcomeTone = (o: TrackedCallOutcome) => {
    if (o === 'converted') return 'bg-[#16B8A6]/15 text-[#0E7A6E] dark:text-[#16B8A6]';
    if (o === 'answered') return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300';
    if (o === 'voicemail') return 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300';
    return 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300';
  };

  const handleCopyNumber = async (num: CrmTrackingNumber) => {
    try {
      await navigator.clipboard.writeText(num.phoneNumber);
      setCopiedId(num.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === num.id ? null : prev)), 2000);
    } catch {
      // Clipboard may be blocked in restricted iframes
    }
  };

  const openAddNumber = () => {
    setEditingNumberId(null);
    setNumErr('');
    setNumForm({
      label: '',
      phoneNumber: '',
      forwardTo: trackingNumbers[0]?.forwardTo || '',
      sourceChannel: 'google-profile',
      whisperText: '',
      notes: '',
      active: true,
      recordCalls: true,
      smsAutoReply: true,
    });
    setNumModalOpen(true);
  };

  const openEditNumber = (num: CrmTrackingNumber) => {
    setEditingNumberId(num.id);
    setNumErr('');
    setNumForm({
      label: num.label,
      phoneNumber: num.phoneNumber,
      forwardTo: num.forwardTo,
      sourceChannel: num.sourceChannel,
      whisperText: num.whisperText,
      notes: num.notes,
      active: num.active,
      recordCalls: num.recordCalls,
      smsAutoReply: num.smsAutoReply,
    });
    setNumModalOpen(true);
  };

  const handleSubmitNumber = async (e: FormEvent) => {
    e.preventDefault();
    setNumErr('');
    if (!numForm.label.trim() || numForm.phoneNumber.trim().length < 3) {
      setNumErr(c.numLabel);
      return;
    }
    setNumSaving(true);
    try {
      await onSaveNumber(
        {
          label: numForm.label.trim(),
          phoneNumber: numForm.phoneNumber.trim(),
          forwardTo: numForm.forwardTo.trim(),
          sourceChannel: numForm.sourceChannel,
          active: numForm.active,
          whisperText: numForm.whisperText.trim(),
          recordCalls: numForm.recordCalls,
          smsAutoReply: numForm.smsAutoReply,
          notes: numForm.notes.trim(),
        },
        editingNumberId || undefined,
      );
      setNumModalOpen(false);
      flashNotice(c.noticeNumberSaved);
    } catch (err) {
      setNumErr(err instanceof Error ? err.message : 'Error');
    } finally {
      setNumSaving(false);
    }
  };

  const toggleNumberActive = async (num: CrmTrackingNumber) => {
    await onSaveNumber(
      {
        label: num.label,
        phoneNumber: num.phoneNumber,
        forwardTo: num.forwardTo,
        sourceChannel: num.sourceChannel,
        active: !num.active,
        whisperText: num.whisperText,
        recordCalls: num.recordCalls,
        smsAutoReply: num.smsAutoReply,
        notes: num.notes,
      },
      num.id,
    );
  };

  const openAddCall = () => {
    const first = trackingNumbers.find((n) => n.active) || trackingNumbers[0];
    setEditingCallId(null);
    setCallErr('');
    setCallForm({
      trackingNumberId: first?.id || '',
      sourceChannel: first?.sourceChannel || 'google-profile',
      callerName: '',
      callerPhone: '',
      direction: 'inbound',
      outcome: 'answered',
      durationSec: '135',
      smsTextBackSent: false,
      needsFollowUp: false,
      summary: '',
    });
    setCallModalOpen(true);
  };

  const openEditCall = (call: CrmTrackedCall) => {
    setEditingCallId(call.id);
    setCallErr('');
    setCallForm({
      trackingNumberId: call.trackingNumberId,
      sourceChannel: call.sourceChannel,
      callerName: call.callerName,
      callerPhone: call.callerPhone,
      direction: call.direction,
      outcome: call.outcome,
      durationSec: String(call.durationSec),
      smsTextBackSent: call.smsTextBackSent,
      needsFollowUp: call.needsFollowUp,
      summary: call.summary,
    });
    setCallModalOpen(true);
  };

  const handleSubmitCall = async (e: FormEvent) => {
    e.preventDefault();
    setCallErr('');
    if (callForm.callerPhone.trim().length < 3) {
      setCallErr(c.callCallerPhone);
      return;
    }
    const matchedNum = trackingNumbers.find((n) => n.id === callForm.trackingNumberId);
    const existing = editingCallId ? trackedCalls.find((x) => x.id === editingCallId) : null;
    setCallSaving(true);
    try {
      await onSaveCall(
        {
          trackingNumberId: matchedNum?.id || callForm.trackingNumberId,
          trackingNumberLabel: matchedNum?.label || CHANNEL_LABELS[callForm.sourceChannel][lang],
          sourceChannel: matchedNum?.sourceChannel || callForm.sourceChannel,
          callerName: callForm.callerName.trim(),
          callerPhone: callForm.callerPhone.trim(),
          direction: callForm.direction,
          outcome: callForm.outcome,
          durationSec: Math.max(0, Math.round(Number(callForm.durationSec) || 0)),
          smsTextBackSent: callForm.smsTextBackSent,
          needsFollowUp: callForm.needsFollowUp,
          summary: callForm.summary.trim(),
          ...(existing?.customerId ? { customerId: existing.customerId } : {}),
          calledAtIso: existing?.calledAtIso || new Date().toISOString(),
        },
        editingCallId || undefined,
      );
      setCallModalOpen(false);
      flashNotice(c.noticeCallSaved);
    } catch (err) {
      setCallErr(err instanceof Error ? err.message : 'Error');
    } finally {
      setCallSaving(false);
    }
  };

  const patchCallFlag = async (call: CrmTrackedCall, patch: Partial<Pick<CrmTrackedCall, 'needsFollowUp' | 'smsTextBackSent'>>) => {
    await onSaveCall(
      {
        trackingNumberId: call.trackingNumberId,
        trackingNumberLabel: call.trackingNumberLabel,
        sourceChannel: call.sourceChannel,
        callerName: call.callerName,
        callerPhone: call.callerPhone,
        direction: call.direction,
        outcome: call.outcome,
        durationSec: call.durationSec,
        smsTextBackSent: patch.smsTextBackSent ?? call.smsTextBackSent,
        needsFollowUp: patch.needsFollowUp ?? call.needsFollowUp,
        summary: call.summary,
        ...(call.customerId ? { customerId: call.customerId } : {}),
        calledAtIso: call.calledAtIso,
      },
      call.id,
    );
  };

  const handleExportCsv = () => {
    const header = ['Date', 'Source', 'Tracking Number', 'Caller Name', 'Caller Phone', 'Direction', 'Outcome', 'Duration (s)', 'SMS Sent', 'Follow Up', 'Summary'];
    const escape = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const rows = filteredCalls.map((call) => [
      call.calledAtIso,
      CHANNEL_LABELS[call.sourceChannel][lang],
      call.trackingNumberLabel,
      call.callerName,
      call.callerPhone,
      call.direction,
      call.outcome,
      String(call.durationSec),
      call.smsTextBackSent ? 'yes' : 'no',
      call.needsFollowUp ? 'yes' : 'no',
      call.summary,
    ]);
    const csv = [header, ...rows].map((r) => r.map(escape).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `call-tracking-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    flashNotice(c.csvDone);
  };

  const isLinkedCustomer = (call: CrmTrackedCall) => {
    if (call.customerId) return true;
    const digits = call.callerPhone.replace(/\D+/g, '');
    if (digits.length < 7) return false;
    return customers.some((cust) => {
      const cDigits = cust.phone.replace(/\D+/g, '');
      return cDigits.length >= 7 && (cDigits === digits || cDigits.endsWith(digits.slice(-7)));
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E7A6E] dark:text-[#16B8A6]">
            <PhoneCall className="h-4 w-4" />
            <span>{c.title}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D] dark:text-white tracking-tight">
            {c.title}
          </h2>
          <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
            {c.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={openAddNumber}
            className="inline-flex items-center gap-2 rounded-xl border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-4 py-2.5 text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] transition-colors whitespace-nowrap"
          >
            <Plus className="h-4 w-4 text-[#16B8A6]" />
            <span>{c.addNumber}</span>
          </button>
          <button
            type="button"
            onClick={openAddCall}
            className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-5 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap"
          >
            <PhoneIncoming className="h-4 w-4" />
            <span>{c.addCall}</span>
          </button>
        </div>
      </div>

      {/* Inline Notice */}
      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 dark:border-emerald-900/60 dark:bg-emerald-950/40 px-4 py-3 flex items-center justify-between gap-2 text-sm font-medium text-emerald-800 dark:text-emerald-200">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{notice}</span>
          </span>
          <button type="button" onClick={() => setNotice('')} className="opacity-70 hover:opacity-100">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Subtle Telephony Transparency Note */}
      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50 px-4 py-3 flex items-start gap-2.5 text-xs text-[#475569] dark:text-slate-300">
        <Info className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
        <p className="leading-relaxed">{c.telephonyNotice}</p>
      </div>

      {/* Crisp Tabs */}
      <div className="inline-flex flex-wrap rounded-xl bg-[#EEF2F6] dark:bg-slate-800/80 p-1 gap-1">
        {([
          { id: 'overview', label: c.tabOverview, icon: TrendingUp },
          { id: 'numbers', label: `${c.tabNumbers} (${trackingNumbers.length})`, icon: Phone },
          { id: 'calls', label: `${c.tabCalls} (${trackedCalls.length})`, icon: PhoneCall },
        ] as const).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                active
                  ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm'
                  : 'text-[#64748B] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* ── TAB 1: OVERVIEW & ATTRIBUTION ──────────────────────────────────── */}
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiStat
              label={c.kpiTotal}
              value={String(stats.total)}
              sub={c.kpiTotalSub(stats.converted)}
            />
            <KpiStat
              label={c.kpiAnswerRate}
              value={`${stats.answerRate}%`}
              sub={c.kpiAnswerRateSub(stats.answered, stats.missedCount)}
            />
            <KpiStat
              label={c.kpiRecovered}
              value={String(stats.recoveredBySms)}
              sub={c.kpiRecoveredSub}
            />
            <KpiStat
              label={c.kpiAvgDuration}
              value={formatDuration(stats.avgSec)}
              sub={c.kpiAvgDurationSub}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
            {/* Attribution by Source Channel */}
            <div className="lg:col-span-3 rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-5">
              <div>
                <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.sourceTitle}
                </h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                  {c.sourceSubtitle}
                </p>
              </div>

              {stats.bySource.length === 0 ? (
                <p className="text-sm text-[#64748B] dark:text-slate-400 py-8 text-center">
                  {c.sourceEmpty}
                </p>
              ) : (
                <div className="space-y-4">
                  {stats.bySource.map((row) => (
                    <div key={row.channel} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="inline-flex items-center gap-2 font-semibold text-[#14213D] dark:text-slate-100">
                          <ChannelIcon channel={row.channel} className="h-4 w-4 text-[#16B8A6]" />
                          <span>{CHANNEL_LABELS[row.channel][lang]}</span>
                        </span>
                        <span className="text-xs text-[#64748B] dark:text-slate-400 tabular-nums whitespace-nowrap">
                          <strong className="text-[#14213D] dark:text-white">{row.count}</strong> {c.callsShort} ({row.share}%) · {row.converted} {c.convertedShort}
                        </span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-[#EEF2F6] dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${CHANNEL_COLORS[row.channel]}`}
                          style={{ width: `${Math.max(6, row.share)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 7-Day Call Trend */}
            <div className="lg:col-span-2 rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.dailyTitle}
                </h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                  {c.dailySubtitle}
                </p>
              </div>

              <div className="grid grid-cols-7 gap-2 items-end h-40 pt-4">
                {stats.dayBuckets.map((day) => {
                  const pct = day.count > 0 ? Math.max(16, Math.round((day.count / stats.maxDay) * 100)) : 6;
                  return (
                    <div key={day.key} className="flex flex-col items-center justify-end h-full gap-1.5">
                      <span className="text-[11px] font-bold text-[#14213D] dark:text-slate-200 tabular-nums">
                        {day.count > 0 ? day.count : ''}
                      </span>
                      <div className="w-full flex-1 flex items-end">
                        <div
                          className={`w-full rounded-t-lg transition-all ${
                            day.count > 0 ? 'bg-[#16B8A6]' : 'bg-[#EEF2F6] dark:bg-slate-800'
                          }`}
                          style={{ height: `${pct}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-400 capitalize">
                        {day.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Priority Callbacks */}
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2">
                <Flag className="h-4 w-4 text-amber-500" />
                <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                  {c.followUpTitle} ({stats.pendingFollowUps.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setTab('calls')}
                className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline"
              >
                {c.openCalls}
              </button>
            </div>

            {stats.pendingFollowUps.length === 0 ? (
              <p className="text-sm text-[#64748B] dark:text-slate-400 py-3">{c.followUpEmpty}</p>
            ) : (
              <div className="divide-y divide-[#EEF2F6] dark:divide-slate-800">
                {stats.pendingFollowUps.slice(0, 5).map((call) => (
                  <div key={call.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-sm font-bold text-[#14213D] dark:text-white flex flex-wrap items-center gap-2">
                        <span>{call.callerName || call.callerPhone}</span>
                        <span className="text-xs font-medium text-[#64748B] dark:text-slate-400 tabular-nums">
                          {call.callerPhone}
                        </span>
                        <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${CHANNEL_BADGE_COLORS[call.sourceChannel]}`}>
                          {CHANNEL_LABELS[call.sourceChannel][lang]}
                        </span>
                      </p>
                      <p className="text-xs text-[#475569] dark:text-slate-300 truncate max-w-2xl">
                        {call.summary || outcomeLabel(call.outcome)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {!call.smsTextBackSent && (
                        <button
                          type="button"
                          onClick={() => void patchCallFlag(call, { smsTextBackSent: true })}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                        >
                          <MessageSquare className="h-3.5 w-3.5 text-[#16B8A6]" />
                          <span>{c.sendSmsFlag}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => void patchCallFlag(call, { needsFollowUp: false })}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-3 py-1.5 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8]"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>{c.markDone}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── TAB 2: TRACKING NUMBERS ────────────────────────────────────────── */}
      {tab === 'numbers' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                {c.numbersTitle}
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400">{c.numbersSubtitle}</p>
            </div>
          </div>

          {trackingNumbers.length === 0 ? (
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-8 text-center text-sm text-[#64748B] dark:text-slate-400">
              {c.noNumbers}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {trackingNumbers.map((num) => {
                const count = callCountByNumber[num.id] || 0;
                return (
                  <div
                    key={num.id}
                    className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1 min-w-0">
                          <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold ${CHANNEL_BADGE_COLORS[num.sourceChannel]}`}>
                            <ChannelIcon channel={num.sourceChannel} className="h-3 w-3" />
                            <span>{CHANNEL_LABELS[num.sourceChannel][lang]}</span>
                          </span>
                          <h4 className="font-display text-lg font-bold text-[#14213D] dark:text-white truncate">
                            {num.label}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => void toggleNumberActive(num)}
                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors shrink-0 ${
                            num.active
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                              : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                          }`}
                        >
                          {num.active ? c.active : c.paused}
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-xl bg-[#F8FAFC] dark:bg-slate-900/60 border border-[#E5EAF1] dark:border-slate-800 px-3.5 py-2.5">
                        <span className="font-mono-data text-base font-bold text-[#14213D] dark:text-white tabular-nums">
                          {num.phoneNumber}
                        </span>
                        <button
                          type="button"
                          onClick={() => void handleCopyNumber(num)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline shrink-0"
                          title={c.copyNumber}
                        >
                          {copiedId === num.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                          <span>{copiedId === num.id ? c.copied : c.copyNumber}</span>
                        </button>
                      </div>

                      <div className="text-xs text-[#475569] dark:text-slate-300 space-y-1">
                        {num.forwardTo && (
                          <p>
                            <span className="text-[#64748B] dark:text-slate-400">{c.forwardTo}:</span>{' '}
                            <span className="font-semibold tabular-nums">{num.forwardTo}</span>
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <span className="font-semibold text-[#14213D] dark:text-white tabular-nums">
                            {c.callsCount(count)}
                          </span>
                          {num.smsAutoReply && (
                            <span className="text-[#0E7A6E] dark:text-[#16B8A6]">{c.autoSmsOn}</span>
                          )}
                          {num.recordCalls && (
                            <span className="text-[#64748B] dark:text-slate-400">{c.recordOn}</span>
                          )}
                        </div>
                        {num.notes && (
                          <p className="text-[#64748B] dark:text-slate-400 pt-1">{num.notes}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#EEF2F6] dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => openEditNumber(num)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>{c.edit}</span>
                      </button>
                      {confirmDeleteNumberId === num.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={async () => {
                              await onDeleteNumber(num.id);
                              setConfirmDeleteNumberId(null);
                              flashNotice(c.noticeNumberDeleted);
                            }}
                            className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                          >
                            {c.confirmDelete}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteNumberId(null)}
                            className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#475569] dark:text-slate-300"
                          >
                            {c.cancel}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteNumberId(num.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:border-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{c.delete}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── TAB 3: CALL LOG ────────────────────────────────────────────────── */}
      {tab === 'calls' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="h-4 w-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={c.searchPlaceholder}
                className={`${crmInputClass} pl-9`}
              />
            </div>
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value as 'all' | TrackingSourceChannel)}
              className={`${crmInputClass} sm:w-52`}
            >
              <option value="all">{c.allSources}</option>
              {TRACKING_SOURCE_CHANNELS.map((ch) => (
                <option key={ch} value={ch}>
                  {CHANNEL_LABELS[ch][lang]}
                </option>
              ))}
            </select>
            <select
              value={outcomeFilter}
              onChange={(e) => setOutcomeFilter(e.target.value as 'all' | TrackedCallOutcome)}
              className={`${crmInputClass} sm:w-44`}
            >
              <option value="all">{c.allOutcomes}</option>
              {TRACKED_CALL_OUTCOMES.map((o) => (
                <option key={o} value={o}>
                  {outcomeLabel(o)}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-4 py-2 text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] whitespace-nowrap"
            >
              <Download className="h-4 w-4 text-[#16B8A6]" />
              <span>{c.exportCsv}</span>
            </button>
          </div>

          {filteredCalls.length === 0 ? (
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-8 text-center text-sm text-[#64748B] dark:text-slate-400">
              {c.noCallsMatch}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] divide-y divide-[#EEF2F6] dark:divide-slate-800 overflow-hidden">
              {filteredCalls.map((call) => {
                const linked = isLinkedCustomer(call);
                return (
                  <div key={call.id} className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${
                          call.outcome === 'missed'
                            ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300'
                            : call.outcome === 'voicemail'
                              ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                              : call.direction === 'outbound'
                                ? 'bg-slate-100 text-[#14213D] dark:bg-slate-800 dark:text-sky-300'
                                : 'bg-[#16B8A6]/12 text-[#0E7A6E] dark:text-[#16B8A6]'
                        }`}
                      >
                        {call.outcome === 'missed' ? (
                          <PhoneMissed className="h-5 w-5" />
                        ) : call.outcome === 'voicemail' ? (
                          <Voicemail className="h-5 w-5" />
                        ) : call.direction === 'outbound' ? (
                          <PhoneOutgoing className="h-5 w-5" />
                        ) : (
                          <PhoneIncoming className="h-5 w-5" />
                        )}
                      </span>

                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-sm font-bold text-[#14213D] dark:text-white">
                            {call.callerName || call.callerPhone}
                          </span>
                          <span className="text-xs font-medium text-[#64748B] dark:text-slate-400 tabular-nums">
                            {call.callerPhone}
                          </span>
                          <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${outcomeTone(call.outcome)}`}>
                            {outcomeLabel(call.outcome)}
                          </span>
                          <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${CHANNEL_BADGE_COLORS[call.sourceChannel]}`}>
                            <ChannelIcon channel={call.sourceChannel} className="h-3 w-3" />
                            <span>{CHANNEL_LABELS[call.sourceChannel][lang]}</span>
                          </span>
                          {call.smsTextBackSent && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0E7A6E] dark:text-[#16B8A6]">
                              <MessageSquare className="h-3 w-3" />
                              <span>{c.smsSent}</span>
                            </span>
                          )}
                          {call.needsFollowUp && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                              <Flag className="h-3 w-3" />
                              <span>{c.followUpBadge}</span>
                            </span>
                          )}
                        </div>

                        {call.summary && (
                          <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed max-w-2xl">
                            {call.summary}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#64748B] dark:text-slate-400 tabular-nums">
                          <span>{formatShortDateTime(call.calledAtIso, lang)}</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{formatDuration(call.durationSec)}</span>
                          </span>
                          <span>{call.direction === 'outbound' ? c.dirOutbound : c.dirInbound}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0 lg:justify-end">
                      {!linked ? (
                        <button
                          type="button"
                          onClick={async () => {
                            await onConvertCallerToCustomer(call);
                            flashNotice(c.noticeCustomerCreated(call.callerName || call.callerPhone));
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#16B8A6]/40 bg-[#16B8A6]/10 px-3 py-1.5 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:bg-[#16B8A6]/20"
                        >
                          <UserPlus className="h-3.5 w-3.5" />
                          <span>{c.toCustomer}</span>
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 px-2">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{c.customerLinked}</span>
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => openEditCall(call)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D8E1EC] dark:border-slate-700 text-[#475569] dark:text-slate-300 hover:border-[#16B8A6]"
                        aria-label={c.edit}
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>

                      {confirmDeleteCallId === call.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={async () => {
                              await onDeleteCall(call.id);
                              setConfirmDeleteCallId(null);
                              flashNotice(c.noticeCallDeleted);
                            }}
                            className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white"
                          >
                            {c.confirmDelete}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCallId(null)}
                            className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2 py-1.5 text-xs text-[#475569] dark:text-slate-300"
                          >
                            {c.cancel}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteCallId(call.id)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D8E1EC] dark:border-slate-700 text-rose-600 dark:text-rose-400 hover:border-rose-400"
                          aria-label={c.delete}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── MODAL: TRACKING NUMBER ─────────────────────────────────────────── */}
      <CrmModal
        open={numModalOpen}
        title={editingNumberId ? c.numModalEdit : c.numModalCreate}
        onClose={() => setNumModalOpen(false)}
      >
        <form onSubmit={handleSubmitNumber} className="space-y-4">
          {numErr && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 dark:border-rose-900/60 dark:bg-rose-950/40 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-200">
              {numErr}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{c.numLabel}</label>
              <input
                required
                value={numForm.label}
                onChange={(e) => setNumForm({ ...numForm, label: e.target.value })}
                placeholder="ex. Fiche Google (Maps)"
                className={crmInputClass}
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.numPhone}</label>
              <input
                required
                type="tel"
                value={numForm.phoneNumber}
                onChange={(e) => setNumForm({ ...numForm, phoneNumber: e.target.value })}
                placeholder="+33 1 84 60 12 09"
                className={`${crmInputClass} tabular-nums`}
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.numForward}</label>
              <input
                type="tel"
                value={numForm.forwardTo}
                onChange={(e) => setNumForm({ ...numForm, forwardTo: e.target.value })}
                placeholder="+33 6 42 18 90 11"
                className={`${crmInputClass} tabular-nums`}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{c.numSource}</label>
              <select
                value={numForm.sourceChannel}
                onChange={(e) => setNumForm({ ...numForm, sourceChannel: e.target.value as TrackingSourceChannel })}
                className={crmInputClass}
              >
                {TRACKING_SOURCE_CHANNELS.map((ch) => (
                  <option key={ch} value={ch}>
                    {CHANNEL_LABELS[ch][lang]}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{c.numWhisper}</label>
              <input
                value={numForm.whisperText}
                onChange={(e) => setNumForm({ ...numForm, whisperText: e.target.value })}
                placeholder="Appel provenant de votre fiche Google."
                className={crmInputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{c.numNotes}</label>
              <textarea
                rows={2}
                value={numForm.notes}
                onChange={(e) => setNumForm({ ...numForm, notes: e.target.value })}
                className={crmInputClass}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs font-medium text-[#334155] dark:text-slate-300">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={numForm.active}
                onChange={(e) => setNumForm({ ...numForm, active: e.target.checked })}
                className="rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
              />
              <span>{c.numActive}</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={numForm.smsAutoReply}
                onChange={(e) => setNumForm({ ...numForm, smsAutoReply: e.target.checked })}
                className="rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
              />
              <span>{c.numSms}</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={numForm.recordCalls}
                onChange={(e) => setNumForm({ ...numForm, recordCalls: e.target.checked })}
                className="rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
              />
              <span>{c.numRecord}</span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setNumModalOpen(false)}
              className="rounded-xl border border-[#D8E1EC] dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-[#475569] dark:text-slate-300"
            >
              {c.cancel}
            </button>
            <button
              type="submit"
              disabled={numSaving}
              className="rounded-xl bg-[#16B8A6] px-6 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] disabled:opacity-50"
            >
              {numSaving ? c.saving : c.save}
            </button>
          </div>
        </form>
      </CrmModal>

      {/* ── MODAL: LOG / SIMULATE CALL ─────────────────────────────────────── */}
      <CrmModal
        open={callModalOpen}
        title={editingCallId ? c.callModalEdit : c.callModalCreate}
        onClose={() => setCallModalOpen(false)}
      >
        <form onSubmit={handleSubmitCall} className="space-y-4">
          {callErr && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 dark:border-rose-900/60 dark:bg-rose-950/40 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-200">
              {callErr}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{c.callNumber}</label>
              <select
                value={callForm.trackingNumberId}
                onChange={(e) => {
                  const found = trackingNumbers.find((n) => n.id === e.target.value);
                  setCallForm({
                    ...callForm,
                    trackingNumberId: e.target.value,
                    sourceChannel: found?.sourceChannel || callForm.sourceChannel,
                  });
                }}
                className={crmInputClass}
              >
                {trackingNumbers.length === 0 && (
                  <option value="">{CHANNEL_LABELS.direct[lang]}</option>
                )}
                {trackingNumbers.map((num) => (
                  <option key={num.id} value={num.id}>
                    {num.label} — {num.phoneNumber} ({CHANNEL_LABELS[num.sourceChannel][lang]})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={crmLabelClass}>{c.callCallerName}</label>
              <input
                value={callForm.callerName}
                onChange={(e) => setCallForm({ ...callForm, callerName: e.target.value })}
                placeholder="ex. Claire Moreau"
                className={crmInputClass}
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.callCallerPhone}</label>
              <input
                required
                type="tel"
                value={callForm.callerPhone}
                onChange={(e) => setCallForm({ ...callForm, callerPhone: e.target.value })}
                placeholder="+33 6 71 23 45 67"
                className={`${crmInputClass} tabular-nums`}
              />
            </div>

            <div>
              <label className={crmLabelClass}>{c.callDirection}</label>
              <select
                value={callForm.direction}
                onChange={(e) => setCallForm({ ...callForm, direction: e.target.value as TrackedCallDirection })}
                className={crmInputClass}
              >
                <option value="inbound">{c.dirInbound}</option>
                <option value="outbound">{c.dirOutbound}</option>
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>{c.callOutcome}</label>
              <select
                value={callForm.outcome}
                onChange={(e) => {
                  const next = e.target.value as TrackedCallOutcome;
                  setCallForm({
                    ...callForm,
                    outcome: next,
                    durationSec: next === 'missed' ? '0' : callForm.durationSec === '0' ? '120' : callForm.durationSec,
                    needsFollowUp: next === 'missed' || next === 'voicemail' ? true : callForm.needsFollowUp,
                  });
                }}
                className={crmInputClass}
              >
                {TRACKED_CALL_OUTCOMES.map((o) => (
                  <option key={o} value={o}>
                    {outcomeLabel(o)}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{c.callDuration}</label>
              <input
                type="number"
                min="0"
                max="14400"
                value={callForm.durationSec}
                onChange={(e) => setCallForm({ ...callForm, durationSec: e.target.value })}
                className={`${crmInputClass} tabular-nums`}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{c.callSummary}</label>
              <textarea
                rows={3}
                value={callForm.summary}
                onChange={(e) => setCallForm({ ...callForm, summary: e.target.value })}
                className={crmInputClass}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs font-medium text-[#334155] dark:text-slate-300">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={callForm.smsTextBackSent}
                onChange={(e) => setCallForm({ ...callForm, smsTextBackSent: e.target.checked })}
                className="rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
              />
              <span>{c.callSms}</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={callForm.needsFollowUp}
                onChange={(e) => setCallForm({ ...callForm, needsFollowUp: e.target.checked })}
                className="rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
              />
              <span>{c.callFollowUp}</span>
            </label>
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
              {callSaving ? c.saving : c.save}
            </button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}
