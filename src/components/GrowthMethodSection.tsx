import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Check,
  MapPin,
  PhoneCall,
  Sparkles,
  Star,
  TrendingUp,
} from 'lucide-react';
import type { Lang, LocalizedText, RouteState, ServiceId } from '../types/site';
import { t } from '../data/translations';
import {
  AnimatedSplitTitle,
  SectionBackdrop,
  SectionOrnament,
  useRevealOnScroll,
} from './SectionMotion';

interface GrowthMethodSectionProps {
  lang: Lang;
  onNavigate?: (r: RouteState) => void;
}

interface MethodStep {
  id: 'track' | 'monitor' | 'compare' | 'improve' | 'acquire';
  num: string;
  label: LocalizedText;
  caption: LocalizedText;
  scenarioTitle: LocalizedText;
  scenarioDesc: LocalizedText;
  bullets: LocalizedText[];
  serviceId: ServiceId;
  serviceCta: LocalizedText;
}

const METHOD_STEPS: MethodStep[] = [
  {
    id: 'track',
    num: '01',
    label: { en: 'Track', fr: 'Suivre', es: 'Seguir' },
    caption: {
      en: 'Google Maps rankings & 49-point geo-grid',
      fr: 'Classement local Maps & grille 49 points',
      es: 'Posiciones en Google Maps y mapa 49 pts',
    },
    scenarioTitle: {
      en: 'See exactly where you rank in every neighborhood',
      fr: 'Visualisez votre position exacte dans chaque quartier',
      es: 'Visualiza tu posición exacta en cada barrio',
    },
    scenarioDesc: {
      en: 'LocalBoost scans your Google Business Profile across 49 map points with a custom radius and audits 116 local ranking factors every week.',
      fr: 'LocalBoost scanne votre fiche Google sur 49 points avec rayon personnalisé et audite 116 facteurs locaux chaque semaine.',
      es: 'LocalBoost escanea tu ficha de Google en 49 puntos con radio ajustable y audita 116 factores cada semana.',
    },
    bullets: [
      { en: '116-factor audit & weekly fixes', fr: 'Audit 116 facteurs & correctifs hebdo', es: 'Auditoría de 116 factores semanal' },
      { en: '49-point geo-grid + custom radius', fr: 'Grille 49 points + rayon personnalisé', es: 'Mapa geo 49 puntos + radio' },
    ],
    serviceId: 'local-seo-gmb',
    serviceCta: { en: 'Explore Local SEO', fr: 'Voir SEO Local & Avis', es: 'Ver SEO Local' },
  },
  {
    id: 'monitor',
    num: '02',
    label: { en: 'Monitor', fr: 'Surveiller', es: 'Monitorizar' },
    caption: {
      en: 'Top keywords & AI visibility tracking',
      fr: 'Mots-clés clés & visibilité IA',
      es: 'Palabras clave y visibilidad IA',
    },
    scenarioTitle: {
      en: 'Stay visible on Google and AI answer engines',
      fr: 'Restez visible sur Google et dans les réponses IA',
      es: 'Mantén tu visibilidad en Google y motores de IA',
    },
    scenarioDesc: {
      en: 'Track priority local keywords on Maps and Search while monitoring whether ChatGPT, Claude, Perplexity, and Gemini recommend your business.',
      fr: 'Suivez vos mots-clés sur Maps et Recherche Google tout en vérifiant votre présence sur ChatGPT, Claude, Perplexity et Gemini.',
      es: 'Sigue tus palabras clave en Maps y Búsqueda mientras controlas tu presencia en ChatGPT, Claude, Perplexity y Gemini.',
    },
    bullets: [
      { en: 'Google Maps & Search tracking', fr: 'Suivi Google Maps & Recherche', es: 'Seguimiento Maps y Búsqueda' },
      { en: '24/7 GMB protection & WhatsApp alerts', fr: 'Protection GMB 24/7 & alertes WhatsApp', es: 'Protección 24/7 y alertas WhatsApp' },
    ],
    serviceId: 'local-seo-gmb',
    serviceCta: { en: 'See AI Visibility', fr: 'Voir la visibilité IA', es: 'Ver visibilidad IA' },
  },
  {
    id: 'compare',
    num: '03',
    label: { en: 'Compare', fr: 'Comparer', es: 'Comparar' },
    caption: {
      en: 'Local competitors & market gaps',
      fr: 'Vos concurrents locaux en direct',
      es: 'Tu competencia local en vivo',
    },
    scenarioTitle: {
      en: 'Spot what top competitors do — and beat them',
      fr: 'Identifiez l’avance de vos concurrents et dépassez-les',
      es: 'Detecta qué hace tu competencia y supérala',
    },
    scenarioDesc: {
      en: 'Compare review pace, categories, directory listings, and local visibility side by side so you always know the next highest-impact move.',
      fr: 'Comparez rythme d’avis, catégories, annuaires et visibilité locale pour agir là où l’impact est maximal.',
      es: 'Compara reseñas, categorías, directorios y visibilidad local para priorizar las acciones de mayor impacto.',
    },
    bullets: [
      { en: 'Live competitor activity tracking', fr: 'Suivi en direct des actions concurrentes', es: 'Actividad de competidores en vivo' },
      { en: 'Adjust, create or correct local listings', fr: 'Ajustez, créez ou corrigez vos fiches', es: 'Ajusta, crea o corrige tus fichas' },
    ],
    serviceId: 'local-seo-gmb',
    serviceCta: { en: 'Compare Rankings', fr: 'Voir les comparatifs', es: 'Ver comparativas' },
  },
  {
    id: 'improve',
    num: '04',
    label: { en: 'Improve', fr: 'Améliorer', es: 'Mejorar' },
    caption: {
      en: 'Reviews, Posts, Website & 120 directories',
      fr: 'Avis 5★, Posts, Site web & annuaires',
      es: 'Reseñas, Posts, Web y directorios',
    },
    scenarioTitle: {
      en: 'Strengthen every trust signal automatically',
      fr: 'Renforcez chaque signal de confiance automatiquement',
      es: 'Refuerza cada señal de confianza en automático',
    },
    scenarioDesc: {
      en: 'Run 300 monthly review requests, 3 weekly Google Posts and Photos, review-to-social publishing, conversion websites, and progressive directory boosts (20 → 45 → 120).',
      fr: 'Activez 300 demandes d’avis/mois, 3 Google Posts et Photos/semaine, la publication sur vos réseaux, votre site web et 120 boosts annuaires (20 → 45 → 120).',
      es: 'Activa 300 solicitudes de reseñas/mes, 3 Posts y Fotos/semana, redes sociales, tu web y 120 impulsos en directorios (20 → 45 → 120).',
    },
    bullets: [
      { en: '300/mo reviews + 3/wk Posts & Photos', fr: '300 avis/mois + 3 Posts & Photos/sem.', es: '300 reseñas/mes + 3 Posts y Fotos/sem.' },
      { en: 'Auto directories: 20 → 45 → 120', fr: 'Annuaires auto : 20 → 45 → 120', es: 'Directorios auto: 20 → 45 → 120' },
    ],
    serviceId: 'websites',
    serviceCta: { en: 'Explore WEB SITES', fr: 'Voir WEB SITES', es: 'Ver WEB SITES' },
  },
  {
    id: 'acquire',
    num: '05',
    label: { en: 'Acquire', fr: 'Acquérir', es: 'Captar' },
    caption: {
      en: 'More calls, SMS leads & booked clients',
      fr: 'Plus d’appels IA, SMS & clients',
      es: 'Más llamadas IA, SMS y clientes',
    },
    scenarioTitle: {
      en: 'Turn higher visibility into booked local jobs',
      fr: 'Transformez votre visibilité en rendez-vous confirmés',
      es: 'Convierte tu visibilidad en clientes confirmados',
    },
    scenarioDesc: {
      en: 'Capture every urgent call 24/7 with AI voice reception and instant call summaries, recover missed rings by SMS, and track leads inside CRM & TOOLS.',
      fr: 'Ne perdez aucun appel 24/7 grâce à l’accueil vocal IA et ses résumés, récupérez les appels manqués par SMS et suivez vos prospects dans CRM & TOOLS.',
      es: 'Atiende cada llamada 24/7 con voz IA y resúmenes, recupera llamadas perdidas por SMS y gestiona leads en CRM & TOOLS.',
    },
    bullets: [
      { en: 'AI voice receptionist & call summaries', fr: 'Accueil vocal IA & résumés d’appels', es: 'Recepción IA y resúmenes de llamadas' },
      { en: 'Missed-call SMS & CRM & TOOLS', fr: 'SMS appel manqué & CRM & TOOLS', es: 'SMS automático y CRM & TOOLS' },
    ],
    serviceId: 'ai-communication',
    serviceCta: { en: 'Explore AI Voice & SMS', fr: 'Voir IA Vocale & SMS', es: 'Ver IA de Voz y SMS' },
  },
];

function StepPreviewVisual({ stepId, lang }: { stepId: MethodStep['id']; lang: Lang }) {
  if (stepId === 'track') {
    const ranks = [1, 2, 1, 3, 1, 2, 1, 1, 2];
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-[#475569] dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#16B8A6]" />
            {lang === 'fr' ? 'Aperçu grille 49 points' : lang === 'es' ? 'Vista mapa 49 puntos' : '49-point geo-grid preview'}
          </span>
          <span className="text-[#0E7A6E] dark:text-[#2DD4BF] tabular-nums">116 / 116</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {ranks.map((rank, i) => (
            <div
              key={i}
              style={{ animationDelay: `${i * 55}ms` }}
              className={`lb-depth-emerge flex h-12 items-center justify-center rounded-xl border text-sm font-extrabold tabular-nums ${
                rank === 1
                  ? 'border-[#16B8A6]/45 bg-[#16B8A6]/15 text-[#0E7A6E] dark:text-[#2DD4BF]'
                  : rank === 2
                  ? 'border-[#3B6BFF]/35 bg-[#3B6BFF]/10 text-[#3B6BFF] dark:text-[#7BA3FF]'
                  : 'border-[#F4B942]/45 bg-[#F4B942]/15 text-[#B45309] dark:text-[#F4B942]'
              }`}
            >
              #{rank}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (stepId === 'monitor') {
    const engines = [
      { name: 'Google Maps', pct: 94, color: 'bg-[#16B8A6]' },
      { name: 'ChatGPT', pct: 86, color: 'bg-[#3B6BFF]' },
      { name: 'Gemini', pct: 88, color: 'bg-[#2DD4BF]' },
      { name: 'Claude & Perplexity', pct: 82, color: 'bg-[#618EFF]' },
    ];
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-[#475569] dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#16B8A6]" />
            {lang === 'fr' ? 'Présence Maps & IA' : lang === 'es' ? 'Presencia Maps e IA' : 'Maps & AI visibility'}
          </span>
          <span className="text-[#0E7A6E] dark:text-[#2DD4BF]">24/7</span>
        </div>
        <div className="space-y-2.5">
          {engines.map((e, i) => (
            <div key={e.name} className="space-y-1">
              <div className="flex justify-between text-[11px] font-medium text-[#334155] dark:text-slate-300 tabular-nums">
                <span>{e.name}</span>
                <span>{e.pct}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5EAF1] dark:bg-white/10">
                <div
                  style={{ width: `${e.pct}%`, transitionDelay: `${i * 80}ms` }}
                  className={`h-full rounded-full ${e.color} transition-all duration-700`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (stepId === 'compare') {
    const rows = [
      { label: lang === 'fr' ? 'Votre fiche' : lang === 'es' ? 'Tu ficha' : 'Your business', score: 92, active: true },
      { label: lang === 'fr' ? 'Concurrent A' : lang === 'es' ? 'Competidor A' : 'Competitor A', score: 74, active: false },
      { label: lang === 'fr' ? 'Concurrent B' : lang === 'es' ? 'Competidor B' : 'Competitor B', score: 61, active: false },
    ];
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-[#475569] dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <BarChart3 className="h-3.5 w-3.5 text-[#16B8A6]" />
            {lang === 'fr' ? 'Indice visibilité locale' : lang === 'es' ? 'Índice visibilidad local' : 'Local visibility score'}
          </span>
          <span className="text-[#0E7A6E] dark:text-[#2DD4BF]">Top #1</span>
        </div>
        <div className="space-y-2.5">
          {rows.map((r) => (
            <div key={r.label} className="space-y-1">
              <div className="flex justify-between text-[11px] font-semibold tabular-nums">
                <span className={r.active ? 'text-[#0E7A6E] dark:text-[#2DD4BF]' : 'text-[#64748B] dark:text-slate-400'}>
                  {r.label}
                </span>
                <span className={r.active ? 'text-[#14213D] dark:text-white' : 'text-[#64748B] dark:text-slate-400'}>
                  {r.score}/100
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E5EAF1] dark:bg-white/10">
                <div
                  style={{ width: `${r.score}%` }}
                  className={`h-full rounded-full transition-all duration-700 ${
                    r.active ? 'bg-gradient-to-r from-[#16B8A6] to-[#3B6BFF]' : 'bg-[#CBD5E1] dark:bg-slate-600'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (stepId === 'improve') {
    const items = [
      { value: '300/mo', label: lang === 'fr' ? 'Demandes d’avis' : lang === 'es' ? 'Reseñas SMS/email' : 'Review invites' },
      { value: '3/wk', label: 'Google Posts' },
      { value: '3/wk', label: 'Google Photos' },
      { value: '20 → 120', label: lang === 'fr' ? 'Annuaires auto' : lang === 'es' ? 'Directorios auto' : 'Directories' },
    ];
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-[#475569] dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <TrendingUp className="h-3.5 w-3.5 text-[#16B8A6]" />
            {lang === 'fr' ? 'Cadence automatique' : lang === 'es' ? 'Ritmo automático' : 'Automated cadence'}
          </span>
          <span className="inline-flex items-center gap-0.5 text-[#F4B942]">
            {[0, 1, 2, 3, 4].map((n) => (
              <Star key={n} className="h-3 w-3 fill-current" />
            ))}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {items.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-[#F7F9FC] dark:bg-[#111827] px-3 py-2.5"
            >
              <p className="font-display text-sm font-extrabold text-[#14213D] dark:text-white tabular-nums">
                {item.value}
              </p>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2 text-xs font-semibold text-[#475569] dark:text-slate-300">
        <PhoneCall className="h-3.5 w-3.5 text-[#16B8A6]" />
        <span>
          {lang === 'fr'
            ? 'Flux client en temps réel'
            : lang === 'es'
            ? 'Flujo de clientes en vivo'
            : 'Live lead capture flow'}
        </span>
      </div>
      {[
        {
          badge: 'AI 24/7',
          text:
            lang === 'fr'
              ? 'Appel accueilli & résumé envoyé'
              : lang === 'es'
              ? 'Llamada atendida y resumen listo'
              : 'Call greeted & summary ready',
        },
        {
          badge: '<10s',
          text:
            lang === 'fr'
              ? 'SMS de rappel sur appel manqué'
              : lang === 'es'
              ? 'SMS automático por llamada perdida'
              : 'Instant missed-call SMS sent',
        },
        {
          badge: 'CRM',
          text:
            lang === 'fr'
              ? 'Fiche prospect & demande d’avis 5★'
              : lang === 'es'
              ? 'Lead guardado y reseña 5★ enviada'
              : 'Lead logged & 5★ review queued',
        },
      ].map((row) => (
        <div
          key={row.badge}
          className="flex items-center gap-3 rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-[#F7F9FC] dark:bg-[#111827] px-3 py-2 text-xs"
        >
          <span className="shrink-0 rounded-md bg-[#16B8A6]/15 px-2 py-0.5 text-[10px] font-bold text-[#0E7A6E] dark:text-[#2DD4BF] tabular-nums">
            {row.badge}
          </span>
          <span className="text-[#334155] dark:text-slate-200">{row.text}</span>
        </div>
      ))}
    </div>
  );
}

export function GrowthMethodSection({ lang, onNavigate }: GrowthMethodSectionProps) {
  const { ref, visible } = useRevealOnScroll(0.18);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!visible || paused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % METHOD_STEPS.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [visible, paused]);

  const titleParts =
    lang === 'fr'
      ? { before: 'Une méthode en 5 étapes pour dominer le', highlight: 'référencement local.' }
      : lang === 'es'
      ? { before: 'Un método de 5 pasos para liderar tu', highlight: 'SEO local.' }
      : { before: 'A 5-step method built to win', highlight: 'local search.' };

  const activeStep = METHOD_STEPS[activeIdx];
  const progressPct = (activeIdx / (METHOD_STEPS.length - 1)) * 100;

  return (
    <section
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-white dark:bg-[#05080D] border-y border-[#E5EAF1] dark:border-[#1D232D]"
    >
      <SectionBackdrop variant="white" withBeams />
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-20">
        {/* Centered Header matching reference visual */}
        <div className="mx-auto max-w-3xl text-center">
          <SectionOrnament visible={visible} align="center" />
          <AnimatedSplitTitle
            before={titleParts.before}
            highlight={titleParts.highlight}
            visible={visible}
          />
          <p className="mt-3 text-sm sm:text-base text-[#64748B] dark:text-slate-400">
            {lang === 'fr'
              ? 'Cliquez sur une étape pour voir comment LocalBoost agit concrètement pour votre établissement.'
              : lang === 'es'
              ? 'Haz clic en un paso para ver cómo LocalBoost impulsa tu negocio.'
              : 'Select any step to see how LocalBoost works behind the scenes for your local business.'}
          </p>
        </div>

        {/* 5-Step Horizontal Connected Stepper (Desktop) / Vertical (Mobile) */}
        <div className="relative mt-14">
          {/* Desktop dashed connector track */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute left-[10%] right-[10%] top-[24px] h-[2px]"
          >
            <div className="h-full w-full border-t-2 border-dashed border-[#0E9CAE]/40 dark:border-[#16B8A6]/35" />
            <div
              style={{ width: visible ? `${progressPct}%` : '0%' }}
              className="absolute left-0 -top-[0px] h-[2px] bg-gradient-to-r from-[#16B8A6] via-[#2DD4BF] to-[#3B6BFF] transition-all duration-700 ease-out"
            />
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
            {METHOD_STEPS.map((step, idx) => {
              const isActive = idx === activeIdx;
              const isReached = idx <= activeIdx;
              const delayMs = 80 + idx * 120;

              return (
                <li
                  key={step.id}
                  style={{ transitionDelay: `${delayMs}ms` }}
                  className={`relative transition-all duration-500 ${
                    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={isActive}
                    className="group flex w-full lg:flex-col items-center lg:items-center gap-4 lg:gap-3 text-left lg:text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] rounded-2xl p-2 transition-colors hover:bg-[#F7F9FC]/70 dark:hover:bg-white/[0.03]"
                  >
                    {/* Animated circular checkmark node */}
                    <span className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center">
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full border-2 border-[#16B8A6]/60 lb-ripple"
                        />
                      )}
                      <span
                        className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                          isActive
                            ? 'scale-110 border-[#0E9CAE] bg-[#00A8B5] text-white shadow-[0_0_24px_rgba(22,184,166,0.45)]'
                            : isReached
                            ? 'border-[#16B8A6] bg-[#0E9CAE] text-white'
                            : 'border-[#CBD5E1] bg-white text-[#94A3B8] group-hover:border-[#16B8A6] group-hover:text-[#0E7A6E] dark:border-[#2C3647] dark:bg-[#0D121A]'
                        }`}
                      >
                        <Check
                          className={`h-5 w-5 stroke-[2.8] transition-transform duration-300 ${
                            isActive ? 'scale-110' : 'scale-100'
                          }`}
                        />
                      </span>
                    </span>

                    <div className="min-w-0 lg:px-2">
                      <p
                        className={`font-display text-base font-extrabold tracking-tight transition-colors ${
                          isActive
                            ? 'text-[#0E7A6E] dark:text-[#2DD4BF]'
                            : 'text-[#14213D] dark:text-white group-hover:text-[#0E7A6E] dark:group-hover:text-[#2DD4BF]'
                        }`}
                      >
                        {t(step.label, lang)}
                      </p>
                      <p className="mt-1 text-xs leading-snug text-[#64748B] dark:text-slate-400">
                        {t(step.caption, lang)}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Specific Interactive LocalBoost Scenario Panel linked to active step */}
        <div
          key={activeStep.id}
          className="mt-10 rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-[#F7F9FC]/90 dark:bg-[#0B0F16] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center animate-fade-up shadow-[0_12px_36px_rgba(15,23,42,0.06)] dark:shadow-[0_16px_42px_rgba(0,0,0,0.45)]"
        >
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0E7A6E] dark:text-[#2DD4BF] tabular-nums">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#16B8A6]/15 text-[10px]">
                {activeStep.num}
              </span>
              <span>{t(activeStep.label, lang)}</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
              {t(activeStep.scenarioTitle, lang)}
            </h3>
            <p className="text-sm leading-relaxed text-[#475569] dark:text-slate-300 max-w-xl">
              {t(activeStep.scenarioDesc, lang)}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-xs font-medium text-[#334155] dark:text-slate-200">
              {activeStep.bullets.map((b) => (
                <span key={b.en} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#16B8A6] shrink-0" />
                  <span>{t(b, lang)}</span>
                </span>
              ))}
            </div>
            {onNavigate && (
              <button
                type="button"
                onClick={() => {
                  onNavigate({ page: 'service', serviceId: activeStep.serviceId });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
              >
                <span>{t(activeStep.serviceCta, lang)}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0D131F] p-5">
            <StepPreviewVisual stepId={activeStep.id} lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
