import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Copy,
  Loader2,
  Plus,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  AssistantThread,
  AssistantThreadMessage,
  ProspectAuditFactor,
  ProspectRecord,
} from '../../types/prospecting';
import { WEBSITE_PRESENCE_META } from '../../data/prospectingCatalog';
import { useAuth } from '../../context/AuthContext';

interface ProspectAssistantDrawerProps {
  open: boolean;
  prospect: ProspectRecord | null;
  factor: ProspectAuditFactor | null;
  onClose: () => void;
  onMarkFactorFixed?: (prospectId: string, factorId: string) => void;
}

export function ProspectAssistantDrawer({
  open,
  prospect,
  factor,
  onClose,
  onMarkFactorFixed,
}: ProspectAssistantDrawerProps) {
  const { authFetch } = useAuth();
  const [threads, setThreads] = useState<AssistantThread[]>([]);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeThread = threads.find((t) => t.id === activeThreadId) || null;

  const sendPrompt = async (promptText: string, forceFactor?: ProspectAuditFactor | null) => {
    if (!prospect || !promptText.trim() || loading) return;
    const targetFactor = forceFactor !== undefined ? forceFactor : factor;
    const cleanPrompt = promptText.trim();
    const userMsg: AssistantThreadMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: cleanPrompt,
      factorId: targetFactor?.id,
      factorTitle: targetFactor?.title,
      at: new Date().toISOString(),
    };

    let threadId = activeThreadId;
    if (!threadId || (activeThread && activeThread.prospectId !== prospect.id)) {
      threadId = `th-${Date.now()}`;
      const newThread: AssistantThread = {
        id: threadId,
        title: targetFactor ? targetFactor.title.slice(0, 32) : prospect.name.slice(0, 28),
        prospectId: prospect.id,
        prospectName: prospect.name,
        factorId: targetFactor?.id,
        messages: [userMsg],
        updatedAt: new Date().toISOString(),
      };
      setThreads((prev) => [newThread, ...prev]);
      setActiveThreadId(threadId);
    } else {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId
            ? { ...t, messages: [...t.messages, userMsg], updatedAt: new Date().toISOString() }
            : t,
        ),
      );
    }

    setInput('');
    setLoading(true);
    try {
      const res = await authFetch('/api/prospecting/assistant', {
        method: 'POST',
        body: JSON.stringify({
          prompt: cleanPrompt,
          prospectName: prospect.name,
          category: prospect.category,
          city: prospect.city,
          hasOwnWebsite: prospect.hasOwnWebsite,
          websiteLabel: WEBSITE_PRESENCE_META[prospect.websitePresence].label,
          competitorName: prospect.competitor.name,
          factorTitle: targetFactor?.title,
          factorCurrent: targetFactor?.currentValue,
          factorTarget: targetFactor?.targetValue,
          factorWeight: targetFactor?.weight,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        reply?: string;
        source?: 'gemini' | 'localboost_engine';
        latencyMs?: number;
      };
      const assistantMsg: AssistantThreadMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content:
          data.reply ||
          "Analyse prête : commencez par corriger les services prédéfinis, les photos et la cohérence NAP, puis partagez le rapport comparatif.",
        factorId: targetFactor?.id,
        factorTitle: targetFactor?.title,
        latencyMs: data.latencyMs,
        source: data.source || 'localboost_engine',
        at: new Date().toISOString(),
      };
      const currentTid = threadId;
      setThreads((prev) =>
        prev.map((t) =>
          t.id === currentTid
            ? { ...t, messages: [...t.messages, assistantMsg], updatedAt: new Date().toISOString() }
            : t,
        ),
      );
    } catch {
      const errMsg: AssistantThreadMessage = {
        id: `a-err-${Date.now()}`,
        role: 'assistant',
        content: "Impossible de joindre l'assistant pour le moment. Réessayez dans quelques secondes.",
        at: new Date().toISOString(),
      };
      const currentTid = threadId;
      setThreads((prev) =>
        prev.map((t) =>
          t.id === currentTid ? { ...t, messages: [...t.messages, errMsg] } : t,
        ),
      );
    } finally {
      setLoading(false);
    }
  };

  // Auto-start conversation when user clicks "Corriger ->" on a specific audit factor
  useEffect(() => {
    if (!open || !prospect || !factor) return;
    const alreadyOpen = threads.find((t) => t.prospectId === prospect.id && t.factorId === factor.id);
    if (alreadyOpen) {
      setActiveThreadId(alreadyOpen.id);
      return;
    }
    setActiveThreadId(null);
    void sendPrompt(`Continuons cette action de mon plan : ${factor.title}`, factor);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, prospect?.id, factor?.id]);

  if (!open || !prospect) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendPrompt(input);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0B1426]/60 backdrop-blur-sm p-2 sm:p-5">
      <div className="relative flex h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-[#FAFBFA] dark:bg-[#0B1426] shadow-2xl">
        {/* Left threads sidebar */}
        <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-[#E5EAF1] dark:border-white/10 bg-[#F4F6F5] dark:bg-[#081020] p-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#0E7A6E] text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
              Votre assistant
            </span>
          </div>

          <button
            type="button"
            onClick={() => setActiveThreadId(null)}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-white hover:border-[#16B8A6]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Nouvelle discussion</span>
          </button>

          <p className="mt-5 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
            Discussions
          </p>
          <div className="mt-2 flex-1 overflow-y-auto space-y-1">
            {threads.length === 0 ? (
              <p className="text-[11px] text-[#64748B] px-1">Aucune discussion ouverte.</p>
            ) : (
              threads.map((th) => {
                const active = th.id === activeThreadId;
                return (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => setActiveThreadId(th.id)}
                    className={`w-full rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                      active
                        ? 'bg-[#E6F4F1] dark:bg-[#16B8A6]/20 text-[#0E7A6E] dark:text-[#2DD4BF] font-bold'
                        : 'text-[#334155] dark:text-slate-300 hover:bg-white/70 dark:hover:bg-white/5'
                    }`}
                  >
                    <p className="truncate">{th.title}</p>
                    <p className="truncate text-[10px] font-normal text-[#64748B]">{th.prospectName}</p>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Main assistant chat stage */}
        <div className="flex flex-1 flex-col min-w-0">
          <div className="flex items-center justify-between border-b border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] px-5 py-3.5">
            <div className="min-w-0">
              <p className="font-display text-sm font-extrabold text-[#14213D] dark:text-white truncate">
                {activeThread?.title || 'LocalBoost Assistant'}
              </p>
              <p className="text-[11px] text-[#64748B] truncate">
                {prospect.name} · {prospect.city}
                {!prospect.hasOwnWebsite ? ' · Sans site web propre' : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-[#64748B] hover:bg-slate-100 dark:hover:bg-white/10"
              aria-label="Fermer l'assistant"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6 space-y-5">
            {!activeThread || activeThread.messages.length === 0 ? (
              <div className="mx-auto max-w-lg py-10 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0E7A6E] text-white shadow-lg">
                  <Sparkles className="h-7 w-7" />
                </div>
                <h3 className="font-display text-2xl font-extrabold text-[#14213D] dark:text-white">
                  Bonjour, moi c&apos;est LocalBoost AI
                </h3>
                <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                  Je peux expliquer chaque point d&apos;audit, rédiger un argumentaire de vente sur mesure, préparer une FAQ JSON-LD ou proposer un plan pour les comptes sans site web propre.
                </p>
              </div>
            ) : (
              <div className="mx-auto max-w-2xl space-y-4">
                {activeThread.messages.map((m) => (
                  <div key={m.id} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                    {m.role === 'user' ? (
                      <div className="max-w-[82%] rounded-2xl bg-[#F0EFEA] dark:bg-white/10 px-4 py-2.5 text-sm text-[#14213D] dark:text-white">
                        {m.content}
                      </div>
                    ) : (
                      <div className="w-full space-y-2.5">
                        {m.factorTitle && (
                          <div className="inline-flex items-center gap-2 rounded-lg border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-[#475569] dark:text-slate-300">
                            <Sparkles className="h-3.5 w-3.5 text-[#0E7A6E]" />
                            <span>Détail d&apos;un critère d&apos;audit · {m.factorTitle}</span>
                            {typeof m.latencyMs === 'number' && (
                              <span className="font-mono-data text-[10px] text-[#64748B]">{m.latencyMs} ms</span>
                            )}
                          </div>
                        )}
                        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#081020] p-4 text-sm leading-relaxed text-[#1E293B] dark:text-slate-200 whitespace-pre-wrap">
                          {m.content}
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleCopy(m.id, m.content)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]"
                          >
                            <Copy className="h-3 w-3" />
                            <span>{copiedId === m.id ? 'Copié !' : 'Copier'}</span>
                          </button>
                          {m.factorId && onMarkFactorFixed && (
                            <button
                              type="button"
                              onClick={() => onMarkFactorFixed(prospect.id, m.factorId!)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E7A6E] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#0b665c]"
                            >
                              <CheckCircle2 className="h-3 w-3" />
                              <span>Marquer comme corrigé</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {loading && (
                  <div className="flex items-center gap-2 text-xs font-medium text-[#0E7A6E]">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Réflexion en cours…</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quick prompts + input */}
          <div className="border-t border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 space-y-2.5">
            <div className="flex flex-wrap gap-1.5 max-w-2xl mx-auto">
              {[
                'Rédige un script d’appel (30 sec)',
                'Rédige un e-mail de prospection',
                prospect.hasOwnWebsite
                  ? 'Génère une FAQ locale JSON-LD'
                  : 'Argumentaire création site web + SEO',
              ].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => void sendPrompt(chip)}
                  className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]"
                >
                  {chip}
                </button>
              ))}
            </div>
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Posez une question sur votre référencement local ou ce prospect…"
                className="flex-1 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-4 py-2.5 text-sm text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E7A6E] text-white hover:bg-[#0b665c] disabled:opacity-40"
                aria-label="Envoyer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
