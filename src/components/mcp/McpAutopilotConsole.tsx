import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Bot,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Eye,
  KeyRound,
  Layers,
  Loader2,
  Lock,
  Mail,
  MessageSquare,
  Play,
  Plug,
  RefreshCw,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  TrendingUp,
  Zap,
} from 'lucide-react';
import type {
  McpAutopilotState,
  McpManagedProfile,
  McpPermissionMode,
  McpToolName,
} from '../../types/mcpAutopilot';
import {
  MCP_STARTER_PROMPTS,
  MCP_TOOLS_CATALOG,
  createInitialMcpState,
} from '../../data/mcpAutopilotCatalog';
import { useAuth } from '../../context/AuthContext';

interface McpAutopilotConsoleProps {
  onLog?: (label: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

type ConsoleTab = 'setup' | 'autopilot' | 'queue' | 'recap';

export function McpAutopilotConsole({ onLog = () => {} }: McpAutopilotConsoleProps) {
  const { authFetch, user } = useAuth();
  const [tab, setTab] = useState<ConsoleTab>('setup');
  const [state, setState] = useState<McpAutopilotState>(() => createInitialMcpState());
  const [loading, setLoading] = useState(true);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [brevoConfigured, setBrevoConfigured] = useState(false);
  const [gbpLiveConfigured, setGbpLiveConfigured] = useState(false);
  const [revealedToken, setRevealedToken] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [recipientDraft, setRecipientDraft] = useState('');
  const [senderDraft, setSenderDraft] = useState('LocalBoost Autopilote');
  const [recapHourDraft, setRecapHourDraft] = useState('08:00');
  const [postTitleDraft, setPostTitleDraft] = useState('');
  const [postTypeDraft, setPostTypeDraft] = useState<'post' | 'photo'>('post');

  const flash = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3500);
  }, []);

  const copyText = useCallback(
    (key: string, value: string, label: string) => {
      void navigator.clipboard?.writeText(value);
      setCopiedKey(key);
      flash(`${label} copié.`);
      window.setTimeout(() => setCopiedKey(null), 1800);
    },
    [flash],
  );

  const serverUrl = useMemo(() => {
    if (typeof window === 'undefined') return 'https://votre-domaine.com/api/mcp/rpc';
    return `${window.location.origin}/api/mcp/rpc`;
  }, []);

  const loadState = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    try {
      const res = await authFetch('/api/mcp/state');
      if (res.ok) {
        const data = (await res.json()) as {
          state?: McpAutopilotState;
          brevoConfigured?: boolean;
          gbpLiveConfigured?: boolean;
        };
        if (data.state) {
          setState(data.state);
          setRecipientDraft(data.state.config.brevoRecipientEmail || '');
          setSenderDraft(data.state.config.brevoSenderName || 'LocalBoost Autopilote');
          setRecapHourDraft(data.state.config.dailyRecapHour || '08:00');
        }
        setBrevoConfigured(Boolean(data.brevoConfigured));
        setGbpLiveConfigured(Boolean(data.gbpLiveConfigured));
      }
    } catch {
      // Keep local initial preview state
    } finally {
      setLoading(false);
    }
  }, [authFetch, user]);

  useEffect(() => {
    void loadState();
  }, [loadState]);

  const activeProfile: McpManagedProfile = useMemo(() => {
    return (
      state.profiles.find((p) => p.id === state.config.activeProfileId) ||
      state.profiles[0]
    );
  }, [state.profiles, state.config.activeProfileId]);

  const pendingQueue = useMemo(
    () => state.pendingActions.filter((a) => a.status === 'pending'),
    [state.pendingActions],
  );

  const pendingReviewsCount = useMemo(
    () => activeProfile.reviews.filter((r) => !r.replied).length,
    [activeProfile.reviews],
  );

  const updateConfig = async (patch: Record<string, unknown>, successMsg?: string) => {
    setBusyKey('config');
    try {
      const res = await authFetch('/api/mcp/config', {
        method: 'PUT',
        body: JSON.stringify(patch),
      });
      if (res.ok) {
        const data = (await res.json()) as { state: McpAutopilotState };
        setState(data.state);
        if (successMsg) {
          flash(successMsg);
          onLog(successMsg, 'Plateforme');
        }
      }
    } finally {
      setBusyKey(null);
    }
  };

  const rotateToken = async () => {
    setBusyKey('token');
    try {
      const res = await authFetch('/api/mcp/token/rotate', { method: 'POST' });
      if (res.ok) {
        const data = (await res.json()) as { token: string; state: McpAutopilotState };
        setState(data.state);
        setRevealedToken(data.token);
        flash('Jeton connecteur MCP généré (affiché une seule fois).');
        onLog('Nouveau jeton connecteur LocalBoost MCP généré', 'Plateforme');
      }
    } finally {
      setBusyKey(null);
    }
  };

  const revokeToken = async () => {
    setBusyKey('revoke');
    try {
      const res = await authFetch('/api/mcp/token', { method: 'DELETE' });
      if (res.ok) {
        const data = (await res.json()) as { state: McpAutopilotState };
        setState(data.state);
        setRevealedToken(null);
        flash('Jeton connecteur révoqué.');
        onLog('Jeton connecteur LocalBoost MCP révoqué', 'Plateforme');
      }
    } finally {
      setBusyKey(null);
    }
  };

  const runReadOnlyTest = async () => {
    setBusyKey('test');
    try {
      const res = await authFetch('/api/mcp/test-readonly', { method: 'POST' });
      if (res.ok) {
        const data = (await res.json()) as { state: McpAutopilotState; result: { summary: string } };
        setState(data.state);
        flash(data.result.summary);
        onLog('Test lecture seule LocalBoost MCP réussi', 'SEO');
      }
    } finally {
      setBusyKey(null);
    }
  };

  const runTool = async (toolName: McpToolName, payload: Record<string, unknown> = {}) => {
    setBusyKey(toolName);
    try {
      const res = await authFetch('/api/mcp/action/run', {
        method: 'POST',
        body: JSON.stringify({
          toolName,
          profileId: activeProfile.id,
          payload,
          requestedBy: 'assistant_ui',
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        queued?: boolean;
        blocked?: boolean;
        error?: string;
        result?: { summary?: string };
        state?: McpAutopilotState;
      };
      if (data.state) setState(data.state);
      if (data.blocked) {
        flash(data.error || 'Action bloquée : mode Lecture seule actif.');
        return;
      }
      if (data.queued) {
        flash('Action placée en file d’attente pour confirmation humaine.');
        setTab('queue');
        return;
      }
      if (data.ok && data.result?.summary) {
        flash(data.result.summary);
        onLog(data.result.summary, toolName === 'publish_post_or_photo' ? 'Posts' : 'SEO');
      } else if (data.error) {
        flash(data.error);
      }
    } finally {
      setBusyKey(null);
    }
  };

  const decidePending = async (id: string, decision: 'approve' | 'reject') => {
    setBusyKey(id);
    try {
      const res = await authFetch(`/api/mcp/pending/${encodeURIComponent(id)}/${decision}`, {
        method: 'POST',
      });
      const data = (await res.json()) as {
        ok?: boolean;
        result?: { summary?: string };
        state?: McpAutopilotState;
      };
      if (data.state) setState(data.state);
      if (decision === 'approve' && data.result?.summary) {
        flash(`Approuvé : ${data.result.summary}`);
        onLog(`Action MCP approuvée : ${data.result.summary}`, 'SEO');
      } else if (decision === 'reject') {
        flash('Action refusée et journalisée.');
      }
    } finally {
      setBusyKey(null);
    }
  };

  const toggleTool = (name: McpToolName) => {
    const exists = state.config.enabledTools.includes(name);
    const next = exists
      ? state.config.enabledTools.filter((t) => t !== name)
      : [...state.config.enabledTools, name];
    void updateConfig({ enabledTools: next });
  };

  const catAligned = activeProfile.primaryCategory === activeProfile.recommendedPrimaryCategory;
  const rankDelta = Number((activeProfile.previousAvgRank7d - activeProfile.avgRank).toFixed(1));

  // Simple SVG polyline for 7-day rank trend (rank 1 = top, rank 12 = bottom)
  const chartPoints = useMemo(() => {
    const vals = activeProfile.rankTrend7d;
    if (vals.length === 0) return '';
    const maxV = Math.max(12, ...vals);
    const minV = 1;
    return vals
      .map((v, i) => {
        const x = (i / Math.max(1, vals.length - 1)) * 280;
        const y = 12 + ((v - minV) / (maxV - minV)) * 66;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [activeProfile.rankTrend7d]);

  if (loading) {
    return (
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-12 flex items-center justify-center gap-2 text-sm text-[#64748B]">
        <Loader2 className="h-4 w-4 animate-spin text-[#0E7A6E]" />
        <span>Chargement du connecteur LocalBoost MCP…</span>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Toast feedback */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md rounded-xl border border-[#16B8A6]/40 bg-[#0B1426] px-4 py-3 text-xs font-semibold text-white shadow-xl flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#2DD4BF] shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECFDF5] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#2DD4BF] border border-[#16B8A6]/30 shrink-0">
              <Plug className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-[#0E7A6E] px-2 py-0.5 text-[10px] font-extrabold text-white">02</span>
                <h1 className="font-display text-xl sm:text-2xl font-extrabold text-[#14213D] dark:text-white">
                  Connexion MCP & Autopilote IA
                </h1>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    state.config.permissionMode === 'action_write'
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                  }`}
                >
                  {state.config.permissionMode === 'action_write' ? (
                    <>
                      <Zap className="h-3 w-3" />
                      Action & modification
                    </>
                  ) : (
                    <>
                      <Eye className="h-3 w-3" />
                      Lecture seule
                    </>
                  )}
                </span>
                {!gbpLiveConfigured && (
                  <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                    Aperçu pilote (API GBP prête à connecter)
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-[#64748B] max-w-2xl">
                Connectez Claude ou tout assistant compatible MCP à votre fiche Google Business Profile LocalBoost pour mesurer, publier, répondre aux avis et corriger la catégorie principale automatiquement — sous votre contrôle.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Fiche Google active"
              value={activeProfile.id}
              onChange={(e) => void updateConfig({ activeProfileId: e.target.value }, 'Fiche active changée.')}
              className="rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-white"
            >
              {state.profiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {p.cityState} ({p.neighborhood})
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={busyKey === 'test'}
              onClick={() => void runReadOnlyTest()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0E7A6E] px-4 py-2 text-xs font-bold text-white hover:bg-[#0b665c] disabled:opacity-60"
            >
              {busyKey === 'test' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ShieldCheck className="h-3.5 w-3.5" />}
              <span>Tester en lecture seule</span>
            </button>
          </div>
        </div>

        {/* Sub-navigation */}
        <div className="flex flex-wrap gap-1.5 border-t border-[#E5EAF1] dark:border-white/10 pt-3">
          {[
            { id: 'setup' as ConsoleTab, label: 'Installation & Sécurité (4 étapes)', icon: Plug },
            { id: 'autopilot' as ConsoleTab, label: 'Autopilote Fiche GBP', icon: Bot },
            {
              id: 'queue' as ConsoleTab,
              label: `Confirmations & Logs${pendingQueue.length > 0 ? ` (${pendingQueue.length})` : ''}`,
              icon: ClipboardCheck,
            },
            { id: 'recap' as ConsoleTab, label: 'Rapport quotidien & Brevo', icon: Mail },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#14213D] text-white dark:bg-[#16B8A6] dark:text-[#04231f]'
                    : 'bg-[#F7F9FC] dark:bg-white/5 text-[#475569] dark:text-slate-300 hover:bg-[#EEF2F7]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── TAB 1: INSTALLATION & SÉCURITÉ ─────────────────────────────────── */}
      {tab === 'setup' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: 4-step connector setup */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
              <div>
                <h2 className="font-display text-base font-extrabold text-[#14213D] dark:text-white">
                  Installer le connecteur Google Business Profile MCP en 4 étapes
                </h2>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  Contrairement aux simples serveurs de recherche d’adresses ou d’itinéraires, LocalBoost MCP pilote réellement votre fiche Google Business Profile et vos concurrents.
                </p>
              </div>

              <div className="space-y-3">
                {/* Step 1 */}
                <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#FAFCFB] dark:bg-white/[0.02] p-3.5 flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0E7A6E] text-xs font-extrabold text-white">1</span>
                  <div className="min-w-0 flex-1 text-xs">
                    <p className="font-bold text-[#14213D] dark:text-white">Compte LocalBoost vérifié</p>
                    <p className="text-[#64748B] mt-0.5">
                      Connecté avec <strong className="text-[#14213D] dark:text-white">{user?.email || 'administrateur'}</strong> · Fiche active : <strong>{activeProfile.name}</strong> ({activeProfile.neighborhood}, {activeProfile.cityState}).
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#FAFCFB] dark:bg-white/[0.02] p-3.5 flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0E7A6E] text-xs font-extrabold text-white">2</span>
                  <div className="min-w-0 flex-1 text-xs space-y-2">
                    <p className="font-bold text-[#14213D] dark:text-white">
                      Dans Claude : Customize → Connectors → Add → « LocalBoost »
                    </p>
                    <p className="text-[#64748B]">
                      Ajoutez un connecteur personnalisé nommé <strong>LocalBoost</strong> avec l’adresse serveur ci-dessous :
                    </p>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 truncate rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 font-mono text-[11px] text-[#0E7A6E] dark:text-[#2DD4BF]">
                        {serverUrl}
                      </code>
                      <button
                        type="button"
                        onClick={() => copyText('url', serverUrl, 'Adresse MCP')}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-[11px] font-bold text-[#14213D] dark:text-white hover:border-[#0E7A6E]"
                      >
                        {copiedKey === 'url' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>Copier</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#FAFCFB] dark:bg-white/[0.02] p-3.5 flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0E7A6E] text-xs font-extrabold text-white">3</span>
                  <div className="min-w-0 flex-1 text-xs space-y-2">
                    <p className="font-bold text-[#14213D] dark:text-white">
                      Connexion sécurisée (aucune clé API Google à coller)
                    </p>
                    <p className="text-[#64748B]">
                      En mode intégré, la session navigateur suffit. Pour un client externe (Claude Desktop / serveur distant), générez un jeton dédié stocké sous forme d’empreinte sécurisée côté serveur.
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={busyKey === 'token'}
                        onClick={() => void rotateToken()}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#1e3157] disabled:opacity-60"
                      >
                        <KeyRound className="h-3.5 w-3.5" />
                        <span>{state.config.tokenPrefix ? 'Régénérer le jeton' : 'Générer un jeton connecteur'}</span>
                      </button>
                      {state.config.tokenPrefix && (
                        <>
                          <span className="rounded-lg bg-[#F1F5F9] dark:bg-white/10 px-2.5 py-1.5 font-mono text-[10px] text-[#334155] dark:text-slate-300">
                            Actif : {state.config.tokenPrefix}
                          </span>
                          <button
                            type="button"
                            disabled={busyKey === 'revoke'}
                            onClick={() => void revokeToken()}
                            className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold text-rose-600 hover:bg-rose-500/10"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Révoquer</span>
                          </button>
                        </>
                      )}
                    </div>
                    {revealedToken && (
                      <div className="rounded-lg border border-amber-400/60 bg-amber-50 dark:bg-amber-950/30 p-2.5 space-y-1.5">
                        <p className="text-[11px] font-bold text-amber-800 dark:text-amber-200">
                          Copiez ce jeton maintenant : il ne sera plus affiché après fermeture.
                        </p>
                        <div className="flex items-center gap-2">
                          <code className="flex-1 truncate font-mono text-[11px] text-amber-900 dark:text-amber-100">
                            {revealedToken}
                          </code>
                          <button
                            type="button"
                            onClick={() => copyText('tok', revealedToken, 'Jeton MCP')}
                            className="rounded bg-amber-600 px-2.5 py-1 text-[10px] font-bold text-white"
                          >
                            Copier
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Step 4: The critical permission choice */}
                <div className="rounded-xl border-2 border-[#0E7A6E]/50 bg-[#ECFDF5]/60 dark:bg-[#072220]/70 p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0E7A6E] text-xs font-extrabold text-white">4</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-extrabold text-[#14213D] dark:text-white">
                        Le choix décisif : Lecture seule ou Action & modification
                      </p>
                      <p className="text-[11px] text-[#475569] dark:text-slate-300 mt-0.5">
                        Testez d’abord en lecture seule, puis activez le mode action lorsque vous êtes prêt à confier la gestion quotidienne de vos fiches.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(
                      [
                        {
                          mode: 'read_only' as McpPermissionMode,
                          title: 'Lecture seule',
                          desc: 'L’IA lit votre fiche, compare vos 3 concurrents et rédige le rapport quotidien sans rien modifier.',
                          icon: Eye,
                        },
                        {
                          mode: 'action_write' as McpPermissionMode,
                          title: 'Action & modification',
                          desc: 'L’IA corrige catégories, services, horaires, répond aux avis et publie posts & photos.',
                          icon: Zap,
                        },
                      ] as const
                    ).map((opt) => {
                      const Icon = opt.icon;
                      const selected = state.config.permissionMode === opt.mode;
                      return (
                        <button
                          key={opt.mode}
                          type="button"
                          onClick={() =>
                            void updateConfig(
                              { permissionMode: opt.mode },
                              `Mode passé en : ${opt.title}.`,
                            )
                          }
                          className={`rounded-xl border p-3 text-left transition-all ${
                            selected
                              ? 'border-[#0E7A6E] bg-white dark:bg-[#0B1426] shadow-xs ring-2 ring-[#0E7A6E]/20'
                              : 'border-[#E5EAF1] dark:border-white/10 bg-white/60 dark:bg-white/[0.02] hover:border-[#0E7A6E]/40'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#14213D] dark:text-white">
                              <Icon className="h-3.5 w-3.5 text-[#0E7A6E]" />
                              {opt.title}
                            </span>
                            {selected && <CheckCircle2 className="h-4 w-4 text-[#0E7A6E]" />}
                          </div>
                          <p className="mt-1 text-[11px] text-[#64748B]">{opt.desc}</p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Confirmation policy toggle (OFF autopilot default) */}
                  <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      {state.config.requireConfirmation ? (
                        <Lock className="h-4 w-4 text-[#0E7A6E] mt-0.5 shrink-0" />
                      ) : (
                        <ShieldAlert className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                      )}
                      <div className="text-xs">
                        <p className="font-bold text-[#14213D] dark:text-white">
                          Demander confirmation avant chaque modification
                        </p>
                        <p className="text-[11px] text-[#64748B]">
                          {state.config.requireConfirmation
                            ? 'Activé par défaut (recommandé) : chaque action d’écriture passe en validation humaine.'
                            : 'Mode sans confirmation actif : les modifications autorisées s’appliquent directement. Les envois e-mail clients et changements de facturation demandent toujours confirmation.'}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        void updateConfig(
                          { requireConfirmation: !state.config.requireConfirmation },
                          state.config.requireConfirmation
                            ? 'Mode sans confirmation activé (prudence recommandée).'
                            : 'Confirmation obligatoire réactivée.',
                        )
                      }
                      className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-colors ${
                        state.config.requireConfirmation
                          ? 'bg-[#0E7A6E] text-white'
                          : 'bg-amber-500 text-white'
                      }`}
                    >
                      {state.config.requireConfirmation ? 'Confirmation ON' : 'Sans confirmation'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Active tools matrix */}
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
                  Outils exposés au connecteur MCP ({state.config.enabledTools.length}/{MCP_TOOLS_CATALOG.length})
                </h3>
                <span className="text-[11px] text-[#64748B]">Activer / désactiver finement</span>
              </div>
              <div className="divide-y divide-[#E5EAF1] dark:divide-white/10">
                {MCP_TOOLS_CATALOG.map((tool) => {
                  const enabled = state.config.enabledTools.includes(tool.name);
                  return (
                    <div key={tool.name} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs font-bold text-[#14213D] dark:text-white">{tool.label}</span>
                          <span
                            className={`rounded px-1.5 py-0.5 text-[9px] font-extrabold uppercase ${
                              tool.access === 'read'
                                ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                                : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                            }`}
                          >
                            {tool.access === 'read' ? 'Lecture' : 'Action'}
                          </span>
                          {tool.impactRank && (
                            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-extrabold text-emerald-700 dark:text-emerald-300">
                              {tool.impactRank}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#64748B] truncate">{tool.description}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleTool(tool.name)}
                        className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-bold ${
                          enabled
                            ? 'bg-[#0E7A6E] text-white'
                            : 'bg-[#F1F5F9] dark:bg-white/10 text-[#64748B]'
                        }`}
                      >
                        {enabled ? 'Actif' : 'Inactif'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Starter prompts & zero-risk test phase */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-[#0E7A6E]" />
                  <span>Phase de test & premières requêtes</span>
                </h3>
              </div>
              <p className="text-[11px] text-[#64748B]">
                Copiez ces requêtes dans Claude ou exécutez-les directement depuis LocalBoost pour vérifier le fonctionnement sans risque.
              </p>

              <div className="space-y-2.5">
                {MCP_STARTER_PROMPTS.map((sp) => (
                  <div
                    key={sp.id}
                    className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#FAFCFB] dark:bg-white/[0.02] p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#14213D] dark:text-white">{sp.title}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold shrink-0 ${
                          sp.mode === 'read'
                            ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                            : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {sp.tag}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#475569] dark:text-slate-300 leading-relaxed">{sp.prompt}</p>
                    <div className="flex items-center gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => copyText(sp.id, sp.prompt, 'Requête')}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-white/5 px-2.5 py-1 text-[10px] font-bold text-[#14213D] dark:text-white hover:border-[#0E7A6E]"
                      >
                        {copiedKey === sp.id ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                        <span>Copier</span>
                      </button>
                      <button
                        type="button"
                        disabled={busyKey === sp.toolName}
                        onClick={() => void runTool(sp.toolName)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0E7A6E] px-2.5 py-1 text-[10px] font-bold text-white hover:bg-[#0b665c] disabled:opacity-60"
                      >
                        {busyKey === sp.toolName ? <Loader2 className="h-3 w-3 animate-spin" /> : <Play className="h-3 w-3" />}
                        <span>Exécuter</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {state.config.lastTestAt && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-800 dark:text-emerald-200 flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Dernier test lecture seule réussi</p>
                  <p className="text-[11px] opacity-90">
                    {new Date(state.config.lastTestAt).toLocaleString('fr-FR')} — accès vérifié sans aucune modification.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── TAB 2: AUTOPILOTE FICHE GBP ────────────────────────────────────── */}
      {tab === 'autopilot' && (
        <div className="space-y-5">
          {/* Priority #1 banner: Primary Category */}
          <div
            className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-4 ${
              catAligned
                ? 'border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/20'
                : 'border-amber-500/50 bg-amber-50/80 dark:bg-amber-950/25'
            }`}
          >
            <div className="space-y-1 max-w-2xl">
              <div className="flex items-center gap-2">
                {catAligned ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                )}
                <span className="text-xs font-extrabold uppercase tracking-wide text-[#14213D] dark:text-white">
                  Facteur n°1 du classement local — Catégorie principale GBP
                </span>
              </div>
              <p className="text-xs text-[#334155] dark:text-slate-200">
                {catAligned ? (
                  <>
                    Catégorie principale alignée sur <strong>« {activeProfile.primaryCategory} »</strong> (identique au Top 3 de {activeProfile.cityState}). Poursuivez avec les posts, photos et avis.
                  </>
                ) : (
                  <>
                    Votre fiche <strong>{activeProfile.name}</strong> ({activeProfile.neighborhood}, {activeProfile.cityState}) utilise <strong>« {activeProfile.primaryCategory} »</strong> alors que vos 3 concurrents leaders utilisent tous <strong>« {activeProfile.recommendedPrimaryCategory} »</strong>.
                  </>
                )}
              </p>
            </div>
            {!catAligned && (
              <button
                type="button"
                disabled={busyKey === 'update_primary_category'}
                onClick={() =>
                  void runTool('update_primary_category', {
                    category: activeProfile.recommendedPrimaryCategory,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0E7A6E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0b665c] disabled:opacity-60"
              >
                {busyKey === 'update_primary_category' ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Zap className="h-3.5 w-3.5" />
                )}
                <span>Passer en « {activeProfile.recommendedPrimaryCategory} »</span>
              </button>
            )}
          </div>

          {/* KPI strip + 7-day rank curve */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                {
                  label: 'Position moy. (7j)',
                  value: `#${activeProfile.avgRank.toFixed(1)}`,
                  sub: rankDelta > 0 ? `+${rankDelta.toFixed(1)} places vs J-7` : `J-7 : #${activeProfile.previousAvgRank7d.toFixed(1)}`,
                  accent: 'text-[#0E7A6E]',
                },
                {
                  label: 'Score audit 116',
                  value: `${activeProfile.healthScore}/100`,
                  sub: `${activeProfile.services.length} services`,
                  accent: 'text-[#14213D] dark:text-white',
                },
                {
                  label: 'Avis clients',
                  value: `${activeProfile.rating.toFixed(1)}★`,
                  sub: `${pendingReviewsCount} sans réponse`,
                  accent: 'text-amber-600',
                },
                {
                  label: 'Visibilité IA',
                  value: `${activeProfile.aiVisibilityScore}/100`,
                  sub: `${activeProfile.posts30d} posts / 30j`,
                  accent: 'text-indigo-600 dark:text-indigo-400',
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 tabular-nums"
                >
                  <p className="text-[11px] font-semibold text-[#64748B]">{kpi.label}</p>
                  <p className={`mt-1 font-display text-2xl font-extrabold ${kpi.accent}`}>{kpi.value}</p>
                  <p className="mt-0.5 text-[11px] text-[#64748B]">{kpi.sub}</p>
                </div>
              ))}

              {/* Tracked 5 keywords */}
              <div className="col-span-2 sm:col-span-4 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xs font-extrabold text-[#14213D] dark:text-white flex items-center gap-1.5">
                    <TrendingUp className="h-3.5 w-3.5 text-[#0E7A6E]" />
                    <span>5 mots-clés suivis — {activeProfile.cityState}</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => void runTool('scan_geogrid_25')}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0E7A6E] hover:underline"
                  >
                    <RefreshCw className="h-3 w-3" />
                    <span>Scanner 25 pts</span>
                  </button>
                </div>
                <div className="divide-y divide-[#E5EAF1] dark:divide-white/10 text-xs tabular-nums">
                  {activeProfile.trackedKeywords.map((kw) => {
                    const gain = Number((kw.rank7dAgo - kw.currentRank).toFixed(1));
                    return (
                      <div key={kw.keyword} className="py-1.5 flex items-center justify-between gap-2">
                        <span className="font-medium text-[#334155] dark:text-slate-200 truncate">{kw.keyword}</span>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-[11px] text-[#64748B]">Top 3 : {kw.top3Pct}%</span>
                          <span className="font-bold text-[#14213D] dark:text-white">#{kw.currentRank.toFixed(1)}</span>
                          <span className={`text-[10px] font-bold ${gain > 0 ? 'text-emerald-600' : 'text-[#64748B]'}`}>
                            {gain > 0 ? `▲ +${gain}` : '—'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 7-day rank evolution SVG chart + Top 3 competitors */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-display font-extrabold text-[#14213D] dark:text-white">
                    Évolution position moyenne (7 jours)
                  </span>
                  <span className="font-mono font-bold text-[#0E7A6E]">
                    #{activeProfile.previousAvgRank7d.toFixed(1)} → #{activeProfile.avgRank.toFixed(1)}
                  </span>
                </div>
                <svg viewBox="0 0 280 90" className="w-full h-24 overflow-visible">
                  <line x1="0" y1="12" x2="280" y2="12" stroke="#16B8A6" strokeDasharray="3 3" strokeOpacity="0.4" />
                  <polyline
                    fill="none"
                    stroke="#0E7A6E"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={chartPoints}
                  />
                  {activeProfile.rankTrend7d.map((v, i) => {
                    const maxV = Math.max(12, ...activeProfile.rankTrend7d);
                    const x = (i / Math.max(1, activeProfile.rankTrend7d.length - 1)) * 280;
                    const y = 12 + ((v - 1) / (maxV - 1)) * 66;
                    return <circle key={i} cx={x} cy={y} r="3.5" fill="#0E7A6E" />;
                  })}
                </svg>
                <div className="flex justify-between text-[10px] text-[#64748B]">
                  <span>J-7</span>
                  <span>Position #1 (haut)</span>
                  <span>Aujourd’hui</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xs font-extrabold text-[#14213D] dark:text-white">
                    Top 3 concurrents — {activeProfile.cityState}
                  </h3>
                  <button
                    type="button"
                    onClick={() => void runTool('compare_top_competitors')}
                    className="text-[11px] font-bold text-[#0E7A6E] hover:underline"
                  >
                    Analyser
                  </button>
                </div>
                <div className="space-y-2 text-xs">
                  {activeProfile.competitors.map((c) => (
                    <div
                      key={c.name}
                      className="rounded-xl border border-[#E5EAF1] dark:border-white/10 px-3 py-2 flex items-center justify-between gap-2 tabular-nums"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-[#14213D] dark:text-white truncate">{c.name}</p>
                        <p className="text-[10px] text-[#64748B] truncate">
                          {c.primaryCategory} · {c.servicesCount} services · {c.posts30d} posts/30j
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-bold text-[#0E7A6E]">#{c.avgRank.toFixed(1)}</p>
                        <p className="text-[10px] text-[#64748B]">{c.rating.toFixed(1)}★ ({c.reviewsCount})</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3 Daily Autopilot Actions: Profil & Services / Publier / Répondre */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Action 1: Categories & Services */}
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3 flex flex-col">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#0E7A6E]" />
                <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
                  Optimiser profil & services
                </h3>
              </div>
              <p className="text-[11px] text-[#64748B] flex-1">
                Aligne les catégories secondaires, enrichit le catalogue des services et met à jour la description et les horaires.
              </p>
              <div className="space-y-1.5 text-[11px]">
                <p className="text-[#475569] dark:text-slate-300">
                  <strong>Secondaires :</strong> {activeProfile.secondaryCategories.length} configurées
                </p>
                <p className="text-[#475569] dark:text-slate-300">
                  <strong>Services :</strong> {activeProfile.services.length} actifs
                </p>
              </div>
              <div className="space-y-1.5 pt-1">
                <button
                  type="button"
                  disabled={busyKey === 'update_secondary_categories'}
                  onClick={() => void runTool('update_secondary_categories')}
                  className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 px-3 py-2 text-xs font-bold text-[#14213D] dark:text-white hover:border-[#0E7A6E]"
                >
                  Nettoyer catégories secondaires
                </button>
                <button
                  type="button"
                  disabled={busyKey === 'update_services_catalog'}
                  onClick={() => void runTool('update_services_catalog')}
                  className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 px-3 py-2 text-xs font-bold text-[#14213D] dark:text-white hover:border-[#0E7A6E]"
                >
                  Compléter les services recommandés
                </button>
                <button
                  type="button"
                  disabled={busyKey === 'update_profile_basics'}
                  onClick={() => void runTool('update_profile_basics')}
                  className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 px-3 py-2 text-xs font-bold text-[#14213D] dark:text-white hover:border-[#0E7A6E]"
                >
                  Mettre à jour description & horaires
                </button>
              </div>
            </div>

            {/* Action 2: Publish posts & photos */}
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3 flex flex-col">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#0E7A6E]" />
                <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
                  Publier posts & photos
                </h3>
              </div>
              <div className="flex gap-1.5">
                {(['post', 'photo'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setPostTypeDraft(k)}
                    className={`flex-1 rounded-lg py-1.5 text-[11px] font-bold ${
                      postTypeDraft === k
                        ? 'bg-[#0E7A6E] text-white'
                        : 'bg-[#F1F5F9] dark:bg-white/10 text-[#475569] dark:text-slate-300'
                    }`}
                  >
                    {k === 'post' ? 'Google Post' : 'Photo récente'}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={postTitleDraft}
                onChange={(e) => setPostTitleDraft(e.target.value)}
                placeholder={`Titre (ex. Réalisation à ${activeProfile.neighborhood})…`}
                className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-xs text-[#14213D] dark:text-white"
              />
              <button
                type="button"
                disabled={busyKey === 'publish_post_or_photo'}
                onClick={() => {
                  void runTool('publish_post_or_photo', { type: postTypeDraft, title: postTitleDraft });
                  setPostTitleDraft('');
                }}
                className="w-full rounded-lg bg-[#0E7A6E] px-3 py-2 text-xs font-bold text-white hover:bg-[#0b665c]"
              >
                {postTypeDraft === 'photo' ? 'Publier la photo' : 'Publier le Google Post'}
              </button>
              <div className="space-y-1.5 pt-1 text-[11px] text-[#64748B] flex-1">
                {activeProfile.posts.slice(0, 3).map((post) => (
                  <div key={post.id} className="rounded-lg bg-[#F7F9FC] dark:bg-white/5 px-2.5 py-1.5 flex items-center justify-between gap-2">
                    <span className="truncate font-medium text-[#14213D] dark:text-slate-200">{post.title}</span>
                    <span className="shrink-0 font-bold text-[#0E7A6E]">
                      {post.status === 'published' ? 'Publié' : 'Planifié'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action 3: Reply to reviews */}
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3 flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-display text-sm font-extrabold text-[#14213D] dark:text-white">
                  <Star className="h-4 w-4 text-amber-500" />
                  <span>Répondre aux avis</span>
                </span>
                <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                  {pendingReviewsCount} en attente
                </span>
              </div>
              <div className="space-y-2 flex-1">
                {activeProfile.reviews.slice(0, 3).map((rev) => (
                  <div key={rev.id} className="rounded-lg border border-[#E5EAF1] dark:border-white/10 p-2.5 text-[11px] space-y-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-[#14213D] dark:text-white">{rev.author} · {rev.rating}★</strong>
                      <span className={`font-bold ${rev.replied ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {rev.replied ? 'Répondu' : 'À traiter'}
                      </span>
                    </div>
                    <p className="text-[#64748B] line-clamp-2">{rev.comment}</p>
                  </div>
                ))}
              </div>
              <button
                type="button"
                disabled={busyKey === 'reply_to_reviews' || pendingReviewsCount === 0}
                onClick={() => void runTool('reply_to_reviews')}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#14213D] px-3 py-2 text-xs font-bold text-white hover:bg-[#1e3157] disabled:opacity-50"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Répondre aux avis en attente</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 3: CONFIRMATIONS & LOGS ────────────────────────────────────── */}
      {tab === 'queue' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
            <h2 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
              Actions en attente de confirmation ({pendingQueue.length})
            </h2>
            {pendingQueue.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#CBD5E1] dark:border-white/15 p-6 text-center text-xs text-[#64748B]">
                Aucune action en attente. Lorsque l’option de confirmation est activée, chaque modification demandée via MCP apparaît ici avant exécution.
              </div>
            ) : (
              <div className="space-y-3">
                {pendingQueue.map((item) => (
                  <div key={item.id} className="rounded-xl border border-amber-400/50 bg-amber-50/70 dark:bg-amber-950/20 p-3.5 space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#14213D] dark:text-white">{item.toolLabel}</span>
                      <span className="text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                        {item.requestedBy === 'external_mcp' ? 'Agent externe' : 'Console'}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#475569] dark:text-slate-300">
                      <strong>{item.profileName}</strong> — {item.summary}
                    </p>
                    <div className="flex gap-2 pt-1">
                      <button
                        type="button"
                        disabled={busyKey === item.id}
                        onClick={() => void decidePending(item.id, 'approve')}
                        className="flex-1 rounded-lg bg-[#0E7A6E] px-3 py-1.5 font-bold text-white hover:bg-[#0b665c]"
                      >
                        Approuver & exécuter
                      </button>
                      <button
                        type="button"
                        disabled={busyKey === item.id}
                        onClick={() => void decidePending(item.id, 'reject')}
                        className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-white/5 px-3 py-1.5 font-bold text-rose-600"
                      >
                        Refuser
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
            <h2 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white flex items-center gap-1.5">
              <Activity className="h-4 w-4 text-[#0E7A6E]" />
              <span>Journal d’activité MCP ({state.activityLog.length})</span>
            </h2>
            <div className="divide-y divide-[#E5EAF1] dark:divide-white/10 max-h-[460px] overflow-y-auto">
              {state.activityLog.map((entry) => (
                <div key={entry.id} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[9px] font-extrabold uppercase ${
                          entry.mode === 'write'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : entry.mode === 'blocked'
                            ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                            : entry.mode === 'queued'
                            ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                            : 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                        }`}
                      >
                        {entry.mode === 'write'
                          ? 'Action'
                          : entry.mode === 'blocked'
                          ? 'Bloqué'
                          : entry.mode === 'queued'
                          ? 'En attente'
                          : 'Lecture'}
                      </span>
                      <span className="font-bold text-[#14213D] dark:text-white">{entry.toolLabel}</span>
                      <span className="text-[11px] text-[#64748B]">· {entry.profileName}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#475569] dark:text-slate-300">{entry.summary}</p>
                  </div>
                  <div className="text-right shrink-0">
                    {entry.delta && <p className="text-[11px] font-bold text-[#0E7A6E]">{entry.delta}</p>}
                    <p className="text-[10px] text-[#64748B]">{new Date(entry.at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 4: RAPPORT QUOTIDIEN & BREVO ───────────────────────────────── */}
      {tab === 'recap' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
            <div>
              <h2 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
                Envoi automatisé client (Brevo / E-mail)
              </h2>
              <p className="mt-0.5 text-[11px] text-[#64748B]">
                Recevez chaque matin un récapitulatif complet (positions, explications, mouvements concurrents) et transmettez-le en un clic au client.
              </p>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#14213D] dark:text-white mb-1">E-mail du client destinataire</label>
                <input
                  type="email"
                  value={recipientDraft}
                  onChange={(e) => setRecipientDraft(e.target.value)}
                  placeholder="owner@business-usa.com"
                  className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-xs text-[#14213D] dark:text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-[#14213D] dark:text-white mb-1">Nom expéditeur</label>
                  <input
                    type="text"
                    value={senderDraft}
                    onChange={(e) => setSenderDraft(e.target.value)}
                    className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-xs text-[#14213D] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#14213D] dark:text-white mb-1">Heure du rapport</label>
                  <input
                    type="time"
                    value={recapHourDraft}
                    onChange={(e) => setRecapHourDraft(e.target.value)}
                    className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-xs text-[#14213D] dark:text-white"
                  />
                </div>
              </div>
              <div className="rounded-lg border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/5 p-3 text-[11px] text-[#475569] dark:text-slate-300">
                {brevoConfigured
                  ? '✓ Brevo connecté côté serveur — l’envoi partira directement après votre validation.'
                  : 'Connecteur Brevo prêt : ajoutez BREVO_API_KEY et BREVO_SENDER_EMAIL côté serveur pour activer l’expédition réelle (aperçu complet disponible dès maintenant).'}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    void updateConfig(
                      {
                        brevoRecipientEmail: recipientDraft,
                        brevoSenderName: senderDraft,
                        dailyRecapHour: recapHourDraft,
                      },
                      'Paramètres rapport quotidien enregistrés.',
                    )
                  }
                  className="rounded-lg border border-[#E5EAF1] dark:border-white/15 px-3.5 py-2 font-bold text-[#14213D] dark:text-white hover:border-[#0E7A6E]"
                >
                  Enregistrer
                </button>
                <button
                  type="button"
                  disabled={busyKey === 'generate_daily_recap'}
                  onClick={() => void runTool('generate_daily_recap')}
                  className="rounded-lg bg-[#0E7A6E] px-3.5 py-2 font-bold text-white hover:bg-[#0b665c]"
                >
                  Générer le rapport du jour
                </button>
                <button
                  type="button"
                  disabled={busyKey === 'send_client_email_report'}
                  onClick={() => void runTool('send_client_email_report', { recipient: recipientDraft })}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] px-3.5 py-2 font-bold text-white hover:bg-[#1e3157]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Envoyer au client</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
            <h2 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
              Aperçu du rapport quotidien
            </h2>
            {!state.latestRecap ? (
              <div className="rounded-xl border border-dashed border-[#CBD5E1] dark:border-white/15 p-8 text-center text-xs text-[#64748B]">
                Cliquez sur <strong>« Générer le rapport du jour »</strong> pour créer le récapitulatif complet de <strong>{activeProfile.name}</strong>.
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                <div className="rounded-xl bg-[#ECFDF5] dark:bg-[#072220] border border-[#16B8A6]/30 p-3.5">
                  <p className="font-extrabold text-[#065F46] dark:text-[#2DD4BF]">{state.latestRecap.headline}</p>
                  <p className="text-[11px] text-[#475569] dark:text-slate-300 mt-0.5">
                    Généré le {new Date(state.latestRecap.generatedAt).toLocaleString('fr-FR')}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 p-3 space-y-1.5">
                    <p className="font-bold text-[#14213D] dark:text-white">Évolutions de positions</p>
                    {state.latestRecap.rankChanges.map((rc) => (
                      <div key={rc.label} className="flex justify-between text-[11px] tabular-nums">
                        <span className="text-[#475569] dark:text-slate-300 truncate pr-2">{rc.label}</span>
                        <span className="font-bold text-[#0E7A6E] shrink-0">{rc.before} → {rc.after}</span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 p-3 space-y-1.5">
                    <p className="font-bold text-[#14213D] dark:text-white">Mouvements concurrents</p>
                    {state.latestRecap.competitorMoves.map((m, idx) => (
                      <p key={idx} className="text-[11px] text-[#475569] dark:text-slate-300">• {m}</p>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 p-3 space-y-1">
                  <p className="font-bold text-[#14213D] dark:text-white">Causes identifiées & prochaines priorités</p>
                  {state.latestRecap.reasons.map((r, i) => (
                    <p key={i} className="text-[11px] text-[#475569] dark:text-slate-300">• {r}</p>
                  ))}
                  {state.latestRecap.nextPriorities.map((p, i) => (
                    <p key={`p-${i}`} className="text-[11px] font-semibold text-[#0E7A6E]">→ {p}</p>
                  ))}
                </div>

                <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#FAFCFB] dark:bg-white/[0.02] p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#14213D] dark:text-white">E-mail prêt à envoyer</span>
                    <button
                      type="button"
                      onClick={() => copyText('mail', `${state.latestRecap!.emailSubject}\n\n${state.latestRecap!.emailBody}`, 'E-mail')}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0E7A6E] hover:underline"
                    >
                      <Copy className="h-3 w-3" />
                      <span>Copier le texte</span>
                    </button>
                  </div>
                  <p className="text-[11px] font-semibold text-[#14213D] dark:text-white">{state.latestRecap.emailSubject}</p>
                  <pre className="whitespace-pre-wrap font-sans text-[11px] text-[#475569] dark:text-slate-300 leading-relaxed">
                    {state.latestRecap.emailBody}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
