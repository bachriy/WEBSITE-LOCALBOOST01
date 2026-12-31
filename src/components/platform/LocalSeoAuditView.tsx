import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Coins,
  HelpCircle,
  Lock,
  RefreshCw,
  Send,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import { buildAuditFactors, type AuditFactor } from './localSeoIntelligenceData';

interface LocalSeoAuditViewProps {
  lang: Lang;
  businessName: string;
  primaryKeyword: string;
  onAddCredits?: (delta: number) => void;
  onAction?: (label: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

const SCAN_STEPS = [
  'Identification des concurrents locaux (Top 10)',
  'Récupération des fiches Google Business Profile',
  'Vérifications techniques externes (HTTPS, Mobile, Schema)',
  'Analyse sémantique IA des descriptions & services',
  'Calcul des scores pondérés & recommandations',
];

function ScoreCircle({ score }: { score: number }) {
  const r = 28;
  const c = 2 * Math.PI * r;
  const off = c * (1 - score / 100);
  const stroke = score >= 70 ? '#10B981' : score >= 50 ? '#16B8A6' : '#F59E0B';
  return (
    <svg viewBox="0 0 70 70" className="h-16 w-16 shrink-0 -rotate-90">
      <circle cx="35" cy="35" r={r} fill="none" stroke="#E5EAF1" strokeWidth="6" />
      <circle cx="35" cy="35" r={r} fill="none" stroke={stroke} strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off} />
      <text x="35" y="41" textAnchor="middle" className="fill-[#14213D] dark:fill-white font-display font-extrabold text-[18px] rotate-90 origin-center">
        {score}
      </text>
    </svg>
  );
}

export function LocalSeoAuditView({
  lang,
  businessName,
  primaryKeyword,
  onAddCredits,
  onAction,
}: LocalSeoAuditViewProps) {
  const factors = useMemo(
    () => buildAuditFactors(businessName, primaryKeyword),
    [businessName, primaryKeyword],
  );

  const [mode, setMode] = useState<'results' | 'scanning'>('results');
  const [scanStep, setScanStep] = useState(0);
  const [scanPct, setScanPct] = useState(0);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'profil' | 'avis' | 'web'>('all');
  const [sortBy, setSortBy] = useState<'issues' | 'weight'>('issues');
  const [activeFactor, setActiveFactor] = useState<AuditFactor | null>(null);
  const [modalTab, setModalTab] = useState<'ai' | 'competitors'>('ai');
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'ai' | 'user'; text: string }>>([]);

  const startAudit = () => {
    setMode('scanning');
    setScanStep(0);
    setScanPct(0);
  };

  useEffect(() => {
    if (mode !== 'scanning') return;
    const t = window.setInterval(() => {
      setScanPct((prev) => {
        const next = Math.min(100, prev + 8);
        setScanStep(Math.min(SCAN_STEPS.length - 1, Math.floor((next / 100) * SCAN_STEPS.length)));
        if (next >= 100) {
          window.clearInterval(t);
          window.setTimeout(() => {
            setMode('results');
            onAddCredits?.(-300);
            onAction?.('Audit SEO local complet relancé (300 crédits)', 'SEO');
          }, 260);
        }
        return next;
      });
    }, 120);
    return () => window.clearInterval(t);
  }, [mode, onAddCredits, onAction]);

  const openFixModal = (factor: AuditFactor) => {
    setActiveFactor(factor);
    setModalTab('ai');
    setChatInput('');
    setChatMessages([
      {
        role: 'ai',
        text: `Bonjour ! J’ai vérifié « ${factor.title.fr} ». ${factor.description.fr} Comment puis-je vous aider ?`,
      },
    ]);
  };

  const askQuick = (kind: 'fix' | 'why') => {
    if (!activeFactor) return;
    const question =
      kind === 'fix' ? 'Comment corriger ce problème ?' : 'Pourquoi c’est important ?';
    const answer = kind === 'fix' ? activeFactor.aiFixGuide : activeFactor.aiWhyImportant;
    setChatMessages((prev) => [
      ...prev,
      { role: 'user', text: question },
      { role: 'ai', text: answer },
    ]);
    onAddCredits?.(-15);
    onAction?.(`Question Assistant IA sur « ${activeFactor.title.fr} » (15 crédits)`, 'SEO');
  };

  const sendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeFactor || !chatInput.trim()) return;
    const q = chatInput.trim();
    setChatInput('');
    setChatMessages((prev) => [
      ...prev,
      { role: 'user', text: q },
      {
        role: 'ai',
        text: `Pour « ${activeFactor.title.fr} » : ${activeFactor.aiFixGuide} (Cible recommandée : ${activeFactor.targetValue}).`,
      },
    ]);
    onAddCredits?.(-15);
  };

  const filteredFactors = useMemo(() => {
    const list = categoryFilter === 'all' ? factors : factors.filter((f) => f.category === categoryFilter);
    const statusOrder = { fail: 0, warn: 1, pass: 2 };
    return [...list].sort((a, b) => {
      if (sortBy === 'issues') {
        if (statusOrder[a.status] !== statusOrder[b.status]) return statusOrder[a.status] - statusOrder[b.status];
      }
      return b.weight - a.weight;
    });
  }, [factors, categoryFilter, sortBy]);

  const catIssues = (cat: 'profil' | 'avis' | 'web') =>
    factors.filter((f) => f.category === cat && f.status !== 'pass').length;

  const globalScore = 60;
  const profilScore = 44;
  const avisScore = 78;
  const webScore = 76;

  if (mode === 'scanning') {
    return (
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-10 max-w-xl mx-auto text-center space-y-6">
        <div className="space-y-1">
          <p className="font-mono-data text-3xl font-extrabold text-[#0E7A6E]">{scanPct}%</p>
          <h3 className="font-display text-lg font-extrabold text-[#14213D] dark:text-white">
            Audit SEO local en cours…
          </h3>
          <p className="text-xs text-[#64748B]">Étape {scanStep + 1}/{SCAN_STEPS.length}</p>
        </div>
        <div className="h-2 rounded-full bg-[#E5EAF1] dark:bg-white/10 overflow-hidden">
          <div className="h-full bg-emerald-500 transition-all duration-150" style={{ width: `${scanPct}%` }} />
        </div>
        <div className="text-left space-y-2.5">
          {SCAN_STEPS.map((st, idx) => (
            <div key={st} className="flex items-center gap-2.5 text-xs">
              {idx < scanStep ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              ) : idx === scanStep ? (
                <RefreshCw className="h-4 w-4 text-[#16B8A6] animate-spin shrink-0" />
              ) : (
                <span className="h-4 w-4 rounded-full border-2 border-[#CBD5E1] shrink-0" />
              )}
              <span className={idx <= scanStep ? 'font-bold text-[#14213D] dark:text-white' : 'text-[#94A3B8]'}>
                {st}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#14213D] dark:text-white">
            Audit SEO local
          </h2>
          <p className="text-xs text-[#64748B]">
            Mot-clé : <strong className="text-[#14213D] dark:text-white">{primaryKeyword}</strong> · Dernier audit : il y a 7 j
          </p>
        </div>
        <button
          type="button"
          onClick={startAudit}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0E7A6E] hover:bg-[#0b665c] px-4 py-2 text-xs font-bold text-white"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Relancer l’audit</span>
          <span className="rounded bg-white/20 px-1.5 py-0.5 font-mono-data text-[10px]">300</span>
        </button>
      </div>

      {/* Score Strip: Global + 3 Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 tabular-nums">
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 flex items-center gap-3.5">
          <ScoreCircle score={globalScore} />
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Score global</p>
            <p className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">Bon</p>
            <p className="text-[11px] text-[#64748B] mt-0.5">
              Moy. 51 <span className="text-emerald-600 font-bold">+9 pts</span>
            </p>
            <p className="text-[10px] text-[#64748B]">Meilleur concurrent : 67</p>
          </div>
        </div>

        {[
          { label: 'Profil', score: profilScore, issues: catIssues('profil'), bar: 'bg-emerald-500' },
          { label: 'Avis', score: avisScore, issues: catIssues('avis'), bar: 'bg-amber-400' },
          { label: 'Web & Localisation', score: webScore, issues: catIssues('web'), bar: 'bg-indigo-500' },
        ].map((cat) => (
          <div key={cat.label} className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 flex flex-col justify-between">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">{cat.label}</p>
            <p className="font-display text-2xl font-extrabold text-[#14213D] dark:text-white mt-1">
              {cat.score}<span className="text-xs font-normal text-[#64748B]">/100</span>
            </p>
            <div className="h-1.5 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden my-2">
              <div className={`h-full rounded-full ${cat.bar}`} style={{ width: `${cat.score}%` }} />
            </div>
            <p className="text-[11px] font-semibold text-rose-500">{cat.issues} problèmes</p>
          </div>
        ))}
      </div>

      {/* Filter Pills & Sort Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {(
            [
              { id: 'all', label: `${factors.length} facteurs` },
              { id: 'profil', label: 'Profil', dot: 'bg-emerald-500' },
              { id: 'avis', label: 'Avis', dot: 'bg-amber-400' },
              { id: 'web', label: 'Web & Localisation', dot: 'bg-indigo-500' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategoryFilter(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-bold border transition-colors ${
                categoryFilter === tab.id
                  ? 'bg-[#0E7A6E] text-white border-[#0E7A6E]'
                  : 'bg-white dark:bg-[#0B1426] border-[#E5EAF1] dark:border-white/15 text-[#475569] dark:text-slate-200 hover:border-[#16B8A6]'
              }`}
            >
              {'dot' in tab && tab.dot && <span className={`h-2 w-2 rounded-full ${tab.dot}`} />}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-1 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] p-1 text-xs">
          <span className="text-[10px] text-[#64748B] px-2 font-bold">Tri :</span>
          <button
            type="button"
            onClick={() => setSortBy('weight')}
            className={`rounded-lg px-2.5 py-1 font-bold ${sortBy === 'weight' ? 'bg-[#0E7A6E] text-white' : 'text-[#64748B]'}`}
          >
            Poids
          </button>
          <button
            type="button"
            onClick={() => setSortBy('issues')}
            className={`rounded-lg px-2.5 py-1 font-bold ${sortBy === 'issues' ? 'bg-[#0E7A6E] text-white' : 'text-[#64748B]'}`}
          >
            Problèmes d’abord
          </button>
        </div>
      </div>

      {/* Audit Factors Table */}
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] overflow-x-auto">
        <table className="w-full text-left min-w-[820px]">
          <thead className="border-b border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/[0.03] text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
            <tr>
              <th className="py-2.5 pl-5 pr-3">Facteur</th>
              <th className="py-2.5 px-3 text-right">Poids</th>
              <th className="py-2.5 px-3 text-center">Source</th>
              <th className="py-2.5 px-3 text-center">Difficulté</th>
              <th className="py-2.5 px-3 w-32">Vous</th>
              <th className="py-2.5 px-3 w-32">Concurrents</th>
              <th className="py-2.5 pr-5 pl-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5EAF1] dark:divide-white/10 text-xs tabular-nums">
            {filteredFactors.map((f) => {
              const rowBg =
                f.status === 'fail'
                  ? 'bg-rose-50/45 dark:bg-rose-950/15'
                  : f.status === 'warn'
                  ? 'bg-amber-50/40 dark:bg-amber-950/10'
                  : '';
              const diffTone =
                f.difficulty === 'Facile'
                  ? 'bg-emerald-50 text-emerald-700'
                  : f.difficulty === 'Moyen'
                  ? 'bg-amber-50 text-amber-700'
                  : 'bg-rose-50 text-rose-700';

              return (
                <tr key={f.id} className={rowBg}>
                  <td className="py-3.5 pl-5 pr-3">
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 h-6 w-6 rounded-md flex items-center justify-center shrink-0 text-xs font-extrabold ${
                          f.status === 'fail'
                            ? 'bg-rose-100 text-rose-600'
                            : f.status === 'warn'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {f.status === 'fail' ? '×' : f.status === 'warn' ? '!' : '✓'}
                      </span>
                      <div>
                        <p className="font-bold text-[#14213D] dark:text-white">{f.title[lang]}</p>
                        <p className="text-[11px] text-[#64748B] mt-0.5">
                          Actuel : <strong>{f.yourValue}</strong> · Cible :{' '}
                          <span className="text-[#0E7A6E] font-semibold">{f.targetValue}</span>
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono-data font-bold text-[#14213D] dark:text-white">
                    {f.weight}
                  </td>
                  <td className="py-3.5 px-3 text-center">
                    <span className="rounded bg-[#F1F5F9] dark:bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#475569] dark:text-slate-300">
                      {f.source}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-center">
                    <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${diffTone}`}>
                      {f.difficulty}
                    </span>
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-[#E5EAF1] dark:bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${f.status === 'pass' ? 'bg-emerald-500' : f.status === 'warn' ? 'bg-amber-400' : 'bg-rose-400'}`}
                          style={{ width: `${f.yourScore ?? 0}%` }}
                        />
                      </div>
                      <span className="w-7 text-right font-mono-data font-bold text-[#14213D] dark:text-white">
                        {f.yourScore ?? 'N/A'}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-[#E5EAF1] dark:bg-white/10 overflow-hidden">
                        <div className="h-full rounded-full bg-slate-400" style={{ width: `${f.competitorAvgScore ?? 0}%` }} />
                      </div>
                      <span className="w-7 text-right font-mono-data text-[#64748B]">
                        {f.competitorAvgScore ?? 'N/D'}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 pr-5 pl-3 text-right">
                    {f.status === 'pass' ? (
                      <span className="text-[#94A3B8]">—</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openFixModal(f)}
                        className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-bold transition-colors ${
                          f.status === 'fail'
                            ? 'bg-[#0E7A6E] text-white hover:bg-[#0b665c]'
                            : 'border border-[#E5EAF1] dark:border-white/20 bg-white dark:bg-transparent text-[#14213D] dark:text-white hover:border-[#0E7A6E]'
                        }`}
                      >
                        <span>Corriger</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Legend bar */}
        <div className="px-5 py-3 border-t border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/[0.02] flex flex-wrap items-center gap-4 text-[11px] text-[#64748B]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-4 w-4 rounded bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center text-[10px]">✓</span>
            OK — aucune action requise
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-4 w-4 rounded bg-amber-100 text-amber-700 font-bold flex items-center justify-center text-[10px]">!</span>
            Attention — marge d’amélioration
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-4 w-4 rounded bg-rose-100 text-rose-600 font-bold flex items-center justify-center text-[10px]">×</span>
            Échec — action requise
          </span>
        </div>
      </div>

      {/* Factor Fix Modal (Assistant IA + Comparaison concurrents) */}
      {activeFactor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1426]/65 backdrop-blur-xs p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Top Header */}
            <div className="px-6 py-5 border-b border-[#E5EAF1] dark:border-white/10 flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                  <span
                    className={`inline-flex items-center gap-1 rounded px-2 py-0.5 uppercase ${
                      activeFactor.status === 'fail' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {activeFactor.status === 'fail' ? <AlertTriangle className="h-3 w-3" /> : <Check className="h-3 w-3" />}
                    {activeFactor.status === 'fail' ? 'FAIL' : 'WARNING'}
                  </span>
                  <span className="text-[#64748B]">
                    Facteur d’audit · {activeFactor.category === 'profil' ? 'Profil' : activeFactor.category === 'avis' ? 'Avis' : 'Web & Localisation'} · #{activeFactor.id}
                  </span>
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#14213D] dark:text-white">
                  {activeFactor.title[lang]}
                </h3>
                <p className="text-xs text-[#64748B] leading-relaxed">{activeFactor.description[lang]}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveFactor(null)}
                className="h-8 w-8 rounded-lg border border-[#E5EAF1] dark:border-white/15 flex items-center justify-center text-[#64748B] shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Your Value vs Most Common */}
            <div className="px-6 py-3.5 bg-[#F7F9FC] dark:bg-white/[0.03] border-b border-[#E5EAF1] dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Votre valeur</p>
                <p className="mt-1 font-mono-data font-bold text-rose-600 dark:text-rose-400 break-all">
                  {activeFactor.yourValue}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Plus courante</p>
                <p className="mt-1 font-mono-data font-bold text-[#14213D] dark:text-white">
                  {activeFactor.mostCommonValue}
                </p>
              </div>
            </div>

            {/* Modal Tabs */}
            <div className="px-6 border-b border-[#E5EAF1] dark:border-white/10 flex items-center gap-5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setModalTab('ai')}
                className={`py-3 border-b-2 inline-flex items-center gap-1.5 transition-colors ${
                  modalTab === 'ai'
                    ? 'border-[#0E7A6E] text-[#0E7A6E] dark:text-[#2DD4BF]'
                    : 'border-transparent text-[#64748B]'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Assistant IA</span>
              </button>
              <button
                type="button"
                onClick={() => setModalTab('competitors')}
                className={`py-3 border-b-2 inline-flex items-center gap-1.5 transition-colors ${
                  modalTab === 'competitors'
                    ? 'border-[#0E7A6E] text-[#0E7A6E] dark:text-[#2DD4BF]'
                    : 'border-transparent text-[#64748B]'
                }`}
              >
                <span>Comparaison concurrents</span>
                <span className="text-[10px] text-[#64748B]">
                  {activeFactor.competitorValues.length} concurrents
                </span>
              </button>
            </div>

            {/* Tab Content */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              {modalTab === 'ai' ? (
                <>
                  <div className="space-y-3">
                    {chatMessages.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        {msg.role === 'ai' && (
                          <span className="h-7 w-7 rounded-lg bg-[#0E7A6E] text-white font-display text-[10px] font-extrabold flex items-center justify-center shrink-0">
                            LB
                          </span>
                        )}
                        <div
                          className={`rounded-2xl px-4 py-2.5 text-xs leading-relaxed max-w-[85%] ${
                            msg.role === 'user'
                              ? 'bg-[#14213D] text-white'
                              : 'border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 text-[#14213D] dark:text-slate-100'
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Prompts */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => askQuick('fix')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#16B8A6]/45 bg-[#ECFDF5]/60 dark:bg-[#072220] px-3 py-1.5 text-xs font-bold text-[#0E7A6E] dark:text-[#2DD4BF] hover:bg-[#ECFDF5]"
                    >
                      <Wrench className="h-3.5 w-3.5" />
                      <span>Comment corriger ce problème ?</span>
                      <span className="font-mono-data text-[10px] opacity-80">15</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => askQuick('why')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-white/5 px-3 py-1.5 text-xs font-bold text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]"
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                      <span>Pourquoi c’est important ?</span>
                      <span className="font-mono-data text-[10px] opacity-80">15</span>
                    </button>
                  </div>

                  <form onSubmit={sendChat} className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Posez votre question sur ce facteur…"
                      className="flex-1 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-4 py-2.5 text-xs text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0E7A6E] hover:bg-[#0b665c] px-4 py-2.5 text-xs font-bold text-white"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span className="font-mono-data">15</span>
                    </button>
                  </form>
                </>
              ) : (
                <div className="divide-y divide-[#E5EAF1] dark:divide-white/10">
                  <div className="grid grid-cols-12 pb-2 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                    <div className="col-span-5">Établissement</div>
                    <div className="col-span-7">Valeur</div>
                  </div>
                  <div className="grid grid-cols-12 py-3 items-center text-xs bg-rose-50/40 dark:bg-rose-950/15 px-2 rounded-lg">
                    <div className="col-span-5">
                      <p className="font-bold text-[#14213D] dark:text-white">Vous</p>
                      <p className="text-[10px] text-[#64748B]">Classement moyen : #8.1</p>
                    </div>
                    <div className="col-span-7 font-mono-data text-rose-600 font-semibold break-all">
                      {activeFactor.yourValue}
                    </div>
                  </div>
                  {activeFactor.competitorValues.map((cv) => (
                    <div key={cv.name} className="grid grid-cols-12 py-3 items-center text-xs px-2">
                      <div className="col-span-5 flex items-center gap-2.5">
                        <span className="h-7 w-7 rounded-full bg-[#F1F5F9] dark:bg-white/10 font-display text-[11px] font-bold text-[#14213D] dark:text-white flex items-center justify-center shrink-0">
                          {cv.name.charAt(0)}
                        </span>
                        <div>
                          <p className="font-bold text-[#14213D] dark:text-white">{cv.name}</p>
                          <p className="text-[10px] text-[#64748B]">Classement moyen : #{cv.rank.toFixed(1)}</p>
                        </div>
                      </div>
                      <div className="col-span-7 font-mono-data text-[#14213D] dark:text-slate-200 break-all">
                        {cv.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-3 border-t border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-[#081020] flex items-center justify-between text-[11px] text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5" />
                Diagnostic en lecture seule — rien n’est modifié sur votre fiche.
              </span>
              <button
                type="button"
                onClick={() => setActiveFactor(null)}
                className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-white/5 px-3 py-1.5 font-bold text-[#14213D] dark:text-white"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
