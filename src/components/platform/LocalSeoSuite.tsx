import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bot,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Copy,
  Globe,
  Grid,
  Lock,
  Plus,
  RefreshCw,
  Save,
  Send,
  Shield,
  ShieldAlert,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import type { EntitlementServiceId, LocalSeoClientState } from '../../types/rbac';
import { DEFAULT_LOCAL_SEO_STATE } from '../../data/serviceCatalog';
import { useAuth } from '../../context/AuthContext';
import { GeoRadialScanner } from './GeoRadialScanner';
import { CompetitorsView, ReviewsInboxView, StatsView } from './GrowthModules';
import { getRankPinStyle } from '../../utils/geoGrid';

export type LocalSeoTabId =
  | 'overview'
  | 'audit'
  | 'geogrid'
  | 'reviews'
  | 'posts'
  | 'ai'
  | 'protection'
  | 'citations'
  | 'schema'
  | 'competitors';

interface LocalSeoSuiteProps {
  lang: Lang;
  businessName: string;
  allowedServices: EntitlementServiceId[];
  targetClientUid?: string;
  canEdit?: boolean;
  credits?: number;
  onAddCredits?: (delta: number) => void;
  onLog?: (label: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
  initialTab?: LocalSeoTabId;
}

const AUDIT_LABELS: Array<{ id: string; en: string; fr: string; es: string; factorCount: number }> = [
  { id: 'categories', en: 'Primary & Secondary Categories', fr: 'Catégories principale & secondaires', es: 'Categorías principal y secundarias', factorCount: 12 },
  { id: 'nap', en: 'NAP Consistency (Name / Address / Phone)', fr: 'Cohérence NAP (Nom / Adresse / Tél.)', es: 'Consistencia NAP', factorCount: 14 },
  { id: 'hours', en: 'Opening & Special Holiday Hours', fr: 'Horaires normaux & jours fériés', es: 'Horarios y festivos', factorCount: 8 },
  { id: 'description', en: 'Local Keyword Description (750 chars)', fr: 'Description optimisée mots-clés', es: 'Descripción optimizada', factorCount: 10 },
  { id: 'services', en: 'Services Menu & Pricing Catalog', fr: 'Catalogue des services & tarifs', es: 'Catálogo de servicios', factorCount: 11 },
  { id: 'photos', en: 'Geotagged Photos & Short Videos', fr: 'Photos & courtes vidéos récentes', es: 'Fotos y vídeos recientes', factorCount: 12 },
  { id: 'posts', en: 'Weekly Google Posts Cadence (3/wk)', fr: 'Rythme Google Posts (3/sem.)', es: 'Frecuencia Google Posts', factorCount: 9 },
  { id: 'reviews', en: 'Review Velocity & Keyword Replies', fr: 'Vélocité d’avis & réponses IA', es: 'Velocidad de reseñas', factorCount: 12 },
  { id: 'qa', en: 'Google Q&A Seeded Answers', fr: 'Questions / Réponses pré-remplies', es: 'Preguntas y respuestas', factorCount: 6 },
  { id: 'booking', en: 'Direct Booking & WhatsApp Links', fr: 'Liens de réservation & WhatsApp', es: 'Enlaces de reserva', factorCount: 7 },
  { id: 'speed', en: 'Landing Page Core Web Vitals', fr: 'Vitesse mobile de la page liée', es: 'Velocidad web móvil', factorCount: 8 },
  { id: 'schema', en: 'LocalBusiness JSON-LD Schema', fr: 'Balisage JSON-LD LocalBusiness', es: 'Schema LocalBusiness', factorCount: 7 },
];

const TAB_CONFIG: Array<{
  id: LocalSeoTabId;
  requiredService?: EntitlementServiceId[];
  icon: typeof Activity;
  label: { en: string; fr: string; es: string };
}> = [
  { id: 'overview', icon: Activity, label: { en: 'Overview', fr: 'Vue d’ensemble', es: 'Resumen' } },
  { id: 'audit', requiredService: ['local_seo_audit_116'], icon: ClipboardCheck, label: { en: '116 Audit', fr: 'Audit 116', es: 'Auditoría 116' } },
  { id: 'geogrid', requiredService: ['local_seo_geogrid_49'], icon: Grid, label: { en: '49 Geo-Grid', fr: 'Grille 49 pts', es: 'Mapa 49 pts' } },
  { id: 'reviews', requiredService: ['local_seo_reviews_300', 'local_seo_reactivation_300'], icon: Star, label: { en: 'Reviews 300', fr: 'Avis 300/m', es: 'Reseñas 300' } },
  { id: 'posts', requiredService: ['local_seo_posts_photos'], icon: Calendar, label: { en: 'Posts 3/wk', fr: 'Posts 3/sem', es: 'Posts 3/sem' } },
  { id: 'ai', requiredService: ['local_seo_ai_visibility'], icon: Bot, label: { en: 'AI Visibility', fr: 'Visibilité IA', es: 'Visibilidad IA' } },
  { id: 'protection', requiredService: ['local_seo_gmb_protection'], icon: Shield, label: { en: 'GMB 24/7', fr: 'Protection 24/7', es: 'Protección' } },
  { id: 'citations', requiredService: ['local_seo_citations_120'], icon: Globe, label: { en: '120 Directories', fr: '120 Annuaires', es: '120 Directorios' } },
  { id: 'schema', requiredService: ['schema_review_widgets'], icon: Code2, label: { en: 'Schema & Widget', fr: 'Schema & Widget', es: 'Schema y Widget' } },
  { id: 'competitors', requiredService: ['local_seo_competitors', 'local_seo_reports'], icon: Users, label: { en: 'Competitors & Stats', fr: 'Concurrents & Stats', es: 'Competidores' } },
];

function build7x7Ranks(seedStr: string): number[] {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i += 1) seed = (seed * 33 + seedStr.charCodeAt(i)) % 997;
  const ranks: number[] = [];
  for (let row = 0; row < 7; row += 1) {
    for (let col = 0; col < 7; col += 1) {
      const dist = Math.hypot(row - 3, col - 3);
      const noise = ((seed + row * 17 + col * 11) % 5) - 2;
      const val = Math.max(1, Math.min(18, Math.round(1 + dist * 2.1 + noise * 0.6)));
      ranks.push(val);
    }
  }
  return ranks;
}

export function LocalSeoSuite({
  lang,
  businessName,
  allowedServices,
  targetClientUid,
  canEdit = true,
  credits = 1200,
  onAddCredits = () => {},
  onLog = () => {},
  initialTab = 'overview',
}: LocalSeoSuiteProps) {
  const { user, authFetch } = useAuth();
  const [state, setState] = useState<LocalSeoClientState>({
    ...DEFAULT_LOCAL_SEO_STATE,
    businessName: businessName || DEFAULT_LOCAL_SEO_STATE.businessName,
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');
  const [geoMode, setGeoMode] = useState<'grid49' | 'radial'>('grid49');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostDay, setNewPostDay] = useState(16);
  const [newPostType, setNewPostType] = useState<'Update' | 'Offer' | 'Event' | 'Photo' | 'Video'>('Update');
  const [batchAmount, setBatchAmount] = useState(15);
  const [activeTab, setActiveTab] = useState<LocalSeoTabId>(initialTab);

  const allowedSet = useMemo(() => new Set(allowedServices), [allowedServices]);

  const hasAny = useCallback(
    (reqs?: EntitlementServiceId[]) => !reqs || reqs.length === 0 || reqs.some((id) => allowedSet.has(id)),
    [allowedSet],
  );

  const visibleTabs = useMemo(() => TAB_CONFIG.filter((tab) => hasAny(tab.requiredService)), [hasAny]);

  useEffect(() => {
    if (!visibleTabs.some((t) => t.id === activeTab)) {
      setActiveTab('overview');
    }
  }, [activeTab, visibleTabs]);

  const loadState = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const qs = targetClientUid ? `?clientUid=${encodeURIComponent(targetClientUid)}` : '';
      const res = await authFetch(`/api/client/local-seo${qs}`);
      if (res.ok) {
        const data = (await res.json()) as { state?: LocalSeoClientState };
        if (data.state) setState(data.state);
      }
    } catch {
      // Keep default state in preview/offline mode
    } finally {
      setLoading(false);
    }
  }, [user, targetClientUid, authFetch]);

  useEffect(() => {
    void loadState();
  }, [loadState]);

  const persistState = useCallback(
    async (next: LocalSeoClientState, logLabel?: string) => {
      setState(next);
      if (logLabel) onLog(logLabel, 'SEO');
      if (!user || !canEdit) return;
      setSaving(true);
      setSaveMsg('');
      try {
        const qs = targetClientUid ? `?clientUid=${encodeURIComponent(targetClientUid)}` : '';
        const res = await authFetch(`/api/client/local-seo${qs}`, {
          method: 'PUT',
          body: JSON.stringify({ state: next }),
        });
        if (res.ok) {
          const data = (await res.json()) as { state?: LocalSeoClientState };
          if (data.state) setState(data.state);
          setSaveMsg(lang === 'fr' ? 'Enregistré' : lang === 'es' ? 'Guardado' : 'Saved');
          setTimeout(() => setSaveMsg(''), 2200);
        }
      } catch {
        setSaveMsg(lang === 'fr' ? 'Erreur de sauvegarde' : 'Save error');
      } finally {
        setSaving(false);
      }
    },
    [user, canEdit, targetClientUid, authFetch, lang, onLog],
  );

  const auditScore = useMemo(() => {
    const entries = AUDIT_LABELS;
    const total = entries.reduce((sum, item) => sum + item.factorCount, 0);
    const earned = entries.reduce((sum, item) => {
      const status = state.auditChecks[item.id] ?? 'warn';
      return sum + (status === 'ok' ? item.factorCount : status === 'warn' ? item.factorCount * 0.55 : item.factorCount * 0.15);
    }, 0);
    return Math.round((earned / total) * 100);
  }, [state.auditChecks]);

  const gridRanks = useMemo(
    () => build7x7Ranks(`${state.businessName}|${state.primaryKeyword}|${state.city}`),
    [state.businessName, state.primaryKeyword, state.city],
  );
  const top3Count = gridRanks.filter((r) => r <= 3).length;

  const copyText = (id: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
    onLog(lang === 'fr' ? 'Extrait copié dans le presse-papiers' : 'Snippet copied to clipboard', 'SEO');
  };

  const schemaJson = useMemo(
    () =>
      JSON.stringify(
        {
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: state.businessName,
          address: {
            '@type': 'PostalAddress',
            addressLocality: state.city,
          },
          telephone: state.whatsappAlertNumber,
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.9',
            reviewCount: 128 + state.reviewRequestsSent,
          },
        },
        null,
        2,
      ),
    [state.businessName, state.city, state.whatsappAlertNumber, state.reviewRequestsSent],
  );

  const widgetSnippet = `<div id="localboost-reviews" data-business="${state.businessName.replace(/"/g, '')}" data-theme="light"></div>\n<script src="https://cdn.localboost.app/widgets/reviews.js" async></script>`;

  const cycleAuditStatus = (id: string) => {
    if (!canEdit) return;
    const current = state.auditChecks[id] ?? 'warn';
    const nextStatus: 'ok' | 'warn' | 'fix' = current === 'ok' ? 'warn' : current === 'warn' ? 'fix' : 'ok';
    const next = {
      ...state,
      auditChecks: { ...state.auditChecks, [id]: nextStatus },
    };
    void persistState(
      next,
      lang === 'fr' ? `Facteur audit « ${id} » passé en ${nextStatus.toUpperCase()}` : `Audit factor "${id}" set to ${nextStatus.toUpperCase()}`,
    );
  };

  const sendReviewBatch = (kind: 'reviews' | 'reactivation') => {
    if (!canEdit) return;
    if (kind === 'reviews') {
      const nextCount = Math.min(state.reviewRequestsQuota, state.reviewRequestsSent + batchAmount);
      void persistState(
        { ...state, reviewRequestsSent: nextCount },
        lang === 'fr' ? `+${batchAmount} invitations d’avis 5★ envoyées` : `+${batchAmount} 5-star review requests queued`,
      );
    } else {
      const nextCount = Math.min(state.reactivationQuota, state.reactivationSent + batchAmount);
      void persistState(
        { ...state, reactivationSent: nextCount },
        lang === 'fr' ? `+${batchAmount} relances anciens clients envoyées` : `+${batchAmount} reactivation invites queued`,
      );
    }
  };

  const handleAddPost = (e: FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !canEdit) return;
    const post = {
      id: `p-${Date.now()}`,
      day: Math.max(1, Math.min(31, newPostDay)),
      title: newPostTitle.trim(),
      type: newPostType,
    };
    const isMedia = newPostType === 'Photo' || newPostType === 'Video';
    const next: LocalSeoClientState = {
      ...state,
      scheduledPosts: [...state.scheduledPosts, post].sort((a, b) => a.day - b.day),
      weeklyPostsPublished: isMedia ? state.weeklyPostsPublished : Math.min(state.weeklyPostsGoal, state.weeklyPostsPublished + 1),
      weeklyPhotosPublished: isMedia ? Math.min(state.weeklyPhotosGoal, state.weeklyPhotosPublished + 1) : state.weeklyPhotosPublished,
    };
    setNewPostTitle('');
    void persistState(next, lang === 'fr' ? `Publication ${newPostType} planifiée le jour ${post.day}` : `${newPostType} scheduled for day ${post.day}`);
  };

  const toggleDirectoryStatus = (dirId: string) => {
    if (!canEdit) return;
    const updated = state.directoryItems.map((item) => {
      if (item.id !== dirId) return item;
      const nextStatus: 'verified' | 'pending' | 'mismatch' =
        item.status === 'verified' ? 'pending' : item.status === 'pending' ? 'mismatch' : 'verified';
      return { ...item, status: nextStatus, napOk: nextStatus !== 'mismatch' };
    });
    const verifiedCount = updated.filter((d) => d.status === 'verified').length;
    const scaled = Math.max(state.citationsActive, Math.round((verifiedCount / updated.length) * state.citationsTarget));
    void persistState(
      { ...state, directoryItems: updated, citationsActive: Math.min(state.citationsTarget, scaled) },
      lang === 'fr' ? 'Statut d’annuaire local mis à jour' : 'Directory status updated',
    );
  };

  const toggleAlertResolved = (alertId: string) => {
    if (!canEdit) return;
    const updated = state.protectionAlerts.map((a) => (a.id === alertId ? { ...a, resolved: !a.resolved } : a));
    void persistState({ ...state, protectionAlerts: updated }, lang === 'fr' ? 'Alerte GMB traitée' : 'GMB alert updated');
  };

  const triggerTestProtectionAlert = () => {
    if (!canEdit) return;
    const alert = {
      id: `alt-${Date.now()}`,
      field: 'Business Description',
      message:
        lang === 'fr'
          ? 'Tentative de modification externe détectée et bloquée. Alerte WhatsApp prête.'
          : 'External profile edit detected and paused. WhatsApp alert dispatched.',
      at: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      resolved: false,
    };
    void persistState(
      { ...state, protectionAlerts: [alert, ...state.protectionAlerts].slice(0, 12) },
      lang === 'fr' ? 'Test alerte protection GMB 24/7 déclenché' : 'Test 24/7 GMB protection alert logged',
    );
  };

  return (
    <div className="space-y-5">
      {/* Header matching marketing mockup aesthetic */}
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] overflow-hidden shadow-sm">
        <div className="h-1 w-full bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
        <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16B8A6]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#0E7A6E] dark:text-[#2DD4BF]">
                <Sparkles className="h-3 w-3" />
                {lang === 'fr' ? 'SERVICE 01 · SEO LOCAL & AVIS' : lang === 'es' ? 'SERVICIO 01 · SEO LOCAL' : 'SERVICE 01 · LOCAL SEO & REVIEWS'}
              </span>
              {loading && <RefreshCw className="h-3.5 w-3.5 animate-spin text-[#16B8A6]" />}
              {saveMsg && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {saveMsg}
                </span>
              )}
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#14213D] dark:text-white tracking-tight">
              {state.businessName}
            </h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400 font-mono-data">
              {state.city} · {lang === 'fr' ? 'Mot-clé :' : 'Keyword:'} &ldquo;{state.primaryKeyword}&rdquo; · {visibleTabs.length - 1}{' '}
              {lang === 'fr' ? 'modules autorisés' : 'enabled modules'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {canEdit && (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={state.primaryKeyword}
                  onChange={(e) => setState((prev) => ({ ...prev, primaryKeyword: e.target.value }))}
                  placeholder={lang === 'fr' ? 'Mot-clé principal' : 'Primary keyword'}
                  className="w-40 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-2 text-xs text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                />
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void persistState(state, lang === 'fr' ? 'Configuration SEO local sauvegardée' : 'Local SEO settings saved')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-3.5 py-2 text-xs font-bold text-white dark:text-[#0B1426] hover:opacity-90 disabled:opacity-50"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{lang === 'fr' ? 'Sauvegarder' : 'Save'}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Sub-navigation bar */}
        <div className="border-t border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-[#081020] px-4 py-2 overflow-x-auto">
          <div className="flex items-center gap-1.5 min-w-max">
            {visibleTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426] shadow-xs'
                      : 'text-[#475569] dark:text-slate-300 hover:bg-white dark:hover:bg-white/10'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── OVERVIEW TAB ─────────────────────────────────────────────────── */}
      {activeTab === 'overview' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
            {[
              {
                label: lang === 'fr' ? 'Score audit 116 facteurs' : '116-Factor Audit Score',
                value: `${auditScore}/100`,
                meta: lang === 'fr' ? 'Suivi hebdomadaire' : 'Weekly auto-check',
                tone: 'text-[#0E7A6E] dark:text-[#2DD4BF]',
                tab: 'audit' as LocalSeoTabId,
                allowed: hasAny(['local_seo_audit_116']),
              },
              {
                label: lang === 'fr' ? 'Top 3 Google Maps' : 'Google Maps Top-3 Pins',
                value: `${top3Count}/49`,
                meta: lang === 'fr' ? 'Grille 7×7 interactive' : '7×7 geo-grid coverage',
                tone: 'text-emerald-600 dark:text-emerald-400',
                tab: 'geogrid' as LocalSeoTabId,
                allowed: hasAny(['local_seo_geogrid_49']),
              },
              {
                label: lang === 'fr' ? 'Demandes d’avis ce mois' : 'Review Requests (Mo)',
                value: `${state.reviewRequestsSent}/${state.reviewRequestsQuota}`,
                meta: lang === 'fr' ? `Relances : ${state.reactivationSent}/${state.reactivationQuota}` : `Reactivation: ${state.reactivationSent}/${state.reactivationQuota}`,
                tone: 'text-[#14213D] dark:text-white',
                tab: 'reviews' as LocalSeoTabId,
                allowed: hasAny(['local_seo_reviews_300', 'local_seo_reactivation_300']),
              },
              {
                label: lang === 'fr' ? 'Annuaires & citations' : 'Local Directories',
                value: `${state.citationsActive}/${state.citationsTarget}`,
                meta: state.protectionEnabled
                  ? lang === 'fr' ? 'Protection 24/7 active' : '24/7 Protection ON'
                  : lang === 'fr' ? 'Protection en pause' : 'Protection paused',
                tone: 'text-[#14213D] dark:text-white',
                tab: 'citations' as LocalSeoTabId,
                allowed: hasAny(['local_seo_citations_120']),
              },
            ].map((kpi) => (
              <button
                key={kpi.label}
                type="button"
                disabled={!kpi.allowed}
                onClick={() => kpi.allowed && setActiveTab(kpi.tab)}
                className="text-left rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 hover:border-[#16B8A6] transition-colors disabled:opacity-60"
              >
                <p className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400">{kpi.label}</p>
                <p className={`mt-1.5 font-display text-3xl font-extrabold ${kpi.tone}`}>{kpi.value}</p>
                <p className="mt-1 text-[11px] text-[#64748B] dark:text-slate-400 flex items-center gap-1">
                  {!kpi.allowed && <Lock className="h-3 w-3" />}
                  <span>{kpi.allowed ? kpi.meta : lang === 'fr' ? 'Non inclus dans l’accès' : 'Locked by admin'}</span>
                </p>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Compact 7x7 Preview */}
            <div className="lg:col-span-6 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
                    {lang === 'fr' ? 'Aperçu Grille Géo-Locale 49 pts' : '49-Point Geo-Grid Preview'}
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-slate-400">
                    {state.primaryKeyword} · {state.city}
                  </p>
                </div>
                {hasAny(['local_seo_geogrid_49']) && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('geogrid')}
                    className="text-xs font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
                  >
                    {lang === 'fr' ? 'Ouvrir →' : 'Open →'}
                  </button>
                )}
              </div>
              <div className="grid grid-cols-7 gap-1.5 max-w-[330px] mx-auto">
                {gridRanks.map((rank, i) => {
                  const style = getRankPinStyle(rank);
                  return (
                    <div
                      key={i}
                      className="h-9 w-9 mx-auto rounded-full flex items-center justify-center font-mono-data text-[11px] font-bold shadow-xs"
                      style={{ backgroundColor: style.fill, color: style.text }}
                    >
                      {rank}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Weekly Execution & AI Engines */}
            <div className="lg:col-span-6 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
              <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
                {lang === 'fr' ? 'Rythme hebdomadaire & visibilité IA' : 'Weekly Cadence & AI Visibility'}
              </h3>
              <div className="space-y-3 text-xs tabular-nums">
                {[
                  { label: lang === 'fr' ? 'Google Posts publiés / semaine' : 'Google Posts / week', val: state.weeklyPostsPublished, max: state.weeklyPostsGoal, color: 'bg-[#16B8A6]' },
                  { label: lang === 'fr' ? 'Photos & vidéos / semaine' : 'Photos & videos / week', val: state.weeklyPhotosPublished, max: state.weeklyPhotosGoal, color: 'bg-[#618EFF]' },
                  { label: lang === 'fr' ? 'Quota avis 5★ mensuel' : '5-Star review requests', val: state.reviewRequestsSent, max: state.reviewRequestsQuota, color: 'bg-emerald-500' },
                  { label: lang === 'fr' ? 'Relance anciens clients' : 'Past-customer reactivation', val: state.reactivationSent, max: state.reactivationQuota, color: 'bg-[#F4B942]' },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between font-medium">
                      <span className="text-[#334155] dark:text-slate-300">{bar.label}</span>
                      <span className="font-mono-data font-bold text-[#14213D] dark:text-white">
                        {bar.val} / {bar.max}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${bar.color} transition-all`}
                        style={{ width: `${Math.min(100, Math.round((bar.val / Math.max(1, bar.max)) * 100))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                {state.aiCitations.map((eng) => (
                  <div key={eng.engine} className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/5 p-2.5 text-center">
                    <p className="text-[11px] font-bold text-[#14213D] dark:text-white">{eng.engine}</p>
                    <p className={`text-[10px] font-semibold mt-0.5 ${eng.cited ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
                      {eng.status}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 116-FACTOR AUDIT TAB ─────────────────────────────────────────── */}
      {activeTab === 'audit' && hasAny(['local_seo_audit_116']) && (
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-extrabold text-[#14213D] dark:text-white">
                {lang === 'fr' ? 'Audit GBP en 116 facteurs & correctifs hebdomadaires' : '116-Factor GBP Audit & Weekly Fixes'}
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                {lang === 'fr' ? 'Cliquez sur un bloc pour mettre à jour son statut (OK / À surveiller / À corriger).' : 'Click any row to cycle status (OK / Warn / Fix).'}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right tabular-nums">
                <p className="font-display text-3xl font-extrabold text-[#0E7A6E] dark:text-[#2DD4BF]">{auditScore}</p>
                <p className="text-[10px] font-semibold text-[#64748B] uppercase tracking-wider">/ 100</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {AUDIT_LABELS.map((item) => {
              const st = state.auditChecks[item.id] ?? 'warn';
              const tone =
                st === 'ok'
                  ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : st === 'warn'
                  ? 'border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                  : 'border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => cycleAuditStatus(item.id)}
                  className="text-left rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/[0.03] p-4 hover:border-[#16B8A6] transition-colors flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold text-[#14213D] dark:text-white leading-snug">{item[lang]}</p>
                    <span className={`shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase ${tone}`}>
                      {st}
                    </span>
                  </div>
                  <p className="text-[11px] font-mono-data text-[#64748B] dark:text-slate-400">
                    {item.factorCount} {lang === 'fr' ? 'points vérifiés' : 'factors'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── 49-POINT GEO-GRID TAB ────────────────────────────────────────── */}
      {activeTab === 'geogrid' && hasAny(['local_seo_geogrid_49']) && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4">
            <div className="inline-flex rounded-lg bg-[#F7F9FC] dark:bg-white/5 border border-[#E5EAF1] dark:border-white/10 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setGeoMode('grid49')}
                className={`rounded-md px-3 py-1.5 ${geoMode === 'grid49' ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]' : 'text-[#475569] dark:text-slate-300'}`}
              >
                {lang === 'fr' ? 'Grille 7×7 (49 pts)' : '7×7 Grid (49 pts)'}
              </button>
              <button
                type="button"
                onClick={() => setGeoMode('radial')}
                className={`rounded-md px-3 py-1.5 ${geoMode === 'radial' ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]' : 'text-[#475569] dark:text-slate-300'}`}
              >
                {lang === 'fr' ? 'Scanner radial' : 'Radial Scanner'}
              </button>
            </div>
            <span className="text-xs font-mono-data font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
              Top 3 : {top3Count}/49 ({Math.round((top3Count / 49) * 100)}%)
            </span>
          </div>

          {geoMode === 'grid49' ? (
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-6">
              <div className="grid grid-cols-7 gap-2.5 max-w-[460px] mx-auto">
                {gridRanks.map((rank, i) => {
                  const style = getRankPinStyle(rank);
                  return (
                    <div
                      key={i}
                      title={`Pin #${i + 1}: Rank #${rank}`}
                      className="aspect-square rounded-full flex items-center justify-center font-mono-data text-sm font-extrabold shadow-sm border border-white/60 dark:border-black/20"
                      style={{ backgroundColor: style.fill, color: style.text }}
                    >
                      {rank}
                    </div>
                  );
                })}
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-4 text-[11px] font-semibold text-[#475569] dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-[#10B981]" /> #1–3</span>
                <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-[#84CC16]" /> #4–6</span>
                <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-[#F59E0B]" /> #7–10</span>
                <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-[#EF4444]" /> #11+</span>
              </div>
            </div>
          ) : (
            <GeoRadialScanner
              lang={lang}
              businessName={state.businessName}
              businessAddress={state.city}
              keyword={state.primaryKeyword}
              onKeywordChange={(kw) => setState((prev) => ({ ...prev, primaryKeyword: kw }))}
              credits={credits}
              onAddCredits={onAddCredits}
              onScanComplete={(cost, label) => {
                onAddCredits(-cost);
                onLog(label, 'SEO');
              }}
            />
          )}
        </div>
      )}

      {/* ── REVIEWS & REACTIVATION TAB ───────────────────────────────────── */}
      {activeTab === 'reviews' && hasAny(['local_seo_reviews_300', 'local_seo_reactivation_300']) && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hasAny(['local_seo_reviews_300']) && (
              <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white">
                    {lang === 'fr' ? 'Demandes d’avis 5★ (SMS / WhatsApp / QR)' : '5-Star Review Requests'}
                  </h3>
                  <span className="font-mono-data text-xs font-bold text-[#0E7A6E] dark:text-[#2DD4BF]">
                    {state.reviewRequestsSent} / {state.reviewRequestsQuota}
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-[#16B8A6] transition-all"
                    style={{ width: `${Math.min(100, Math.round((state.reviewRequestsSent / state.reviewRequestsQuota) * 100))}%` }}
                  />
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <select
                    value={batchAmount}
                    onChange={(e) => setBatchAmount(Number(e.target.value))}
                    className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-2.5 py-1.5 text-xs text-[#14213D] dark:text-white"
                  >
                    <option value={10}>+10</option>
                    <option value={15}>+15</option>
                    <option value={25}>+25</option>
                    <option value={50}>+50</option>
                  </select>
                  <button
                    type="button"
                    disabled={!canEdit || state.reviewRequestsSent >= state.reviewRequestsQuota}
                    onClick={() => sendReviewBatch('reviews')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-3.5 py-1.5 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{lang === 'fr' ? 'Envoyer un lot' : 'Queue batch'}</span>
                  </button>
                </div>
              </div>
            )}

            {hasAny(['local_seo_reactivation_300']) && (
              <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white">
                    {lang === 'fr' ? 'Relance anciens clients (300/mois)' : 'Past-Customer Reactivation'}
                  </h3>
                  <span className="font-mono-data text-xs font-bold text-[#B45309] dark:text-[#F4B942]">
                    {state.reactivationSent} / {state.reactivationQuota}
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-[#F4B942] transition-all"
                    style={{ width: `${Math.min(100, Math.round((state.reactivationSent / state.reactivationQuota) * 100))}%` }}
                  />
                </div>
                <div className="flex items-center justify-end pt-1">
                  <button
                    type="button"
                    disabled={!canEdit || state.reactivationSent >= state.reactivationQuota}
                    onClick={() => sendReviewBatch('reactivation')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] dark:bg-[#F4B942] px-3.5 py-1.5 text-xs font-bold text-white dark:text-[#0B1426] disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{lang === 'fr' ? 'Relancer un lot' : 'Reactivate batch'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
          <ReviewsInboxView lang={lang} businessName={state.businessName} onAction={(label) => onLog(label, 'SEO')} />
        </div>
      )}

      {/* ── POSTS & PHOTOS 3/WK TAB ──────────────────────────────────────── */}
      {activeTab === 'posts' && hasAny(['local_seo_posts_photos']) && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
                {lang === 'fr' ? 'Calendrier Posts & Photos (3/sem. chacun)' : 'Google Posts & Media (3/week each)'}
              </h3>
              <span className="font-mono-data text-xs font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
                Posts {state.weeklyPostsPublished}/{state.weeklyPostsGoal} · Media {state.weeklyPhotosPublished}/{state.weeklyPhotosGoal}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {state.scheduledPosts.map((post) => (
                <div key={post.id} className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/[0.03] p-3.5 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#0E7A6E] dark:text-[#2DD4BF]">
                      {post.type} · {lang === 'fr' ? `Jour ${post.day}` : `Day ${post.day}`}
                    </span>
                    <p className="text-xs font-semibold text-[#14213D] dark:text-white mt-0.5">{post.title}</p>
                  </div>
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleAddPost} className="lg:col-span-4 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
            <h4 className="font-display text-sm font-bold text-[#14213D] dark:text-white">
              {lang === 'fr' ? 'Planifier une publication' : 'Schedule Post / Media'}
            </h4>
            <input
              type="text"
              value={newPostTitle}
              onChange={(e) => setNewPostTitle(e.target.value)}
              placeholder={lang === 'fr' ? 'Titre de la publication...' : 'Post headline...'}
              className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-2 text-xs text-[#14213D] dark:text-white"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={newPostType}
                onChange={(e) => setNewPostType(e.target.value as typeof newPostType)}
                className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-2.5 py-2 text-xs text-[#14213D] dark:text-white"
              >
                <option value="Update">Update</option>
                <option value="Offer">Offer</option>
                <option value="Event">Event</option>
                <option value="Photo">Photo</option>
                <option value="Video">Video</option>
              </select>
              <input
                type="number"
                min={1}
                max={31}
                value={newPostDay}
                onChange={(e) => setNewPostDay(Number(e.target.value))}
                className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-2.5 py-2 text-xs text-[#14213D] dark:text-white font-mono-data"
              />
            </div>
            <button
              type="submit"
              disabled={!canEdit || !newPostTitle.trim()}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] disabled:opacity-50"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{lang === 'fr' ? 'Ajouter au calendrier' : 'Add to calendar'}</span>
            </button>
          </form>
        </div>
      )}

      {/* ── AI VISIBILITY TAB ────────────────────────────────────────────── */}
      {activeTab === 'ai' && hasAny(['local_seo_ai_visibility']) && (
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-6 space-y-5">
          <div>
            <h3 className="font-display text-lg font-extrabold text-[#14213D] dark:text-white">
              {lang === 'fr' ? 'Visibilité dans les moteurs IA (GEO / AEO)' : 'AI Search Engine Visibility'}
            </h3>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              {lang === 'fr'
                ? 'Suivi de vos citations dans ChatGPT, Claude, Perplexity et Gemini pour vos requêtes locales.'
                : 'Track local brand citations across ChatGPT, Claude, Perplexity, and Gemini.'}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {state.aiCitations.map((eng) => (
              <div key={eng.engine} className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/[0.03] p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-[#14213D] dark:text-white">{eng.engine}</span>
                  <span className={`text-xs font-bold ${eng.cited ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
                    {eng.status}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white dark:bg-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${eng.cited ? 'bg-[#16B8A6]' : 'bg-rose-400'}`}
                    style={{ width: `${eng.pct}%` }}
                  />
                </div>
                <p className="text-[11px] font-mono-data text-[#64748B] dark:text-slate-400">
                  {eng.pct}% {lang === 'fr' ? 'de présence sur les requêtes locales' : 'local prompt share'}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── GMB PROTECTION 24/7 TAB ──────────────────────────────────────── */}
      {activeTab === 'protection' && hasAny(['local_seo_gmb_protection']) && (
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                <ShieldAlert className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <h3 className="font-display text-base font-extrabold text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Protection GMB 24/7 & alertes WhatsApp' : '24/7 GMB Protection & WhatsApp Alerts'}
                </h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400">
                  {lang === 'fr' ? 'Surveillance continue des horaires, adresse, téléphone et catégories.' : 'Continuous monitoring of hours, phone, address & categories.'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!canEdit}
                onClick={() => void persistState({ ...state, protectionEnabled: !state.protectionEnabled })}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold ${
                  state.protectionEnabled
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/35'
                    : 'bg-[#F1F5F9] dark:bg-white/10 text-[#475569] dark:text-slate-300'
                }`}
              >
                {state.protectionEnabled ? 'ACTIVE 24/7' : 'PAUSED'}
              </button>
              <button
                type="button"
                disabled={!canEdit}
                onClick={triggerTestProtectionAlert}
                className="rounded-lg border border-[#E5EAF1] dark:border-white/15 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-white hover:bg-[#F7F9FC] dark:hover:bg-white/5"
              >
                {lang === 'fr' ? 'Tester une alerte' : 'Simulate alert'}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs font-semibold text-[#475569] dark:text-slate-300">
              {lang === 'fr' ? 'Numéro WhatsApp d’alerte :' : 'WhatsApp alert number:'}
            </label>
            <input
              type="tel"
              value={state.whatsappAlertNumber}
              onChange={(e) => setState((prev) => ({ ...prev, whatsappAlertNumber: e.target.value }))}
              className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-1.5 text-xs font-mono-data text-[#14213D] dark:text-white"
            />
          </div>

          <div className="space-y-2.5">
            {state.protectionAlerts.map((alert) => (
              <div key={alert.id} className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/[0.03] p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className={`h-4 w-4 mt-0.5 shrink-0 ${alert.resolved ? 'text-emerald-500' : 'text-amber-500'}`} />
                  <div>
                    <p className="text-xs font-bold text-[#14213D] dark:text-white">
                      {alert.field} · <span className="font-mono-data font-normal text-[#64748B]">{alert.at}</span>
                    </p>
                    <p className="text-xs text-[#475569] dark:text-slate-300">{alert.message}</p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!canEdit}
                  onClick={() => toggleAlertResolved(alert.id)}
                  className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-white/5 px-3 py-1 text-[11px] font-semibold text-[#14213D] dark:text-white"
                >
                  {alert.resolved ? (lang === 'fr' ? 'Résolu' : 'Resolved') : lang === 'fr' ? 'Marquer résolu' : 'Mark resolved'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── CITATIONS & 120 DIRECTORIES TAB ──────────────────────────────── */}
      {activeTab === 'citations' && hasAny(['local_seo_citations_120']) && (
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-extrabold text-[#14213D] dark:text-white">
                {lang === 'fr' ? 'Citations locales & déploiement 20 → 45 → 120 annuaires' : 'Local Citations & 20 → 45 → 120 Directories'}
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                {lang === 'fr' ? 'Cliquez sur un statut pour valider la cohérence NAP.' : 'Click a directory status to cycle verification state.'}
              </p>
            </div>
            <div className="inline-flex rounded-lg bg-[#F7F9FC] dark:bg-white/5 border border-[#E5EAF1] dark:border-white/10 p-0.5 text-xs font-bold font-mono-data">
              {([20, 45, 120] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  disabled={!canEdit}
                  onClick={() => void persistState({ ...state, citationsTarget: tier })}
                  className={`rounded-md px-3 py-1 ${state.citationsTarget === tier ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]' : 'text-[#475569] dark:text-slate-300'}`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[460px]">
              <thead className="border-b border-[#E5EAF1] dark:border-white/10 text-[#64748B] dark:text-slate-400 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-2.5 pr-4">{lang === 'fr' ? 'Annuaire' : 'Directory'}</th>
                  <th className="py-2.5 px-3">{lang === 'fr' ? 'Palier' : 'Phase'}</th>
                  <th className="py-2.5 px-3">NAP</th>
                  <th className="py-2.5 pl-3 text-right">{lang === 'fr' ? 'Statut' : 'Status'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1] dark:divide-white/10">
                {state.directoryItems.map((dir) => (
                  <tr key={dir.id}>
                    <td className="py-3 pr-4 font-semibold text-[#14213D] dark:text-white">{dir.name}</td>
                    <td className="py-3 px-3 font-mono-data text-[#64748B] dark:text-slate-400">{dir.phase}</td>
                    <td className="py-3 px-3">
                      <span className={dir.napOk ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-rose-500 font-semibold'}>
                        {dir.napOk ? 'OK' : 'Fix NAP'}
                      </span>
                    </td>
                    <td className="py-3 pl-3 text-right">
                      <button
                        type="button"
                        disabled={!canEdit}
                        onClick={() => toggleDirectoryStatus(dir.id)}
                        className={`rounded-md px-2.5 py-1 text-[11px] font-bold uppercase ${
                          dir.status === 'verified'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : dir.status === 'pending'
                            ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                            : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        }`}
                      >
                        {dir.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── SCHEMA & REVIEW WIDGET TAB ───────────────────────────────────── */}
      {activeTab === 'schema' && hasAny(['schema_review_widgets']) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white">
                LocalBusiness JSON-LD Schema
              </h3>
              <button
                type="button"
                onClick={() => copyText('schema', schemaJson)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copiedId === 'schema' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="rounded-xl bg-[#070E1C] text-[#2DD4BF] p-4 text-[11px] font-mono-data overflow-x-auto leading-relaxed">
              {schemaJson}
            </pre>
          </div>
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white">
                {lang === 'fr' ? 'Widget d’avis 5★ intégrable' : 'Embeddable 5-Star Review Widget'}
              </h3>
              <button
                type="button"
                onClick={() => copyText('widget', widgetSnippet)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copiedId === 'widget' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="rounded-xl bg-[#070E1C] text-slate-200 p-4 text-[11px] font-mono-data overflow-x-auto leading-relaxed">
              {widgetSnippet}
            </pre>
            <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/5 p-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#14213D] dark:text-white">{state.businessName}</p>
                <p className="text-[11px] text-[#64748B]">{128 + state.reviewRequestsSent} verified Google reviews</p>
              </div>
              <div className="flex items-center gap-1 text-[#F4B942]">
                {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── COMPETITORS & STATS TAB ──────────────────────────────────────── */}
      {activeTab === 'competitors' && hasAny(['local_seo_competitors', 'local_seo_reports']) && (
        <div className="space-y-5">
          <StatsView lang={lang} businessName={state.businessName} onAction={(label) => onLog(label, 'SEO')} />
          <CompetitorsView lang={lang} businessName={state.businessName} onAction={(label) => onLog(label, 'SEO')} />
        </div>
      )}
    </div>
  );
}
