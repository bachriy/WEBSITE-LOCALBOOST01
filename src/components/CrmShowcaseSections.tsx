import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Mic,
  Smartphone,
  ShieldCheck,
  Star,
  Calendar,
  MessageSquare,
  MapPin,
  Sparkles,
  PlugZap,
} from 'lucide-react';
import type { CheckoutSelection, Lang, RouteState } from '../types/site';
import { t } from '../data/translations';
import { CRM_ARTICLE_SLUG_BY_SERVICE_NUM } from '../data/crmBlogArticles';
import {
  CRM_CHAPTERS,
  CRM_INTEGRATION_PARTNERS,
  CRM_MEDIA,
  MISSED_CALL_SCENARIOS,
  SOCIAL_PLANNER_IDEAS,
  VOICE_STUDIO_ROSTER,
  type CrmChapter,
  type CrmChapterId,
} from '../data/crmServicesGuideData';
import { CrmEcosystem3D } from './CrmEcosystem3D';
import { RevealBlock, SectionBackdrop, SectionOrnament } from './SectionMotion';
import { CrmProPricingSection } from './CrmProPricingSection';

interface CrmShowcaseSectionsProps {
  lang: Lang;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
  onNavigate?: (r: RouteState) => void;
}

const INITIAL_PIPELINE = [
  { id: 1, name: 'Sarah Miller', source: 'Google Maps', service: 'HVAC Tune-Up', stage: 0 },
  { id: 2, name: 'David Brooks', source: 'Missed-Call SMS', service: 'Water Heater Repair', stage: 1 },
  { id: 3, name: 'Sofia Navarro', source: 'QR Stand', service: 'Home Cleaning', stage: 2 },
  { id: 4, name: 'Michael Reed', source: 'Website Form', service: 'Roof Inspection', stage: 3 },
];

const PIPELINE_STAGES = [
  { en: 'New Lead', fr: 'Nouveau', es: 'Nuevo' },
  { en: 'Contacted', fr: 'Contacté', es: 'Contactado' },
  { en: 'Booked', fr: 'Réservé', es: 'Reservado' },
  { en: 'Completed · Review Sent', fr: 'Terminé · Avis envoyé', es: 'Completado · Reseña' },
];

export function CrmShowcaseSections({
  lang,
  onOpenAuth,
  onNavigate,
}: CrmShowcaseSectionsProps) {
  const [leads, setLeads] = useState(INITIAL_PIPELINE);
  const [ocrMode, setOcrMode] = useState<'local' | 'ai' | 'pwa' | 'integrations'>('pwa');
  const [selectedVoice, setSelectedVoice] = useState(VOICE_STUDIO_ROSTER[0].name);
  const [smsScenarioId, setSmsScenarioId] = useState(MISSED_CALL_SCENARIOS[0].id);
  const [cardTheme, setCardTheme] = useState<'navy' | 'light' | 'teal'>('navy');
  const [postFormat, setPostFormat] = useState<'feed' | 'story'>('feed');
  const [directoryFilter, setDirectoryFilter] = useState<'all' | CrmChapterId>('all');

  const moveLead = (id: number) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === id ? { ...lead, stage: (lead.stage + 1) % 4 } : lead))
    );
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeSms =
    MISSED_CALL_SCENARIOS.find((s) => s.id === smsScenarioId) ?? MISSED_CALL_SCENARIOS[0];
  const activeVoice =
    VOICE_STUDIO_ROSTER.find((v) => v.name === selectedVoice) ?? VOICE_STUDIO_ROSTER[0];

  const cardThemeStyles = {
    navy: {
      bg: 'bg-[#0B1426] text-white border-white/15',
      sub: 'text-slate-300',
      accent: 'text-[#2DD4BF]',
      qrBg: 'bg-white text-[#0B1426]',
    },
    light: {
      bg: 'bg-white text-[#0B1426] border-[#CBD5E1]',
      sub: 'text-[#475569]',
      accent: 'text-[#0E7A6E]',
      qrBg: 'bg-[#F8FAFC] text-[#0B1426] border border-[#E2E8F0]',
    },
    teal: {
      bg: 'bg-[#0E7A6E] text-white border-white/20',
      sub: 'text-teal-50/90',
      accent: 'text-[#FDE68A]',
      qrBg: 'bg-white text-[#0E7A6E]',
    },
  }[cardTheme];

  const totalServices = CRM_CHAPTERS.reduce((sum, ch) => sum + ch.services.length, 0);
  const filteredChapters =
    directoryFilter === 'all'
      ? CRM_CHAPTERS
      : CRM_CHAPTERS.filter((ch) => ch.id === directoryFilter);

  const renderChapterInteractive = (chapter: CrmChapter) => {
    if (chapter.id === 'field') {
      const modes = [
        {
          id: 'pwa' as const,
          label: { en: 'Sync & PWA', fr: 'Synchro & PWA', es: 'Sync y PWA' },
          icon: Smartphone,
          title: {
            en: 'Real-time sync on phone & desktop — even offline',
            fr: 'Temps réel entre téléphone et ordinateur — même sans réseau',
            es: 'Tiempo real en móvil y PC — incluso sin conexión',
          },
          body: {
            en: 'Install LocalBoost straight to your iPhone, Android, or desktop home screen. Changes sync live without clicking refresh, and offline edits queue safely until signal returns.',
            fr: 'Installez LocalBoost sur l’écran d’accueil de votre iPhone, Android ou ordinateur. Chaque modification apparaît instantanément sur l’autre écran, et le cache hors ligne conserve tout sur le terrain.',
            es: 'Instala LocalBoost en la pantalla de inicio de tu móvil u ordenador. Todo se sincroniza al instante y se guarda en caché sin conexión.',
          },
        },
        {
          id: 'local' as const,
          label: { en: 'Free Local OCR', fr: 'OCR local gratuit', es: 'OCR local gratis' },
          icon: MapPin,
          title: {
            en: 'Scan cards directly on your phone at zero cost',
            fr: 'Lecture locale gratuite directement sur l’appareil',
            es: 'Escaneo local gratuito en tu propio dispositivo',
          },
          body: {
            en: 'Works offline for printed business cards and clear documents. No image ever leaves your phone or computer.',
            fr: 'Fonctionne hors ligne sur les cartes de visite et textes clairs. Aucune image n’est envoyée vers un serveur externe.',
            es: 'Funciona sin conexión para tarjetas y documentos claros. Ninguna imagen sale de tu dispositivo.',
          },
        },
        {
          id: 'ai' as const,
          label: { en: 'AI Precision Scan', fr: 'Lecture IA serveur', es: 'IA de precisión' },
          icon: ShieldCheck,
          title: {
            en: 'High-accuracy extraction with strict privacy guards',
            fr: 'Extraction IA haute précision, confidentialité garantie',
            es: 'Extracción IA de precisión con privacidad estricta',
          },
          body: {
            en: 'Reads tilted photos effortlessly while omitting sensitive ID numbers and discarding the image immediately after reading.',
            fr: 'Lit même les photos inclinées tout en ignorant les numéros d’identité et en supprimant immédiatement la photo après lecture.',
            es: 'Lee fotos inclinadas omitiendo números de identidad y descartando la imagen de inmediato.',
          },
        },
        {
          id: 'integrations' as const,
          label: { en: 'Field Connectors', fr: 'Intégrations métiers', es: 'Integraciones' },
          icon: PlugZap,
          title: {
            en: 'Connected to ServiceTitan, Jobber, Housecall Pro, Gingr & more',
            fr: 'Connecté à ServiceTitan, Jobber, Housecall Pro, Gingr & plus',
            es: 'Conectado con ServiceTitan, Jobber, Housecall Pro, Gingr y más',
          },
          body: {
            en: 'Sync customer profiles and completed jobs automatically from your existing field software to trigger SMS follow-ups and 5★ Google review requests with zero double entry.',
            fr: 'Synchronisez automatiquement vos clients et interventions depuis votre logiciel métier habituel pour déclencher rappels SMS et demandes d’avis 5★ sans double saisie.',
            es: 'Sincroniza clientes y trabajos desde tu software habitual para activar seguimientos SMS y solicitudes de reseñas 5★ sin doble captura.',
          },
        },
      ];
      const active = modes.find((m) => m.id === ocrMode) ?? modes[0];
      const ActiveIcon = active.icon;
      return (
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-5 sm:p-6">
          <div className="flex flex-wrap gap-1.5 bg-[#F1F5F9] dark:bg-[#05080D] p-1 rounded-xl w-fit">
            {modes.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setOcrMode(m.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  ocrMode === m.id
                    ? 'bg-white dark:bg-[#16B8A6] text-[#0B1426] shadow-sm'
                    : 'text-[#475569] dark:text-slate-300 hover:text-[#0B1426] dark:hover:text-white'
                }`}
              >
                {t(m.label, lang)}
              </button>
            ))}
          </div>
          <div className="mt-5 flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#16B8A6]/15 text-[#0E7A6E] dark:text-[#2DD4BF]">
              <ActiveIcon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h4 className="font-display text-base font-bold text-[#0B1426] dark:text-white">
                {t(active.title, lang)}
              </h4>
              <p className="text-sm leading-relaxed text-[#475569] dark:text-slate-300 max-w-2xl">
                {t(active.body, lang)}
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (chapter.id === 'voice') {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E5EAF1] dark:border-white/10">
              <h4 className="font-display text-base font-bold text-[#0B1426] dark:text-white flex items-center gap-2">
                <Mic className="h-4 w-4 text-[#618EFF]" aria-hidden="true" />
                <span>
                  {lang === 'fr'
                    ? '8 voix studio naturelles 24 kHz (FR · EN · ES)'
                    : lang === 'es'
                    ? '8 voces de estudio naturales 24 kHz (FR · EN · ES)'
                    : '8 Natural 24 kHz Studio Voices (FR · EN · ES)'}
                </span>
              </h4>
              <span className="font-mono-data text-xs text-[#64748B] dark:text-slate-400">
                {activeVoice.accent}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {VOICE_STUDIO_ROSTER.map((v) => {
                const isSelected = v.name === selectedVoice;
                return (
                  <button
                    key={v.name}
                    type="button"
                    onClick={() => setSelectedVoice(v.name)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                      isSelected
                        ? 'border-[#618EFF] bg-[#618EFF]/10 dark:bg-[#618EFF]/15 text-[#0B1426] dark:text-white'
                        : 'border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#05080D] text-[#334155] dark:text-slate-300 hover:border-[#618EFF]/50'
                    }`}
                  >
                    <span className="block text-sm font-bold leading-tight">{v.name}</span>
                    <span className="mt-0.5 block text-[11px] text-[#64748B] dark:text-slate-400">
                      {v.lang} · {v.accent.split('-')[1]}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-[#475569] dark:text-slate-300">
              <strong className="text-[#0B1426] dark:text-white">{activeVoice.name}</strong>
              {' — '}
              {t(activeVoice.tone, lang)}
              {' · '}
              {lang === 'fr'
                ? '4 modèles métiers (Plombier, Dentiste, Clim/HVAC, Commerce) + 8 modèles LLM au choix.'
                : lang === 'es'
                ? '4 plantillas de sector + 8 modelos LLM configurables.'
                : '4 industry templates (Plumber, Dentist, HVAC, Local Shop) + 8 selectable LLM models.'}
            </p>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-[#0B1426] text-white p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#2DD4BF] font-semibold">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'fr'
                    ? 'Aperçu SMS appel manqué'
                    : lang === 'es'
                    ? 'Vista previa SMS llamada perdida'
                    : 'Missed-Call SMS Simulator'}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {MISSED_CALL_SCENARIOS.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setSmsScenarioId(sc.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      sc.id === smsScenarioId
                        ? 'bg-[#16B8A6] text-[#0B1426]'
                        : 'bg-white/10 text-slate-300 hover:bg-white/20'
                    }`}
                  >
                    {t(sc.label, lang)}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-5 rounded-xl bg-white/[0.08] border border-white/10 p-4">
              <p className="text-[11px] text-slate-400">
                {lang === 'fr'
                  ? 'Envoyé automatiquement sous 15 s'
                  : lang === 'es'
                  ? 'Enviado automáticamente en < 15 s'
                  : 'Sent automatically in under 15s'}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-100">
                {t(activeSms.sms, lang)}
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (chapter.id === 'reputation') {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-5 sm:p-6">
          <div className="lg:col-span-6 space-y-4">
            <h4 className="font-display text-lg font-bold text-[#0B1426] dark:text-white flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#F4B942]" aria-hidden="true" />
              <span>
                {lang === 'fr'
                  ? 'Testez vos thèmes Carte d’avis & Post Social HD'
                  : lang === 'es'
                  ? 'Prueba temas de tarjeta y post social HD'
                  : 'Preview Branded Review Card & Social Themes'}
              </span>
            </h4>
            <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
              {lang === 'fr'
                ? 'Choisissez un thème imprimable (PNG HD avec logo local) et basculez entre le format Carré 1:1 (Feed) et Vertical 9:16 (Story).'
                : lang === 'es'
                ? 'Elige un tema imprimible (PNG HD con tu logo) y alterna entre Feed 1:1 y Story 9:16.'
                : 'Switch printable card themes (HD PNG with local logo) and toggle between 1:1 Feed and 9:16 Story social formats.'}
            </p>
            <div className="flex flex-wrap gap-4 pt-1">
              <div className="flex gap-1.5 bg-[#F1F5F9] dark:bg-[#05080D] p-1 rounded-xl">
                {(
                  [
                    { id: 'navy', label: { en: 'Midnight', fr: 'Bleu nuit', es: 'Azul noche' } },
                    { id: 'light', label: { en: 'Light', fr: 'Clair', es: 'Claro' } },
                    { id: 'teal', label: { en: 'Teal', fr: 'Turquoise', es: 'Turquesa' } },
                  ] as const
                ).map((th) => (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => setCardTheme(th.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      cardTheme === th.id
                        ? 'bg-white dark:bg-[#F4B942] text-[#0B1426] shadow-sm'
                        : 'text-[#475569] dark:text-slate-300 hover:text-[#0B1426] dark:hover:text-white'
                    }`}
                  >
                    {t(th.label, lang)}
                  </button>
                ))}
              </div>
              <div className="flex gap-1.5 bg-[#F1F5F9] dark:bg-[#05080D] p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setPostFormat('feed')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    postFormat === 'feed'
                      ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                      : 'text-[#475569] dark:text-slate-300'
                  }`}
                >
                  1:1 Feed
                </button>
                <button
                  type="button"
                  onClick={() => setPostFormat('story')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    postFormat === 'story'
                      ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                      : 'text-[#475569] dark:text-slate-300'
                  }`}
                >
                  9:16 Story
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div
              className={`rounded-2xl border p-6 shadow-md transition-all duration-300 flex flex-col justify-between ${
                cardThemeStyles.bg
              } ${
                postFormat === 'feed'
                  ? 'w-full max-w-[340px] min-h-[220px]'
                  : 'w-[225px] min-h-[300px]'
              }`}
            >
              <div>
                <p className={`text-[11px] font-semibold tracking-wide ${cardThemeStyles.accent}`}>
                  {lang === 'fr'
                    ? 'MERCI POUR VOTRE CONFIANCE'
                    : lang === 'es'
                    ? 'GRACIAS POR TU CONFIANZA'
                    : 'THANK YOU FOR YOUR TRUST'}
                </p>
                <div className="mt-2.5 flex gap-0.5 text-[#F4B942]" aria-label="5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className={`mt-3 text-sm leading-relaxed ${cardThemeStyles.sub}`}>
                  {lang === 'fr'
                    ? '« Intervention rapide, équipe ponctuelle et rappel SMS ultra pratique. »'
                    : lang === 'es'
                    ? '«Servicio rápido, equipo puntual y SMS muy práctico.»'
                    : '“Fast visit, punctual team, and super helpful SMS follow-up.”'}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between gap-3 pt-3 border-t border-current/10">
                <span className="text-xs font-bold">Sophie M. · Google</span>
                <span
                  className={`rounded-md px-2 py-1 font-mono-data text-[10px] font-bold ${cardThemeStyles.qrBg}`}
                >
                  {postFormat === 'feed' ? '1080×1080' : '1080×1920'}
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5EAF1] dark:border-white/10">
          <h4 className="font-display text-base font-bold text-[#0B1426] dark:text-white flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
            <span>
              {lang === 'fr'
                ? '6 idées prêtes à programmer cette semaine'
                : lang === 'es'
                ? '6 ideas listas para programar esta semana'
                : '6 Ready-Made Weekly Content Ideas'}
            </span>
          </h4>
          <span className="text-xs text-[#64748B] dark:text-slate-400">
            {lang === 'fr' ? 'Duplication +7 j en 1 clic' : lang === 'es' ? 'Duplicado +7 días' : '1-click +7d duplicate'}
          </span>
        </div>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {SOCIAL_PLANNER_IDEAS.map((idea) => (
            <div
              key={idea.title.en}
              className="rounded-xl border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#05080D] p-3.5 transition-all hover:-translate-y-0.5 hover:border-[#A78BFA]/60"
            >
              <p className="font-mono-data text-[11px] font-bold text-[#A78BFA]">
                {t(idea.day, lang)}
              </p>
              <p className="mt-1.5 text-xs font-bold text-[#0B1426] dark:text-white leading-snug">
                {t(idea.title, lang)}
              </p>
              <p className="mt-2 text-[11px] text-[#64748B] dark:text-slate-400">{idea.channel}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#F7F9FC] dark:bg-[#05080D] text-[#202B3C] dark:text-slate-200">
      {/* 1. CINEMATIC HERO WITH INTERACTIVE 3D CRM HUB */}
      <section className="relative overflow-hidden bg-[#070E1C] text-white">
        <img
          src={CRM_MEDIA.crmHeroOrganizer}
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-20 pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070E1C]/96 via-[#0B1426]/88 to-[#070E1C]/82"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070E1C]/60 via-transparent to-[#05080D]"
        />

        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 pt-16 pb-14 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionOrnament visible dark />
              <h1
                className="font-display font-extrabold tracking-tight leading-[1.07] text-white text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.65rem)' }}
              >
                {lang === 'fr'
                  ? 'Votre CRM local : clients, IA vocale et avis 5★ sur un seul écran.'
                  : lang === 'es'
                  ? 'Tu CRM local: clientes, voz IA y reseñas 5★ en una sola pantalla.'
                  : 'Your local CRM: clients, Voice AI, and 5★ reviews in one workspace.'}
              </h1>
              <p className="text-base leading-relaxed text-slate-300 max-w-xl">
                {lang === 'fr'
                  ? 'Un CRM pensé pour les artisans et équipes locales pressées : synchro mobile/ordinateur, scan OCR instantané, localisation Google Maps, réceptionniste vocale 24/7, relances d’avis, planning social et intégrations ServiceTitan, Jobber, Housecall Pro, Gingr et bien d’autres.'
                  : lang === 'es'
                  ? 'Un CRM hecho para negocios locales: sincronización en tiempo real, escáner OCR, Google Maps, voz IA 24/7, reseñas automáticas, calendario social e integraciones con ServiceTitan, Jobber, Housecall Pro, Gingr y más.'
                  : 'A CRM built for busy local pros: real-time phone/desktop sync, instant OCR scanning, Google Maps pinning, 24/7 AI voice receptionists, automated review requests, social calendar, and integrations with ServiceTitan, Jobber, Housecall Pro, Gingr & more.'}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="w-full h-[360px] sm:h-[420px] lg:h-[460px]">
                <CrmEcosystem3D
                  className="h-full w-full"
                  ariaLabel={
                    lang === 'fr'
                      ? 'Écosystème 3D interactif CRM & 25 outils LocalBoost'
                      : lang === 'es'
                      ? 'Ecosistema 3D interactivo CRM y 25 herramientas'
                      : 'Interactive 3D CRM & 25 tools ecosystem'
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE LIVE CRM PIPELINE SANDBOX */}
      <section className="relative overflow-hidden bg-[#F7F9FC] dark:bg-[#05080D] border-b border-[#E5EAF1] dark:border-[#1D232D]">
        <SectionBackdrop variant="canvas" />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-16">
          <RevealBlock variant="depth">
            <div className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-6 sm:p-8 shadow-sm">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#F4B942]"
              />
              <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#E5EAF1] dark:border-[#1D232D]">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
                    {lang === 'fr' ? 'Démo interactive' : lang === 'es' ? 'Demo interactiva' : 'Interactive Sandbox'}
                  </p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1426] dark:text-white">
                    {lang === 'fr'
                      ? 'Du premier appel à l’avis 5 étoiles en un clic.'
                      : lang === 'es'
                      ? 'De la primera llamada a la reseña 5 estrellas en un clic.'
                      : 'From first call to 5-star review in a single tap.'}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#475569] dark:text-slate-300">
                    {lang === 'fr'
                      ? 'Cliquez sur une fiche client ci-dessous pour la faire avancer dans le pipeline.'
                      : lang === 'es'
                      ? 'Pulsa cualquier tarjeta para moverla a la siguiente etapa.'
                      : 'Click any customer card below to advance it through the pipeline.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToSection('crm-all-services')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426] hover:bg-[#1E3158] dark:hover:bg-[#19ccb8] transition-colors shrink-0"
                >
                  <span>
                    {lang === 'fr'
                      ? `Parcourir les ${totalServices} services`
                      : lang === 'es'
                      ? `Explorar los ${totalServices} servicios`
                      : `Browse all ${totalServices} tools`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PIPELINE_STAGES.map((st, idx) => (
                  <div
                    key={st.en}
                    className="rounded-xl bg-[#F7F9FC] dark:bg-[#0D121A] border border-[#E5EAF1] dark:border-[#1F2735] p-3.5 min-h-[168px]"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-[#14213D] dark:text-white mb-3">
                      <span>{t(st, lang)}</span>
                      <span className="font-mono-data text-[#64748B] dark:text-slate-400">
                        {leads.filter((l) => l.stage === idx).length}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {leads
                        .filter((l) => l.stage === idx)
                        .map((lead) => (
                          <button
                            key={lead.id}
                            type="button"
                            onClick={() => moveLead(lead.id)}
                            className="w-full rounded-lg bg-white dark:bg-[#11161F] border border-[#E5EAF1] dark:border-[#242D3D] p-3 text-left hover:border-[#16B8A6] transition-all hover:-translate-y-0.5"
                          >
                            <p className="text-xs font-bold text-[#14213D] dark:text-white">{lead.name}</p>
                            <p className="text-[11px] text-[#64748B] dark:text-slate-400 mt-0.5">
                              {lead.service} · {lead.source}
                            </p>
                          </button>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 2B. FIELD-SERVICE & BOOKING SOFTWARE INTEGRATIONS */}
      <section
        id="crm-integrations"
        className="relative overflow-hidden bg-white dark:bg-[#000000] border-b border-[#E5EAF1] dark:border-[#1D232D] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <RevealBlock variant="slide-right">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5EAF1] dark:border-white/10">
              <div className="max-w-2xl">
                <p className="font-mono-data text-xs font-bold tracking-wide text-[#0E7A6E] dark:text-[#2DD4BF] flex items-center gap-2">
                  <PlugZap className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'fr'
                      ? 'Connecteurs & écosystème'
                      : lang === 'es'
                      ? 'Conectores y ecosistema'
                      : 'Connectors & Ecosystem'}
                  </span>
                </p>
                <h2
                  className="mt-2 font-display font-extrabold tracking-tight leading-[1.1] text-[#0B1426] dark:text-white text-balance"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
                >
                  {lang === 'fr'
                    ? 'Branchez vos outils existants sans changer vos habitudes.'
                    : lang === 'es'
                    ? 'Conecta tus herramientas actuales sin cambiar tu flujo.'
                    : 'Plug into the tools your team already runs every day.'}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-slate-300">
                  {lang === 'fr'
                    ? 'Intégration fluide avec ServiceTitan, Jobber, Housecall Pro, Gingr et bien d’autres logiciels métiers pour centraliser clients, interventions et demandes d’avis automatiques.'
                    : lang === 'es'
                    ? 'Integración fluida con ServiceTitan, Jobber, Housecall Pro, Gingr y muchas otras plataformas para unificar clientes, trabajos y reseñas automáticas.'
                    : 'Seamless integration with ServiceTitan, Jobber, Housecall Pro, Gingr, and many more field-service platforms to keep customers, jobs, and review triggers unified.'}
                </p>
              </div>
              <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400 shrink-0">
                {lang === 'fr'
                  ? 'Inclus dans l’offre unique PRO'
                  : lang === 'es'
                  ? 'Incluido en el plan único PRO'
                  : 'Included in the single PRO plan'}
              </p>
            </div>
          </RevealBlock>

          <div
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
            style={{ perspective: '1400px' }}
          >
            {CRM_INTEGRATION_PARTNERS.map((partner, idx) => (
              <RevealBlock key={partner.id} variant="depth" delayMs={idx * 60}>
                <article className="relative h-full overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0B0F16] p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#16B8A6]/60">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                    style={{ backgroundColor: partner.accent }}
                  />
                  <div>
                    <p
                      className="text-[11px] font-semibold"
                      style={{ color: partner.accent }}
                    >
                      {t(partner.category, lang)}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#0B1426] dark:text-white">
                      {partner.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-slate-300">
                      {t(partner.summary, lang)}
                    </p>
                  </div>
                </article>
              </RevealBlock>
            ))}

            <RevealBlock variant="depth" delayMs={240}>
              <article className="relative h-full overflow-hidden rounded-2xl border border-dashed border-[#16B8A6]/50 bg-[#0B1426] text-white p-5 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-[#2DD4BF]">
                    {lang === 'fr'
                      ? 'API & Webhooks'
                      : lang === 'es'
                      ? 'API y Webhooks'
                      : 'API & Webhooks'}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-extrabold text-white">
                    {lang === 'fr'
                      ? 'Et bien d’autres'
                      : lang === 'es'
                      ? 'Y muchos más'
                      : 'And many more'}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {lang === 'fr'
                      ? 'Reliez vos autres logiciels de planning, devis ou facturation pour déclencher SMS, suivis et avis 5★.'
                      : lang === 'es'
                      ? 'Conecta otros programas de agenda, presupuestos o facturación para activar SMS y reseñas.'
                      : 'Connect additional scheduling, quoting, or invoicing platforms to automate SMS, follow-ups, and 5★ reviews.'}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                  {onNavigate && CRM_ARTICLE_SLUG_BY_SERVICE_NUM.integrations && (
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate({ page: 'blog', articleSlug: CRM_ARTICLE_SLUG_BY_SERVICE_NUM.integrations });
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#2DD4BF] transition-colors"
                    >
                      <span>
                        {lang === 'fr' ? 'Lire le guide' : lang === 'es' ? 'Leer guía' : 'Read guide'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => scrollToSection('service-pricing')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2DD4BF] hover:text-white transition-colors"
                  >
                    <span>
                      {lang === 'fr'
                        ? 'Voir l’offre PRO'
                        : lang === 'es'
                        ? 'Ver plan PRO'
                        : 'See PRO plan'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 3. FOUR ALTERNATING EDITORIAL CHAPTERS COVERING ALL 25 SERVICES */}
      {CRM_CHAPTERS.map((chapter, chapterIdx) => {
        const isAlt = chapterIdx % 2 === 1;
        return (
          <section
            key={chapter.id}
            id={`crm-chapter-${chapter.id}`}
            className={`relative overflow-hidden border-b border-[#E5EAF1] dark:border-[#1D232D] py-16 lg:py-24 scroll-mt-16 ${
              isAlt ? 'bg-white dark:bg-[#000000]' : 'bg-[#F7F9FC] dark:bg-[#05080D]'
            }`}
          >
            <SectionBackdrop variant={isAlt ? 'white' : 'canvas'} />
            <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 space-y-12">
              {/* Chapter Split Hero (Hook + Alternating Dual Image Editorial Showcase) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className={`lg:col-span-6 space-y-4 ${isAlt ? 'lg:order-2' : ''}`}>
                  <RevealBlock variant="slide-right">
                    <p
                      className="font-mono-data text-xs font-bold tracking-wide"
                      style={{ color: chapter.accent }}
                    >
                      {chapter.order}. {t(chapter.navLabel, lang)} · {t(chapter.kicker, lang)}
                    </p>
                    <h2
                      className="mt-2 font-display font-extrabold tracking-tight leading-[1.1] text-[#0B1426] dark:text-white text-balance"
                      style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.7rem)' }}
                    >
                      {t(chapter.hook, lang)}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#475569] dark:text-slate-300 max-w-xl">
                      {t(chapter.description, lang)}
                    </p>
                  </RevealBlock>
                </div>

                <div className={`lg:col-span-6 ${isAlt ? 'lg:order-1' : ''}`}>
                  <RevealBlock variant="depth" delayMs={80}>
                    <div className="grid grid-cols-12 gap-4">
                      <div className="col-span-8 overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-[#0B1426] aspect-[4/3]">
                        <img
                          src={chapter.primaryImage}
                          alt={t(chapter.primaryImageAlt, lang)}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                      <div className="col-span-4 overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-[#0B1426] aspect-[3/4] self-end">
                        <img
                          src={chapter.secondaryImage}
                          alt={t(chapter.secondaryImageAlt, lang)}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    </div>
                  </RevealBlock>
                </div>
              </div>

              {/* Bespoke Interactive Demo for this Chapter */}
              <RevealBlock variant="depth" delayMs={100}>
                {renderChapterInteractive(chapter)}
              </RevealBlock>

              {/* Services Grid for this Chapter */}
              <div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                style={{ perspective: '1400px' }}
              >
                {chapter.services.map((srv, idx) => (
                  <RevealBlock key={srv.num} variant="depth" delayMs={(idx % 3) * 65}>
                    <article className="relative h-full overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#0B0F16] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#16B8A6]/60">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                        style={{ backgroundColor: chapter.accent }}
                      />
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span
                            className="font-mono-data font-bold"
                            style={{ color: chapter.accent }}
                          >
                            {srv.num} / 25
                          </span>
                          <span className="text-[#64748B] dark:text-slate-400">
                            {srv.status === 'live'
                              ? lang === 'fr'
                                ? 'Actif en direct'
                                : lang === 'es'
                                ? 'Activo en vivo'
                                : 'Live now'
                              : lang === 'fr'
                              ? 'Prêt pour API'
                              : lang === 'es'
                              ? 'Listo para API'
                              : 'API-ready'}
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-display text-lg font-bold text-[#0B1426] dark:text-white leading-snug">
                          {t(srv.title, lang)}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                          {t(srv.summary, lang)}
                        </p>
                      </div>
                      <div className="mt-5 pt-4 border-t border-[#E5EAF1] dark:border-white/10 space-y-3">
                        <ul className="space-y-1.5 text-xs text-[#334155] dark:text-slate-300">
                          {srv.highlights.map((h) => (
                            <li key={h.en} className="flex items-start gap-2">
                              <Check
                                className="h-3.5 w-3.5 shrink-0 mt-0.5"
                                style={{ color: chapter.accent }}
                                aria-hidden="true"
                              />
                              <span>{t(h, lang)}</span>
                            </li>
                          ))}
                        </ul>
                        {onNavigate && CRM_ARTICLE_SLUG_BY_SERVICE_NUM[srv.num] && (
                          <button
                            type="button"
                            onClick={() => {
                              onNavigate({ page: 'blog', articleSlug: CRM_ARTICLE_SLUG_BY_SERVICE_NUM[srv.num] });
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:text-[#0B1426] dark:hover:text-white transition-colors"
                          >
                            <span>
                              {lang === 'fr' ? 'Lire le guide SEO' : lang === 'es' ? 'Leer guía SEO' : 'Read SEO guide'}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </article>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* 4. COMPLETE 25-SERVICE FILTERABLE DIRECTORY */}
      <section
        id="crm-all-services"
        className="relative overflow-hidden bg-white dark:bg-[#000000] border-b border-[#E5EAF1] dark:border-[#1D232D] py-16 lg:py-20 scroll-mt-16"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5EAF1] dark:border-white/10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1426] dark:text-white">
                {lang === 'fr'
                  ? 'Les 25 services CRM & IA en un coup d’œil'
                  : lang === 'es'
                  ? 'Los 25 servicios CRM e IA de un vistazo'
                  : 'All 25 CRM & AI Services at a Glance'}
              </h2>
              <p className="mt-1.5 text-sm text-[#475569] dark:text-slate-300">
                {lang === 'fr'
                  ? 'Filtrez par pôle pour vérifier tout ce qui est déjà prêt dans votre espace.'
                  : lang === 'es'
                  ? 'Filtra por área para revisar todo lo incluido en tu espacio.'
                  : 'Filter by area to review everything built into your workspace.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 bg-[#F1F5F9] dark:bg-[#0B0F16] p-1 rounded-xl border border-[#E5EAF1] dark:border-[#1F2735]">
              <button
                type="button"
                onClick={() => setDirectoryFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  directoryFilter === 'all'
                    ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                    : 'text-[#475569] dark:text-slate-300 hover:text-[#0B1426] dark:hover:text-white'
                }`}
              >
                {lang === 'fr' ? `Tout (${totalServices})` : lang === 'es' ? `Todo (${totalServices})` : `All (${totalServices})`}
              </button>
              {CRM_CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setDirectoryFilter(ch.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    directoryFilter === ch.id
                      ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                      : 'text-[#475569] dark:text-slate-300 hover:text-[#0B1426] dark:hover:text-white'
                  }`}
                >
                  {t(ch.navLabel, lang)} ({ch.services.length})
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            {filteredChapters.flatMap((ch) =>
              ch.services.map((srv) => (
                <div
                  key={srv.num}
                  className="flex items-start justify-between gap-3 border-b border-[#E5EAF1] dark:border-white/10 pb-3.5"
                >
                  <div className="min-w-0">
                    {onNavigate && CRM_ARTICLE_SLUG_BY_SERVICE_NUM[srv.num] ? (
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate({ page: 'blog', articleSlug: CRM_ARTICLE_SLUG_BY_SERVICE_NUM[srv.num] });
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="text-left text-sm font-semibold text-[#0B1426] dark:text-white hover:text-[#0E7A6E] dark:hover:text-[#2DD4BF] transition-colors"
                      >
                        <span className="font-mono-data text-xs mr-2" style={{ color: ch.accent }}>
                          {srv.num}.
                        </span>
                        {t(srv.title, lang)}
                      </button>
                    ) : (
                      <p className="text-sm font-semibold text-[#0B1426] dark:text-white">
                        <span className="font-mono-data text-xs mr-2" style={{ color: ch.accent }}>
                          {srv.num}.
                        </span>
                        {t(srv.title, lang)}
                      </p>
                    )}
                    <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
                      {t(ch.navLabel, lang)}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] font-medium text-[#475569] dark:text-slate-300 pt-0.5">
                    {srv.status === 'live'
                      ? lang === 'fr'
                        ? 'Actif'
                        : lang === 'es'
                        ? 'Activo'
                        : 'Live'
                      : 'API'}
                  </span>
                </div>
              ))
            )}
          </div>
          <div className="mt-8 rounded-2xl border border-[#16B8A6]/35 bg-[#F0FDFA] dark:bg-[#0B1E22] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <PlugZap className="h-5 w-5 text-[#0E7A6E] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-[#0B1426] dark:text-white">
                  {lang === 'fr'
                    ? 'Intégrations incluses : ServiceTitan, Jobber, Housecall Pro, Gingr & bien d’autres'
                    : lang === 'es'
                    ? 'Integraciones incluidas: ServiceTitan, Jobber, Housecall Pro, Gingr y más'
                    : 'Integrations included: ServiceTitan, Jobber, Housecall Pro, Gingr & many more'}
                </p>
                <p className="mt-0.5 text-xs text-[#475569] dark:text-slate-300">
                  {lang === 'fr'
                    ? 'Synchronisez vos fiches clients, interventions terminées et déclencheurs de demandes d’avis sans double saisie.'
                    : lang === 'es'
                    ? 'Sincroniza clientes, trabajos completados y solicitudes de reseñas sin doble entrada.'
                    : 'Keep customers, completed jobs, and automated review invites synchronized without double entry.'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              {onNavigate && CRM_ARTICLE_SLUG_BY_SERVICE_NUM.integrations && (
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({ page: 'blog', articleSlug: CRM_ARTICLE_SLUG_BY_SERVICE_NUM.integrations });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1426] dark:text-white hover:text-[#0E7A6E] dark:hover:text-[#2DD4BF] transition-colors"
                >
                  <span>{lang === 'fr' ? 'Lire le guide' : lang === 'es' ? 'Leer guía' : 'Read guide'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              <span className="text-xs font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
                {lang === 'fr' ? 'Inclus PRO' : lang === 'es' ? 'Incluido PRO' : 'Included in PRO'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SINGLE PRO PRICING OFFER */}
      <CrmProPricingSection lang={lang} onOpenAuth={onOpenAuth} />
    </div>
  );
}
