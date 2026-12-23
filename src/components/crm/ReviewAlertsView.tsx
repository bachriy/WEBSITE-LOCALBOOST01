import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Bell,
  AlertTriangle,
  Clock,
  Star,
  PhoneMissed,
  CheckCircle2,
  Wand2,
  Share2,
  Settings2,
  Copy,
  Check,
  Info,
  Loader2,
  Save,
  FileText,
  ArrowRight,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmSection,
  type CrmReviewAlertRule,
  type CrmReputationEntry,
  type CrmMissedSmsLog,
  type CrmSettings,
  REVIEW_ALERT_LIMITS,
} from '../../types/crm';
import { KpiStat, crmInputClass, crmLabelClass } from './CrmShared';

interface ReviewAlertsViewProps {
  lang: Lang;
  rule: CrmReviewAlertRule;
  reputationEntries: CrmReputationEntry[];
  missedSmsLogs: CrmMissedSmsLog[];
  settings: CrmSettings;
  onSaveRule: (
    next: Omit<CrmReviewAlertRule, 'ownerId' | 'updatedAtIso'>,
  ) => Promise<CrmReviewAlertRule>;
  onSaveEntry: (
    input: Omit<CrmReputationEntry, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmReputationEntry>;
  onNavigate: (view: CrmSection) => void;
}

type AlertSeverity = 'critical' | 'warning' | 'info';

interface LiveAlertItem {
  id: string;
  severity: AlertSeverity;
  kind: 'low_rating' | 'overdue' | 'new_review' | 'missed_call';
  title: string;
  subtitle: string;
  excerpt: string;
  ageHours: number;
  targetView: CrmSection;
  actionLabel: string;
  reputationEntry?: CrmReputationEntry;
}

const COPY = {
  fr: {
    eyebrow: 'Service n° 23 · Réputation & alertes',
    title: 'Alertes d’avis & réputation',
    subtitle:
      'Repérez immédiatement les avis négatifs, les réponses en retard et les appels manqués non récupérés. Réglez vos seuils et vos heures silencieuses en un seul endroit.',
    transparencyNote:
      'Les alertes internes dans le CRM fonctionnent en direct dès maintenant. Les envois automatiques par e-mail ou SMS s’activeront une fois votre fournisseur d’envoi officiel connecté.',
    kpiCritical: 'Alertes urgentes',
    kpiCriticalSub: 'Avis sensibles / escaladés',
    kpiOverdue: 'Réponses en retard',
    kpiOverdueSub: 'Au-delà de votre délai',
    kpiMissed: 'Appels à rattraper',
    kpiMissedSub: 'SMS envoyé sans réponse',
    kpiThreshold: 'Seuil d’alerte',
    kpiThresholdSub: 'Avis surveillés',
    tabFeed: 'Alertes actives',
    tabRules: 'Règles & canaux',
    tabDigest: 'Résumé hebdo',
    filterAll: 'Toutes',
    filterCritical: 'Urgentes',
    filterOverdue: 'En retard',
    filterMissed: 'Appels manqués',
    emptyAlerts: 'Aucune alerte active avec ce filtre. Votre réputation est sous contrôle !',
    badgeCritical: 'Urgent',
    badgeWarning: 'À suivre',
    badgeInfo: 'Nouveau',
    markResolvedBtn: 'Marquer traité',
    replyAiBtn: 'Répondre avec l’IA',
    openSmsBtn: 'Ouvrir Rappel SMS',
    openRepBtn: 'Voir en Réputation',
    hoursAgo: (h: number) => (h < 1 ? 'À l’instant' : h < 48 ? `Il y a ${Math.round(h)} h` : `Il y a ${Math.round(h / 24)} j`),
    rulesTitle: 'Seuils de déclenchement',
    lowRatingToggle: 'Alerter immédiatement pour tout avis égal ou inférieur à…',
    thresholdLabel: 'Note maximale déclenchant une alerte urgente',
    newReviewToggle: 'Signaler chaque nouvel avis en attente de réponse',
    unrepliedLabel: 'Délai avant alerte « réponse en retard » (en heures)',
    missedCallToggle: 'Inclure les appels manqués sans réponse ni rendez-vous',
    channelsTitle: 'Canaux & destinataires',
    notifyInApp: 'Alerte visible dans le CRM (actif en direct)',
    notifyEmail: 'Notification par e-mail',
    notifySms: 'Notification par SMS',
    weeklyDigestToggle: 'Activer le résumé hebdomadaire',
    emailLabel: 'E-mail de réception',
    emailPlaceholder: 'direction@monentreprise.fr',
    phoneLabel: 'Téléphone mobile (SMS)',
    phonePlaceholder: '+33 6 00 00 00 00',
    quietTitle: 'Heures silencieuses',
    quietHint: 'Évitez d’envoyer des notifications non urgentes la nuit.',
    quietStartLabel: 'Début',
    quietEndLabel: 'Fin',
    saveBtn: 'Enregistrer les règles',
    savingBtn: 'Enregistrement…',
    savedOk: 'Vos règles d’alerte ont bien été enregistrées !',
    digestTitle: 'Aperçu du résumé hebdomadaire',
    digestSubtitle: 'Copiez ce bilan en un clic pour le partager avec votre équipe ou votre associé.',
    copyDigestBtn: 'Copier le résumé',
    copiedBtn: 'Copié !',
    quickLinksTitle: 'Actions rapides',
    goToReplies: 'Ouvrir Réponses IA',
    goToSocial: 'Transformer un avis 5★ en post',
    goToReputation: 'Voir tous les avis',
  },
  en: {
    eyebrow: 'Service #23 · Reputation & Alerts',
    title: 'Review & Reputation Alerts',
    subtitle:
      'Spot negative reviews, overdue replies, and unrecovered missed calls right away. Set thresholds, channels, and quiet hours in one calm screen.',
    transparencyNote:
      'In-app CRM alerts run live right now. Automatic email and SMS push notifications activate once your official sending provider is connected.',
    kpiCritical: 'Urgent Alerts',
    kpiCriticalSub: 'Low-rating / escalated',
    kpiOverdue: 'Overdue Replies',
    kpiOverdueSub: 'Past your SLA target',
    kpiMissed: 'Missed Calls',
    kpiMissedSub: 'SMS sent, no reply yet',
    kpiThreshold: 'Alert Threshold',
    kpiThresholdSub: 'Monitored reviews',
    tabFeed: 'Active Alerts',
    tabRules: 'Rules & Channels',
    tabDigest: 'Weekly Digest',
    filterAll: 'All',
    filterCritical: 'Urgent',
    filterOverdue: 'Overdue',
    filterMissed: 'Missed calls',
    emptyAlerts: 'No active alerts match this filter. Your reputation looks great!',
    badgeCritical: 'Urgent',
    badgeWarning: 'Follow up',
    badgeInfo: 'New',
    markResolvedBtn: 'Mark resolved',
    replyAiBtn: 'Reply with AI',
    openSmsBtn: 'Open Missed-Call SMS',
    openRepBtn: 'View in Reputation',
    hoursAgo: (h: number) => (h < 1 ? 'Just now' : h < 48 ? `${Math.round(h)}h ago` : `${Math.round(h / 24)}d ago`),
    rulesTitle: 'Trigger thresholds',
    lowRatingToggle: 'Alert immediately on any review at or below…',
    thresholdLabel: 'Maximum rating triggering an urgent alert',
    newReviewToggle: 'Flag every new pending review awaiting reply',
    unrepliedLabel: 'Hours before flagging an overdue reply',
    missedCallToggle: 'Include missed calls with no reply or booking',
    channelsTitle: 'Channels & recipients',
    notifyInApp: 'In-app CRM alert (active live)',
    notifyEmail: 'Email notification',
    notifySms: 'SMS notification',
    weeklyDigestToggle: 'Enable weekly digest summary',
    emailLabel: 'Recipient email',
    emailPlaceholder: 'owner@mybusiness.com',
    phoneLabel: 'Mobile phone (SMS)',
    phonePlaceholder: '+1 555 000 0000',
    quietTitle: 'Quiet hours',
    quietHint: 'Hold non-urgent alerts overnight.',
    quietStartLabel: 'Start',
    quietEndLabel: 'End',
    saveBtn: 'Save alert rules',
    savingBtn: 'Saving…',
    savedOk: 'Your alert rules have been saved!',
    digestTitle: 'Weekly digest preview',
    digestSubtitle: 'Copy this quick summary in one click to share with your team.',
    copyDigestBtn: 'Copy summary',
    copiedBtn: 'Copied!',
    quickLinksTitle: 'Quick actions',
    goToReplies: 'Open AI Replies',
    goToSocial: 'Turn a 5★ review into a post',
    goToReputation: 'View all reviews',
  },
  es: {
    eyebrow: 'Servicio n° 23 · Reputación y alertas',
    title: 'Alertas de reseñas y reputación',
    subtitle:
      'Detecta al instante reseñas negativas, respuestas retrasadas y llamadas perdidas sin recuperar. Configura umbrales y horarios silenciosos aquí.',
    transparencyNote:
      'Las alertas dentro del CRM funcionan en vivo ahora mismo. Los envíos automáticos por correo o SMS se activarán al conectar tu proveedor oficial.',
    kpiCritical: 'Alertas urgentes',
    kpiCriticalSub: 'Notas bajas / escaladas',
    kpiOverdue: 'Respuestas vencidas',
    kpiOverdueSub: 'Superan tu plazo',
    kpiMissed: 'Llamadas perdidas',
    kpiMissedSub: 'SMS sin respuesta',
    kpiThreshold: 'Umbral de alerta',
    kpiThresholdSub: 'Reseñas vigiladas',
    tabFeed: 'Alertas activas',
    tabRules: 'Reglas y canales',
    tabDigest: 'Resumen semanal',
    filterAll: 'Todas',
    filterCritical: 'Urgentes',
    filterOverdue: 'Retrasadas',
    filterMissed: 'Llamadas',
    emptyAlerts: 'No hay alertas activas en este filtro. ¡Tu reputación va genial!',
    badgeCritical: 'Urgente',
    badgeWarning: 'Seguir',
    badgeInfo: 'Nueva',
    markResolvedBtn: 'Marcar resuelto',
    replyAiBtn: 'Responder con IA',
    openSmsBtn: 'Abrir SMS perdido',
    openRepBtn: 'Ver en Reputación',
    hoursAgo: (h: number) => (h < 1 ? 'Ahora' : h < 48 ? `Hace ${Math.round(h)} h` : `Hace ${Math.round(h / 24)} d`),
    rulesTitle: 'Umbrales de activación',
    lowRatingToggle: 'Alertar de inmediato para reseñas iguales o menores a…',
    thresholdLabel: 'Nota máxima que activa alerta urgente',
    newReviewToggle: 'Avisar de cada nueva reseña pendiente',
    unrepliedLabel: 'Horas antes de marcar respuesta retrasada',
    missedCallToggle: 'Incluir llamadas perdidas sin respuesta',
    channelsTitle: 'Canales y destinatarios',
    notifyInApp: 'Alerta dentro del CRM (activa en vivo)',
    notifyEmail: 'Notificación por correo',
    notifySms: 'Notificación por SMS',
    weeklyDigestToggle: 'Activar resumen semanal',
    emailLabel: 'Correo de destino',
    emailPlaceholder: 'dueno@minegocio.com',
    phoneLabel: 'Móvil (SMS)',
    phonePlaceholder: '+34 600 000 000',
    quietTitle: 'Horas silenciosas',
    quietHint: 'Evita alertas no urgentes durante la noche.',
    quietStartLabel: 'Inicio',
    quietEndLabel: 'Fin',
    saveBtn: 'Guardar reglas',
    savingBtn: 'Guardando…',
    savedOk: '¡Tus reglas de alerta se han guardado!',
    digestTitle: 'Vista previa del resumen semanal',
    digestSubtitle: 'Copia este resumen en un clic para compartirlo con tu equipo.',
    copyDigestBtn: 'Copiar resumen',
    copiedBtn: '¡Copiado!',
    quickLinksTitle: 'Acciones rápidas',
    goToReplies: 'Abrir Respuestas IA',
    goToSocial: 'Convertir reseña 5★ en post',
    goToReputation: 'Ver todas las reseñas',
  },
};

export function ReviewAlertsView({
  lang,
  rule,
  reputationEntries,
  missedSmsLogs,
  settings,
  onSaveRule,
  onSaveEntry,
  onNavigate,
}: ReviewAlertsViewProps) {
  const c = COPY[lang] || COPY.fr;
  const [tab, setTab] = useState<'feed' | 'rules' | 'digest'>('feed');
  const [filter, setFilter] = useState<'all' | 'critical' | 'overdue' | 'missed'>('all');

  // Form state synced to persisted rule
  const [form, setForm] = useState<Omit<CrmReviewAlertRule, 'ownerId' | 'updatedAtIso'>>(() => ({
    alertLowRatingEnabled: rule.alertLowRatingEnabled,
    lowRatingThreshold: rule.lowRatingThreshold,
    alertNewReviewEnabled: rule.alertNewReviewEnabled,
    alertUnrepliedHours: rule.alertUnrepliedHours,
    alertMissedCallEnabled: rule.alertMissedCallEnabled,
    notifyEmail: rule.notifyEmail,
    notifySms: rule.notifySms,
    notifyInApp: rule.notifyInApp,
    recipientEmail: rule.recipientEmail || settings.email || '',
    recipientPhone: rule.recipientPhone || settings.phone || '',
    quietHoursStart: rule.quietHoursStart || '21:00',
    quietHoursEnd: rule.quietHoursEnd || '08:00',
    weeklyDigestEnabled: rule.weeklyDigestEnabled,
  }));

  useEffect(() => {
    setForm({
      alertLowRatingEnabled: rule.alertLowRatingEnabled,
      lowRatingThreshold: rule.lowRatingThreshold,
      alertNewReviewEnabled: rule.alertNewReviewEnabled,
      alertUnrepliedHours: rule.alertUnrepliedHours,
      alertMissedCallEnabled: rule.alertMissedCallEnabled,
      notifyEmail: rule.notifyEmail,
      notifySms: rule.notifySms,
      notifyInApp: rule.notifyInApp,
      recipientEmail: rule.recipientEmail || settings.email || '',
      recipientPhone: rule.recipientPhone || settings.phone || '',
      quietHoursStart: rule.quietHoursStart || '21:00',
      quietHoursEnd: rule.quietHoursEnd || '08:00',
      weeklyDigestEnabled: rule.weeklyDigestEnabled,
    });
  }, [rule, settings.email, settings.phone]);

  const [saving, setSaving] = useState(false);
  const [savedBanner, setSavedBanner] = useState('');
  const [saveErr, setSaveErr] = useState('');
  const [resolvingId, setResolvingId] = useState<string | null>(null);
  const [copiedDigest, setCopiedDigest] = useState(false);

  const liveAlerts = useMemo<LiveAlertItem[]>(() => {
    const nowMs = Date.now();
    const list: LiveAlertItem[] = [];

    for (const entry of reputationEntries) {
      if (entry.status === 'replied' || entry.status === 'resolved') continue;
      const createdMs = Date.parse(entry.reviewedAtIso || entry.createdAtIso || '');
      const ageHours = Number.isFinite(createdMs) ? Math.max(0, (nowMs - createdMs) / 3600000) : 0;

      const isCritical =
        entry.status === 'escalated' ||
        (rule.alertLowRatingEnabled && entry.rating <= rule.lowRatingThreshold);
      const isOverdue = ageHours >= rule.alertUnrepliedHours;

      if (isCritical) {
        list.push({
          id: `rep-crit-${entry.id}`,
          severity: 'critical',
          kind: 'low_rating',
          title: `${entry.rating}★ — ${entry.authorName}`,
          subtitle: `${entry.platform.charAt(0).toUpperCase() + entry.platform.slice(1)} · ${c.hoursAgo(ageHours)}`,
          excerpt: entry.comment,
          ageHours,
          targetView: 'ai-review-replies',
          actionLabel: c.replyAiBtn,
          reputationEntry: entry,
        });
      } else if (isOverdue) {
        list.push({
          id: `rep-late-${entry.id}`,
          severity: 'warning',
          kind: 'overdue',
          title: `${entry.rating}★ — ${entry.authorName}`,
          subtitle: `${entry.platform.charAt(0).toUpperCase() + entry.platform.slice(1)} · ${c.hoursAgo(ageHours)}`,
          excerpt: entry.comment,
          ageHours,
          targetView: 'ai-review-replies',
          actionLabel: c.replyAiBtn,
          reputationEntry: entry,
        });
      } else if (rule.alertNewReviewEnabled) {
        list.push({
          id: `rep-new-${entry.id}`,
          severity: 'info',
          kind: 'new_review',
          title: `${entry.rating}★ — ${entry.authorName}`,
          subtitle: `${entry.platform.charAt(0).toUpperCase() + entry.platform.slice(1)} · ${c.hoursAgo(ageHours)}`,
          excerpt: entry.comment,
          ageHours,
          targetView: 'ai-review-replies',
          actionLabel: c.replyAiBtn,
          reputationEntry: entry,
        });
      }
    }

    if (rule.alertMissedCallEnabled) {
      for (const sms of missedSmsLogs) {
        if (sms.status !== 'sent') continue;
        const sentMs = Date.parse(sms.sentAtIso || sms.createdAtIso || '');
        const ageHours = Number.isFinite(sentMs) ? Math.max(0, (nowMs - sentMs) / 3600000) : 0;
        list.push({
          id: `sms-${sms.id}`,
          severity: 'warning',
          kind: 'missed_call',
          title: `${sms.callerName || sms.callerPhone}`,
          subtitle: `${sms.callerPhone} · ${c.hoursAgo(ageHours)}`,
          excerpt: sms.messageSent,
          ageHours,
          targetView: 'missed-call-sms',
          actionLabel: c.openSmsBtn,
        });
      }
    }

    const rank: Record<AlertSeverity, number> = { critical: 0, warning: 1, info: 2 };
    return list.sort((a, b) => rank[a.severity] - rank[b.severity] || b.ageHours - a.ageHours);
  }, [reputationEntries, missedSmsLogs, rule, c]);

  const criticalCount = liveAlerts.filter((a) => a.severity === 'critical').length;
  const overdueCount = liveAlerts.filter((a) => a.kind === 'overdue').length;
  const missedCount = liveAlerts.filter((a) => a.kind === 'missed_call').length;

  const filteredAlerts = useMemo(() => {
    if (filter === 'critical') return liveAlerts.filter((a) => a.severity === 'critical');
    if (filter === 'overdue') return liveAlerts.filter((a) => a.kind === 'overdue');
    if (filter === 'missed') return liveAlerts.filter((a) => a.kind === 'missed_call');
    return liveAlerts;
  }, [liveAlerts, filter]);

  const avgRating = reputationEntries.length
    ? (reputationEntries.reduce((s, e) => s + e.rating, 0) / reputationEntries.length).toFixed(1)
    : '—';
  const repliedCount = reputationEntries.filter(
    (e) => e.status === 'replied' || e.status === 'resolved',
  ).length;
  const replyRate = reputationEntries.length
    ? Math.round((repliedCount / reputationEntries.length) * 100)
    : 0;

  const digestText = useMemo(() => {
    const biz = settings.companyName || 'Mon entreprise';
    if (lang === 'en') {
      return `Weekly Reputation Digest — ${biz}\n• Average rating: ${avgRating}/5 (${reputationEntries.length} reviews)\n• Reply rate: ${replyRate}%\n• Urgent alerts to handle: ${criticalCount}\n• Overdue replies (>${rule.alertUnrepliedHours}h): ${overdueCount}\n• Unrecovered missed calls: ${missedCount}`;
    }
    if (lang === 'es') {
      return `Resumen Semanal de Reputación — ${biz}\n• Nota media: ${avgRating}/5 (${reputationEntries.length} reseñas)\n• Tasa de respuesta: ${replyRate}%\n• Alertas urgentes pendientes: ${criticalCount}\n• Respuestas retrasadas (>${rule.alertUnrepliedHours}h): ${overdueCount}\n• Llamadas perdidas sin recuperar: ${missedCount}`;
    }
    return `Résumé Hebdomadaire Réputation — ${biz}\n• Note moyenne : ${avgRating}/5 (${reputationEntries.length} avis)\n• Taux de réponse : ${replyRate} %\n• Alertes urgentes à traiter : ${criticalCount}\n• Réponses en retard (>${rule.alertUnrepliedHours} h) : ${overdueCount}\n• Appels manqués à rattraper : ${missedCount}`;
  }, [
    settings.companyName,
    lang,
    avgRating,
    reputationEntries.length,
    replyRate,
    criticalCount,
    overdueCount,
    missedCount,
    rule.alertUnrepliedHours,
  ]);

  const handleMarkResolved = async (entry: CrmReputationEntry) => {
    setResolvingId(entry.id);
    try {
      await onSaveEntry(
        {
          platform: entry.platform,
          authorName: entry.authorName,
          rating: entry.rating,
          comment: entry.comment,
          replyText: entry.replyText,
          status: entry.status === 'escalated' ? 'resolved' : 'replied',
          sentiment: entry.sentiment,
          verified: entry.verified,
          customerId: entry.customerId,
          reviewedAtIso: entry.reviewedAtIso,
        },
        entry.id,
      );
    } finally {
      setResolvingId(null);
    }
  };

  const handleSaveRules = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedBanner('');
    setSaveErr('');
    try {
      await onSaveRule(form);
      setSavedBanner(c.savedOk);
    } catch (err) {
      setSaveErr(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleCopyDigest = async () => {
    try {
      await navigator.clipboard.writeText(digestText);
      setCopiedDigest(true);
      setTimeout(() => setCopiedDigest(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#16B8A6]">
          {c.eyebrow}
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D] dark:text-white mt-1">
          {c.title}
        </h2>
        <p className="text-sm text-[#475569] dark:text-slate-300 mt-1 max-w-2xl">
          {c.subtitle}
        </p>
      </div>

      {/* Transparency banner */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#16B8A6]/30 bg-[#16B8A6]/5 px-4 py-3 text-sm text-[#14213D] dark:text-slate-200">
        <Info className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
        <p>{c.transparencyNote}</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <KpiStat label={c.kpiCritical} value={criticalCount} sub={c.kpiCriticalSub} />
        <KpiStat label={c.kpiOverdue} value={overdueCount} sub={c.kpiOverdueSub} />
        <KpiStat label={c.kpiMissed} value={missedCount} sub={c.kpiMissedSub} />
        <KpiStat
          label={c.kpiThreshold}
          value={`≤ ${rule.lowRatingThreshold} ★`}
          sub={c.kpiThresholdSub}
        />
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E5EAF1] dark:border-slate-800 pb-3">
        {[
          { id: 'feed' as const, label: `${c.tabFeed} (${liveAlerts.length})`, icon: Bell },
          { id: 'rules' as const, label: c.tabRules, icon: Settings2 },
          { id: 'digest' as const, label: c.tabDigest, icon: FileText },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                active
                  ? 'bg-[#14213D] text-white dark:bg-[#16B8A6] dark:text-[#0B1220]'
                  : 'text-[#475569] dark:text-slate-300 hover:bg-[#F4F7FB] dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: LIVE FEED */}
      {tab === 'feed' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: c.filterAll },
                { id: 'critical', label: c.filterCritical },
                { id: 'overdue', label: c.filterOverdue },
                { id: 'missed', label: c.filterMissed },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  filter === f.id
                    ? 'border-[#16B8A6] bg-[#16B8A6]/10 text-[#0F766E] dark:text-[#2DD4BF]'
                    : 'border-[#E5EAF1] dark:border-slate-700 text-[#475569] dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {filteredAlerts.length === 0 ? (
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-10 text-center space-y-2">
              <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto" />
              <p className="text-sm font-medium text-[#334155] dark:text-slate-300">
                {c.emptyAlerts}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredAlerts.map((alert) => {
                const badgeCls =
                  alert.severity === 'critical'
                    ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
                    : alert.severity === 'warning'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                      : 'bg-sky-100 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300';
                const Icon =
                  alert.kind === 'missed_call'
                    ? PhoneMissed
                    : alert.severity === 'critical'
                      ? AlertTriangle
                      : alert.kind === 'overdue'
                        ? Clock
                        : Star;
                return (
                  <div
                    key={alert.id}
                    className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${badgeCls}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display font-bold text-[#14213D] dark:text-white">
                            {alert.title}
                          </span>
                          <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${badgeCls}`}>
                            {alert.severity === 'critical'
                              ? c.badgeCritical
                              : alert.severity === 'warning'
                                ? c.badgeWarning
                                : c.badgeInfo}
                          </span>
                        </div>
                        <p className="text-xs text-[#64748B] dark:text-slate-400">
                          {alert.subtitle}
                        </p>
                        <p className="text-sm text-[#334155] dark:text-slate-300 line-clamp-2">
                          {alert.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onNavigate(alert.targetView)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-3.5 py-2 text-xs font-semibold text-white dark:text-[#0B1220] hover:opacity-95"
                      >
                        {alert.targetView === 'ai-review-replies' ? (
                          <Wand2 className="h-3.5 w-3.5" />
                        ) : (
                          <ArrowRight className="h-3.5 w-3.5" />
                        )}
                        {alert.actionLabel}
                      </button>

                      {alert.reputationEntry && (
                        <button
                          type="button"
                          disabled={resolvingId === alert.reputationEntry.id}
                          onClick={() => void handleMarkResolved(alert.reputationEntry!)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#334155] dark:text-slate-200 hover:bg-[#F4F7FB] dark:hover:bg-slate-800 disabled:opacity-50"
                        >
                          {resolvingId === alert.reputationEntry.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                          )}
                          {c.markResolvedBtn}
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

      {/* TAB 2: RULES & CHANNELS */}
      {tab === 'rules' && (
        <form onSubmit={(e) => void handleSaveRules(e)} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
              {c.rulesTitle}
            </h3>

            <label className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.alertLowRatingEnabled}
                onChange={(e) => setForm({ ...form, alertLowRatingEnabled: e.target.checked })}
                className="h-4 w-4 mt-0.5 rounded text-[#16B8A6]"
              />
              <span>{c.lowRatingToggle}</span>
            </label>

            <div>
              <label className={crmLabelClass}>{c.thresholdLabel}</label>
              <select
                value={form.lowRatingThreshold}
                onChange={(e) => setForm({ ...form, lowRatingThreshold: Number(e.target.value) })}
                className={crmInputClass}
              >
                <option value={1}>1 ★</option>
                <option value={2}>≤ 2 ★</option>
                <option value={3}>≤ 3 ★</option>
                <option value={4}>≤ 4 ★</option>
              </select>
            </div>

            <label className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.alertNewReviewEnabled}
                onChange={(e) => setForm({ ...form, alertNewReviewEnabled: e.target.checked })}
                className="h-4 w-4 mt-0.5 rounded text-[#16B8A6]"
              />
              <span>{c.newReviewToggle}</span>
            </label>

            <div>
              <label className={crmLabelClass}>{c.unrepliedLabel}</label>
              <input
                type="number"
                min={4}
                max={168}
                value={form.alertUnrepliedHours}
                onChange={(e) =>
                  setForm({
                    ...form,
                    alertUnrepliedHours: Math.max(4, Math.min(168, Number(e.target.value) || 24)),
                  })
                }
                className={crmInputClass}
              />
            </div>

            <label className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.alertMissedCallEnabled}
                onChange={(e) => setForm({ ...form, alertMissedCallEnabled: e.target.checked })}
                className="h-4 w-4 mt-0.5 rounded text-[#16B8A6]"
              />
              <span>{c.missedCallToggle}</span>
            </label>
          </div>

          <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
              {c.channelsTitle}
            </h3>

            <div className="space-y-2.5">
              <label className="flex items-center gap-2.5 text-sm text-[#334155] dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.notifyInApp}
                  onChange={(e) => setForm({ ...form, notifyInApp: e.target.checked })}
                  className="h-4 w-4 rounded text-[#16B8A6]"
                />
                {c.notifyInApp}
              </label>
              <label className="flex items-center gap-2.5 text-sm text-[#334155] dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.notifyEmail}
                  onChange={(e) => setForm({ ...form, notifyEmail: e.target.checked })}
                  className="h-4 w-4 rounded text-[#16B8A6]"
                />
                {c.notifyEmail}
              </label>
              <label className="flex items-center gap-2.5 text-sm text-[#334155] dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.notifySms}
                  onChange={(e) => setForm({ ...form, notifySms: e.target.checked })}
                  className="h-4 w-4 rounded text-[#16B8A6]"
                />
                {c.notifySms}
              </label>
              <label className="flex items-center gap-2.5 text-sm text-[#334155] dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.weeklyDigestEnabled}
                  onChange={(e) => setForm({ ...form, weeklyDigestEnabled: e.target.checked })}
                  className="h-4 w-4 rounded text-[#16B8A6]"
                />
                {c.weeklyDigestToggle}
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={crmLabelClass}>{c.emailLabel}</label>
                <input
                  type="email"
                  maxLength={REVIEW_ALERT_LIMITS.recipientEmail}
                  value={form.recipientEmail}
                  onChange={(e) => setForm({ ...form, recipientEmail: e.target.value })}
                  placeholder={c.emailPlaceholder}
                  className={crmInputClass}
                />
              </div>
              <div>
                <label className={crmLabelClass}>{c.phoneLabel}</label>
                <input
                  type="tel"
                  maxLength={REVIEW_ALERT_LIMITS.recipientPhone}
                  value={form.recipientPhone}
                  onChange={(e) => setForm({ ...form, recipientPhone: e.target.value })}
                  placeholder={c.phonePlaceholder}
                  className={crmInputClass}
                />
              </div>
            </div>

            <div className="pt-2 border-t border-[#E5EAF1] dark:border-slate-800 space-y-2">
              <p className="text-sm font-semibold text-[#14213D] dark:text-white">{c.quietTitle}</p>
              <p className="text-xs text-[#64748B] dark:text-slate-400">{c.quietHint}</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={crmLabelClass}>{c.quietStartLabel}</label>
                  <input
                    type="time"
                    value={form.quietHoursStart}
                    onChange={(e) => setForm({ ...form, quietHoursStart: e.target.value })}
                    className={crmInputClass}
                  />
                </div>
                <div>
                  <label className={crmLabelClass}>{c.quietEndLabel}</label>
                  <input
                    type="time"
                    value={form.quietHoursEnd}
                    onChange={(e) => setForm({ ...form, quietHoursEnd: e.target.value })}
                    className={crmInputClass}
                  />
                </div>
              </div>
            </div>

            {saveErr && <p className="text-xs text-rose-600 dark:text-rose-400">{saveErr}</p>}
            {savedBanner && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 dark:border-emerald-900/50 dark:bg-emerald-950/30 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <Check className="h-4 w-4 shrink-0" />
                {savedBanner}
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#16B8A6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#139E8F] disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {saving ? c.savingBtn : c.saveBtn}
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: WEEKLY DIGEST */}
      {tab === 'digest' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                {c.digestTitle}
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1">{c.digestSubtitle}</p>
            </div>
            <pre className="rounded-xl bg-[#F4F7FB] dark:bg-slate-900 p-4 text-sm text-[#14213D] dark:text-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
              {digestText}
            </pre>
            <button
              type="button"
              onClick={() => void handleCopyDigest()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2.5 text-sm font-semibold text-white dark:text-[#0B1220]"
            >
              {copiedDigest ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copiedDigest ? c.copiedBtn : c.copyDigestBtn}
            </button>
          </div>

          <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-3">
            <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
              {c.quickLinksTitle}
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('ai-review-replies')}
              className="w-full flex items-center justify-between rounded-xl border border-[#E5EAF1] dark:border-slate-700 px-3.5 py-2.5 text-sm font-semibold text-[#14213D] dark:text-white hover:border-[#16B8A6]"
            >
              <span className="inline-flex items-center gap-2">
                <Wand2 className="h-4 w-4 text-[#16B8A6]" />
                {c.goToReplies}
              </span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('review-to-social')}
              className="w-full flex items-center justify-between rounded-xl border border-[#E5EAF1] dark:border-slate-700 px-3.5 py-2.5 text-sm font-semibold text-[#14213D] dark:text-white hover:border-[#16B8A6]"
            >
              <span className="inline-flex items-center gap-2">
                <Share2 className="h-4 w-4 text-[#16B8A6]" />
                {c.goToSocial}
              </span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('reputation')}
              className="w-full flex items-center justify-between rounded-xl border border-[#E5EAF1] dark:border-slate-700 px-3.5 py-2.5 text-sm font-semibold text-[#14213D] dark:text-white hover:border-[#16B8A6]"
            >
              <span className="inline-flex items-center gap-2">
                <Star className="h-4 w-4 text-[#16B8A6]" />
                {c.goToReputation}
              </span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
