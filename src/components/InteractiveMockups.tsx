import { useState } from 'react';
import {
  MapPin,
  Check,
  X,
  Star,
  Calendar,
  Sparkles,
  TrendingUp,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';
import type { Lang } from '../types/site';
import { RevealBlock } from './SectionMotion';

const GRID_RANKS = [
  11, 8, 6, 4, 7, 9, 14,
  9, 5, 3, 2, 4, 7, 10,
  6, 4, 2, 1, 2, 5, 8,
  5, 3, 1, 1, 1, 3, 6,
  7, 4, 2, 1, 2, 4, 8,
  10, 6, 3, 2, 4, 7, 12,
  13, 9, 6, 5, 7, 10, 15,
];

function rankStyle(rank: number): string {
  if (rank <= 3) return 'lb-keep-light bg-[#16B8A6] text-[#0B1426] font-bold';
  if (rank <= 7) return 'lb-keep-light bg-[#F4B942] text-[#14213D] font-bold';
  if (rank <= 10) return 'lb-keep-light bg-[#E5EAF1] text-[#14213D] font-semibold';
  return 'lb-keep-light bg-[#CBD5E1] text-[#334155] font-medium';
}

export function GeoGridMockup({ lang, businessName }: { lang: Lang; businessName?: string }) {
  const [selectedIdx, setSelectedIdx] = useState(24);
  const selectedRank = GRID_RANKS[selectedIdx];
  const label = businessName?.trim() || (lang === 'fr' ? 'Atelier Nord Barbier' : lang === 'es' ? 'Barbería Norte' : 'Atelier North Barber');

  const competitors = [
    { name: lang === 'fr' ? 'Salon Saint-Paul' : lang === 'es' ? 'Salón San Pablo' : 'Saint-Paul Grooming', delta: '+1' },
    { name: label, delta: '+3', isYou: true },
    { name: lang === 'fr' ? 'Maison Coupe 11e' : lang === 'es' ? 'Estudio Corte' : 'Central Cut Studio', delta: '-1' },
    { name: lang === 'fr' ? 'Barbier du Parc' : lang === 'es' ? 'Barbería del Parque' : 'Parkside Barber', delta: '+2' },
    { name: lang === 'fr' ? 'Classic Hair Co.' : lang === 'es' ? 'Classic Hair Co.' : 'Classic Hair Co.', delta: '-2' },
  ];

  const avgRank = (GRID_RANKS.reduce((a, b) => a + b, 0) / GRID_RANKS.length).toFixed(1);
  const top3Count = GRID_RANKS.filter((r) => r <= 3).length;

  return (
    <RevealBlock variant="depth">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 dark:border-[#18383d] bg-[#14213D] dark:bg-[#0B0F16] p-5 text-white shadow-xl">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div>
          <p className="text-xs text-slate-400">
            {lang === 'fr' ? 'Aperçu démo · Grille 7×7 (49 points)' : lang === 'es' ? 'Vista demo · Cuadrícula 7×7 (49 puntos)' : 'Demo Preview · 7×7 Geo-Grid (49 pins)'}
          </p>
          <p className="text-sm font-semibold text-white mt-0.5 flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#16B8A6]" />
            <span>{label}</span>
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs tabular-nums">
          <span className="text-slate-300">
            {lang === 'fr' ? 'Moy.' : lang === 'es' ? 'Prom.' : 'Avg.'} <strong className="text-white">#{avgRank}</strong>
          </span>
          <span className="text-slate-300">
            Top 3 <strong className="text-[#16B8A6]">{top3Count}/49</strong>
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        <div className="md:col-span-7 rounded-xl bg-[#0B1426] p-4 border border-white/5 relative overflow-hidden">
          <div className="grid grid-cols-7 gap-2 relative z-10">
            {GRID_RANKS.map((rank, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelectedIdx(i)}
                className={`h-8 w-8 sm:h-9 sm:w-9 mx-auto rounded-full text-xs tabular-nums transition-transform flex items-center justify-center ${rankStyle(rank)} ${
                  selectedIdx === i ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0B1426] scale-110' : 'hover:scale-105'
                }`}
                aria-label={`Grid pin ${i + 1}, rank ${rank}`}
              >
                {rank}
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#16B8A6]" /> #1–3</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#F4B942]" /> #4–7</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#E5EAF1]" /> #8–10</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#CBD5E1]" /> #11+</span>
          </div>
        </div>

        <div className="md:col-span-5 space-y-2.5">
          <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-white/10">
            <span>
              {lang === 'fr' ? `Point #${selectedIdx + 1} · Position #${selectedRank}` : lang === 'es' ? `Punto #${selectedIdx + 1} · Puesto #${selectedRank}` : `Pin #${selectedIdx + 1} · Rank #${selectedRank}`}
            </span>
          </div>
          <ul className="space-y-1.5">
            {competitors.map((comp, idx) => (
              <li
                key={comp.name}
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs ${
                  comp.isYou ? 'bg-[#16B8A6]/15 border border-[#16B8A6]/40 text-white font-semibold' : 'bg-[#0B1426]/60 text-slate-300'
                }`}
              >
                <span className="truncate">
                  <span className="tabular-nums text-slate-400 mr-2">{idx + 1}.</span>
                  {comp.name}
                </span>
                <span className={`tabular-nums shrink-0 ml-2 ${comp.delta.startsWith('+') ? 'text-[#16B8A6]' : 'text-[#F4B942]'}`}>
                  {comp.delta}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      </div>
    </RevealBlock>
  );
}

export function AuditScoreMockup({ lang }: { lang: Lang }) {
  const categories = [
    { name: { en: 'Primary & secondary categories', fr: 'Catégories principale & secondaires', es: 'Categorías principal y secundarias' }, status: 'ok' },
    { name: { en: 'Review velocity & AI responses', fr: 'Vélocité des avis & réponses IA', es: 'Velocidad de reseñas y respuestas' }, status: 'ok' },
    { name: { en: 'Website page speed & mobile UX', fr: 'Vitesse du site & UX mobile', es: 'Velocidad web y UX móvil' }, status: 'fix' },
    { name: { en: 'Service description & city coverage', fr: 'Description services & villes', es: 'Descripción servicios y zonas' }, status: 'fix' },
    { name: { en: 'Local citations & NAP consistency', fr: 'Citations locales & cohérence NAP', es: 'Citaciones locales y NAP' }, status: 'warn' },
  ];

  return (
    <RevealBlock variant="depth" delayMs={60}>
      <div className="relative h-full overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#0B0F16] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#16B8A6]/60">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E5EAF1] dark:border-[#1D232D]">
          <div>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              {lang === 'fr' ? 'Audit SEO local · Démo' : lang === 'es' ? 'Auditoría SEO local · Demo' : 'Local SEO Audit · Demo'}
            </p>
            <h4 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
              {lang === 'fr' ? '116 facteurs · 9 catégories' : lang === 'es' ? '116 factores · 9 categorías' : '116 factors · 9 categories'}
            </h4>
          </div>
          <div className="text-right tabular-nums">
            <span className="font-display text-3xl font-extrabold text-[#14213D] dark:text-white">72</span>
            <span className="text-sm text-[#64748B] dark:text-slate-400">/100</span>
          </div>
        </div>

        <ul className="mt-4 divide-y divide-[#E5EAF1] dark:divide-[#1D232D]">
          {categories.map((cat) => (
            <li key={cat.name.en} className="flex items-center justify-between gap-3 py-2.5 text-sm">
              <span className="flex items-center gap-2.5 text-[#202B3C] dark:text-slate-200">
                {cat.status === 'ok' ? (
                  <Check className="h-4 w-4 text-[#0E7A6E] dark:text-[#2DD4BF] shrink-0" />
                ) : cat.status === 'fix' ? (
                  <X className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                )}
                <span>{cat.name[lang]}</span>
              </span>
              <span
                className={`text-xs font-semibold shrink-0 ${
                  cat.status === 'ok' ? 'text-[#0E7A6E] dark:text-[#2DD4BF]' : cat.status === 'fix' ? 'text-rose-600 dark:text-rose-400' : 'text-amber-700 dark:text-amber-400'
                }`}
              >
                {cat.status === 'ok'
                  ? 'OK'
                  : cat.status === 'fix'
                  ? lang === 'fr' ? 'À corriger' : lang === 'es' ? 'Corregir' : 'Fix first'
                  : lang === 'fr' ? 'À suivre' : lang === 'es' ? 'Revisar' : 'Monitor'}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </RevealBlock>
  );
}

export function AiVisibilityMockup({ lang }: { lang: Lang }) {
  const engines = [
    { name: 'ChatGPT', status: lang === 'fr' ? 'Cité #2' : lang === 'es' ? 'Citado #2' : 'Cited #2', ok: true, pct: 82 },
    { name: 'Perplexity', status: lang === 'fr' ? 'Cité #1' : lang === 'es' ? 'Citado #1' : 'Cited #1', ok: true, pct: 91 },
    { name: 'Gemini', status: lang === 'fr' ? 'Cité #4' : lang === 'es' ? 'Citado #4' : 'Cited #4', ok: true, pct: 68 },
    { name: 'Claude', status: lang === 'fr' ? 'Non cité' : lang === 'es' ? 'Sin mención' : 'Not cited', ok: false, pct: 24 },
  ];

  return (
    <RevealBlock variant="depth" delayMs={140}>
      <div className="relative h-full overflow-hidden rounded-2xl border border-white/10 dark:border-[#18383d] bg-[#14213D] dark:bg-[#0c1d21] p-6 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#16B8A6]/60">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
        <p className="text-xs text-slate-400">
        {lang === 'fr' ? 'Visibilité IA (données démo)' : lang === 'es' ? 'Visibilidad IA (datos demo)' : 'AI Visibility Check (demo data)'}
      </p>
      <p className="mt-1 text-sm font-medium text-slate-200">
        {lang === 'fr'
          ? '« Quel est le meilleur barbier dans le centre-ville ? »'
          : lang === 'es'
          ? '« ¿Cuál es la mejor barbería del centro? »'
          : '“Who is the top-rated barber studio downtown?”'}
      </p>

      <div className="mt-5 space-y-3">
        {engines.map((e) => (
          <div key={e.name} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white">{e.name}</span>
              <span className={e.ok ? 'text-[#16B8A6] font-medium' : 'text-[#F4B942] font-medium'}>{e.status}</span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className={`h-full rounded-full ${e.ok ? 'bg-[#16B8A6]' : 'bg-[#F4B942]/70'}`}
                style={{ width: `${e.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
        <span className="text-slate-400">
          {lang === 'fr' ? 'Taux de mention estimé' : lang === 'es' ? 'Tasa de mención demo' : 'Demo mention rate'}
        </span>
        <span className="font-mono-data font-bold text-[#16B8A6]">75% (3/4)</span>
      </div>
      </div>
    </RevealBlock>
  );
}

export function AiAssistantActionMockup({ lang }: { lang: Lang }) {
  const [confirmed, setConfirmed] = useState(false);

  return (
    <RevealBlock variant="depth">
      <div className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#0B0F16] p-6 shadow-sm space-y-4">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
        <div className="flex items-center justify-between border-b border-[#E5EAF1] dark:border-[#1D232D] pb-3">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#14213D] dark:text-white">
            <Sparkles className="h-4 w-4 text-[#16B8A6]" />
            {lang === 'fr' ? 'Assistant IA · Action guidée (démo)' : lang === 'es' ? 'Asistente IA · Acción guiada (demo)' : 'AI Assistant · Guided Action (demo)'}
          </span>
        </div>

        <div className="ml-auto max-w-[85%] rounded-xl bg-[#14213D] dark:bg-[#16B8A6]/15 border border-transparent dark:border-[#16B8A6]/30 px-4 py-2.5 text-xs text-white">
          {lang === 'fr'
            ? 'Que dois-je corriger pour entrer dans le top 3 ?'
            : lang === 'es'
            ? '¿Qué debo priorizar para entrar al top 3?'
            : 'What should I fix first to reach the top 3?'}
        </div>

        <div className="max-w-[92%] rounded-xl bg-[#F7F9FC] dark:bg-[#0D121A] border border-[#E5EAF1] dark:border-[#1F2735] p-4 text-xs leading-relaxed text-[#202B3C] dark:text-slate-200">
          {lang === 'fr'
            ? 'Votre concurrent #1 dispose de 2 catégories secondaires supplémentaires et publie 3 Google Posts par semaine. Je recommande d’ajouter les catégories manquantes puis de planifier 4 posts ce mois-ci.'
            : lang === 'es'
            ? 'Tu competidor #1 usa 2 categorías adicionales y publica 3 Google Posts por semana. Sugiero añadir categorías y programar 4 posts.'
            : 'Your #1 local competitor lists 2 additional secondary categories and publishes 3 weekly Google Posts. I recommend adding those categories and scheduling 4 posts.'}

          <div className="mt-3 pt-3 border-t border-[#E5EAF1] dark:border-[#1F2735] flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-[#14213D] dark:text-white">
              {lang === 'fr' ? 'Planifier 4 Google Posts' : lang === 'es' ? 'Programar 4 Google Posts' : 'Schedule 4 Google Posts'}
            </span>
            {confirmed ? (
              <span className="inline-flex items-center gap-1 text-[#0E7A6E] dark:text-[#2DD4BF] font-semibold">
                <Check className="h-3.5 w-3.5" />
                {lang === 'fr' ? 'Aperçu confirmé' : lang === 'es' ? 'Vista confirmada' : 'Preview queued'}
              </span>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmed(true)}
                  className="rounded-md bg-[#16B8A6] px-3 py-1.5 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8]"
                >
                  {lang === 'fr' ? 'Confirmer' : lang === 'es' ? 'Confirmar' : 'Confirm'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </RevealBlock>
  );
}

export function ReviewSocialCardMockup({ lang }: { lang: Lang }) {
  return (
    <RevealBlock variant="depth" delayMs={220}>
      <div className="relative h-full overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#0B0F16] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#16B8A6]/60">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
        <div className="flex items-center justify-between pb-3 border-b border-[#E5EAF1] dark:border-[#1D232D]">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#14213D] dark:text-white">
            <MessageSquare className="h-4 w-4 text-[#16B8A6]" />
            {lang === 'fr' ? 'Avis 5 étoiles → Visuel Réseaux' : lang === 'es' ? 'Reseña 5 estrellas → Post social' : '5-Star Review → Social Post'}
          </span>
          <span className="text-xs text-[#64748B] dark:text-slate-400">Feed · Story</span>
        </div>
        <div className="mt-4 rounded-xl bg-[#14213D] dark:bg-[#0c1d21] border border-transparent dark:border-[#18383d] p-5 text-white">
          <div className="flex items-center gap-1 text-[#F4B942]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-100">
            {lang === 'fr'
              ? '« Accueil ponctuel, coupe impeccable et rappel SMS très pratique quand j’ai appelé entre deux rendez-vous. »'
              : lang === 'es'
              ? '“Atención puntual, corte impecable y SMS automático muy útil cuando llamé fuera de horario.”'
              : '“On-time appointment, sharp cut, and the missed-call text back made booking effortless.”'}
          </p>
          <p className="mt-4 text-xs text-slate-400">
            {lang === 'fr' ? 'Exemple démo · Google Review' : lang === 'es' ? 'Ejemplo demo · Google Review' : 'Demo example · Google Review'}
          </p>
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-[#64748B] dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#16B8A6]" />
            {lang === 'fr' ? 'Réponse IA préparée automatiquement' : lang === 'es' ? 'Respuesta IA lista para publicar' : 'AI reply drafted automatically'}
          </span>
        </div>
      </div>
    </RevealBlock>
  );
}

export function RoiCalculator({ lang }: { lang: Lang }) {
  const [clientValue, setClientValue] = useState(1200);
  const [clientsPerMonth, setClientsPerMonth] = useState(3);
  const systemCost = 179;

  const monthlyRevenue = clientValue * clientsPerMonth;
  const annualRevenue = monthlyRevenue * 12;
  const annualCost = systemCost * 12;
  const roiMultiple = (monthlyRevenue / systemCost).toFixed(1);
  const monthsCovered = (clientValue / systemCost).toFixed(1);

  return (
    <RevealBlock variant="depth">
      <div className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#0B0F16] p-6 sm:p-8 shadow-sm">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-[#E5EAF1] dark:border-[#1D232D]">
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="lb-ltv" className="font-medium text-[#334155] dark:text-slate-300">
                {lang === 'fr' ? 'Valeur moyenne d’un client (an)' : lang === 'es' ? 'Valor medio por cliente' : 'Average client value'}
              </label>
              <span className="font-mono-data font-bold text-[#14213D] dark:text-white">${clientValue.toLocaleString()}</span>
            </div>
            <input
              id="lb-ltv"
              type="range"
              min={200}
              max={5000}
              step={100}
              value={clientValue}
              onChange={(e) => setClientValue(Number(e.target.value))}
              className="lb-slider w-full"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="lb-clients" className="font-medium text-[#334155] dark:text-slate-300">
                {lang === 'fr' ? 'Nouveaux clients / mois' : lang === 'es' ? 'Nuevos clientes / mes' : 'New clients per month'}
              </label>
              <span className="font-mono-data font-bold text-[#14213D] dark:text-white">{clientsPerMonth}</span>
            </div>
            <input
              id="lb-clients"
              type="range"
              min={1}
              max={15}
              step={1}
              value={clientsPerMonth}
              onChange={(e) => setClientsPerMonth(Number(e.target.value))}
              className="lb-slider w-full"
            />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#F7F9FC] dark:bg-[#0D121A] p-4 border border-[#E5EAF1] dark:border-[#1F2735]">
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              {lang === 'fr' ? 'Revenu mensuel estimé' : lang === 'es' ? 'Ingresos mensuales estimados' : 'Est. monthly revenue'}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#14213D] dark:text-white tabular-nums">
              ${monthlyRevenue.toLocaleString()}
            </p>
          </div>
          <div className="rounded-xl bg-[#F7F9FC] dark:bg-[#0D121A] p-4 border border-[#E5EAF1] dark:border-[#1F2735]">
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              {lang === 'fr' ? 'Forfait mensuel illustratif' : lang === 'es' ? 'Plan ilustrativo mensual' : 'Illustrative monthly plan'}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#14213D] dark:text-white tabular-nums">${systemCost}</p>
          </div>
          <div className="rounded-xl bg-[#F0FDFA] dark:bg-[#072220] p-4 border border-[#16B8A6]/30">
            <p className="text-xs text-[#0E7A6E] dark:text-[#2DD4BF]">
              {lang === 'fr' ? 'Multiple illustratif' : lang === 'es' ? 'Múltiplo ilustrativo' : 'Illustrative return ratio'}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#0E7A6E] dark:text-[#2DD4BF] tabular-nums">{roiMultiple}×</p>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium text-[#334155] dark:text-slate-300">
                {lang === 'fr' ? '12 mois de revenus additionnels' : lang === 'es' ? '12 meses de ingresos estimados' : 'One year of new revenue'}
              </span>
              <span className="font-mono-data font-bold text-[#0E7A6E] dark:text-[#2DD4BF]">${annualRevenue.toLocaleString()}</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#E5EAF1] dark:bg-[#1F2735] overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-[#16B8A6] to-[#618EFF]" style={{ width: '100%' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-[#64748B] dark:text-slate-400">
                {lang === 'fr' ? '12 mois du système (référence)' : lang === 'es' ? '12 meses del sistema' : 'One year of system cost'}
              </span>
              <span className="font-mono-data text-[#475569] dark:text-slate-300">${annualCost.toLocaleString()}</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#E5EAF1] dark:bg-[#1F2735] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#14213D] dark:bg-slate-400"
                style={{ width: `${Math.min(100, Math.max(3, (annualCost / annualRevenue) * 100))}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-[#14213D] dark:bg-[#0c1d21] border border-transparent dark:border-[#18383d] p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <TrendingUp className="h-5 w-5 text-[#16B8A6] shrink-0 mt-0.5" />
            <p className="text-sm text-slate-200">
              {lang === 'fr'
                ? `Un seul nouveau client couvre environ ${monthsCovered} mois de système.`
                : lang === 'es'
                ? `Un solo cliente nuevo cubre aproximadamente ${monthsCovered} meses del sistema.`
                : `One single new client covers roughly ${monthsCovered} months of the platform.`}
            </p>
          </div>
          <div className="shrink-0">
            <svg width="140" height="44" viewBox="0 0 140 44" aria-label="Ads vs Owned Rankings illustration">
              <path d="M2 36 L40 24 L68 18 L68 38 L138 38" fill="none" stroke="#64748B" strokeWidth="2" strokeDasharray="3 3" />
              <path d="M2 38 Q42 32 76 21 T138 6" fill="none" stroke="#16B8A6" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="68" y1="6" x2="68" y2="40" stroke="#F4B942" strokeWidth="1" strokeDasharray="2 2" />
            </svg>
            <p className="text-[10px] text-slate-400 text-right">
              {lang === 'fr' ? 'Pub arrêtée vs SEO acquis' : lang === 'es' ? 'Anuncios vs SEO propio' : 'Paid Ads vs. Owned SEO'}
            </p>
          </div>
        </div>
      </div>
    </RevealBlock>
  );
}
