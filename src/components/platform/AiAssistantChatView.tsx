import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Copy,
  Eye,
  ListChecks,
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
import { buildAuditFactors, buildYouAndCompetitors } from './localSeoIntelligenceData';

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
  isError?: boolean;
  createdAt: string;
}

interface GuidedFactorPayload {
  id: number;
  title: string;
  section: string;
  status: 'fail' | 'warn';
  weight: number;
  difficulty: string;
  yourValue: string;
  targetValue: string;
  mostCommonValue: string;
  complianceNote?: string;
  aiFixGuide: string;
  stepIndex: number;
  totalRemaining: number;
}

interface AiAssistantChatViewProps {
  lang: Lang;
  businessName: string;
  city?: string;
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

function saveDoneAuditIds(ids: Set<number>): void {
  try {
    window.localStorage.setItem(AUDIT_DONE_KEY, JSON.stringify(Array.from(ids)));
  } catch {
    // Ignore storage quota errors
  }
}

function getProgressWidthClass(percent: number): string {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  if (clamped === 0) return 'w-0';
  if (clamped < 10) return 'w-1/12';
  if (clamped < 18) return 'w-1/6';
  if (clamped < 28) return 'w-1/4';
  if (clamped < 38) return 'w-1/3';
  if (clamped < 48) return 'w-5/12';
  if (clamped < 55) return 'w-1/2';
  if (clamped < 64) return 'w-7/12';
  if (clamped < 72) return 'w-2/3';
  if (clamped < 80) return 'w-3/4';
  if (clamped < 88) return 'w-5/6';
  if (clamped < 96) return 'w-11/12';
  return 'w-full';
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
        const segments = content.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
        const rendered = segments.map((seg, i) => {
          if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
            return (
              <strong key={i} className="font-semibold text-[#14213D] dark:text-white">
                {seg.slice(2, -2)}
              </strong>
            );
          }
          if (seg.startsWith('`') && seg.endsWith('`') && seg.length > 2) {
            return (
              <code
                key={i}
                className="rounded bg-slate-200/80 dark:bg-white/10 px-1.5 py-0.5 font-mono text-[12px] text-[#14213D] dark:text-[#16B8A6]"
              >
                {seg.slice(1, -1)}
              </code>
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
  city = 'Paris',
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

  const [doneAuditIds, setDoneAuditIds] = useState<Set<number>>(() =>
    typeof window === 'undefined' ? new Set() : readDoneAuditIds(),
  );
  const [coachOpen, setCoachOpen] = useState(false);
  const [coachIndex, setCoachIndex] = useState(0);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  const competitorBenchmarks = useMemo(() => {
    try {
      const { competitors } = buildYouAndCompetitors(businessName, city || 'Paris', keyword);
      return competitors.slice(0, 3).map((c) => ({
        name: c.name,
        avgRank: c.avgRank,
        primaryCategory: c.primaryCategory,
        rating: c.rating,
        reviews: c.reviews,
        photos: c.photos,
        posts30d: c.posts30d,
      }));
    } catch {
      return [];
    }
  }, [businessName, city, keyword]);

  const auditData = useMemo(() => {
    const factors = buildAuditFactors(businessName, keyword);
    const enriched = factors.map((f) => ({
      ...f,
      isDone: f.status === 'pass' || doneAuditIds.has(f.id),
      effectiveStatus: doneAuditIds.has(f.id) ? ('pass' as const) : f.status,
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
    const remainingFactors = enriched
      .filter((f) => f.effectiveStatus !== 'pass')
      .sort((a, b) => {
        if (a.effectiveStatus !== b.effectiveStatus) {
          return a.effectiveStatus === 'fail' ? -1 : 1;
        }
        return b.weight - a.weight;
      });
    const topIssues = remainingFactors.map((f) => ({
      id: f.id,
      title: f.title[lang] || f.title.fr,
      section: f.section || f.category,
      status: f.effectiveStatus,
      weight: f.weight,
      yourValue: f.yourValue,
      targetValue: f.targetValue,
    }));
    return {
      summary: { total: enriched.length, completed, failed, warn, score, topIssues },
      remainingFactors,
    };
  }, [businessName, keyword, lang, doneAuditIds]);

  const auditSummary = auditData.summary;
  const remainingFactors = auditData.remainingFactors;
  const safeCoachIndex =
    remainingFactors.length > 0 ? Math.min(coachIndex, remainingFactors.length - 1) : 0;
  const activeFactor = remainingFactors[safeCoachIndex] ?? null;
  const completionPercent =
    auditSummary.total > 0 ? (auditSummary.completed / auditSummary.total) * 100 : 0;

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

  const pushErrorReply = (msg: string) => {
    setErrorMsg(null);
    setMessages((prev) => [
      ...prev,
      {
        id: `err-${Date.now()}`,
        role: 'assistant',
        text: msg,
        isError: true,
        createdAt: new Date().toISOString(),
      },
    ]);
  };

  const sendPrompt = async (promptText: string, guidedFactor?: GuidedFactorPayload) => {
    const clean = promptText.trim();
    if (!clean || sending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
      createdAt: new Date().toISOString(),
    };

    if (!user) {
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      pushErrorReply(
        lang === 'fr'
          ? 'Veuillez vous connecter à votre compte LocalBoost pour discuter avec le Chat IA.'
          : 'Please sign in to your LocalBoost account to chat with the AI assistant.',
      );
      return;
    }

    const nextHistory = [...messages, userMsg]
      .filter((m) => !m.isError)
      .slice(-8)
      .map((m) => ({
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
          competitorBenchmarks,
          guidedFactor,
        }),
      });
      const rawText = await res.text();
      let data: {
        ok?: boolean;
        reply?: string;
        toolEvents?: ToolEvent[];
        state?: McpAutopilotState;
        error?: string;
      } = {};
      try {
        data = JSON.parse(rawText);
      } catch {
        data = {};
      }
      if (!res.ok || !data.ok) {
        const friendly =
          res.status === 401
            ? lang === 'fr'
              ? 'Votre session a expiré ou vous n’êtes pas connecté. Reconnectez-vous puis réessayez.'
              : 'Your session expired. Please sign in again.'
            : data.error ||
              (lang === 'fr'
                ? 'Le Chat IA n’a pas pu répondre pour le moment. Vérifiez que la clé GEMINI_API_KEY est configurée dans Settings > Secrets.'
                : 'The AI Chat could not reply right now. Please check GEMINI_API_KEY in Settings > Secrets.');
        pushErrorReply(friendly);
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
      pushErrorReply(
        lang === 'fr'
          ? 'Impossible de contacter le serveur IA. Vérifiez votre connexion et réessayez.'
          : 'Unable to reach the AI server. Please check your connection and try again.',
      );
    } finally {
      setSending(false);
    }
  };

  const handleRequestGuidedFix = () => {
    if (!activeFactor || sending) return;
    const title = activeFactor.title[lang] || activeFactor.title.fr;
    const payload: GuidedFactorPayload = {
      id: activeFactor.id,
      title,
      section: activeFactor.section || activeFactor.category,
      status: activeFactor.effectiveStatus === 'fail' ? 'fail' : 'warn',
      weight: activeFactor.weight,
      difficulty: activeFactor.difficulty,
      yourValue: activeFactor.yourValue,
      targetValue: activeFactor.targetValue,
      mostCommonValue: activeFactor.mostCommonValue,
      complianceNote: activeFactor.complianceNote,
      aiFixGuide: activeFactor.aiFixGuide,
      stepIndex: safeCoachIndex + 1,
      totalRemaining: remainingFactors.length,
    };
    const prompt =
      lang === 'fr'
        ? `Coach étape ${payload.stepIndex}/${payload.totalRemaining} — Corrigeons le facteur #${payload.id} : « ${title} » (Actuel : ${payload.yourValue} | Cible : ${payload.targetValue}). Compare avec le Top 3 concurrents, rappelle la règle Google à respecter et donne-moi la correction exacte prête à appliquer ou copier.`
        : `Guided step ${payload.stepIndex}/${payload.totalRemaining} — Let's fix factor #${payload.id}: "${title}" (Current: ${payload.yourValue} | Target: ${payload.targetValue}). Compare against the Top 3 competitors, check Google rules, and give me the exact ready-to-apply correction.`;
    void sendPrompt(prompt, payload);
  };

  const handleMarkFactorFixed = () => {
    if (!activeFactor) return;
    const title = activeFactor.title[lang] || activeFactor.title.fr;
    const next = new Set(doneAuditIds);
    next.add(activeFactor.id);
    setDoneAuditIds(next);
    saveDoneAuditIds(next);
    onAction(
      lang === 'fr'
        ? `Facteur #${activeFactor.id} corrigé : ${title.slice(0, 42)}`
        : `Factor #${activeFactor.id} fixed: ${title.slice(0, 42)}`,
      'SEO',
    );
    if (safeCoachIndex >= remainingFactors.length - 1) {
      setCoachIndex(Math.max(0, remainingFactors.length - 2));
    }
  };

  const handleCopyMessage = (text: string, id: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedMsgId(id);
    window.setTimeout(() => {
      setCopiedMsgId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const permissionMode: McpPermissionMode = canMutateMcp
    ? mcpState?.config.permissionMode || 'read_only'
    : 'read_only';
  const requireConfirmation = mcpState?.config.requireConfirmation ?? true;
  const pendingCount = (mcpState?.pendingActions || []).filter((a) => a.status === 'pending').length;

  return (
    <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col min-h-[640px] shadow-xs">
      {/* Control Header: Permission Mode + Human Confirmation + Step-by-step Coach */}
      <div className="border-b border-[#E5EAF1] dark:border-slate-800 bg-[#F7F9FC] dark:bg-slate-900/90 px-4 sm:px-6 py-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F1B33] text-[#16B8A6] shrink-0">
              <Sparkles className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-sm sm:text-base font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'LocalBoost AI Chat · Autopilote SEO' : 'LocalBoost AI Chat · SEO Autopilot'}
                </h2>
                {pendingCount > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 dark:bg-amber-500/20 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                    {pendingCount} {lang === 'fr' ? 'à valider' : 'pending'}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400 truncate">
                {lang === 'fr'
                  ? `Audit 82 facteurs synchronisé (${auditSummary.completed}/${auditSummary.total} validés · ${auditSummary.failed} critiques · score ${auditSummary.score}/100)`
                  : `82-factor audit synced (${auditSummary.completed}/${auditSummary.total} done · ${auditSummary.failed} critical · score ${auditSummary.score}/100)`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Step-by-step Coach toggle */}
            <button
              type="button"
              onClick={() => setCoachOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                coachOpen
                  ? 'border-[#16B8A6] bg-[#16B8A6] text-[#052E16]'
                  : 'border-[#E5EAF1] dark:border-slate-700 bg-white dark:bg-slate-800 text-[#14213D] dark:text-white hover:border-[#16B8A6]'
              }`}
            >
              <ListChecks className="h-3.5 w-3.5" />
              <span>{lang === 'fr' ? 'Coach étape par étape' : 'Step-by-step coach'}</span>
              {remainingFactors.length > 0 && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                    coachOpen
                      ? 'bg-[#052E16]/15 text-[#052E16]'
                      : 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                  }`}
                >
                  {remainingFactors.length}
                </span>
              )}
            </button>

            {/* Permission mode switch (Read Only vs Action & Write) */}
            <div className="inline-flex items-center rounded-lg border border-[#E5EAF1] dark:border-slate-700 bg-white dark:bg-slate-800 p-0.5 text-xs font-semibold">
              <button
                type="button"
                disabled={savingConfig || !canMutateMcp}
                onClick={() => updateMcpConfig({ permissionMode: 'read_only' })}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 transition-colors ${
                  permissionMode === 'read_only'
                    ? 'bg-[#14213D] text-white'
                    : 'text-[#475569] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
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
                    : 'text-[#475569] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-[#334155] dark:text-slate-200 hover:border-[#16B8A6] transition-colors"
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
                className="rounded-lg border border-[#E5EAF1] dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1 text-xs font-medium text-[#14213D] dark:text-white focus:outline-none focus:border-[#16B8A6]"
              >
                {mcpState.profiles.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} · #{p.avgRank.toFixed(1)} · {p.healthScore}/100
                  </option>
                ))}
              </select>
            )}
            {activeProfile && (
              <span className="text-[11px] text-[#64748B] dark:text-slate-400 tabular-nums">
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
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300'
                : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300'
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

      {/* Step-by-Step Audit Remediation Coach Drawer */}
      {coachOpen && (
        <div className="border-b border-[#E5EAF1] dark:border-slate-800 bg-indigo-50/50 dark:bg-indigo-950/25 px-4 sm:px-6 py-4">
          <div className="max-w-3xl mx-auto space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ListChecks className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <span className="text-xs font-bold uppercase tracking-wide text-indigo-900 dark:text-indigo-200">
                  {lang === 'fr'
                    ? 'Parcours de correction guidée · 82 facteurs'
                    : 'Guided remediation walkthrough · 82 factors'}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                <span>
                  {auditSummary.completed}/{auditSummary.total}{' '}
                  {lang === 'fr' ? 'validés' : 'done'}
                </span>
                <span className="font-bold text-indigo-700 dark:text-indigo-300">
                  {auditSummary.score}/100
                </span>
              </div>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className={`h-full rounded-full bg-emerald-500 transition-all duration-300 ${getProgressWidthClass(
                  completionPercent,
                )}`}
              />
            </div>

            {!activeFactor ? (
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50 dark:bg-emerald-950/40 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-emerald-900 dark:text-emerald-200">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <div className="text-sm font-semibold">
                    {lang === 'fr'
                      ? 'Bravo ! Tous les facteurs de l’audit 82 points sont validés.'
                      : 'All 82 audit factors are marked complete!'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCoachOpen(false)}
                  className="rounded-lg border border-emerald-300 dark:border-emerald-700 px-3 py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/40"
                >
                  {lang === 'fr' ? 'Fermer' : 'Close'}
                </button>
              </div>
            ) : (
              <div className="rounded-xl border border-indigo-200/80 dark:border-indigo-800/70 bg-white dark:bg-slate-900 p-4 space-y-3 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span className="font-bold text-indigo-700 dark:text-indigo-300">
                        {lang === 'fr'
                          ? `Étape ${safeCoachIndex + 1} / ${remainingFactors.length}`
                          : `Step ${safeCoachIndex + 1} / ${remainingFactors.length}`}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-bold uppercase ${
                          activeFactor.effectiveStatus === 'fail'
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                        }`}
                      >
                        {activeFactor.effectiveStatus === 'fail'
                          ? lang === 'fr'
                            ? 'Critique'
                            : 'Critical'
                          : lang === 'fr'
                            ? 'À améliorer'
                            : 'Warning'}
                      </span>
                      <span className="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-medium text-slate-600 dark:text-slate-300">
                        {lang === 'fr' ? `Poids ${activeFactor.weight}` : `Weight ${activeFactor.weight}`}
                      </span>
                      <span className="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-medium text-slate-600 dark:text-slate-300">
                        {activeFactor.difficulty}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-[#14213D] dark:text-white">
                      #{activeFactor.id} · {activeFactor.title[lang] || activeFactor.title.fr}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {activeFactor.description[lang] || activeFactor.description.fr}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-2.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {lang === 'fr' ? 'Actuel' : 'Current'}
                    </p>
                    <p className="mt-0.5 font-medium text-slate-900 dark:text-white break-words">
                      {activeFactor.yourValue}
                    </p>
                  </div>
                  <div className="rounded-lg border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/30 p-2.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                      {lang === 'fr' ? 'Cible Top 3' : 'Top 3 Target'}
                    </p>
                    <p className="mt-0.5 font-medium text-emerald-900 dark:text-emerald-200 break-words">
                      {activeFactor.targetValue}
                    </p>
                  </div>
                  <div className="rounded-lg border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/30 p-2.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                      {lang === 'fr' ? 'Standard concurrents' : 'Competitor standard'}
                    </p>
                    <p className="mt-0.5 font-medium text-indigo-900 dark:text-indigo-200 break-words">
                      {activeFactor.mostCommonValue}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={safeCoachIndex <= 0}
                      onClick={() => setCoachIndex((i) => Math.max(0, i - 1))}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-700"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span>{lang === 'fr' ? 'Précédent' : 'Prev'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={safeCoachIndex >= remainingFactors.length - 1}
                      onClick={() =>
                        setCoachIndex((i) => Math.min(remainingFactors.length - 1, i + 1))
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-700"
                    >
                      <span>{lang === 'fr' ? 'Passer' : 'Skip'}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={sending}
                      onClick={handleRequestGuidedFix}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-1.5 text-xs font-semibold transition-colors disabled:opacity-60"
                    >
                      {sending ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {lang === 'fr' ? 'Proposer la correction IA' : 'Suggest AI fix'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleMarkFactorFixed}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 text-xs font-semibold transition-colors"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>
                        {lang === 'fr'
                          ? 'Marquer corrigé & suivant'
                          : 'Mark fixed & next'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-white dark:bg-slate-900">
        {messages.length === 0 ? (
          <div className="max-w-3xl mx-auto py-4 sm:py-6 space-y-6">
            <div className="text-center space-y-2.5">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16B8A6]/15 text-[#0E7A6E] dark:text-[#16B8A6]">
                <Sparkles className="h-6 w-6" />
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#14213D] dark:text-white">
                {lang === 'fr'
                  ? 'Pilotez votre fiche Google avec l’IA'
                  : 'Run your Google profile with AI'}
              </h3>
              <p className="text-sm text-[#64748B] dark:text-slate-400 max-w-xl mx-auto">
                {lang === 'fr'
                  ? 'Lancez le Coach étape par étape pour corriger vos 82 facteurs un par un face au Top 3 concurrents, ou posez directement votre question.'
                  : 'Launch the step-by-step coach to fix your 82 factors one by one against Top 3 competitors, or ask any question directly.'}
              </p>
              {remainingFactors.length > 0 && !coachOpen && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setCoachOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors"
                  >
                    <ListChecks className="h-4 w-4" />
                    <span>
                      {lang === 'fr'
                        ? `Démarrer le Coach (${remainingFactors.length} facteurs restants)`
                        : `Start Coach (${remainingFactors.length} remaining)`}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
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
                  className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F7F9FC] dark:bg-slate-800/60 p-3.5 space-y-1"
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#14213D] text-[10px] font-bold text-white">
                    {s.step}
                  </span>
                  <p className="font-semibold text-[#14213D] dark:text-white">{s.title}</p>
                  <p className="text-[11px] text-[#64748B] dark:text-slate-400 leading-snug">{s.desc}</p>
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
                  className="group text-left rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-slate-800/40 hover:border-[#16B8A6] hover:bg-[#F7F9FC] dark:hover:bg-slate-800 p-3.5 transition-all flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                          sp.mode === 'read'
                            ? 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200'
                            : 'bg-[#16B8A6]/15 text-[#0E7A6E] dark:text-[#16B8A6]'
                        }`}
                      >
                        {sp.tag}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#14213D] dark:text-white">{sp.title}</p>
                    <p className="text-[11px] text-[#64748B] dark:text-slate-400 line-clamp-2">{sp.prompt}</p>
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
                      : m.isError
                        ? 'mr-auto max-w-[95%] bg-rose-50 border border-rose-200 text-rose-900 dark:bg-rose-500/15 dark:border-rose-500/30 dark:text-rose-200 flex items-start gap-2.5'
                        : 'mr-auto max-w-[95%] bg-[#F7F9FC] dark:bg-slate-800/70 border border-[#E5EAF1] dark:border-slate-700 text-[#202B3C] dark:text-slate-100'
                  }`}
                >
                  {m.isError ? (
                    <>
                      <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      <p>{m.text}</p>
                    </>
                  ) : m.role === 'assistant' ? (
                    <div className="space-y-2">
                      {renderFormattedText(m.text)}
                      <div className="flex justify-end pt-1">
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(m.text, m.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-600 bg-white/80 dark:bg-slate-900/60 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800"
                        >
                          {copiedMsgId === m.id ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-600" />
                              <span>{lang === 'fr' ? 'Copié' : 'Copied'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>{lang === 'fr' ? 'Copier' : 'Copy'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p>{m.text}</p>
                  )}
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
                              ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200'
                              : ev.status === 'queued' && isStillPending
                                ? 'border-amber-200 bg-amber-50/80 text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200'
                                : 'border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-200'
                          }`}
                        >
                          <div className="flex items-start gap-2 min-w-0 flex-1">
                            {ev.status === 'executed' || wasApproved ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            ) : ev.status === 'queued' && isStillPending ? (
                              <ClipboardCheck className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                            ) : (
                              <Wrench className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                            )}
                            <div className="min-w-0">
                              <p className="font-semibold flex flex-wrap items-center gap-1.5">
                                <span>{ev.toolLabel}</span>
                                {ev.delta && (
                                  <span className="font-mono-data text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/80 dark:bg-white/15 text-[#14213D] dark:text-white">
                                    {ev.delta}
                                  </span>
                                )}
                                {wasApproved && (
                                  <span className="text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-300">
                                    Approuvé
                                  </span>
                                )}
                                {wasRejected && (
                                  <span className="text-[10px] uppercase font-bold text-rose-700 dark:text-rose-300">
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
                                className="inline-flex items-center gap-1 rounded-lg border border-rose-300 dark:border-rose-500/40 bg-white dark:bg-transparent hover:bg-rose-50 dark:hover:bg-rose-500/15 text-rose-700 dark:text-rose-300 px-2.5 py-1.5 text-[11px] font-semibold disabled:opacity-60"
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
              <div className="mr-auto inline-flex items-center gap-2 rounded-2xl bg-[#F7F9FC] dark:bg-slate-800/70 border border-[#E5EAF1] dark:border-slate-700 px-4 py-3 text-sm text-[#475569] dark:text-slate-300">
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
        <div className="mx-4 sm:mx-6 mb-2 rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-800 dark:text-rose-200 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            className="text-rose-700 hover:text-rose-900 dark:text-rose-300 dark:hover:text-white"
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
        className="border-t border-[#E5EAF1] dark:border-slate-800 p-4 bg-[#F7F9FC] dark:bg-slate-900/90"
      >
        <div className="max-w-3xl mx-auto flex items-center gap-2.5">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={sending}
            placeholder={
              lang === 'fr'
                ? 'Posez n’importe quelle question (SEO, audit, concurrents, e-mail, stratégie)…'
                : `Ask anything about ${businessName}, SEO, or strategy…`
            }
            className="flex-1 rounded-xl border border-[#E5EAF1] dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-[#14213D] dark:text-white focus:outline-none focus:border-[#16B8A6] disabled:opacity-60"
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
        <p className="text-center mt-2 text-[11px] text-[#64748B] dark:text-slate-400">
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
