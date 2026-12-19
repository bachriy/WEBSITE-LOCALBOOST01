import { useState, useMemo } from 'react';
import { Coins, CheckCircle2, ArrowUp, Percent, CreditCard, Compass } from 'lucide-react';
import type { Lang } from '../../types/site';

interface WalletProps {
  lang: Lang;
  credits: number;
  onAddCredits: (amount: number) => void;
  onAction: (label: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

/* ── 1. EARN CREDITS MISSIONS ───────────────────────────────────────────── */
export function EarnCreditsView({ lang, credits, onAddCredits }: WalletProps) {
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const missions = [
    { id: 'trust', label: lang === 'fr' ? 'Laisser un avis sur Trustpilot' : 'Leave a Trustpilot review', reward: 1000, time: '3 min' },
    { id: 'google', label: lang === 'fr' ? 'Avis sur notre fiche Google' : 'Review our Google profile', reward: 500, time: '3 min' },
    { id: 'chrome', label: lang === 'fr' ? 'Noter notre extension navigateur' : 'Rate our browser extension', reward: 250, time: '2 min' },
    { id: 'ig', label: lang === 'fr' ? 'Suivre LocalBoost sur Instagram' : 'Follow on Instagram', reward: 150, time: '1 min' },
    { id: 'yt', label: lang === 'fr' ? 'S’abonner à la chaîne YouTube' : 'Subscribe on YouTube', reward: 150, time: '1 min' },
    { id: 'li', label: lang === 'fr' ? 'Suivre LocalBoost sur LinkedIn' : 'Follow on LinkedIn', reward: 150, time: '1 min' },
  ];

  const completeMission = (id: string, reward: number) => {
    if (doneIds.includes(id)) return;
    setDoneIds((prev) => [...prev, id]);
    onAddCredits(reward);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-[#14213D]">
            {lang === 'fr' ? 'Gagner des crédits' : 'Earn Scan Credits'}
          </h2>
          <p className="mt-1 text-xs text-[#64748B]">
            {lang === 'fr' ? `Progression : ${doneIds.length}/${missions.length} missions (démonstration)` : `Progress: ${doneIds.length}/${missions.length} missions (demo)`}
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-xl border border-[#E5EAF1] bg-[#F7F9FC] px-4 py-2 font-mono-data text-sm font-bold text-[#14213D]">
          <Coins className="h-4 w-4 text-[#F4B942]" />
          <span>{credits}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {missions.map((m) => {
          const done = doneIds.includes(m.id);
          return (
            <div key={m.id} className="rounded-2xl border border-[#E5EAF1] bg-white p-5 flex flex-col justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold text-[#0E7A6E]">{m.time}</span>
                <h3 className="mt-1 font-display text-sm font-bold text-[#14213D]">{m.label}</h3>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-data text-xs font-bold text-[#0E7A6E]">+{m.reward}</span>
                <button
                  type="button"
                  disabled={done}
                  onClick={() => completeMission(m.id, m.reward)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    done
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-[#14213D] text-white hover:bg-[#1c2d52]'
                  }`}
                >
                  {done ? (lang === 'fr' ? 'Validé' : 'Done') : (lang === 'fr' ? 'Commencer' : 'Start')}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── 2. AFFILIATE SIMULATOR (30%) ───────────────────────────────────────── */
export function AffiliateView({ lang, onAction }: { lang: Lang; onAction: (label: string, cat?: 'SEO' | 'Posts' | 'Plateforme') => void }) {
  const [referrals, setReferrals] = useState(5);
  const [years, setYears] = useState<1 | 2 | 3>(2);
  const months = years * 12;
  const avgCommissionPerMonth = 9; // ~30% of €30 avg ARPU
  const totalClients = referrals * months;
  const totalEstimated = useMemo(() => {
    let sum = 0;
    for (let m = 1; m <= months; m += 1) {
      sum += m * referrals * avgCommissionPerMonth;
    }
    return sum;
  }, [referrals, months]);
  const recurringFinal = totalClients * avgCommissionPerMonth;

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#E5EAF1] bg-white p-7 space-y-5">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E7A6E]">
            <Percent className="h-3.5 w-3.5" />
            {lang === 'fr' ? 'Programme d’affiliation · 30 % récurrents' : 'Affiliate Program · 30% Recurring'}
          </span>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#14213D]">
            {lang === 'fr' ? 'Simulateur de revenus partenaires' : 'Partner Revenue Simulator'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="font-semibold text-[#14213D]">
                  {lang === 'fr' ? 'Nouveaux clients / mois' : 'New referrals / month'}
                </span>
                <span className="font-mono-data font-bold text-[#0E7A6E]">{referrals}</span>
              </div>
              <input
                type="range"
                min={1}
                max={25}
                value={referrals}
                onChange={(e) => setReferrals(Number(e.target.value))}
                className="lb-slider w-full"
              />
            </div>
            <div className="flex items-center gap-2">
              {([1, 2, 3] as const).map((y) => (
                <button
                  key={y}
                  type="button"
                  onClick={() => setYears(y)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold border transition-colors ${
                    years === y
                      ? 'bg-[#14213D] text-white border-[#14213D]'
                      : 'bg-[#F7F9FC] text-[#475569] border-[#E5EAF1]'
                  }`}
                >
                  {y} {lang === 'fr' ? (y > 1 ? 'ans' : 'an') : y > 1 ? 'years' : 'year'}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-emerald-500/35 bg-emerald-500/8 p-6 tabular-nums">
            <p className="text-xs font-medium text-[#475569]">
              {lang === 'fr' ? 'Total estimé sur la période (démo)' : 'Estimated cumulative payout (demo)'}
            </p>
            <p className="mt-1 font-display text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {totalEstimated.toLocaleString()} €
            </p>
            <p className="mt-2 text-xs text-[#64748B]">
              ~{recurringFinal.toLocaleString()} € / {lang === 'fr' ? 'mois en fin de période' : 'mo recurring'}
            </p>
            <button
              type="button"
              onClick={() => onAction(lang === 'fr' ? 'Lien partenaire demandé' : 'Affiliate link requested', 'Plateforme')}
              className="mt-4 w-full rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-[#052E16] hover:bg-emerald-400"
            >
              {lang === 'fr' ? 'Devenir affilié' : 'Join Affiliate Program'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 3. BILLING & PLANS ─────────────────────────────────────────────────── */
export function BillingPlansView({ lang, credits, onAddCredits, onAction }: WalletProps) {
  const [cycle, setCycle] = useState<'monthly' | 'quarterly' | 'annual'>('annual');
  const [locs, setLocs] = useState(1);

  const unitPrice = cycle === 'monthly' ? 29 : cycle === 'quarterly' ? 19 : 14;
  const total = unitPrice * locs;

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-[#16B8A6]" />
            <h2 className="font-display text-lg font-bold text-[#14213D]">
              {lang === 'fr' ? 'Abonnement & crédits' : 'Subscription & Credits'}
            </h2>
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-[#E5EAF1] bg-[#F7F9FC] p-1 text-xs font-semibold">
            {([
              ['monthly', lang === 'fr' ? 'Mensuel' : 'Monthly'],
              ['quarterly', lang === 'fr' ? 'Trimestriel' : 'Quarterly'],
              ['annual', lang === 'fr' ? 'Annuel' : 'Annual'],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCycle(key)}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  cycle === key ? 'bg-[#14213D] text-white' : 'text-[#475569]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#16B8A6] bg-[#F7F9FC] p-5 space-y-3 tabular-nums">
            <p className="text-xs font-semibold text-[#0E7A6E]">LocalBoost Pro</p>
            <p className="font-display text-3xl font-extrabold text-[#14213D]">
              {total} € <span className="text-xs font-medium text-[#64748B]">/ mois</span>
            </p>
            <div className="flex items-center gap-3 text-xs">
              <button
                type="button"
                onClick={() => setLocs((v) => Math.max(1, v - 1))}
                className="h-7 w-7 rounded border border-[#E5EAF1] bg-white font-bold"
              >
                −
              </button>
              <span className="font-semibold text-[#14213D]">{locs} {lang === 'fr' ? (locs > 1 ? 'fiches' : 'fiche') : 'locations'}</span>
              <button
                type="button"
                onClick={() => setLocs((v) => v + 1)}
                className="h-7 w-7 rounded border border-[#E5EAF1] bg-white font-bold"
              >
                +
              </button>
            </div>
            <button
              type="button"
              onClick={() => onAction(lang === 'fr' ? `Plan Pro (${locs} fiche(s)) sélectionné` : `Pro plan selected (${locs})`, 'Plateforme')}
              className="w-full rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8]"
            >
              {lang === 'fr' ? 'Choisir ce plan (aperçu)' : 'Select plan (preview)'}
            </button>
          </div>

          <div className="rounded-xl border border-[#E5EAF1] bg-[#F7F9FC] p-5 flex flex-col justify-between gap-3 tabular-nums">
            <div>
              <p className="text-xs font-semibold text-[#0E7A6E]">{lang === 'fr' ? 'Portefeuille crédits' : 'Credit Wallet'}</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-[#14213D]">{credits}</p>
              <p className="text-xs text-[#64748B] mt-1">
                {lang === 'fr' ? '1 crédit par point scanné sur la Carte.' : '1 credit per geo-grid scan node.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onAddCredits(100)}
              className="w-full rounded-lg bg-[#14213D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1c2d52]"
            >
              + 100 {lang === 'fr' ? 'crédits démo' : 'demo credits'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 4. ROADMAP & VOTING ────────────────────────────────────────────────── */
export function RoadmapView({ lang, onAction }: { lang: Lang; onAction: (label: string, cat?: 'SEO' | 'Posts' | 'Plateforme') => void }) {
  const [votedIds, setVotedIds] = useState<string[]>([]);
  const [items, setItems] = useState([
    { id: 'audit150', tag: 'Audit', title: lang === 'fr' ? 'Audit étendu à 150 facteurs' : '150-factor extended audit', votes: 59 },
    { id: 'nap', tag: 'Audit', title: lang === 'fr' ? 'Vérification cohérence NAP automatique' : 'Automatic NAP consistency check', votes: 38 },
    { id: 'sitegen', tag: 'Web', title: lang === 'fr' ? 'Générateur de site PRO connecté à la fiche Google' : 'Automated local website builder', votes: 22 },
    { id: 'tasks-wl', tag: 'Agency', title: lang === 'fr' ? 'Tâches client en marque blanche' : 'White-label client tasks', votes: 16 },
  ]);

  const toggleVote = (id: string, title: string) => {
    if (votedIds.includes(id)) return;
    setVotedIds((prev) => [...prev, id]);
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, votes: it.votes + 1 } : it)));
    onAction(lang === 'fr' ? `Vote enregistré : ${title}` : `Voted for: ${title}`, 'Plateforme');
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[#16B8A6]" />
          <h2 className="font-display text-lg font-bold text-[#14213D]">
            {lang === 'fr' ? 'Feuille de route & votes' : 'Product Roadmap & Voting'}
          </h2>
        </div>
        <p className="mt-1 text-xs text-[#64748B]">
          {lang === 'fr' ? 'Votez pour les prochaines évolutions prioritaires.' : 'Upvote upcoming platform capabilities.'}
        </p>
      </div>

      <div className="space-y-3">
        {items.map((it) => {
          const voted = votedIds.includes(it.id);
          return (
            <div key={it.id} className="rounded-2xl border border-[#E5EAF1] bg-white p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <button
                  type="button"
                  onClick={() => toggleVote(it.id, it.title)}
                  className={`flex flex-col items-center justify-center rounded-xl border px-3 py-2 min-w-[54px] transition-colors ${
                    voted
                      ? 'border-emerald-500/45 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                      : 'border-[#E5EAF1] bg-[#F7F9FC] text-[#14213D] hover:border-[#16B8A6]'
                  }`}
                >
                  {voted ? <CheckCircle2 className="h-3.5 w-3.5" /> : <ArrowUp className="h-3.5 w-3.5" />}
                  <span className="font-mono-data text-xs font-bold mt-0.5">{it.votes}</span>
                </button>
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold text-[#0E7A6E]">{it.tag}</span>
                  <p className="font-display text-sm font-bold text-[#14213D] truncate">{it.title}</p>
                </div>
              </div>
              <span className="hidden sm:inline text-xs text-[#64748B]">
                {voted ? (lang === 'fr' ? 'Voté' : 'Voted') : (lang === 'fr' ? 'À venir' : 'Planned')}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
