import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import {
  PhoneIncoming,
  PhoneOutgoing,
  Phone,
  Plus,
  Search,
  Copy,
  Check,
  Download,
  Edit3,
  Trash2,
  UserPlus,
  ShieldCheck,
  ShieldAlert,
  Play,
  Pause,
  CheckCircle2,
  Clock,
  FileText,
  Info,
  Mic,
  MicOff,
  Tag,
  ListChecks,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmCallRecording,
  type CrmCustomer,
  type CallRecordingSentiment,
  type TrackedCallDirection,
  type TrackingSourceChannel,
  CALL_RECORDING_LIMITS,
  CALL_RECORDING_SENTIMENTS,
  TRACKING_SOURCE_CHANNELS,
} from '../../types/crm';
import { CrmModal, KpiStat, crmInputClass, crmLabelClass, exportCsv } from './CrmShared';

interface CallRecordingsViewProps {
  lang: Lang;
  recordings: CrmCallRecording[];
  customers: CrmCustomer[];
  onSaveRecording: (
    input: Omit<CrmCallRecording, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmCallRecording>;
  onDeleteRecording: (id: string) => Promise<void>;
  onConvertCallerToCustomer: (recording: CrmCallRecording) => Promise<void>;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: { results: ArrayLike<{ 0: { transcript: string }; isFinal?: boolean }> }) => void) | null;
  onerror: ((ev: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechCtor;
    webkitSpeechRecognition?: SpeechCtor;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

const CHANNEL_LABELS: Record<TrackingSourceChannel, { fr: string; en: string; es: string }> = {
  'google-profile': { fr: 'Fiche Google', en: 'Google Profile', es: 'Perfil Google' },
  website: { fr: 'Site web', en: 'Website', es: 'Sitio web' },
  'qr-flyers': { fr: 'QR & Flyers', en: 'QR & Flyers', es: 'QR y folletos' },
  'paid-ads': { fr: 'Publicités', en: 'Paid Ads', es: 'Anuncios' },
  social: { fr: 'Réseaux sociaux', en: 'Social', es: 'Redes sociales' },
  direct: { fr: 'Ligne directe', en: 'Direct line', es: 'Línea directa' },
};

const SENTIMENT_META: Record<
  CallRecordingSentiment,
  { fr: string; en: string; es: string; badge: string }
> = {
  positive: {
    fr: 'Positif',
    en: 'Positive',
    es: 'Positivo',
    badge: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300',
  },
  neutral: {
    fr: 'Neutre',
    en: 'Neutral',
    es: 'Neutral',
    badge: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  },
  urgent: {
    fr: 'Urgent',
    en: 'Urgent',
    es: 'Urgente',
    badge: 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
  },
  issue: {
    fr: 'À surveiller',
    en: 'Needs care',
    es: 'Atención',
    badge: 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300',
  },
};

const WAVE_BARS = [
  24, 48, 36, 72, 58, 32, 84, 62, 40, 76, 92, 46, 28, 66, 80, 52, 34, 70, 88, 44,
  30, 60, 74, 38, 56, 86, 42, 64, 50, 36, 78, 48, 32, 68, 54, 40,
];

const COPY = {
  fr: {
    title: 'Enregistrement & Transcription',
    subtitle: 'Retrouvez le résumé, les points d’action et le texte complet de chaque appel pour ne plus jamais perdre une demande.',
    exportCsv: 'Exporter CSV',
    newBtn: 'Nouvelle transcription',
    telephonyNotice: 'L’enregistrement audio opérateur et la transcription automatique se connecteront lors du branchement de votre ligne téléphonique. Vos transcriptions, consentements, résumés et actions sont déjà sauvegardés en direct.',
    kpiTotal: 'Appels transcrits',
    kpiTotalSub: (n: number) => `${n} déjà relus`,
    kpiConsent: 'Consentements confirmés',
    kpiConsentSub: (pct: number) => `${pct}% conformes`,
    kpiPending: 'À relire / prioritaires',
    kpiPendingSub: (u: number) => `${u} urgents ou sensibles`,
    kpiDuration: 'Temps d’écoute total',
    kpiDurationSub: (avg: string) => `Moy. ${avg} / appel`,
    searchPlaceholder: 'Rechercher un nom, numéro, mot-clé ou tag...',
    allSentiments: 'Tous les tons',
    filterAll: 'Tous',
    filterUnreviewed: 'À relire',
    filterReviewed: 'Relus',
    emptyList: 'Aucune transcription ne correspond à votre recherche.',
    selectHint: 'Sélectionnez un appel à gauche pour lire son résumé et sa transcription.',
    inbound: 'Entrant',
    outbound: 'Sortant',
    consentOk: 'Accord enregistré',
    consentMissing: 'Accord à vérifier',
    reviewed: 'Relu',
    unreviewed: 'À relire',
    markReviewed: 'Marquer relu',
    markUnreviewed: 'Remettre à relire',
    linkedCustomer: 'Fiche client liée',
    createCustomer: 'Créer fiche client',
    playerCaption: 'Aperçu de lecture synchronisée avec la transcription (l’audio réel sera branché à la ligne).',
    summaryTitle: 'Résumé de l’appel',
    actionsTitle: 'Points d’action',
    noActions: 'Aucun point d’action renseigné.',
    transcriptTitle: 'Transcription complète',
    noTranscript: 'Aucune transcription saisie pour cet appel.',
    copyTranscript: 'Copier le texte',
    copied: 'Copié',
    downloadTxt: 'Télécharger .txt',
    edit: 'Modifier',
    delete: 'Supprimer',
    confirmDelete: 'Confirmer ?',
    cancel: 'Annuler',
    modalNew: 'Nouvelle transcription d’appel',
    modalEdit: 'Modifier la transcription',
    modalSub: 'Consignez un appel, son accord client, son résumé et les suites à donner.',
    fCallerName: 'Nom de l’appelant',
    fPhone: 'Numéro de téléphone *',
    fDirection: 'Sens de l’appel',
    fChannel: 'Canal d’origine',
    fDuration: 'Durée (secondes)',
    fSentiment: 'Tonalité / priorité',
    fConsent: 'Accord client pour l’enregistrement / la transcription confirmé',
    fReviewed: 'Appel déjà relu et traité',
    fSummary: 'Résumé rapide',
    fTranscript: 'Transcription (une ligne par prise de parole : « Équipe : … » / « Client : … »)',
    fActions: 'Points d’action (un par ligne, max 8)',
    fTags: 'Tags (séparés par des virgules, max 6)',
    dictateStart: 'Dictée vocale',
    dictateStop: 'Arrêter la dictée',
    dictateError: 'Micro indisponible ou accès refusé dans ce navigateur.',
    saving: 'Enregistrement...',
    save: 'Enregistrer',
    errPhone: 'Veuillez saisir un numéro de téléphone valide.',
    converting: 'Création...',
    teamSpeaker: 'Équipe',
    clientSpeaker: 'Client',
    turnsCount: (n: number) => `${n} échanges`,
  },
  en: {
    title: 'Call Recording & Transcription',
    subtitle: 'Review the summary, action items, and full text of every call so no customer detail is ever missed.',
    exportCsv: 'Export CSV',
    newBtn: 'New transcript',
    telephonyNotice: 'Live carrier audio recording and automatic speech-to-text connect when your telephony provider is linked. Transcripts, consent flags, summaries, and action items already persist live.',
    kpiTotal: 'Transcribed calls',
    kpiTotalSub: (n: number) => `${n} reviewed`,
    kpiConsent: 'Consent confirmed',
    kpiConsentSub: (pct: number) => `${pct}% compliant`,
    kpiPending: 'To review / priority',
    kpiPendingSub: (u: number) => `${u} urgent or sensitive`,
    kpiDuration: 'Total call time',
    kpiDurationSub: (avg: string) => `Avg ${avg} / call`,
    searchPlaceholder: 'Search name, phone, keyword, or tag...',
    allSentiments: 'All sentiments',
    filterAll: 'All',
    filterUnreviewed: 'To review',
    filterReviewed: 'Reviewed',
    emptyList: 'No transcripts match your search.',
    selectHint: 'Select a call on the left to read its summary and transcript.',
    inbound: 'Inbound',
    outbound: 'Outbound',
    consentOk: 'Consent logged',
    consentMissing: 'Check consent',
    reviewed: 'Reviewed',
    unreviewed: 'To review',
    markReviewed: 'Mark reviewed',
    markUnreviewed: 'Mark unreviewed',
    linkedCustomer: 'Customer linked',
    createCustomer: 'Create customer',
    playerCaption: 'Playback preview synced with transcript turns (live audio connects with your phone line).',
    summaryTitle: 'Call summary',
    actionsTitle: 'Action items',
    noActions: 'No action items added.',
    transcriptTitle: 'Full transcript',
    noTranscript: 'No transcript entered for this call.',
    copyTranscript: 'Copy text',
    copied: 'Copied',
    downloadTxt: 'Download .txt',
    edit: 'Edit',
    delete: 'Delete',
    confirmDelete: 'Confirm?',
    cancel: 'Cancel',
    modalNew: 'New call transcript',
    modalEdit: 'Edit transcript',
    modalSub: 'Log call details, customer consent, summary, and follow-up actions.',
    fCallerName: 'Caller name',
    fPhone: 'Phone number *',
    fDirection: 'Call direction',
    fChannel: 'Source channel',
    fDuration: 'Duration (seconds)',
    fSentiment: 'Sentiment / priority',
    fConsent: 'Customer consent for recording / transcription confirmed',
    fReviewed: 'Call already reviewed',
    fSummary: 'Quick summary',
    fTranscript: 'Transcript (one line per turn: "Team: ..." / "Client: ...")',
    fActions: 'Action items (one per line, max 8)',
    fTags: 'Tags (comma-separated, max 6)',
    dictateStart: 'Voice dictation',
    dictateStop: 'Stop dictation',
    dictateError: 'Microphone unavailable or permission denied in this browser.',
    saving: 'Saving...',
    save: 'Save',
    errPhone: 'Please enter a valid phone number.',
    converting: 'Creating...',
    teamSpeaker: 'Team',
    clientSpeaker: 'Client',
    turnsCount: (n: number) => `${n} turns`,
  },
  es: {
    title: 'Grabación y Transcripción',
    subtitle: 'Consulta el resumen, las tareas y el texto completo de cada llamada para no perder ningún detalle del cliente.',
    exportCsv: 'Exportar CSV',
    newBtn: 'Nueva transcripción',
    telephonyNotice: 'La grabación de audio real y la transcripción automática se conectarán al vincular tu proveedor telefónico. Tus transcripciones, consentimientos, resúmenes y tareas ya se guardan en vivo.',
    kpiTotal: 'Llamadas transcritas',
    kpiTotalSub: (n: number) => `${n} revisadas`,
    kpiConsent: 'Consentimientos confirmados',
    kpiConsentSub: (pct: number) => `${pct}% conformes`,
    kpiPending: 'Por revisar / prioridad',
    kpiPendingSub: (u: number) => `${u} urgentes o delicadas`,
    kpiDuration: 'Tiempo total',
    kpiDurationSub: (avg: string) => `Prom. ${avg} / llamada`,
    searchPlaceholder: 'Buscar nombre, teléfono, palabra clave o etiqueta...',
    allSentiments: 'Todos los tonos',
    filterAll: 'Todas',
    filterUnreviewed: 'Por revisar',
    filterReviewed: 'Revisadas',
    emptyList: 'Ninguna transcripción coincide con tu búsqueda.',
    selectHint: 'Selecciona una llamada a la izquierda para ver el resumen y la transcripción.',
    inbound: 'Entrante',
    outbound: 'Saliente',
    consentOk: 'Permiso registrado',
    consentMissing: 'Verificar permiso',
    reviewed: 'Revisada',
    unreviewed: 'Por revisar',
    markReviewed: 'Marcar revisada',
    markUnreviewed: 'Marcar pendiente',
    linkedCustomer: 'Cliente vinculado',
    createCustomer: 'Crear cliente',
    playerCaption: 'Vista previa de reproducción sincronizada (el audio real se conecta con tu línea).',
    summaryTitle: 'Resumen de la llamada',
    actionsTitle: 'Acciones pendientes',
    noActions: 'Sin acciones registradas.',
    transcriptTitle: 'Transcripción completa',
    noTranscript: 'Sin transcripción para esta llamada.',
    copyTranscript: 'Copiar texto',
    copied: 'Copiado',
    downloadTxt: 'Descargar .txt',
    edit: 'Editar',
    delete: 'Eliminar',
    confirmDelete: '¿Confirmar?',
    cancel: 'Cancelar',
    modalNew: 'Nueva transcripción de llamada',
    modalEdit: 'Editar transcripción',
    modalSub: 'Registra la llamada, el consentimiento, el resumen y los próximos pasos.',
    fCallerName: 'Nombre del contacto',
    fPhone: 'Teléfono *',
    fDirection: 'Dirección',
    fChannel: 'Canal de origen',
    fDuration: 'Duración (segundos)',
    fSentiment: 'Tono / prioridad',
    fConsent: 'Consentimiento del cliente confirmado',
    fReviewed: 'Llamada revisada',
    fSummary: 'Resumen rápido',
    fTranscript: 'Transcripción (una línea por turno: "Equipo: ..." / "Cliente: ...")',
    fActions: 'Acciones (una por línea, máx. 8)',
    fTags: 'Etiquetas (separadas por comas, máx. 6)',
    dictateStart: 'Dictado de voz',
    dictateStop: 'Detener dictado',
    dictateError: 'Micrófono no disponible o permiso denegado.',
    saving: 'Guardando...',
    save: 'Guardar',
    errPhone: 'Introduce un número de teléfono válido.',
    converting: 'Creando...',
    teamSpeaker: 'Equipo',
    clientSpeaker: 'Cliente',
    turnsCount: (n: number) => `${n} turnos`,
  },
} as const;

function formatDuration(sec: number): string {
  const safe = Math.max(0, Math.round(sec || 0));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m`;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function formatDate(iso: string, lang: Lang): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const locale = lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'en-US';
  return d.toLocaleString(locale, {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function highlightMatch(text: string, query: string): ReactNode {
  const q = query.trim();
  if (!q) return text;
  const lower = text.toLowerCase();
  const qLower = q.toLowerCase();
  const parts: ReactNode[] = [];
  let idx = 0;
  let matchIdx = lower.indexOf(qLower, idx);
  let k = 0;
  while (matchIdx !== -1) {
    if (matchIdx > idx) parts.push(text.slice(idx, matchIdx));
    parts.push(
      <mark
        key={k++}
        className="rounded bg-[#16B8A6]/25 px-0.5 text-inherit"
      >
        {text.slice(matchIdx, matchIdx + q.length)}
      </mark>,
    );
    idx = matchIdx + q.length;
    matchIdx = lower.indexOf(qLower, idx);
  }
  if (idx < text.length) parts.push(text.slice(idx));
  return parts;
}

interface TranscriptTurn {
  speaker: 'team' | 'client' | 'other';
  label: string;
  text: string;
}

function parseTranscriptTurns(raw: string): TranscriptTurn[] {
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const m = line.match(/^([^:]{1,28}):\s*(.+)$/);
      if (!m) return { speaker: 'other', label: '', text: line };
      const label = m[1].trim();
      const l = label.toLowerCase();
      if (l.includes('équipe') || l.includes('equipe') || l.includes('team') || l.includes('equipo') || l.includes('agent') || l.includes('accueil')) {
        return { speaker: 'team', label, text: m[2].trim() };
      }
      if (l.includes('client') || l.includes('cliente') || l.includes('caller') || l.includes('appelant')) {
        return { speaker: 'client', label, text: m[2].trim() };
      }
      return { speaker: 'other', label, text: m[2].trim() };
    });
}

interface FormState {
  callerName: string;
  callerPhone: string;
  direction: TrackedCallDirection;
  sourceChannel: TrackingSourceChannel;
  durationSec: number;
  consentRecorded: boolean;
  sentiment: CallRecordingSentiment;
  reviewed: boolean;
  summary: string;
  transcript: string;
  actionItemsText: string;
  tagsText: string;
}

function emptyForm(): FormState {
  return {
    callerName: '',
    callerPhone: '',
    direction: 'inbound',
    sourceChannel: 'google-profile',
    durationSec: 120,
    consentRecorded: true,
    sentiment: 'neutral',
    reviewed: false,
    summary: '',
    transcript: '',
    actionItemsText: '',
    tagsText: '',
  };
}

export function CallRecordingsView({
  lang,
  recordings,
  customers,
  onSaveRecording,
  onDeleteRecording,
  onConvertCallerToCustomer,
}: CallRecordingsViewProps) {
  const c = COPY[lang] || COPY.fr;

  const [search, setSearch] = useState('');
  const [sentimentFilter, setSentimentFilter] = useState<'all' | CallRecordingSentiment>('all');
  const [reviewFilter, setReviewFilter] = useState<'all' | 'unreviewed' | 'reviewed'>('all');
  const [selectedId, setSelectedId] = useState<string>(recordings[0]?.id || '');

  // Simulated audio playback state
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressSec, setProgressSec] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 1.5 | 2>(1);

  // Local interactive checklist state for action items (per recording)
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState('');
  const [convertingId, setConvertingId] = useState('');
  const [togglingReviewId, setTogglingReviewId] = useState('');

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [form, setForm] = useState<FormState>(() => emptyForm());
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  // Optional browser speech dictation inside modal
  const speechCtor = useMemo(() => getSpeechRecognitionCtor(), []);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const [dictating, setDictating] = useState(false);
  const [dictateError, setDictateError] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return recordings.filter((r) => {
      if (sentimentFilter !== 'all' && r.sentiment !== sentimentFilter) return false;
      if (reviewFilter === 'reviewed' && !r.reviewed) return false;
      if (reviewFilter === 'unreviewed' && r.reviewed) return false;
      if (!q) return true;
      const haystack = [
        r.callerName,
        r.callerPhone,
        r.summary,
        r.transcript,
        ...r.tags,
        ...r.actionItems,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [recordings, search, sentimentFilter, reviewFilter]);

  const selected = useMemo(() => {
    return (
      filtered.find((r) => r.id === selectedId) ||
      filtered[0] ||
      null
    );
  }, [filtered, selectedId]);

  useEffect(() => {
    setIsPlaying(false);
    setProgressSec(0);
    setConfirmDeleteId('');
  }, [selected?.id]);

  useEffect(() => {
    if (!isPlaying || !selected) return;
    const total = Math.max(1, selected.durationSec);
    const id = window.setInterval(() => {
      setProgressSec((prev) => {
        const next = prev + 0.5 * playbackSpeed;
        if (next >= total) {
          setIsPlaying(false);
          return total;
        }
        return next;
      });
    }, 500);
    return () => window.clearInterval(id);
  }, [isPlaying, playbackSpeed, selected]);

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore cleanup errors
      }
    };
  }, []);

  const stats = useMemo(() => {
    const total = recordings.length;
    const reviewed = recordings.filter((r) => r.reviewed).length;
    const consent = recordings.filter((r) => r.consentRecorded).length;
    const consentPct = total ? Math.round((consent / total) * 100) : 0;
    const unreviewed = recordings.filter((r) => !r.reviewed).length;
    const urgentOrIssue = recordings.filter((r) => r.sentiment === 'urgent' || r.sentiment === 'issue').length;
    const totalSec = recordings.reduce((acc, r) => acc + (r.durationSec || 0), 0);
    const avgSec = total ? Math.round(totalSec / total) : 0;
    return { total, reviewed, consent, consentPct, unreviewed, urgentOrIssue, totalSec, avgSec };
  }, [recordings]);

  const customerMap = useMemo(() => {
    const map = new Map<string, CrmCustomer>();
    customers.forEach((cust) => map.set(cust.id, cust));
    return map;
  }, [customers]);

  const turns = useMemo(
    () => (selected ? parseTranscriptTurns(selected.transcript) : []),
    [selected],
  );

  const activeTurnIndex = useMemo(() => {
    if (!selected || !turns.length || progressSec <= 0) return -1;
    const ratio = Math.min(0.999, progressSec / Math.max(1, selected.durationSec));
    return Math.floor(ratio * turns.length);
  }, [selected, turns.length, progressSec]);

  const openCreateModal = () => {
    stopDictation();
    setEditingId(undefined);
    setForm(emptyForm());
    setFormError('');
    setDictateError('');
    setModalOpen(true);
  };

  const openEditModal = (rec: CrmCallRecording) => {
    stopDictation();
    setEditingId(rec.id);
    setForm({
      callerName: rec.callerName,
      callerPhone: rec.callerPhone,
      direction: rec.direction,
      sourceChannel: rec.sourceChannel,
      durationSec: rec.durationSec,
      consentRecorded: rec.consentRecorded,
      sentiment: rec.sentiment,
      reviewed: rec.reviewed,
      summary: rec.summary,
      transcript: rec.transcript,
      actionItemsText: rec.actionItems.join('\n'),
      tagsText: rec.tags.join(', '),
    });
    setFormError('');
    setDictateError('');
    setModalOpen(true);
  };

  const stopDictation = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore stop errors
      }
      recognitionRef.current = null;
    }
    setDictating(false);
  };

  const toggleDictation = () => {
    if (dictating) {
      stopDictation();
      return;
    }
    if (!speechCtor) return;
    setDictateError('');
    try {
      const rec = new speechCtor();
      rec.lang = lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'en-US';
      rec.continuous = true;
      rec.interimResults = false;
      rec.onresult = (ev) => {
        let added = '';
        for (let i = 0; i < ev.results.length; i++) {
          const item = ev.results[i];
          if (item && (item.isFinal ?? true) && item[0]?.transcript) {
            added += item[0].transcript.trim() + ' ';
          }
        }
        const clean = added.trim();
        if (clean) {
          setForm((prev) => {
            const prefix = prev.transcript.trim() ? `${prev.transcript.trim()}\n` : '';
            const next = `${prefix}${c.clientSpeaker} : ${clean}`.slice(0, CALL_RECORDING_LIMITS.transcript);
            return { ...prev, transcript: next };
          });
        }
      };
      rec.onerror = () => {
        setDictateError(c.dictateError);
        stopDictation();
      };
      rec.onend = () => {
        setDictating(false);
        recognitionRef.current = null;
      };
      recognitionRef.current = rec;
      rec.start();
      setDictating(true);
    } catch {
      setDictateError(c.dictateError);
      setDictating(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = form.callerPhone.trim();
    if (cleanPhone.length < 3) {
      setFormError(c.errPhone);
      return;
    }
    setSaving(true);
    setFormError('');
    try {
      const actionItems = form.actionItemsText
        .split(/\r?\n/)
        .map((s) => s.trim().slice(0, 160))
        .filter(Boolean)
        .slice(0, CALL_RECORDING_LIMITS.maxActionItems);
      const tags = form.tagsText
        .split(',')
        .map((s) => s.trim().slice(0, 40))
        .filter(Boolean)
        .slice(0, CALL_RECORDING_LIMITS.maxTags);
      const existing = editingId ? recordings.find((r) => r.id === editingId) : undefined;
      const saved = await onSaveRecording(
        {
          callerName: form.callerName.trim(),
          callerPhone: cleanPhone,
          direction: form.direction,
          sourceChannel: form.sourceChannel,
          durationSec: Math.max(0, Math.min(CALL_RECORDING_LIMITS.maxDurationSec, Number(form.durationSec) || 0)),
          consentRecorded: form.consentRecorded,
          sentiment: form.sentiment,
          summary: form.summary.trim(),
          transcript: form.transcript.trim(),
          actionItems,
          tags,
          reviewed: form.reviewed,
          ...(existing?.customerId ? { customerId: existing.customerId } : {}),
          recordedAtIso: existing?.recordedAtIso || new Date().toISOString(),
        },
        editingId,
      );
      setSelectedId(saved.id);
      stopDictation();
      setModalOpen(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : c.errPhone);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleReviewed = async (rec: CrmCallRecording) => {
    setTogglingReviewId(rec.id);
    try {
      await onSaveRecording(
        {
          callerName: rec.callerName,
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
          reviewed: !rec.reviewed,
          ...(rec.customerId ? { customerId: rec.customerId } : {}),
          recordedAtIso: rec.recordedAtIso,
        },
        rec.id,
      );
    } finally {
      setTogglingReviewId('');
    }
  };

  const handleCopy = async (rec: CrmCallRecording) => {
    const content = [
      `${rec.callerName || rec.callerPhone} (${rec.callerPhone})`,
      formatDate(rec.recordedAtIso, lang),
      rec.summary ? `\n${c.summaryTitle}:\n${rec.summary}` : '',
      rec.actionItems.length ? `\n${c.actionsTitle}:\n${rec.actionItems.map((a) => `- ${a}`).join('\n')}` : '',
      rec.transcript ? `\n${c.transcriptTitle}:\n${rec.transcript}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(rec.id);
      window.setTimeout(() => setCopiedId(''), 1800);
    } catch {
      // clipboard fallback omitted cleanly
    }
  };

  const handleDownloadTxt = (rec: CrmCallRecording) => {
    const content = [
      `${rec.callerName || rec.callerPhone} — ${rec.callerPhone}`,
      `${formatDate(rec.recordedAtIso, lang)} · ${formatDuration(rec.durationSec)}`,
      `${rec.consentRecorded ? c.consentOk : c.consentMissing}`,
      '',
      `${c.summaryTitle}:`,
      rec.summary || '-',
      '',
      `${c.actionsTitle}:`,
      ...(rec.actionItems.length ? rec.actionItems.map((a) => `- ${a}`) : ['-']),
      '',
      `${c.transcriptTitle}:`,
      rec.transcript || '-',
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transcription_${rec.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportCsv = () => {
    exportCsv(
      'transcriptions_appels.csv',
      ['Date', 'Caller', 'Phone', 'Direction', 'Channel', 'DurationSec', 'Consent', 'Sentiment', 'Reviewed', 'Summary', 'ActionItems', 'Tags'],
      recordings.map((r) => [
        r.recordedAtIso,
        r.callerName,
        r.callerPhone,
        r.direction,
        r.sourceChannel,
        r.durationSec,
        r.consentRecorded ? 'yes' : 'no',
        r.sentiment,
        r.reviewed ? 'yes' : 'no',
        r.summary,
        r.actionItems.join(' | '),
        r.tags.join(', '),
      ]),
    );
  };

  const handleConvert = async (rec: CrmCallRecording) => {
    setConvertingId(rec.id);
    try {
      await onConvertCallerToCustomer(rec);
    } finally {
      setConvertingId('');
    }
  };

  const handleDelete = async (id: string) => {
    await onDeleteRecording(id);
    setConfirmDeleteId('');
    if (selectedId === id) {
      const next = recordings.find((r) => r.id !== id);
      setSelectedId(next?.id || '');
    }
  };

  const linkedCustomer = selected?.customerId ? customerMap.get(selected.customerId) : undefined;
  const progressRatio = selected ? Math.min(1, progressSec / Math.max(1, selected.durationSec)) : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white tracking-tight">
            {c.title}
          </h2>
          <p className="text-sm text-[#475569] dark:text-slate-300">{c.subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={recordings.length === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3.5 py-2 text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] disabled:opacity-50 transition-colors"
          >
            <Download className="h-4 w-4" />
            {c.exportCsv}
          </button>
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] hover:bg-[#119C8C] px-4 py-2 text-sm font-semibold text-white transition-colors"
          >
            <Plus className="h-4 w-4" />
            {c.newBtn}
          </button>
        </div>
      </div>

      {/* Transparency banner */}
      <div className="flex items-start gap-3 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50 px-4 py-3 text-xs text-[#475569] dark:text-slate-300">
        <Info className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
        <p>{c.telephonyNotice}</p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <KpiStat label={c.kpiTotal} value={stats.total} sub={c.kpiTotalSub(stats.reviewed)} />
        <KpiStat label={c.kpiConsent} value={stats.consent} sub={c.kpiConsentSub(stats.consentPct)} />
        <KpiStat label={c.kpiPending} value={stats.unreviewed} sub={c.kpiPendingSub(stats.urgentOrIssue)} />
        <KpiStat
          label={c.kpiDuration}
          value={formatDuration(stats.totalSec)}
          sub={c.kpiDurationSub(formatDuration(stats.avgSec))}
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={c.searchPlaceholder}
            className={`${crmInputClass} pl-10`}
          />
        </div>
        <select
          value={sentimentFilter}
          onChange={(e) => setSentimentFilter(e.target.value as 'all' | CallRecordingSentiment)}
          className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3 py-2.5 text-sm text-[#14213D] dark:text-slate-200 focus:outline-none focus:border-[#16B8A6]"
        >
          <option value="all">{c.allSentiments}</option>
          {CALL_RECORDING_SENTIMENTS.map((s) => (
            <option key={s} value={s}>
              {SENTIMENT_META[s][lang]}
            </option>
          ))}
        </select>
        <div className="inline-flex rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-1">
          {(['all', 'unreviewed', 'reviewed'] as const).map((f) => {
            const active = reviewFilter === f;
            const label = f === 'all' ? c.filterAll : f === 'unreviewed' ? c.filterUnreviewed : c.filterReviewed;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setReviewFilter(f)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#14213D] text-white dark:bg-[#16B8A6]'
                    : 'text-[#475569] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Master-Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left List */}
        <div className="lg:col-span-5 rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] divide-y divide-[#E5EAF1] dark:divide-slate-800 overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#64748B] dark:text-slate-400">
              {c.emptyList}
            </div>
          ) : (
            filtered.map((rec) => {
              const active = selected?.id === rec.id;
              const sMeta = SENTIMENT_META[rec.sentiment];
              return (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => setSelectedId(rec.id)}
                  className={`w-full text-left p-4 transition-colors ${
                    active
                      ? 'bg-[#16B8A6]/8 dark:bg-[#16B8A6]/12 border-l-4 border-l-[#16B8A6]'
                      : 'hover:bg-[#F8FAFC] dark:hover:bg-slate-900/50 border-l-4 border-l-transparent'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex items-center gap-2">
                      {rec.direction === 'inbound' ? (
                        <PhoneIncoming className="h-4 w-4 text-[#16B8A6] shrink-0" />
                      ) : (
                        <PhoneOutgoing className="h-4 w-4 text-indigo-500 shrink-0" />
                      )}
                      <span className="font-semibold text-sm text-[#14213D] dark:text-white truncate">
                        {rec.callerName || rec.callerPhone}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono-data text-[#64748B] dark:text-slate-400 tabular-nums shrink-0">
                      {formatDuration(rec.durationSec)}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400 truncate">
                    {rec.callerPhone} · {formatDate(rec.recordedAtIso, lang)}
                  </p>

                  {rec.summary && (
                    <p className="mt-2 text-xs text-[#475569] dark:text-slate-300 line-clamp-2 leading-relaxed">
                      {rec.summary}
                    </p>
                  )}

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${sMeta.badge}`}>
                      {sMeta[lang]}
                    </span>
                    {rec.consentRecorded ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        {c.consentOk}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 dark:text-amber-400">
                        <ShieldAlert className="h-3.5 w-3.5" />
                        {c.consentMissing}
                      </span>
                    )}
                    {rec.reviewed && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B] dark:text-slate-400 ml-auto">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#16B8A6]" />
                        {c.reviewed}
                      </span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detail Panel */}
        <div className="lg:col-span-7 rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-6">
          {!selected ? (
            <div className="py-16 text-center space-y-2">
              <FileText className="h-8 w-8 text-[#94A3B8] mx-auto" />
              <p className="text-sm text-[#64748B] dark:text-slate-400">{c.selectHint}</p>
            </div>
          ) : (
            <>
              {/* Top identity row */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5EAF1] dark:border-slate-800 pb-4">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-xl font-bold text-[#14213D] dark:text-white truncate">
                      {selected.callerName || selected.callerPhone}
                    </h3>
                    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${SENTIMENT_META[selected.sentiment].badge}`}>
                      {SENTIMENT_META[selected.sentiment][lang]}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64748B] dark:text-slate-400">
                    <a
                      href={`tel:${selected.callerPhone}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#16B8A6] hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {selected.callerPhone}
                    </a>
                    <span>· {selected.direction === 'inbound' ? c.inbound : c.outbound}</span>
                    <span>· {CHANNEL_LABELS[selected.sourceChannel][lang]}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {formatDate(selected.recordedAtIso, lang)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleReviewed(selected)}
                    disabled={togglingReviewId === selected.id}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      selected.reviewed
                        ? 'border-[#16B8A6] bg-[#16B8A6]/10 text-[#0E7A6E] dark:text-[#16B8A6]'
                        : 'border-[#CBD5E1] dark:border-slate-700 text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {selected.reviewed ? c.markUnreviewed : c.markReviewed}
                  </button>

                  {linkedCustomer ? (
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                      <Check className="h-3.5 w-3.5" />
                      {linkedCustomer.name || c.linkedCustomer}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleConvert(selected)}
                      disabled={convertingId === selected.id}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#14213D] hover:bg-[#1E2F54] dark:bg-[#16B8A6] dark:hover:bg-[#119C8C] px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      {convertingId === selected.id ? c.converting : c.createCustomer}
                    </button>
                  )}
                </div>
              </div>

              {/* Simulated Playback Timeline */}
              <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50 p-4 space-y-2.5">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (progressSec >= selected.durationSec) setProgressSec(0);
                      setIsPlaying((p) => !p);
                    }}
                    className="h-10 w-10 rounded-full bg-[#16B8A6] hover:bg-[#119C8C] text-white flex items-center justify-center shrink-0 transition-colors"
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
                  </button>

                  <div
                    className="flex-1 h-10 flex items-center gap-[3px] cursor-pointer"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                      setProgressSec(ratio * selected.durationSec);
                    }}
                    role="slider"
                    aria-valuemin={0}
                    aria-valuemax={selected.durationSec}
                    aria-valuenow={Math.round(progressSec)}
                  >
                    {WAVE_BARS.map((h, i) => {
                      const filled = i / WAVE_BARS.length <= progressRatio;
                      return (
                        <div
                          key={i}
                          className={`flex-1 rounded-full transition-colors ${
                            filled ? 'bg-[#16B8A6]' : 'bg-[#CBD5E1] dark:bg-slate-700'
                          }`}
                          style={{ height: `${h}%` }}
                        />
                      );
                    })}
                  </div>

                  <span className="text-xs font-mono-data text-[#475569] dark:text-slate-300 tabular-nums shrink-0">
                    {formatDuration(progressSec)} / {formatDuration(selected.durationSec)}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setPlaybackSpeed((s) => (s === 1 ? 1.5 : s === 1.5 ? 2 : 1))
                    }
                    className="rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2 py-1 text-[11px] font-bold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] shrink-0"
                  >
                    {playbackSpeed}×
                  </button>
                </div>
                <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                  {c.playerCaption}
                </p>
              </div>

              {/* Summary */}
              {selected.summary && (
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                    {c.summaryTitle}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#14213D] dark:text-slate-200">
                    {highlightMatch(selected.summary, search)}
                  </p>
                </div>
              )}

              {/* Action items */}
              <div className="space-y-2">
                <h4 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  <ListChecks className="h-3.5 w-3.5 text-[#16B8A6]" />
                  {c.actionsTitle}
                </h4>
                {selected.actionItems.length === 0 ? (
                  <p className="text-xs text-[#64748B] dark:text-slate-400">{c.noActions}</p>
                ) : (
                  <ul className="space-y-2">
                    {selected.actionItems.map((item, idx) => {
                      const key = `${selected.id}:${idx}`;
                      const checked = Boolean(checkedItems[key]);
                      return (
                        <li key={key}>
                          <label className="flex items-start gap-2.5 cursor-pointer text-sm">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }))
                              }
                              className="mt-1 h-4 w-4 rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
                            />
                            <span
                              className={
                                checked
                                  ? 'line-through text-[#94A3B8] dark:text-slate-500'
                                  : 'text-[#14213D] dark:text-slate-200'
                              }
                            >
                              {highlightMatch(item, search)}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Tags */}
              {selected.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <Tag className="h-3.5 w-3.5 text-[#64748B]" />
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#F1F5F9] dark:bg-slate-800 px-2 py-0.5 text-xs font-medium text-[#334155] dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Transcript reader */}
              <div className="space-y-3 border-t border-[#E5EAF1] dark:border-slate-800 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                    {c.transcriptTitle}
                    {turns.length > 0 && (
                      <span className="ml-2 font-normal normal-case text-[#94A3B8]">
                        ({c.turnsCount(turns.length)})
                      </span>
                    )}
                  </h4>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(selected)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                    >
                      {copiedId === selected.id ? (
                        <Check className="h-3.5 w-3.5 text-[#16B8A6]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedId === selected.id ? c.copied : c.copyTranscript}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadTxt(selected)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {c.downloadTxt}
                    </button>
                  </div>
                </div>

                {turns.length === 0 ? (
                  <p className="text-sm text-[#64748B] dark:text-slate-400">{c.noTranscript}</p>
                ) : (
                  <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                    {turns.map((turn, idx) => {
                      const isActive = idx === activeTurnIndex;
                      const isTeam = turn.speaker === 'team';
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            const target = (idx / Math.max(1, turns.length)) * selected.durationSec;
                            setProgressSec(target);
                          }}
                          className={`w-full text-left rounded-xl p-3 text-sm leading-relaxed transition-colors border ${
                            isActive
                              ? 'border-[#16B8A6] bg-[#16B8A6]/10'
                              : isTeam
                                ? 'border-[#E5EAF1] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/60'
                                : 'border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117]'
                          }`}
                        >
                          {turn.label && (
                            <span
                              className={`block text-[11px] font-bold uppercase tracking-wider mb-0.5 ${
                                isTeam
                                  ? 'text-[#0E7A6E] dark:text-[#16B8A6]'
                                  : turn.speaker === 'client'
                                    ? 'text-[#14213D] dark:text-slate-300'
                                    : 'text-[#64748B]'
                              }`}
                            >
                              {turn.label}
                            </span>
                          )}
                          <span className="text-[#1E293B] dark:text-slate-200">
                            {highlightMatch(turn.text, search)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Footer Edit / Delete */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EAF1] dark:border-slate-800 pt-4">
                <div className="flex items-center gap-1.5 text-xs">
                  {selected.consentRecorded ? (
                    <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                      <ShieldCheck className="h-4 w-4" />
                      {c.consentOk}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-medium text-amber-700 dark:text-amber-400">
                      <ShieldAlert className="h-4 w-4" />
                      {c.consentMissing}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditModal(selected)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    {c.edit}
                  </button>
                  {confirmDeleteId === selected.id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleDelete(selected.id)}
                        className="rounded-xl bg-rose-600 hover:bg-rose-700 px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        {c.confirmDelete}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId('')}
                        className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#475569] dark:text-slate-300"
                      >
                        {c.cancel}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(selected.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 dark:border-rose-900/50 px-3 py-1.5 text-xs font-semibold text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      {c.delete}
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Create / Edit Modal */}
      <CrmModal
        open={modalOpen}
        title={editingId ? c.modalEdit : c.modalNew}
        subtitle={c.modalSub}
        onClose={() => {
          stopDictation();
          setModalOpen(false);
        }}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {formError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 dark:bg-rose-950/40 dark:border-rose-900 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={crmLabelClass}>{c.fCallerName}</label>
              <input
                type="text"
                maxLength={CALL_RECORDING_LIMITS.callerName}
                value={form.callerName}
                onChange={(e) => setForm((p) => ({ ...p, callerName: e.target.value }))}
                className={crmInputClass}
                placeholder="Claire Moreau"
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.fPhone}</label>
              <input
                type="tel"
                required
                maxLength={CALL_RECORDING_LIMITS.phone}
                value={form.callerPhone}
                onChange={(e) => setForm((p) => ({ ...p, callerPhone: e.target.value }))}
                className={crmInputClass}
                placeholder="+33 6 71 23 45 67"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className={crmLabelClass}>{c.fDirection}</label>
              <select
                value={form.direction}
                onChange={(e) =>
                  setForm((p) => ({ ...p, direction: e.target.value as TrackedCallDirection }))
                }
                className={crmInputClass}
              >
                <option value="inbound">{c.inbound}</option>
                <option value="outbound">{c.outbound}</option>
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>{c.fChannel}</label>
              <select
                value={form.sourceChannel}
                onChange={(e) =>
                  setForm((p) => ({ ...p, sourceChannel: e.target.value as TrackingSourceChannel }))
                }
                className={crmInputClass}
              >
                {TRACKING_SOURCE_CHANNELS.map((ch) => (
                  <option key={ch} value={ch}>
                    {CHANNEL_LABELS[ch][lang]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>{c.fSentiment}</label>
              <select
                value={form.sentiment}
                onChange={(e) =>
                  setForm((p) => ({ ...p, sentiment: e.target.value as CallRecordingSentiment }))
                }
                className={crmInputClass}
              >
                {CALL_RECORDING_SENTIMENTS.map((s) => (
                  <option key={s} value={s}>
                    {SENTIMENT_META[s][lang]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>{c.fDuration}</label>
              <input
                type="number"
                min={0}
                max={CALL_RECORDING_LIMITS.maxDurationSec}
                value={form.durationSec}
                onChange={(e) =>
                  setForm((p) => ({ ...p, durationSec: Number(e.target.value) || 0 }))
                }
                className={crmInputClass}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-5 pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#14213D] dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.consentRecorded}
                onChange={(e) => setForm((p) => ({ ...p, consentRecorded: e.target.checked }))}
                className="h-4 w-4 rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
              />
              {c.fConsent}
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#14213D] dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.reviewed}
                onChange={(e) => setForm((p) => ({ ...p, reviewed: e.target.checked }))}
                className="h-4 w-4 rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
              />
              {c.fReviewed}
            </label>
          </div>

          <div>
            <label className={crmLabelClass}>{c.fSummary}</label>
            <textarea
              rows={2}
              maxLength={CALL_RECORDING_LIMITS.summary}
              value={form.summary}
              onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
              className={crmInputClass}
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <label className="text-xs font-semibold text-[#14213D] dark:text-slate-200">
                {c.fTranscript}
              </label>
              {speechCtor && (
                <button
                  type="button"
                  onClick={toggleDictation}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold border transition-colors ${
                    dictating
                      ? 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                      : 'border-[#CBD5E1] dark:border-slate-700 text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]'
                  }`}
                >
                  {dictating ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5 text-[#16B8A6]" />}
                  {dictating ? c.dictateStop : c.dictateStart}
                </button>
              )}
            </div>
            {dictateError && (
              <p className="mb-1 text-xs text-amber-700 dark:text-amber-400">{dictateError}</p>
            )}
            <textarea
              rows={6}
              maxLength={CALL_RECORDING_LIMITS.transcript}
              value={form.transcript}
              onChange={(e) => setForm((p) => ({ ...p, transcript: e.target.value }))}
              className={`${crmInputClass} font-sans leading-relaxed`}
              placeholder={`${c.teamSpeaker} : ...\n${c.clientSpeaker} : ...`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={crmLabelClass}>{c.fActions}</label>
              <textarea
                rows={3}
                value={form.actionItemsText}
                onChange={(e) => setForm((p) => ({ ...p, actionItemsText: e.target.value }))}
                className={crmInputClass}
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.fTags}</label>
              <input
                type="text"
                value={form.tagsText}
                onChange={(e) => setForm((p) => ({ ...p, tagsText: e.target.value }))}
                className={crmInputClass}
                placeholder="Urgence, Devis, RDV"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#E5EAF1] dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                stopDictation();
                setModalOpen(false);
              }}
              className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-4 py-2 text-sm font-semibold text-[#475569] dark:text-slate-300"
            >
              {c.cancel}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#16B8A6] hover:bg-[#119C8C] disabled:opacity-60 px-5 py-2 text-sm font-semibold text-white"
            >
              {saving ? c.saving : c.save}
            </button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}
