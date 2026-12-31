import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  Loader2,
  Lock,
  Plug,
  Send,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { Lang } from '../../types/site';
import type {
  McpAutopilotState,
  McpPendingAction,
  McpPermissionMode,
  McpToolName,
} from '../../types/mcpAutopilot';
import { MCP_STARTER_PROMPTS } from '../../data/mcpAutopilotCatalog';
import { buildAuditFactors } from './localSeoIntelligenceData';

interface ToolEvent {
  toolName: McpToolName;
  toolLabel: string;
  status: 'executed' | 'queued' | 'blocked';
  summary: string;
  delta?: string;
  pendingId?: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  toolEvents?: ToolEvent[];
  createdAt: string;
}

interface AiAssistantChatViewProps {
  lang: Lang;
  businessName: string;
  keyword: string;
  credits?: number;
  onAction: (label: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
  onOpenMcp?: () => void;
}

const AUDIT_DONE_KEY = 'localboost_audit_82_done_v1';

function readDoneAuditIds(): Set<number> {
  try {
    const raw = window.localStorage.getItem(AUDIT_DONE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((n): n is number => typeof n === 'number'));
  } catch {
    return new Set();
  }
}

function renderFormattedText(text: string) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 leading-relaxed">
      {lines.map((line, lineIdx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={lineIdx} className="h-1" />;
        }
        const isBullet = /^([•\-*]|\d+\.)\s+/.test(trimmed);
        const content = isBullet ? trimmed.replace(/^([•\-*]|\d+\.)\s+/, '') : line;
        const segments = content.split(/(\*\*[^*]+\*\*)/g);
        const rendered = segments.map((seg, i) => {
          if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
            return (
              <strong key={i} className="font-semibold text-[#0F1B33]">
                {seg.slice(2, -2)}
              </strong>
            );
          }
          return <span key={i}>{seg}</span>;
        });
        if (isBullet) {
          return (
            <div key={lineIdx} className="flex items-start gap-2 pl-1">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#16B8A6] shrink-0" />
              <div className="flex-1">{rendered}</div>
            </div>
          );
        }
        return <p key={lineIdx}>{rendered}</p>;
      })}
    </div>
  );
}

export function AiAssistantChatView({
  lang,
  businessName,
  keyword,
  credits,
  onAction,
  onOpenMcp,
}: AiAssistantChatViewProps) {
  const { authFetch, user, isAdmin, hasPermission } = useAuth();
  const canMutateMcp = Boolean(user && (isAdmin || hasPermission('manage_local_seo')));

  const [mcpState, setMcpState] = useState<McpAutopilotState | null>(null);
  const [mcpLoading, setMcpLoading] = useState(false);
  const [savingConfig, setSavingConfig] = useState(false);
  const [decisionBusyId, setDecisionBusyId] = useState<string | null>(null);

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  const auditSummary = useMemo(() => {
    const doneSet = typeof window === 'undefined' ? new Set<number>() : readDoneAuditIds();
    const factors = buildAuditFactors(businessName, keyword);
    const enriched = factors.map((f) => ({
      ...f,
      isDone: f.status === 'pass' || doneSet.has(f.id),
      effectiveStatus: doneSet.has(f.id) ? ('pass' as const) : f.status,
    }));
    const totalWeight = enriched.reduce((sum, f) => sum + f.weight, 0) || 1;
    const earnedWeight = enriched.reduce((sum, f) => {
      if (f.effectiveStatus === 'pass') return sum + f.weight;
      if (f.effectiveStatus === 'warn') return sum + f.weight * ((f.yourScore ?? 0) / 100);
      return sum;
    }, 0);
    const score = Math.round((earnedWeight / totalWeight) * 100);
    const completed = enriched.filter((f) => f.isDone).length;
    const failed = enriched.filter((f) => f.effectiveStatus === 'fail').length;
    const warn = enriched.filter((f) => f.effectiveStatus === 'warn').length;
    const topIssues = enriched
      .filter((f) => f.effectiveStatus !== 'pass')
      .sort((a, b) => {
        if (a.effectiveStatus !== b.effectiveStatus) {
          return a.effectiveStatus === 'fail' ? -1 : 1;
        }
        return b.weight - a.weight;
      })
      .slice(0, 10)
      .map((f) => ({
        id: f.id,
        title: f.title[lang] || f.title.fr,
        section: f.section,
        status: f.effectiveStatus,
        weight: f.weight,
        yourValue: f.yourValue,
        targetValue: f.targetValue,
      }));
    return { total: enriched.length, completed, failed, warn, score, topIssues };
  }, [businessName, keyword, lang]);

  const loadMcpState = useCallback(async () => {
    if (!canMutateMcp) return;
    setMcpLoading(true);
    try {
      const res = await authFetch('/api/mcp/state');
      if (res.ok) {
        const data = (await res.json()) as { ok?: boolean; state?: McpAutopilotState };
        if (data.ok && data.state) setMcpState(data.state);
      }
    } catch {
      // Keep UI usable even if MCP state read temporarily fails
    } finally {
      setMcpLoading(false);
    }
  }, [authFetch, canMutateMcp]);

  useEffect(() => {
    void loadMcpState();
  }, [loadMcpState]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const activeProfile = useMemo(() => {
    if (!mcpState) return null;
    return (
      mcpState.profiles.find((p) => p.id === mcpState.config.activeProfileId) ||
      mcpState.profiles[0] ||
      null
    );
  }, [mcpState]);

  const pendingMap = useMemo(() => {
    const map = new Map<string, McpPendingAction>();
    for (const p of mcpState?.pendingActions ?? []) {
      map.set(p.id, p);
    }
    return map;
  }, [mcpState]);

  const updateMcpConfig = async (patch: {
    permissionMode?: McpPermissionMode;
    requireConfirmation?: boolean;
    activeProfileId?: string;
  }) => {
    if (!canMutateMcp || savingConfig) return;
    setSavingConfig(true);
    setErrorMsg(null);
    try {
      const res = await authFetch('/api/mcp/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      const data = (await res.json()) as { ok?: boolean; state?: McpAutopilotState; error?: string };
      if (!res.ok || !data.ok || !data.state) {
        setErrorMsg(data.error || 'Impossible de mettre à jour le mode de sécurité.');
        return;
      }
      setMcpState(data.state);
      if (patch.permissionMode) {
        onAction(
          patch.permissionMode === 'read_only'
            ? 'Chat IA passé en Lecture seule'
            : 'Chat IA passé en Action & modification',
          'SEO',
        );
      }
    } catch {
      setErrorMsg('Erreur réseau lors de la mise à jour de la configuration.');
    } finally {
      setSavingConfig(false);
    }
  };

  const decidePending = async (pendingId: string, decision: 'approve' | 'reject') => {
    if (!canMutateMcp || decisionBusyId) return;
    setDecisionBusyId(pendingId);
    setErrorMsg(null);
    try {
      const res = await authFetch(`/api/mcp/pending/${encodeURIComponent(pendingId)}/${decision}`, {
        method: 'POST',
      });
      const data = (await res.json()) as {
        ok?: boolean;
        state?: McpAutopilotState;
        result?: { summary?: string; delta?: string };
        error?: string;
      };
      if (!res.ok || !data.state) {
        setErrorMsg(data.error || 'Action impossible à valider.');
        return;
      }
      setMcpState(data.state);
      const summary =
        decision === 'approve'
          ? data.result?.summary || 'Action approuvée et exécutée.'
          : 'Action refusée — aucune modification appliquée.';
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          role: 'assistant',
          text:
            decision === 'approve'
              ? `✅ **Action validée et exécutée :** ${summary}${data.result?.delta ? ` (${data.result.delta})` : ''}`
              : `🛑 **Action annulée :** aucune modification n’a été apportée à votre fiche.`,
          createdAt: new Date().toISOString(),
        },
      ]);
      onAction(
        decision === 'approve' ? `Action Chat IA approuvée` : `Action Chat IA refusée`,
        'SEO',
      );
    } catch {
      setErrorMsg('Erreur réseau lors de la validation.');
    } finally {
      setDecisionBusyId(null);
    }
  };

  const sendPrompt = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || sending) return;
    if (!user) {
      setErrorMsg(
        lang === 'fr'
          ? 'Connectez-vous à votre compte LocalBoost pour utiliser l’agent IA.'
          : 'Please sign in to your LocalBoost account to use the AI agent.',
      );
      return;
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
      createdAt: new Date().toISOString(),
    };
    const nextHistory = [...messages, userMsg].slice(-8).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setErrorMsg(null);
    setSending(true);

    try {
      const res = await authFetch('/api/chat-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: clean,
          history: nextHistory.slice(0, -1),
          profileId: activeProfile?.id,
          businessName,
          keyword,
          lang,
          credits,
          auditSummary,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        reply?: string;
        toolEvents?: ToolEvent[];
        state?: McpAutopilotState;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Erreur lors de la réponse de l’agent IA.');
        return;
      }
      if (data.state) setMcpState(data.state);
      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.reply || 'Aucune réponse générée.',
        toolEvents: data.toolEvents || [],
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      onAction(
        lang === 'fr' ? `Chat IA : ${clean.slice(0, 32)}` : `AI Chat: ${clean.slice(0, 32)}`,
        'SEO',
      );
    } catch {
      setErrorMsg(
        lang === 'fr'
          ? 'Impossible de contacter le serveur IA. Vérifiez votre connexion.'
          : 'Unable to reach the AI server. Please check your connection.',
      );
    } finally {
      setSending(false);
    }
  };

  const permissionMode: McpPermissionMode = canMutateMcp
    ? mcpState?.config.permissionMode || 'read_only'
    : 'read_only';
  const requireConfirmation = mcpState?.config.requireConfirmation ?? true;
  const pendingCount = (mcpState?.pendingActions || []).filter((a) => a.status === 'pending').length;

  return (
    <div className="rounded-2xl border border-[#E5EAF1] bg-white overflow-hidden flex flex-col min-h-[640px] shadow-xs">
      {/* Control Header: Permission Mode + Human Confirmation + Active Profile */}
      <div className="border-b border-[#E5EAF1] bg-[#F7F9FC] px-4 sm:px-6 py-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F1B33] text-[#16B8A6] shrink-0">
              <Sparkles className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-sm sm:text-base font-bold text-[#14213D]">
                  {lang === 'fr' ? 'LocalBoost AI Chat · Autopilote SEO' : 'LocalBoost AI Chat · SEO Autopilot'}
                </h2>
                {pendingCount > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                    {pendingCount} {lang === 'fr' ? 'à valider' : 'pending'}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#64748B] truncate">
                {lang === 'fr'
                  ? `Audit 82 facteurs transmis (${auditSummary.completed}/${auditSummary.total} validés · ${auditSummary.failed} critiques · score ${auditSummary.score}/100)`
                  : `82-factor audit synced (${auditSummary.completed}/${auditSummary.total} done · ${auditSummary.failed} critical · score ${auditSummary.score}/100)`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Permission mode switch (Read Only vs Action & Write) */}
            <div className="inline-flex items-center rounded-lg border border-[#E5EAF1] bg-white p-0.5 text-xs font-semibold">
              <button
                type="button"
                disabled={savingConfig || !canMutateMcp}
                onClick={() => updateMcpConfig({ permissionMode: 'read_only' })}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 transition-colors ${
                  permissionMode === 'read_only'
                    ? 'bg-[#14213D] text-white'
                    : 'text-[#475569] hover:text-[#14213D]'
                } disabled:opacity-60`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>{lang === 'fr' ? 'Lecture seule' : 'Read only'}</span>
              </button>
              <button
                type="button"
                disabled={savingConfig || !canMutateMcp}
                onClick={() => updateMcpConfig({ permissionMode: 'action_write' })}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 transition-colors ${
                  permissionMode === 'action_write'
                    ? 'bg-[#16B8A6] text-[#052E16]'
                    : 'text-[#475569] hover:text-[#14213D]'
                } disabled:opacity-60`}
                title={
                  !canMutateMcp
                    ? 'Droits SEO requis pour activer les modifications'
                    : undefined
                }
              >
                {canMutateMcp ? <Zap className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                <span>{lang === 'fr' ? 'Action & modif.' : 'Action & write'}</span>
              </button>
            </div>

            {onOpenMcp && canMutateMcp && (
              <button
                type="button"
                onClick={onOpenMcp}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#334155] hover:border-[#16B8A6] transition-colors"
              >
                <Plug className="h-3.5 w-3.5 text-[#16B8A6]" />
                <span>MCP</span>
              </button>
            )}
          </div>
        </div>

        {/* Sub-bar: Active MCP Profile + Confirmation Gate */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            {canMutateMcp && mcpState && mcpState.profiles.length > 0 && (
              <select
                value={activeProfile?.id || ''}
                onChange={(e) => updateMcpConfig({ activeProfileId: e.target.value })}
                disabled={savingConfig}
                className="rounded-lg border border-[#E5EAF1] bg-white px-2.5 py-1 text-xs font-medium text-[#14213D] focus:outline-none focus:border-[#16B8A6]"
              >
                {mcpState.profiles.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} · #{p.avgRank.toFixed(1)} · {p.healthScore}/100
                  </option>
                ))}
              </select>
            )}
            {activeProfile && (
              <span className="text-[11px] text-[#64748B] tabular-nums">
                {activeProfile.primaryCategory !== activeProfile.recommendedPrimaryCategory
                  ? `Facteur #1 : « ${activeProfile.primaryCategory} » → « ${activeProfile.recommendedPrimaryCategory} »`
                  : `Catégorie principale alignée · ${activeProfile.reviews.filter((r) => !r.replied).length} avis en attente`}
              </span>
            )}
            {mcpLoading && <Loader2 className="h-3.5 w-3.5 animate-spin text-[#64748B]" />}
          </div>

          <button
            type="button"
            disabled={savingConfig || !canMutateMcp}
            onClick={() => updateMcpConfig({ requireConfirmation: !requireConfirmation })}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors disabled:opacity-60 ${
              requireConfirmation
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-amber-200 bg-amber-50 text-amber-800'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>
              {requireConfirmation
                ? lang === 'fr'
                  ? 'Confirmation humaine : ACTIVÉE (recommandé)'
                  : 'Human confirmation: ON'
                : lang === 'fr'
                  ? 'Confirmation humaine : désactivée'
                  : 'Human confirmation: OFF'}
            </span>
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-white">
        {messages.length === 0 ? (
          <div className="max-w-3xl mx-auto py-4 sm:py-6 space-y-6">
            <div className="text-center space-y-2.5">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16B8A6]/15 text-[#0E7A6E]">
                <Sparkles className="h-6 w-6" />
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#14213D]">
                {lang === 'fr'
                  ? 'Pilotez votre fiche Google avec l’IA'
                  : 'Run your Google profile with AI'}
              </h3>
              <p className="text-sm text-[#64748B] max-w-xl mx-auto">
                {lang === 'fr'
                  ? 'Testez d’abord en lecture seule sans rien modifier, puis passez en mode Action pour prioriser la catégorie principale, les services, les avis et les posts avec votre validation.'
                  : 'Start in read-only test mode, then enable Action mode to update categories, services, reviews, and posts with your approval.'}
              </p>
            </div>

            {/* 3-step method indicator */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              {[
                {
                  step: '1',
                  title: lang === 'fr' ? 'Mesurer & tester' : 'Measure & test',
                  desc:
                    lang === 'fr'
                      ? 'Scan 25 pts, audit 82 facteurs et comparaison Top 3 sans rien modifier.'
                      : '25-point scan, 82-factor audit, and Top 3 comparison.',
                },
                {
                  step: '2',
                  title: lang === 'fr' ? 'Corriger dans l’ordre' : 'Fix by impact',
                  desc:
                    lang === 'fr'
                      ? 'Catégorie principale (#1), secondaires, services, avis et posts hebdo.'
                      : 'Primary category (#1), secondary, services, reviews, posts.',
                },
                {
                  step: '3',
                  title: lang === 'fr' ? 'Garder la main' : 'Stay in control',
                  desc:
                    lang === 'fr'
                      ? 'Confirmation avant action sensible et rapport quotidien par e-mail.'
                      : 'Approval required on writes and daily recap email.',
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-xl border border-[#E5EAF1] bg-[#F7F9FC] p-3.5 space-y-1"
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#14213D] text-[10px] font-bold text-white">
                    {s.step}
                  </span>
                  <p className="font-semibold text-[#14213D]">{s.title}</p>
                  <p className="text-[11px] text-[#64748B] leading-snug">{s.desc}</p>
                </div>
              ))}
            </div>

            {/* 6 Starter Prompts from the Autopilot workflow */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {MCP_STARTER_PROMPTS.map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => sendPrompt(sp.prompt)}
                  className="group text-left rounded-xl border border-[#E5EAF1] bg-white hover:border-[#16B8A6] hover:bg-[#F7F9FC] p-3.5 transition-all flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                          sp.mode === 'read'
                            ? 'bg-slate-100 text-slate-700'
                            : 'bg-[#16B8A6]/15 text-[#0E7A6E]'
                        }`}
                      >
                        {sp.tag}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#14213D]">{sp.title}</p>
                    <p className="text-[11px] text-[#64748B] line-clamp-2">{sp.prompt}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#94A3B8] group-hover:text-[#0E7A6E] shrink-0 mt-1 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-4">
            {messages.map((m) => (
              <div key={m.id} className="space-y-2">
                <div
                  className={`rounded-2xl px-4 py-3.5 text-sm ${
                    m.role === 'user'
                      ? 'ml-auto max-w-[85%] bg-[#14213D] text-white'
                      : 'mr-auto max-w-[95%] bg-[#F7F9FC] border border-[#E5EAF1] text-[#202B3C]'
                  }`}
                >
                  {m.role === 'assistant' ? renderFormattedText(m.text) : <p>{m.text}</p>}
                </div>

                {/* Inline Tool Execution & Human Approval Cards */}
                {m.toolEvents && m.toolEvents.length > 0 && (
                  <div className="max-w-[95%] space-y-2 pl-1">
                    {m.toolEvents.map((ev, idx) => {
                      const pending = ev.pendingId ? pendingMap.get(ev.pendingId) : undefined;
                      const isStillPending = pending?.status === 'pending';
                      const wasApproved = pending?.status === 'approved';
                      const wasRejected = pending?.status === 'rejected';
                      return (
                        <div
                          key={`${ev.toolName}-${idx}`}
                          className={`rounded-xl border px-3.5 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2.5 ${
                            ev.status === 'executed' || wasApproved
                              ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                              : ev.status === 'queued' && isStillPending
                                ? 'border-amber-200 bg-amber-50/80 text-amber-950'
                                : 'border-rose-200 bg-rose-50/70 text-rose-900'
                          }`}
                        >
                          <div className="flex items-start gap-2 min-w-0 flex-1">
                            {ev.status === 'executed' || wasApproved ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                            ) : ev.status === 'queued' && isStillPending ? (
                              <ClipboardCheck className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                            ) : (
                              <Wrench className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                            )}
                            <div className="min-w-0">
                              <p className="font-semibold flex flex-wrap items-center gap-1.5">
                                <span>{ev.toolLabel}</span>
                                {ev.delta && (
                                  <span className="font-mono-data text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/80 text-[#0F1B33]">
                                    {ev.delta}
                                  </span>
                                )}
                                {wasApproved && (
                                  <span className="text-[10px] uppercase font-bold text-emerald-700">
                                    Approuvé
                                  </span>
                                )}
                                {wasRejected && (
                                  <span className="text-[10px] uppercase font-bold text-rose-700">
                                    Refusé
                                  </span>
                                )}
                              </p>
                              <p className="opacity-90 mt-0.5">{ev.summary}</p>
                            </div>
                          </div>

                          {ev.status === 'queued' && isStillPending && ev.pendingId && (
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                disabled={decisionBusyId === ev.pendingId}
                                onClick={() => decidePending(ev.pendingId!, 'approve')}
                                className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1.5 text-[11px] font-semibold disabled:opacity-60"
                              >
                                {decisionBusyId === ev.pendingId ? (
                                  <Loader2 className="h-3 w-3 animate-spin" />
                                ) : (
                                  <Check className="h-3 w-3" />
                                )}
                                <span>{lang === 'fr' ? 'Approuver' : 'Approve'}</span>
                              </button>
                              <button
                                type="button"
                                disabled={decisionBusyId === ev.pendingId}
                                onClick={() => decidePending(ev.pendingId!, 'reject')}
                                className="inline-flex items-center gap-1 rounded-lg border border-rose-300 bg-white hover:bg-rose-50 text-rose-700 px-2.5 py-1.5 text-[11px] font-semibold disabled:opacity-60"
                              >
                                <X className="h-3 w-3" />
                                <span>{lang === 'fr' ? 'Refuser' : 'Reject'}</span>
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            {sending && (
              <div className="mr-auto inline-flex items-center gap-2 rounded-2xl bg-[#F7F9FC] border border-[#E5EAF1] px-4 py-3 text-sm text-[#475569]">
                <Loader2 className="h-4 w-4 animate-spin text-[#16B8A6]" />
                <span>
                  {lang === 'fr'
                    ? 'Analyse de l’audit et des outils LocalBoost en cours…'
                    : 'Analyzing audit & LocalBoost tools…'}
                </span>
              </div>
            )}
            <div ref={scrollEndRef} />
          </div>
        )}
      </div>

      {/* Error Banner */}
      {errorMsg && (
        <div className="mx-4 sm:mx-6 mb-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            className="text-rose-700 hover:text-rose-900"
            aria-label="Fermer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendPrompt(input);
        }}
        className="border-t border-[#E5EAF1] p-4 bg-[#F7F9FC]"
      >
        <div className="max-w-3xl mx-auto flex items-center gap-2.5">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={sending}
            placeholder={
              lang === 'fr'
                ? `Ex. Compare ma fiche à mes 3 premiers concurrents et propose un plan…`
                : `Ask LocalBoost AI about ${businessName}…`
            }
            className="flex-1 rounded-xl border border-[#E5EAF1] bg-white px-4 py-2.5 text-sm text-[#14213D] focus:outline-none focus:border-[#16B8A6] disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={sending || !input.trim()}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-[#052E16] hover:bg-emerald-400 shrink-0 disabled:opacity-50 transition-colors"
            aria-label="Envoyer"
          >
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </button>
        </div>
        <p className="text-center mt-2 text-[11px] text-[#64748B]">
          {permissionMode === 'read_only'
            ? lang === 'fr'
              ? 'Mode Lecture seule actif : l’IA analyse votre fiche et les 82 facteurs sans rien modifier.'
              : 'Read-only mode active: AI analyzes without making changes.'
            : lang === 'fr'
              ? 'Mode Action actif : les modifications sont appliquées uniquement selon vos règles de confirmation (e-mails & facturation toujours confirmés).'
              : 'Action mode active: changes follow your confirmation rules.'}
        </p>
      </form>
    </div>
  );
}
