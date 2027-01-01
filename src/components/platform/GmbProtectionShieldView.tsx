import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Check,
  CheckCircle2,
  Copy,
  FlaskConical,
  Loader2,
  Lock,
  Mail,
  MessageCircle,
  Plug,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import type {
  ShieldAlertItem,
  ShieldBaseline,
  ShieldChannel,
  ShieldDeliveryResult,
  ShieldFieldKey,
  ShieldOpenStatus,
  ShieldProviderStatus,
  ShieldSeverity,
  ShieldStoredState,
} from '../../types/gmbShield';

interface GmbProtectionShieldViewProps {
  lang: Lang;
  businessName: string;
  address: string;
  city: string;
  primaryKeyword: string;
  onAction?: (label: string, cat?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

const STORAGE_PREFIX = 'localboost_gbp_shield_v1::';

const FIELD_META: Array<{
  key: ShieldFieldKey;
  severity: ShieldSeverity;
  labels: Record<Lang, string>;
}> = [
  { key: 'phone', severity: 'critical', labels: { fr: 'Numéro de téléphone', en: 'Phone number', es: 'Teléfono' } },
  { key: 'openStatus', severity: 'critical', labels: { fr: 'Statut d’ouverture', en: 'Open status', es: 'Estado de apertura' } },
  { key: 'primaryCategory', severity: 'critical', labels: { fr: 'Catégorie principale', en: 'Primary category', es: 'Categoría principal' } },
  { key: 'address', severity: 'critical', labels: { fr: 'Adresse officielle', en: 'Official address', es: 'Dirección oficial' } },
  { key: 'name', severity: 'high', labels: { fr: 'Nom de l’établissement', en: 'Business name', es: 'Nombre del negocio' } },
  { key: 'website', severity: 'high', labels: { fr: 'Site web', en: 'Website URL', es: 'Sitio web' } },
  { key: 'hours', severity: 'high', labels: { fr: 'Horaires d’ouverture', en: 'Opening hours', es: 'Horario' } },
  { key: 'secondaryCategories', severity: 'medium', labels: { fr: 'Catégories secondaires', en: 'Secondary categories', es: 'Categorías secundarias' } },
  { key: 'description', severity: 'medium', labels: { fr: 'Description', en: 'Description', es: 'Descripción' } },
];

const OPEN_STATUS_LABELS: Record<ShieldOpenStatus, Record<Lang, string>> = {
  open: { fr: 'Ouvert', en: 'Open', es: 'Abierto' },
  temporarily_closed: { fr: 'Temporairement fermé', en: 'Temporarily closed', es: 'Cerrado temporalmente' },
  permanently_closed: { fr: 'Définitivement fermé', en: 'Permanently closed', es: 'Cerrado permanentemente' },
};

function storageKeyFor(businessName: string, city: string): string {
  const slug = `${businessName}-${city}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return `${STORAGE_PREFIX}${slug || 'default'}`;
}

function createInitialState(
  businessName: string,
  address: string,
  city: string,
  primaryKeyword: string,
): ShieldStoredState {
  const now = new Date().toISOString();
  const fullAddress = [address, city].filter(Boolean).join(', ');
  const baseline: ShieldBaseline = {
    name: businessName || 'Mon établissement',
    phone: '',
    address: fullAddress || city || '',
    website: '',
    primaryCategory: primaryKeyword || '',
    secondaryCategories: '',
    hours: 'Lun–Ven 08:30–18:30 · Sam 09:00–13:00',
    openStatus: 'open',
    description: '',
    lockedAt: now,
  };
  return {
    baseline,
    currentSnapshot: { ...baseline },
    alerts: [],
    settings: {
      inAppEnabled: true,
      emailEnabled: true,
      emailRecipient: '',
      whatsappEnabled: false,
      whatsappNumber: '',
      checkFrequency: 'hourly',
    },
    lastCheckedAt: null,
  };
}

function loadState(
  businessName: string,
  address: string,
  city: string,
  primaryKeyword: string,
): ShieldStoredState {
  try {
    const raw = window.localStorage.getItem(storageKeyFor(businessName, city));
    if (!raw) return createInitialState(businessName, address, city, primaryKeyword);
    const parsed = JSON.parse(raw) as Partial<ShieldStoredState>;
    if (!parsed.baseline || !parsed.currentSnapshot || !parsed.settings) {
      return createInitialState(businessName, address, city, primaryKeyword);
    }
    return {
      baseline: parsed.baseline,
      currentSnapshot: parsed.currentSnapshot,
      alerts: Array.isArray(parsed.alerts) ? parsed.alerts : [],
      settings: parsed.settings,
      lastCheckedAt: parsed.lastCheckedAt ?? null,
    };
  } catch {
    return createInitialState(businessName, address, city, primaryKeyword);
  }
}

function formatFieldValue(key: ShieldFieldKey, value: string, lang: Lang): string {
  if (key === 'openStatus') {
    const status = (value as ShieldOpenStatus) || 'open';
    return OPEN_STATUS_LABELS[status]?.[lang] || value;
  }
  return value.trim() || '—';
}

export function GmbProtectionShieldView({
  lang,
  businessName,
  address,
  city,
  primaryKeyword,
  onAction,
}: GmbProtectionShieldViewProps) {
  const isFr = lang === 'fr';
  const isEs = lang === 'es';
  const tr = (fr: string, en: string, es: string) => (isFr ? fr : isEs ? es : en);

  const [state, setState] = useState<ShieldStoredState>(() =>
    loadState(businessName, address, city, primaryKeyword),
  );
  const [providers, setProviders] = useState<ShieldProviderStatus | null>(null);
  const [loadingProviders, setLoadingProviders] = useState(true);
  const [sendingAlert, setSendingAlert] = useState(false);
  const [deliveryFeedback, setDeliveryFeedback] = useState<ShieldDeliveryResult | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'alerts' | 'baseline' | 'observed' | 'settings'>('alerts');

  useEffect(() => {
    setState(loadState(businessName, address, city, primaryKeyword));
    setDeliveryFeedback(null);
    setStatusMessage(null);
  }, [businessName, address, city, primaryKeyword]);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKeyFor(businessName, city), JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, businessName, city]);

  useEffect(() => {
    let active = true;
    setLoadingProviders(true);
    fetch('/api/gbp-shield/providers', { credentials: 'include' })
      .then((res) => res.json())
      .then((data: { ok?: boolean; status?: ShieldProviderStatus }) => {
        if (active && data.ok && data.status) {
          setProviders(data.status);
        }
      })
      .catch(() => {
        // Leave null if offline
      })
      .finally(() => {
        if (active) setLoadingProviders(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const openAlerts = useMemo(
    () => state.alerts.filter((a) => a.status === 'open'),
    [state.alerts],
  );
  const criticalOpenCount = useMemo(
    () => openAlerts.filter((a) => a.severity === 'critical').length,
    [openAlerts],
  );

  const flashStatus = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? null : prev));
    }, 4500);
  };

  const dispatchNotification = async (alertsToNotify: ShieldAlertItem[]) => {
    setSendingAlert(true);
    setDeliveryFeedback(null);
    try {
      const res = await fetch('/api/gbp-shield/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          businessName: state.baseline.name || businessName,
          emailRecipient: state.settings.emailRecipient,
          whatsappNumber: state.settings.whatsappNumber,
          channels: {
            inApp: state.settings.inAppEnabled,
            email: state.settings.emailEnabled,
            whatsapp: state.settings.whatsappEnabled,
          },
          alerts: alertsToNotify.map((a) => ({
            fieldLabel: a.fieldLabel,
            severity: a.severity,
            oldValue: formatFieldValue(a.field, a.oldValue, lang),
            newValue: formatFieldValue(a.field, a.newValue, lang),
          })),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        status?: ShieldProviderStatus;
        delivery?: ShieldDeliveryResult;
      };
      if (data.status) setProviders(data.status);
      if (data.delivery) setDeliveryFeedback(data.delivery);
      return data.delivery ?? null;
    } catch {
      flashStatus(
        tr(
          'Impossible de contacter le serveur de notification pour le moment.',
          'Unable to reach the notification server right now.',
          'No se pudo contactar con el servidor de notificaciones.',
        ),
      );
      return null;
    } finally {
      setSendingAlert(false);
    }
  };

  const runDiffCheck = async (
    nextSnapshot: ShieldBaseline,
    source: ShieldAlertItem['source'],
    notifyOnDiff: boolean,
  ) => {
    const now = new Date().toISOString();
    const newAlerts: ShieldAlertItem[] = [];
    const notifiedChannels: ShieldChannel[] = [];
    if (state.settings.inAppEnabled) notifiedChannels.push('in_app');

    for (const meta of FIELD_META) {
      const oldRaw = String(state.baseline[meta.key] ?? '').trim();
      const newRaw = String(nextSnapshot[meta.key] ?? '').trim();
      if (oldRaw === newRaw) continue;
      const alreadyOpen = state.alerts.some(
        (a) => a.status === 'open' && a.field === meta.key && a.newValue === newRaw,
      );
      if (alreadyOpen) continue;
      newAlerts.push({
        id: `sh-${Date.now()}-${meta.key}-${Math.random().toString(36).slice(2, 6)}`,
        field: meta.key,
        fieldLabel: meta.labels[lang],
        severity: meta.severity,
        oldValue: oldRaw,
        newValue: newRaw,
        source,
        status: 'open',
        detectedAt: now,
        channelsNotified: [...notifiedChannels],
      });
    }

    let finalAlerts = [...newAlerts, ...state.alerts].slice(0, 60);
    setState((prev) => ({
      ...prev,
      currentSnapshot: nextSnapshot,
      alerts: finalAlerts,
      lastCheckedAt: now,
    }));

    if (newAlerts.length === 0) {
      flashStatus(
        tr(
          'Aucun écart détecté : la fiche correspond exactement à votre référence verrouillée.',
          'No discrepancy found: the profile matches your locked baseline.',
          'Sin cambios detectados: la ficha coincide con tu referencia bloqueada.',
        ),
      );
      return;
    }

    onAction?.(
      tr(
        `Bouclier GMB : ${newAlerts.length} modification(s) détectée(s) sur ${state.baseline.name}`,
        `GBP Shield: ${newAlerts.length} change(s) detected on ${state.baseline.name}`,
        `Escudo GBP: ${newAlerts.length} cambio(s) detectado(s) en ${state.baseline.name}`,
      ),
      'SEO',
    );
    setActiveTab('alerts');

    if (notifyOnDiff && (state.settings.emailEnabled || state.settings.whatsappEnabled)) {
      const delivery = await dispatchNotification(newAlerts);
      if (delivery) {
        const extra: ShieldChannel[] = [];
        if (delivery.email === 'sent') extra.push('email');
        if (delivery.whatsapp === 'sent') extra.push('whatsapp');
        if (extra.length > 0) {
          finalAlerts = finalAlerts.map((a) =>
            newAlerts.some((n) => n.id === a.id)
              ? { ...a, channelsNotified: Array.from(new Set([...a.channelsNotified, ...extra])) }
              : a,
          );
          setState((prev) => ({ ...prev, alerts: finalAlerts }));
        }
      }
    }
  };

  const handleLockBaseline = () => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      baseline: { ...prev.baseline, lockedAt: now },
      currentSnapshot: { ...prev.baseline, lockedAt: now },
      lastCheckedAt: now,
    }));
    flashStatus(
      tr(
        'Référence officielle verrouillée et synchronisée.',
        'Official baseline locked and synced.',
        'Referencia oficial bloqueada y sincronizada.',
      ),
    );
    onAction?.(
      tr(
        `Référence GMB verrouillée : ${state.baseline.name}`,
        `GBP baseline locked: ${state.baseline.name}`,
        `Referencia GBP bloqueada: ${state.baseline.name}`,
      ),
      'SEO',
    );
  };

  const handleSimulateAttack = (kind: 'phone' | 'closed' | 'category' | 'hours') => {
    const nextSnapshot: ShieldBaseline = { ...state.currentSnapshot };
    if (kind === 'phone') {
      nextSnapshot.phone = '+33 1 99 88 77 66 (suspect)';
    } else if (kind === 'closed') {
      nextSnapshot.openStatus = 'permanently_closed';
    } else if (kind === 'category') {
      nextSnapshot.primaryCategory = tr(
        'Service de dépannage générique (non conforme)',
        'Generic repair service (unapproved)',
        'Servicio genérico (no aprobado)',
      );
    } else if (kind === 'hours') {
      nextSnapshot.hours = tr('Fermé le week-end (modifié)', 'Closed on weekends (changed)', 'Cerrado fin de semana');
    }
    void runDiffCheck(nextSnapshot, 'simulation', true);
  };

  const handleRestoreAlert = (alert: ShieldAlertItem) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      currentSnapshot: {
        ...prev.currentSnapshot,
        [alert.field]: prev.baseline[alert.field],
      },
      alerts: prev.alerts.map((a) =>
        a.id === alert.id ? { ...a, status: 'restored', resolvedAt: now } : a,
      ),
    }));
    onAction?.(
      tr(`Bouclier GMB : champ « ${alert.fieldLabel} » restauré`, `GBP Shield: restored ${alert.fieldLabel}`, `Escudo GBP: ${alert.fieldLabel} restaurado`),
      'SEO',
    );
    flashStatus(
      tr(
        `Valeur officielle restaurée localement pour « ${alert.fieldLabel} ».`,
        `Official baseline restored locally for "${alert.fieldLabel}".`,
        `Valor oficial restaurado localmente para "${alert.fieldLabel}".`,
      ),
    );
  };

  const handleApproveAlert = (alert: ShieldAlertItem) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      baseline: {
        ...prev.baseline,
        [alert.field]: alert.newValue,
        lockedAt: now,
      },
      alerts: prev.alerts.map((a) =>
        a.id === alert.id ? { ...a, status: 'approved', resolvedAt: now } : a,
      ),
    }));
    onAction?.(
      tr(`Bouclier GMB : modification approuvée (${alert.fieldLabel})`, `GBP Shield: change approved (${alert.fieldLabel})`, `Escudo GBP: cambio aprobado (${alert.fieldLabel})`),
      'SEO',
    );
  };

  const handleCopyAlert = (alert: ShieldAlertItem) => {
    const text = `[Alerte LocalBoost GMB] ${state.baseline.name}\nChamp : ${alert.fieldLabel} (${alert.severity === 'critical' ? 'CRITIQUE' : alert.severity === 'high' ? 'IMPORTANT' : 'MODÉRÉ'})\nAvant : ${formatFieldValue(alert.field, alert.oldValue, lang)}\nAprès : ${formatFieldValue(alert.field, alert.newValue, lang)}\nAction recommandée : vérifier immédiatement la fiche Google Business Profile et rejeter la modification suspecte.`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(alert.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === alert.id ? null : prev));
    }, 1800);
  };

  const providerCards = [
    {
      label: tr('Alertes dans l’app', 'In-app alerts', 'Alertas en la app'),
      connected: true,
      icon: Bell,
      detail: tr('Actif immédiatement', 'Active right now', 'Activo ahora'),
    },
    {
      label: tr('E-mail (Brevo)', 'Email (Brevo)', 'Correo (Brevo)'),
      connected: Boolean(providers?.brevoConfigured),
      icon: Mail,
      detail: tr('Alerte e-mail instantanée', 'Instant email alerts', 'Alertas por correo'),
    },
    {
      label: 'WhatsApp Business',
      connected: Boolean(providers?.whatsappConfigured),
      icon: MessageCircle,
      detail: tr('API Meta Cloud (à connecter)', 'Meta Cloud API (to connect)', 'API Meta Cloud'),
    },
    {
      label: 'Google Business Profile API',
      connected: Boolean(providers?.gbpApiConfigured),
      icon: Plug,
      detail: tr('Veille 24/7 & restauration live', '24/7 live monitoring & restore', 'Vigilancia 24/7 real'),
    },
  ];

  const severityBadge = (sev: ShieldSeverity) => {
    if (sev === 'critical') {
      return 'border-rose-200 bg-rose-100 text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300';
    }
    if (sev === 'high') {
      return 'border-amber-200 bg-amber-100 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300';
    }
    return 'border-sky-200 bg-sky-100 text-sky-800 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300';
  };

  const severityLabel = (sev: ShieldSeverity) => {
    if (sev === 'critical') return tr('Critique', 'Critical', 'Crítico');
    if (sev === 'high') return tr('Important', 'High', 'Importante');
    return tr('Modéré', 'Medium', 'Moderado');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700 dark:border-rose-800/70 dark:bg-rose-950/50 dark:text-rose-300">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>{tr('Protection anti-sabotage Google Maps', 'Google Maps Anti-Sabotage Shield', 'Escudo anti-sabotaje Google Maps')}</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {tr('Bouclier & Alertes GMB', 'GBP Shield & Alerts', 'Escudo y Alertas GBP')}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            {tr(
              'Verrouillez la référence officielle de votre fiche (téléphone, horaires, catégorie, statut d’ouverture). Dès qu’un écart suspect est détecté, vous êtes averti dans l’application, par e-mail (Brevo) ou sur WhatsApp Business.',
              'Lock your profile baseline (phone, hours, category, open status). Whenever an unexpected edit is detected, get alerted in-app, by email (Brevo), or on WhatsApp Business.',
              'Bloquea la referencia oficial de tu ficha (teléfono, horarios, categoría, estado). Si se detecta un cambio inesperado, recibe alerta en la app, por correo o WhatsApp.',
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void runDiffCheck(state.currentSnapshot, 'manual_check', true)}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
        >
          <RefreshCw className="h-4 w-4" />
          <span>{tr('Vérifier maintenant', 'Run check now', 'Verificar ahora')}</span>
        </button>
      </div>

      {/* Live Critical Alert Banner */}
      {openAlerts.length > 0 && (
        <div className="flex flex-col gap-3 rounded-2xl border border-rose-300 bg-rose-50 p-4 dark:border-rose-800 dark:bg-rose-950/40 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
            <div>
              <p className="text-sm font-bold text-rose-900 dark:text-rose-200">
                {tr(
                  `${openAlerts.length} modification(s) imprévue(s) en attente (${criticalOpenCount} critique(s))`,
                  `${openAlerts.length} unexpected change(s) open (${criticalOpenCount} critical)`,
                  `${openAlerts.length} cambio(s) inesperado(s) pendiente(s) (${criticalOpenCount} crítico(s))`,
                )}
              </p>
              <p className="text-xs text-rose-700 dark:text-rose-300">
                {tr(
                  'Vérifiez immédiatement chaque écart ci-dessous pour restaurer votre valeur officielle ou approuver le changement.',
                  'Review each discrepancy below to restore your official baseline or approve the update.',
                  'Revisa cada cambio abajo para restaurar tu valor oficial o aprobar la modificación.',
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('alerts')}
            className="shrink-0 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-rose-700"
          >
            {tr('Voir les alertes', 'Review alerts', 'Ver alertas')}
          </button>
        </div>
      )}

      {/* Honest Provider Status Bar */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {providerCards.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.label}
              className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="truncate">{p.label}</span>
                </div>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{p.detail}</p>
              </div>
              <span
                className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                  loadingProviders && p.label !== providerCards[0].label
                    ? 'border-slate-200 bg-slate-100 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                    : p.connected
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                }`}
              >
                {loadingProviders && p.label !== providerCards[0].label
                  ? '...'
                  : p.connected
                    ? tr('Connecté', 'Connected', 'Conectado')
                    : tr('À connecter', 'To connect', 'Por conectar')}
              </span>
            </div>
          );
        })}
      </div>

      {/* Feedback Banner */}
      {statusMessage && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {deliveryFeedback && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
          <p className="mb-1 font-semibold text-slate-900 dark:text-white">
            {tr('Rapport d’envoi des notifications :', 'Notification delivery report:', 'Informe de entrega:')}
          </p>
          <ul className="list-disc space-y-0.5 pl-4">
            {deliveryFeedback.details.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        {[
          { id: 'alerts' as const, label: tr(`Alertes (${openAlerts.length})`, `Alerts (${openAlerts.length})`, `Alertas (${openAlerts.length})`), icon: ShieldAlert },
          { id: 'baseline' as const, label: tr('Référence verrouillée', 'Locked baseline', 'Referencia bloqueada'), icon: Lock },
          { id: 'observed' as const, label: tr('État observé / Test', 'Observed / Test', 'Estado observado / Test'), icon: FlaskConical },
          { id: 'settings' as const, label: tr('Canaux d’alerte', 'Alert channels', 'Canales de alerta'), icon: Bell },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                active
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab: Alerts */}
      {activeTab === 'alerts' && (
        <div className="space-y-4">
          {/* Quick simulation triggers so user can experience the full alert workflow today */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2">
                <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {tr('Tester le détecteur de modifications', 'Test the change detector', 'Probar el detector de cambios')}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {tr(
                      'Simulez une modification suspecte (étiquetée « Test ») pour vérifier le déclenchement de l’alerte et la restauration.',
                      'Simulate an unauthorized edit (labeled "Test") to verify alerting and restore workflow.',
                      'Simula un cambio sospechoso (etiquetado "Test") para comprobar la alerta y restauración.',
                    )}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => handleSimulateAttack('phone')}
                  className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
                >
                  {tr('Téléphone', 'Phone', 'Teléfono')}
                </button>
                <button
                  type="button"
                  onClick={() => handleSimulateAttack('closed')}
                  className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
                >
                  {tr('Fermé déf.', 'Marked closed', 'Cerrado')}
                </button>
                <button
                  type="button"
                  onClick={() => handleSimulateAttack('category')}
                  className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-medium text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                >
                  {tr('Catégorie', 'Category', 'Categoría')}
                </button>
                <button
                  type="button"
                  onClick={() => handleSimulateAttack('hours')}
                  className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-medium text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                >
                  {tr('Horaires', 'Hours', 'Horario')}
                </button>
              </div>
            </div>
          </div>

          {state.alerts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                {tr('Fiche intacte — aucune modification imprévue', 'Profile intact — no unexpected changes', 'Ficha intacta — sin cambios inesperados')}
              </h3>
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
                {tr(
                  'Configurez votre référence officielle verrouillée et vos canaux d’alerte, ou lancez un test ci-dessus pour visualiser une alerte complète.',
                  'Configure your locked baseline and alert channels, or run a test above to preview a full alert.',
                  'Configura tu referencia bloqueada y canales de alerta, o ejecuta una prueba arriba.',
                )}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {state.alerts.map((alert) => {
                const isOpen = alert.status === 'open';
                return (
                  <div
                    key={alert.id}
                    className={`rounded-2xl border p-4 shadow-sm transition ${
                      isOpen
                        ? 'border-rose-200 bg-white dark:border-rose-900/80 dark:bg-slate-900'
                        : 'border-slate-200 bg-slate-50/70 opacity-85 dark:border-slate-800 dark:bg-slate-900/50'
                    }`}
                  >
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-[11px]">
                          <span className={`rounded-full border px-2 py-0.5 font-bold uppercase ${severityBadge(alert.severity)}`}>
                            {severityLabel(alert.severity)}
                          </span>
                          <span className="font-semibold text-slate-900 dark:text-white">{alert.fieldLabel}</span>
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {alert.source === 'simulation'
                              ? tr('Test de détection', 'Detection test', 'Prueba')
                              : alert.source === 'gbp_api'
                                ? 'API Google live'
                                : tr('Vérification manuelle', 'Manual check', 'Control manual')}
                          </span>
                          {alert.status !== 'open' && (
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                              {alert.status === 'restored'
                                ? tr('Restauré', 'Restored', 'Restaurado')
                                : tr('Approuvé', 'Approved', 'Aprobado')}
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                          <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 px-3 py-2 dark:border-emerald-900/60 dark:bg-emerald-950/20">
                            <p className="text-[10px] font-semibold uppercase text-emerald-700 dark:text-emerald-400">
                              {tr('Référence officielle', 'Official baseline', 'Referencia oficial')}
                            </p>
                            <p className="mt-0.5 font-medium text-slate-900 dark:text-white break-words">
                              {formatFieldValue(alert.field, alert.oldValue, lang)}
                            </p>
                          </div>
                          <div className="rounded-lg border border-rose-200 bg-rose-50/60 px-3 py-2 dark:border-rose-900/60 dark:bg-rose-950/20">
                            <p className="text-[10px] font-semibold uppercase text-rose-700 dark:text-rose-400">
                              {tr('Valeur détectée', 'Detected value', 'Valor detectado')}
                            </p>
                            <p className="mt-0.5 font-medium text-rose-900 dark:text-rose-200 break-words">
                              {formatFieldValue(alert.field, alert.newValue, lang)}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                          <span>{new Date(alert.detectedAt).toLocaleString(isFr ? 'fr-FR' : isEs ? 'es-ES' : 'en-US')}</span>
                          <span>·</span>
                          <span>
                            {tr('Canaux :', 'Channels:', 'Canales:')}{' '}
                            {alert.channelsNotified.map((c) => (c === 'in_app' ? 'App' : c === 'email' ? 'E-mail' : 'WhatsApp')).join(', ') || 'App'}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopyAlert(alert)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {copiedId === alert.id ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                          <span>{copiedId === alert.id ? tr('Copié', 'Copied', 'Copiado') : tr('Copier', 'Copy', 'Copiar')}</span>
                        </button>
                        {isOpen && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleRestoreAlert(alert)}
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                              <span>{tr('Restaurer', 'Restore', 'Restaurar')}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleApproveAlert(alert)}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>{tr('Approuver', 'Approve', 'Aprobar')}</span>
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              alerts: prev.alerts.filter((a) => a.id !== alert.id),
                            }))
                          }
                          aria-label={tr('Supprimer', 'Delete', 'Eliminar')}
                          className="rounded-lg border border-slate-200 p-1.5 text-slate-400 hover:text-rose-600 dark:border-slate-700 dark:hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab: Locked Baseline */}
      {activeTab === 'baseline' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                {tr('Référence officielle verrouillée', 'Official locked baseline', 'Referencia oficial bloqueada')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tr(
                  'Toute différence par rapport à ces champs déclenche une alerte.',
                  'Any mismatch against these values triggers an alert.',
                  'Cualquier diferencia respecto a estos campos genera una alerta.',
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLockBaseline}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>{tr('Verrouiller cette référence', 'Lock baseline', 'Bloquear referencia')}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {FIELD_META.map((meta) => (
              <div key={meta.key} className={meta.key === 'description' ? 'md:col-span-2' : ''}>
                <label className="mb-1 flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                  <span>{meta.labels[lang]}</span>
                  <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${severityBadge(meta.severity)}`}>
                    {severityLabel(meta.severity)}
                  </span>
                </label>
                {meta.key === 'openStatus' ? (
                  <select
                    value={state.baseline.openStatus}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        baseline: { ...prev.baseline, openStatus: e.target.value as ShieldOpenStatus },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="open">{OPEN_STATUS_LABELS.open[lang]}</option>
                    <option value="temporarily_closed">{OPEN_STATUS_LABELS.temporarily_closed[lang]}</option>
                    <option value="permanently_closed">{OPEN_STATUS_LABELS.permanently_closed[lang]}</option>
                  </select>
                ) : meta.key === 'description' ? (
                  <textarea
                    rows={3}
                    value={state.baseline.description}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        baseline: { ...prev.baseline, description: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                ) : (
                  <input
                    type="text"
                    value={state.baseline[meta.key]}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        baseline: { ...prev.baseline, [meta.key]: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Observed Snapshot / Manual Check */}
      {activeTab === 'observed' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                {tr('État observé sur Google Maps', 'Observed Google Maps snapshot', 'Estado observado en Google Maps')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tr(
                  'En attendant la connexion OAuth Google Business Profile, vous pouvez saisir ici toute valeur modifiée repérée sur la fiche publique pour générer et notifier l’alerte.',
                  'Until GBP OAuth is connected, enter any public listing change here to trigger alerts and track restoration.',
                  'Mientras se conecta la API oficial de Google, introduce aquí cualquier cambio detectado para generar la alerta.',
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void runDiffCheck(state.currentSnapshot, 'manual_check', true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{tr('Comparer à la référence', 'Compare against baseline', 'Comparar con referencia')}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {FIELD_META.map((meta) => {
              const changed =
                String(state.baseline[meta.key] ?? '').trim() !==
                String(state.currentSnapshot[meta.key] ?? '').trim();
              return (
                <div key={meta.key} className={meta.key === 'description' ? 'md:col-span-2' : ''}>
                  <label className="mb-1 flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                    <span>{meta.labels[lang]}</span>
                    {changed && (
                      <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                        {tr('Écart détecté', 'Mismatch', 'Diferencia')}
                      </span>
                    )}
                  </label>
                  {meta.key === 'openStatus' ? (
                    <select
                      value={state.currentSnapshot.openStatus}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          currentSnapshot: {
                            ...prev.currentSnapshot,
                            openStatus: e.target.value as ShieldOpenStatus,
                          },
                        }))
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                      <option value="open">{OPEN_STATUS_LABELS.open[lang]}</option>
                      <option value="temporarily_closed">{OPEN_STATUS_LABELS.temporarily_closed[lang]}</option>
                      <option value="permanently_closed">{OPEN_STATUS_LABELS.permanently_closed[lang]}</option>
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={state.currentSnapshot[meta.key]}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          currentSnapshot: { ...prev.currentSnapshot, [meta.key]: e.target.value },
                        }))
                      }
                      className={`w-full rounded-xl border px-3 py-2 text-sm dark:text-white ${
                        changed
                          ? 'border-rose-400 bg-rose-50/40 dark:border-rose-700 dark:bg-rose-950/20'
                          : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab: Notification Settings */}
      {activeTab === 'settings' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {tr('Canaux de notification immédiate', 'Instant alert channels', 'Canales de alerta instantánea')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {tr(
                'Choisissez comment prévenir le propriétaire ou l’équipe dès qu’une modification imprévue survient.',
                'Choose how to notify the owner or management team as soon as an unexpected change occurs.',
                'Elige cómo avisar al propietario o al equipo cuando se detecte un cambio inesperado.',
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* In-App */}
            <label className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <input
                type="checkbox"
                checked={state.settings.inAppEnabled}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    settings: { ...prev.settings, inAppEnabled: e.target.checked },
                  }))
                }
                className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {tr('Notification dans l’application', 'In-app alert', 'Alerta en la app')}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {tr('Bandeau d’alerte immédiat et journal des changements.', 'Immediate alert banner and change log.', 'Banner inmediato y registro de cambios.')}
                </p>
              </div>
            </label>

            {/* Frequency */}
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {tr('Fréquence de contrôle (avec API Google)', 'Check frequency (with Google API)', 'Frecuencia de control')}
              </label>
              <select
                value={state.settings.checkFrequency}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    settings: {
                      ...prev.settings,
                      checkFrequency: e.target.value as 'hourly' | 'daily' | 'manual',
                    },
                  }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="hourly">{tr('Toutes les heures (recommandé)', 'Hourly (recommended)', 'Cada hora')}</option>
                <option value="daily">{tr('Quotidienne', 'Daily', 'Diaria')}</option>
                <option value="manual">{tr('Manuelle uniquement', 'Manual only', 'Solo manual')}</option>
              </select>
            </div>

            {/* Email (Brevo) */}
            <div className="space-y-2 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <input
                  type="checkbox"
                  checked={state.settings.emailEnabled}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, emailEnabled: e.target.checked },
                    }))
                  }
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                />
                <Mail className="h-4 w-4 text-slate-500" />
                <span>{tr('Alerte par e-mail (Brevo)', 'Email alert (Brevo)', 'Alerta por correo (Brevo)')}</span>
              </label>
              <input
                type="email"
                value={state.settings.emailRecipient}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    settings: { ...prev.settings, emailRecipient: e.target.value },
                  }))
                }
                placeholder="proprietaire@entreprise.fr"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            {/* WhatsApp */}
            <div className="space-y-2 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <input
                  type="checkbox"
                  checked={state.settings.whatsappEnabled}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, whatsappEnabled: e.target.checked },
                    }))
                  }
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                />
                <MessageCircle className="h-4 w-4 text-emerald-600" />
                <span>WhatsApp Business</span>
              </label>
              <input
                type="tel"
                value={state.settings.whatsappNumber}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    settings: { ...prev.settings, whatsappNumber: e.target.value },
                  }))
                }
                placeholder="+33612345678"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={sendingAlert}
              onClick={() => void dispatchNotification(openAlerts.slice(0, 5))}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
            >
              {sendingAlert ? <Loader2 className="h-4 w-4 animate-spin" /> : <Bell className="h-4 w-4" />}
              <span>{tr('Tester l’envoi d’alerte', 'Send test alert', 'Probar envío de alerta')}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
