import { useEffect, useState } from 'react';
import {
  X,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Box,
  Layers,
  Sparkles,
  Download,
  SlidersHorizontal,
  Mail,
  Phone,
  Globe,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import { ASSETS } from '../../data/assets';
import { Showcase3DCanvas } from './Showcase3DCanvas';

export type FlagshipPreviewId = 'threadlab' | 'autopilot' | 'editorial';

export const FLAGSHIP_IMAGES = {
  threadlabHero: ASSETS.flagshipThreadlabHero,
  threadlabFabric: ASSETS.flagshipThreadlabFabric,
  autopilotHero: ASSETS.flagshipAutopilotHero,
  editorialHero: ASSETS.flagshipEditorialHero,
  editorialStory: ASSETS.flagshipEditorialStory,
  editorialFounder: ASSETS.flagshipEditorialFounder,
} as const;

interface FlagshipFullPagePreviewProps {
  templateId: FlagshipPreviewId;
  lang: Lang;
  onClose: () => void;
  onUseTemplate: () => void;
}

function useAnimatedCounter(target: number, active: boolean, durationMs = 1100): number {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVal(target);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, durationMs]);
  return val;
}

/* ============================================================================
   1. THREADLAB-INSPIRED: ATELIER LOOM 3D (3D FASHION & PRODUCT PLATFORM)
   ============================================================================ */
function ThreadLabPreview({ lang, onUseTemplate }: { lang: Lang; onUseTemplate: () => void }) {
  const [viewMode, setViewMode] = useState<'studio' | 'macro' | 'webgl'>('studio');
  const [fabricId, setFabricId] = useState<'wool' | 'silk' | 'linen'>('wool');
  const [units, setUnits] = useState(120);
  const [activeStage, setActiveStage] = useState(0);

  const fabrics = [
    { id: 'wool' as const, label: lang === 'fr' ? 'Laine vierge charbon' : 'Charcoal Virgin Wool', hex: '#2B2E34', costPerUnit: 84, leadDays: 18, note: '420 gsm · Structured Italian twill drape' },
    { id: 'silk' as const, label: lang === 'fr' ? 'Satin technique émeraude' : 'Emerald Technical Silk', hex: '#0E7A6E', costPerUnit: 112, leadDays: 22, note: '190 gsm · Fluid sheen with water-repellent finish' },
    { id: 'linen' as const, label: lang === 'fr' ? 'Lin sergé pierre chaude' : 'Warm Stone Linen Twill', hex: '#A89882', costPerUnit: 72, leadDays: 14, note: '280 gsm · Breathable architectural weave' },
  ];
  const selectedFabric = fabrics.find((f) => f.id === fabricId) || fabrics[0];
  const volumeDiscount = units >= 300 ? 0.82 : units >= 150 ? 0.9 : 1;
  const unitPrice = Math.round(selectedFabric.costPerUnit * volumeDiscount);
  const totalEstimate = unitPrice * units;

  const stages = [
    { num: '01', title: lang === 'fr' ? 'Croquis & gabarit' : 'Upload Sketch & Tech Pack', desc: lang === 'fr' ? 'Importez un dessin ou patron ; l’atelier génère le maillage 3D prêt à habiller.' : 'Upload a garment sketch or flat CAD; our pattern engine prepares a drape-ready 3D silhouette.' },
    { num: '02', title: lang === 'fr' ? 'Bibliothèque de matières' : 'Digital Fabric Library', desc: lang === 'fr' ? 'Testez grammage, tombé, brillance et surpiqûres sur des tissus physiques numérisés.' : 'Compare real-world gsm weight, sheen, seam tension, and colorways without cutting samples.' },
    { num: '03', title: lang === 'fr' ? 'Validation 3D à 360°' : 'Interactive 3D Fit Review', desc: lang === 'fr' ? 'Faites pivoter le vêtement sous éclairage studio et validez les finitions avant production.' : 'Inspect collars, cuffs, and fabric movement under studio lighting with your team.' },
    { num: '04', title: lang === 'fr' ? 'Coût & lancement usine' : 'Live Costing & Production', desc: lang === 'fr' ? 'Estimation instantanée par paliers de quantité et dossier prêt pour l’atelier de confection.' : 'Receive transparent unit economics, MOQ options, and exportable production sheets.' },
  ];

  return (
    <div className="bg-[#0B0C0E] text-[#F1F5F9]">
      {/* Header */}
      <header className="flex items-center justify-between gap-6 px-6 sm:px-10 py-4 border-b border-white/10">
        <span className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0">
          Atelier Loom
        </span>
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300">
          <a href="#tl-studio" className="hover:text-white whitespace-nowrap">3D Studio</a>
          <a href="#tl-materials" className="hover:text-white whitespace-nowrap">Materials</a>
          <a href="#tl-workflow" className="hover:text-white whitespace-nowrap">Workflow</a>
          <a href="#tl-pricing" className="hover:text-white whitespace-nowrap">Costing</a>
        </nav>
        <button
          type="button"
          onClick={onUseTemplate}
          className="rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap shrink-0"
        >
          {lang === 'fr' ? 'Utiliser ce modèle' : 'Use Template'}
        </button>
      </header>

      {/* Hero Split */}
      <section id="tl-studio" className="grid grid-cols-1 lg:grid-cols-12 items-stretch border-b border-white/10">
        <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <p className="text-xs font-medium text-[#16B8A6]">
              {lang === 'fr' ? 'Plateforme mode & produit 3D' : '3D Fashion & Production Platform'}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.06] text-balance">
              {lang === 'fr'
                ? 'Du croquis au vêtement 3D prêt à produire.'
                : 'From initial sketch to studio-ready 3D production.'}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              {lang === 'fr'
                ? 'Visualisez vos coupes, testez vos matières textiles en temps réel et obtenez une estimation usine immédiate avant le premier prototype physique.'
                : 'Configure fabrics, colorways, and tailored silhouettes in the browser, verify fit under studio lighting, and lock unit pricing before cutting fabric.'}
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-[11px] font-medium text-slate-400">
                {lang === 'fr' ? 'Matière active :' : 'Active textile:'} {selectedFabric.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {fabrics.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFabricId(f.id)}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                      fabricId === f.id
                        ? 'border-[#16B8A6] bg-white/10 text-white'
                        : 'border-white/15 bg-transparent text-slate-300 hover:border-white/35'
                    }`}
                  >
                    <span className="h-3.5 w-3.5 rounded-full border border-white/30" style={{ backgroundColor: f.hex }} />
                    <span>{f.id === 'wool' ? 'Wool' : f.id === 'silk' ? 'Silk' : 'Linen'}</span>
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-400">{selectedFabric.note}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                { id: 'studio' as const, label: 'Studio Render' },
                { id: 'macro' as const, label: 'Macro Weave' },
                { id: 'webgl' as const, label: 'Interactive 3D' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setViewMode(m.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    viewMode === m.id ? 'bg-white text-[#0B0C0E]' : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 relative bg-[#111317] min-h-[360px] lg:min-h-[480px] overflow-hidden">
          {viewMode === 'webgl' ? (
            <div className="p-3 h-full">
              <Showcase3DCanvas
                preset="luxury-product"
                accentHex={selectedFabric.hex === '#2B2E34' ? '#16B8A6' : selectedFabric.hex}
                label="Atelier Loom 3D"
                heightClass="h-[360px] lg:h-[460px]"
              />
            </div>
          ) : (
            <>
              <img
                src={viewMode === 'macro' ? FLAGSHIP_IMAGES.threadlabFabric : FLAGSHIP_IMAGES.threadlabHero}
                alt="Atelier Loom 3D tailored garment studio preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500"
              />
              <div
                className="pointer-events-none absolute inset-0 transition-colors duration-300"
                style={{
                  background:
                    fabricId === 'silk'
                      ? 'linear-gradient(120deg, rgba(14,122,110,0.22), transparent 65%)'
                      : fabricId === 'linen'
                      ? 'linear-gradient(120deg, rgba(168,152,130,0.2), transparent 65%)'
                      : 'linear-gradient(180deg, transparent 50%, rgba(11,12,14,0.65))',
                }}
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                <span className="font-medium">{selectedFabric.label}</span>
                <span className="font-mono-data text-[#16B8A6] tabular-nums">${unitPrice}/unit · {selectedFabric.leadDays}d</span>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Workflow + Material Library */}
      <section id="tl-workflow" className="px-6 sm:px-10 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-white/10">
        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#16B8A6]">
              {lang === 'fr' ? 'Flux de fabrication' : 'Sketch-to-Production Flow'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {lang === 'fr' ? 'Quatre étapes transparentes avant la série.' : 'Four transparent phases before manufacturing.'}
            </h2>
          </div>
          <div className="divide-y divide-white/10">
            {stages.map((st, idx) => (
              <button
                key={st.num}
                type="button"
                onClick={() => setActiveStage(idx)}
                className="w-full py-4 text-left flex items-start gap-4 hover:bg-white/[0.02] transition-colors"
              >
                <span className={`font-mono-data text-xs font-bold mt-0.5 ${activeStage === idx ? 'text-[#16B8A6]' : 'text-slate-500'}`}>
                  {st.num}.
                </span>
                <div className="space-y-1">
                  <p className={`text-sm font-bold ${activeStage === idx ? 'text-white' : 'text-slate-300'}`}>
                    {st.title}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">{st.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div id="tl-materials" className="lg:col-span-6 flex flex-col justify-between gap-5">
          <div className="overflow-hidden rounded-xl border border-white/10 aspect-[4/3] bg-[#14171D]">
            <img
              src={FLAGSHIP_IMAGES.threadlabFabric}
              alt="Macro luxury textiles comparison"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div id="tl-pricing" className="rounded-xl border border-white/10 bg-white/[0.03] p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-white">
                {lang === 'fr' ? 'Simulateur de production' : 'Live Production Costing'}
              </span>
              <span className="font-mono-data text-xs text-[#16B8A6] tabular-nums">
                {units} pcs
              </span>
            </div>
            <input
              type="range"
              min={50}
              max={500}
              step={10}
              value={units}
              onChange={(e) => setUnits(Number(e.target.value))}
              className="w-full accent-[#16B8A6]"
              aria-label="Production quantity"
            />
            <div className="grid grid-cols-3 gap-3 pt-1 text-xs">
              <div>
                <p className="text-slate-400">{lang === 'fr' ? 'Coût unitaire' : 'Unit cost'}</p>
                <p className="font-display text-xl font-bold text-white tabular-nums">${unitPrice}</p>
              </div>
              <div>
                <p className="text-slate-400">{lang === 'fr' ? 'Délai' : 'Lead time'}</p>
                <p className="font-display text-xl font-bold text-white tabular-nums">{selectedFabric.leadDays}d</p>
              </div>
              <div>
                <p className="text-slate-400">{lang === 'fr' ? 'Total estimé' : 'Batch total'}</p>
                <p className="font-display text-xl font-bold text-[#16B8A6] tabular-nums">${totalEstimate.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-6 sm:px-10 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
        <span>Atelier Loom · Original 3D Fashion Platform concept inspired by modern virtual prototyping workflows.</span>
        <button type="button" onClick={onUseTemplate} className="text-[#16B8A6] font-semibold hover:underline self-start sm:self-auto">
          {lang === 'fr' ? 'Créer un site client avec ce style →' : 'Launch in AI Website Builder →'}
        </button>
      </footer>
    </div>
  );
}

/* ============================================================================
   2. AUTOPILOT-INSPIRED: STRATAPILOT (10 FULL SECTIONS, DARK FINTECH / SAAS)
   ============================================================================ */
function AutopilotPreview({ lang, onUseTemplate }: { lang: Lang; onUseTemplate: () => void }) {
  const [brandName, setBrandName] = useState('StrataPilot');
  const [domainName, setDomainName] = useState('stratapilot.example');
  const [showPlaceholders, setShowPlaceholders] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [statsReady, setStatsReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setStatsReady(true), 220);
    return () => window.clearTimeout(id);
  }, []);

  const statUsers = useAnimatedCounter(250, statsReady);
  const statVolume = useAnimatedCounter(98, statsReady);
  const statResponse = useAnimatedCounter(42, statsReady);

  const steps = [
    {
      num: '01',
      title: lang === 'fr' ? 'Choisissez votre stratégie' : 'Choose Your Strategy',
      desc: lang === 'fr' ? 'Sélectionnez un modèle vérifié adapté à vos objectifs, votre horizon et votre tolérance.' : 'Browse curated strategies ranked transparently by track record, scope, and clarity.',
      detail: 'Direct setup · No long-term lock-in · Instant configuration',
    },
    {
      num: '02',
      title: lang === 'fr' ? 'Connectez vos outils existants' : 'Connect Your Existing Stack',
      desc: lang === 'fr' ? 'Reliez votre compte principal en quelques minutes grâce à une connexion chiffrée et révocable.' : 'Link your workspace securely via OAuth or API — keep full custody of your assets and data.',
      detail: 'Encrypted connection · Read/write permissions you control',
    },
    {
      num: '03',
      title: lang === 'fr' ? 'Automatisez en toute transparence' : 'Automate With Full Visibility',
      desc: lang === 'fr' ? 'Suivez chaque action en temps réel depuis un tableau de bord clair, avec pause possible à tout moment.' : 'Monitor executions, alerts, and reporting in one clean feed with instant pause controls.',
      detail: 'Live feed · Automated alerts · Pause anytime',
    },
  ];

  const features = [
    {
      title: lang === 'fr' ? 'Moteur d’exécution intelligent' : 'Automated Execution Engine',
      desc: lang === 'fr' ? 'Déclenchements synchronisés, garde-fous de risque et journalisation horodatée de chaque opération.' : 'Synchronized workflows with built-in safeguards, dry-run previews, and auditable logs.',
      bullet: ['Instant scheduling rules', 'Configurable safety thresholds', 'Zero manual spreadsheet exports'],
    },
    {
      title: lang === 'fr' ? 'Portail multi-utilisateurs' : 'Workspace & Team Controls',
      desc: lang === 'fr' ? 'Attribuez des rôles précis à vos clients, analystes ou partenaires dans un espace dédié.' : 'Granular permissions for operators, advisors, and stakeholders across shared workspaces.',
      bullet: ['Role-based access control', 'White-label client portals', 'Unified audit history'],
    },
    {
      title: lang === 'fr' ? 'Analytique & export ZIP / API' : 'Analytics & Export Ready',
      desc: lang === 'fr' ? 'Rapports consolidés, métriques de conversion et export propre vers votre hébergeur (Hostinger, cPanel, Nginx).' : 'Export clean static HTML/CSS/JS bundles, WordPress themes, or Elementor layouts with deployment docs.',
      bullet: ['One-click ZIP package', 'Hostinger & cPanel .htaccess', 'SEO & Schema.org ready'],
    },
  ];

  const faqs = [
    { q: 'How quickly can this template be customized and launched?', a: 'Swap [MY BRAND NAME], domain, colors, copy, and media inside the 5-step AI Website Builder, then export a complete ZIP package ready for Hostinger or any standard host.' },
    { q: 'Do you reuse any proprietary Autopilot branding or assets?', a: 'Never. The layout architecture and dark editorial pacing are inspired by modern fintech launch sites, while every logo, headline, image, and component is 100% original.' },
    { q: 'Is the exported website responsive across desktop, tablet, and mobile?', a: 'Yes. Every section adapts cleanly from 1440px widescreen down to tablets and smartphones with semantic HTML5 and accessible controls.' },
    { q: 'What deployment instructions are included?', a: 'Every ZIP export ships with a preconfigured .htaccess file for Hostinger/cPanel, Nginx configuration example, sitemap.xml, robots.txt, and step-by-step upload instructions.' },
  ];

  const displayBrand = showPlaceholders ? '[MY BRAND NAME]' : brandName;
  const displayDomain = showPlaceholders ? '[MY DOMAIN]' : domainName;

  return (
    <div className="bg-[#070B14] text-[#F1F5F9]">
      {/* Section 1: Navigation Header */}
      <header className="flex items-center justify-between gap-6 px-6 sm:px-10 py-4 border-b border-white/10">
        <span className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0">
          {displayBrand}
        </span>
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300">
          <a href="#ap-how" className="hover:text-white whitespace-nowrap">How It Works</a>
          <a href="#ap-stories" className="hover:text-white whitespace-nowrap">Stories</a>
          <a href="#ap-features" className="hover:text-white whitespace-nowrap">Features</a>
          <a href="#ap-faq" className="hover:text-white whitespace-nowrap">FAQ</a>
        </nav>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowPlaceholders((v) => !v)}
            className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-[11px] font-medium text-slate-200 hover:border-[#16B8A6] whitespace-nowrap"
          >
            <SlidersHorizontal className="h-3 w-3 text-[#16B8A6]" />
            <span>{showPlaceholders ? 'Show Sample' : '[PLACEHOLDERS]'}</span>
          </button>
          <button
            type="button"
            onClick={onUseTemplate}
            className="rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-bold text-[#070B14] hover:bg-[#19ccb8] transition-colors whitespace-nowrap"
          >
            {lang === 'fr' ? 'Utiliser ce modèle' : 'Use Template'}
          </button>
        </div>
      </header>

      {/* Section 2: Hero */}
      <section className="relative overflow-hidden border-b border-white/10 min-h-[430px] flex items-center">
        <img
          src={FLAGSHIP_IMAGES.autopilotHero}
          alt="Ascending smoked glass layers representing automated precision"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B14] via-[#070B14]/80 to-[#070B14]/25" />
        <div className="relative px-6 sm:px-10 lg:px-14 py-16 max-w-2xl space-y-6">
          <p className="text-xs font-medium text-[#16B8A6]">
            {showPlaceholders ? '[MY BUSINESS]' : 'Automated Growth & SaaS Launch Architecture'}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.06] text-balance">
            {showPlaceholders
              ? '[MAIN HEADLINE]'
              : lang === 'fr'
              ? 'Automatisez vos décisions avec la clarté d’un studio de premier plan.'
              : 'Launch faster with clarity, precision, and automated momentum.'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
            {showPlaceholders
              ? '[DESCRIPTION]'
              : lang === 'fr'
              ? 'Architecture complète en 10 sections avec animations fluides, compteurs dynamiques, FAQ interactive, export ZIP et guide de déploiement Hostinger.'
              : 'A complete 10-section dark editorial architecture built for SaaS, fintech, and high-trust product launches — fully customizable and exportable as a Hostinger-ready ZIP.'}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={onUseTemplate}
              className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-2.5 text-xs font-bold text-[#070B14] hover:bg-[#19ccb8]"
            >
              <span>{showPlaceholders ? '[CTA TEXT]' : lang === 'fr' ? 'Générer mon site' : 'Start With This Layout'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <a
              href="#ap-how"
              className="rounded-lg border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
            >
              {lang === 'fr' ? 'Voir les 3 étapes' : 'See How It Works'}
            </a>
          </div>
          {!showPlaceholders && (
            <div className="flex flex-wrap items-center gap-2 pt-2 text-[11px] text-slate-400">
              <span>Live brand name:</span>
              <input
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="rounded bg-white/10 border border-white/15 px-2 py-0.5 text-xs text-white w-36"
                aria-label="Preview brand name"
              />
              <input
                value={domainName}
                onChange={(e) => setDomainName(e.target.value)}
                className="rounded bg-white/10 border border-white/15 px-2 py-0.5 text-xs text-white w-44"
                aria-label="Preview domain"
              />
            </div>
          )}
        </div>
      </section>

      {/* Section 3: How It Works (3 Interactive Steps) */}
      <section id="ap-how" className="px-6 sm:px-10 py-14 space-y-8 border-b border-white/10">
        <div className="max-w-xl space-y-1.5">
          <p className="text-xs font-medium text-[#16B8A6]">How It Works</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Three disciplined steps from concept to live launch.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((s, idx) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`rounded-xl border p-6 text-left transition-colors space-y-3 ${
                activeStep === idx
                  ? 'border-[#16B8A6] bg-white/[0.06]'
                  : 'border-white/10 bg-white/[0.02] hover:border-white/25'
              }`}
            >
              <span className="font-mono-data text-xs font-bold text-[#16B8A6]">{s.num}</span>
              <h3 className="font-display text-lg font-bold text-white">{s.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{s.desc}</p>
              <p className="text-[11px] text-slate-400 pt-1">{s.detail}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Section 4 & 6: Value Proposition + Animated Statistics */}
      <section className="px-6 sm:px-10 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-white/10">
        <div className="lg:col-span-6 space-y-3">
          <p className="text-xs font-medium text-[#16B8A6]">Value Proposition</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
            Built to convert skeptical visitors into confident long-term accounts.
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Pair dramatic dark-surface hierarchy with verifiable proof metrics placed right beside every claim. Zero cluttered banners or distracting popups.
          </p>
        </div>
        <div className="lg:col-span-6 grid grid-cols-3 gap-4 items-center">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="font-display text-3xl font-extrabold text-white tabular-nums">{statUsers}k+</p>
            <p className="text-[11px] text-slate-400 mt-1">Illustrative scale slot</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="font-display text-3xl font-extrabold text-[#16B8A6] tabular-nums">{statVolume}%</p>
            <p className="text-[11px] text-slate-400 mt-1">Lighthouse target</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="font-display text-3xl font-extrabold text-white tabular-nums">{statResponse}ms</p>
            <p className="text-[11px] text-slate-400 mt-1">Hover settling target</p>
          </div>
        </div>
      </section>

      {/* Section 5: Customer Stories */}
      <section id="ap-stories" className="px-6 sm:px-10 py-14 space-y-6 border-b border-white/10">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#16B8A6]">Customer Stories</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Structured slots for attributable proof.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: '[Client Name 01]', role: 'Managing Partner · [Company]', stat: '+[X]% conversion in 90 days', quote: 'Replace with a verified outcome quote describing the before, shift, and measurable result achieved with your service.' },
            { name: '[Client Name 02]', role: 'Head of Growth · [Company]', stat: '[X] hours saved weekly', quote: 'Structured for authentic testimonials pulled directly from your CRM or verified Google Business Profile reviews.' },
          ].map((c) => (
            <div key={c.name} className="rounded-xl border border-white/10 bg-white/[0.03] p-6 space-y-3">
              <p className="text-xs font-semibold text-[#16B8A6] tabular-nums">{c.stat}</p>
              <p className="text-sm text-slate-200 leading-relaxed">“{c.quote}”</p>
              <p className="text-xs text-slate-400">
                <strong className="text-white">{c.name}</strong> · {c.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 7: Interactive Features */}
      <section id="ap-features" className="px-6 sm:px-10 py-14 space-y-6 border-b border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#16B8A6]">Platform Features</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Modular capabilities ready to customize.</h2>
          </div>
          <div className="inline-flex rounded-lg bg-white/5 border border-white/10 p-1">
            {features.map((f, idx) => (
              <button
                key={f.title}
                type="button"
                onClick={() => setActiveFeature(idx)}
                className={`px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap ${
                  activeFeature === idx ? 'bg-[#16B8A6] text-[#070B14]' : 'text-slate-300 hover:text-white'
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-3">
            <h3 className="font-display text-xl font-bold text-white">{features[activeFeature].title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{features[activeFeature].desc}</p>
          </div>
          <ul className="md:col-span-5 space-y-2 text-xs text-slate-200">
            {features[activeFeature].bullet.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#16B8A6] shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 8: FAQ Accordion */}
      <section id="ap-faq" className="px-6 sm:px-10 py-14 space-y-6 border-b border-white/10">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#16B8A6]">Frequently Asked Questions</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Clear answers before launch.</h2>
        </div>
        <div className="divide-y divide-white/10 border-t border-b border-white/10">
          {faqs.map((faq, idx) => {
            const expanded = openFaq === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(expanded ? null : idx)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm font-semibold text-white">{faq.q}</span>
                  {expanded ? <ChevronUp className="h-4 w-4 text-[#16B8A6] shrink-0" /> : <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />}
                </button>
                {expanded && <p className="pb-4 text-xs text-slate-300 leading-relaxed max-w-2xl">{faq.a}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 9: Final CTA */}
      <section className="px-6 sm:px-10 py-16 text-center space-y-5 border-b border-white/10">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white max-w-xl mx-auto text-balance">
          Ready to deploy {displayBrand} with full ZIP source & Hostinger setup?
        </h2>
        <p className="text-sm text-slate-300 max-w-lg mx-auto">
          Export static HTML/CSS/JS, WordPress theme, or Elementor JSON with `.htaccess`, sitemap, and clean documentation.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onUseTemplate}
            className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-6 py-3 text-sm font-bold text-[#070B14] hover:bg-[#19ccb8]"
          >
            <Download className="h-4 w-4" />
            <span>{lang === 'fr' ? 'Ouvrir dans le Builder & Exporter ZIP' : 'Open in Builder & Export ZIP'}</span>
          </button>
        </div>
      </section>

      {/* Section 10: Footer */}
      <footer className="px-6 sm:px-10 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
        <div>
          <p className="font-bold text-white">{displayBrand}</p>
          <p>{displayDomain} · {showPlaceholders ? '[EMAIL] · [PHONE]' : 'hello@stratapilot.example'}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <span>Privacy</span>
          <span>Terms</span>
          <span>Disclosures</span>
          <span>© 2026 {displayBrand}</span>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================================
   3. FUTURE IN BLACK-INSPIRED: NOIR & FIELD (CREATIVE AGENCY & CULTURAL STUDIO)
   ============================================================================ */
function EditorialAgencyPreview({ lang, onUseTemplate }: { lang: Lang; onUseTemplate: () => void }) {
  const [workFilter, setWorkFilter] = useState<'All' | 'Identity' | 'Digital' | 'Exhibition'>('All');
  const [audienceId, setAudienceId] = useState<'brands' | 'institutions' | 'teams' | 'creatives'>('brands');
  const [contactSent, setContactSent] = useState(false);

  const practices = [
    { num: '01.', title: 'Brand & Visual Systems', desc: 'Original wordmarks, kinetic typography systems, and art-directed identities built to endure across print and web.' },
    { num: '02.', title: 'Cultural Research & Strategy', desc: 'Editorial positioning, audience essays, and strategic foresight connecting commercial ambition with cultural depth.' },
    { num: '03.', title: 'Interactive Digital Experiences', desc: 'Experimental editorial websites, WebGL centerpieces, and asymmetric storytelling engineered for mobile speed.' },
    { num: '04.', title: 'Film, Photography & Spatial', desc: 'Surrealist campaign direction, gallery exhibitions, monograph books, and architectural scenography.' },
  ];

  const works = [
    { id: 'w1', title: 'Solstice Monograph', client: 'Maison Verre', category: 'Exhibition' as const, year: '2026', image: FLAGSHIP_IMAGES.editorialStory },
    { id: 'w2', title: 'Meridian Horizon', client: 'Fondation Nord', category: 'Digital' as const, year: '2026', image: FLAGSHIP_IMAGES.editorialHero },
    { id: 'w3', title: 'Atelier Studies', client: 'Galerie Kora', category: 'Identity' as const, year: '2025', image: FLAGSHIP_IMAGES.threadlabFabric },
  ];
  const visibleWorks = workFilter === 'All' ? works : works.filter((w) => w.category === workFilter);

  const audiences = [
    { id: 'brands' as const, label: 'For Brands', copy: 'Reposition your house with unmistakable editorial authority, campaign photography, and a flagship digital home.' },
    { id: 'institutions' as const, label: 'For Institutions', copy: 'Translate museum programming, archives, and cultural initiatives into accessible, poetic digital exhibitions.' },
    { id: 'teams' as const, label: 'For Creative Teams', copy: 'Embed senior art direction, modular design systems, and rapid interactive prototyping into your launch calendar.' },
    { id: 'creatives' as const, label: 'For Individual Creatives', copy: 'Craft a signature portfolio monograph that elevates directors, photographers, architects, and independent artists.' },
  ];
  const activeAudience = audiences.find((a) => a.id === audienceId) || audiences[0];

  return (
    <div className="bg-[#050806] text-[#EFECE6]">
      {/* Header */}
      <header className="flex items-center justify-between gap-6 px-6 sm:px-10 py-5 border-b border-white/10">
        <span className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0">
          Noir & Field
        </span>
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[#D6D1C7]">
          <a href="#ed-practices" className="hover:text-white whitespace-nowrap">Practices</a>
          <a href="#ed-work" className="hover:text-white whitespace-nowrap">Selected Work</a>
          <a href="#ed-founder" className="hover:text-white whitespace-nowrap">Studio</a>
          <a href="#ed-contact" className="hover:text-white whitespace-nowrap">Inquiries</a>
        </nav>
        <button
          type="button"
          onClick={onUseTemplate}
          className="rounded-lg bg-[#22C55E] px-4 py-2 text-xs font-bold text-[#050806] hover:bg-[#34D399] transition-colors whitespace-nowrap shrink-0"
        >
          {lang === 'fr' ? 'Utiliser ce modèle' : 'Use Template'}
        </button>
      </header>

      {/* Hero — Surrealist Starry Hill & Heavy Editorial Typography */}
      <section className="relative min-h-[470px] flex items-end overflow-hidden border-b border-white/10">
        <img
          src={FLAGSHIP_IMAGES.editorialHero}
          alt="Surrealist green rolling hill beneath a starry obsidian night sky"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-[1.28]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050806] via-[#050806]/35 to-[#050806]/45" />
        <div className="relative px-6 sm:px-10 lg:px-14 pb-12 pt-28 max-w-4xl space-y-4">
          <p className="text-xs font-medium text-[#4ADE80]">
            Creative Agency & Cultural Intelligence Studio
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[0.98] text-balance">
            {lang === 'fr'
              ? 'Des récits culturels qui redessinent l’horizon.'
              : 'Cultural intelligence crafted for bold, lasting worlds.'}
          </h1>
          <p className="text-sm sm:text-base text-[#E5E0D5] max-w-xl leading-relaxed">
            Experimental editorial direction pairing deep obsidian space, warm travertine neutrals, surrealist photography, and expressive typography.
          </p>
        </div>
      </section>

      {/* Creative Practices */}
      <section id="ed-practices" className="px-6 sm:px-10 py-14 space-y-8 border-b border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-extrabold text-white">Creative Practices</h2>
          <p className="text-xs text-[#C7C2B8] max-w-sm">
            Unlimited customizable service disciplines — each ready to expand into a dedicated editorial landing page.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y md:divide-y-0 border-t border-white/10">
          {practices.map((p) => (
            <div key={p.num} className="py-6 border-b border-white/10 space-y-2">
              <p className="font-mono-data text-xs text-[#4ADE80]">{p.num}</p>
              <h3 className="font-display text-xl font-bold text-white">{p.title}</h3>
              <p className="text-sm text-[#C7C2B8] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Visual Storytelling — Warm Travertine Shift */}
      <section className="bg-[#EFECE6] text-[#111411] px-6 sm:px-10 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 overflow-hidden rounded-xl aspect-[4/3] bg-[#1A1C1A]">
          <img
            src={FLAGSHIP_IMAGES.editorialStory}
            alt="Travertine arch framing billowing emerald silk in sunlit courtyard"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-6 space-y-4 lg:pl-6">
          <p className="text-xs font-semibold text-[#15803D]">Visual Storytelling</p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.08] text-balance">
            “Strong art direction turns a visitor into an observer who remembers.”
          </h2>
          <p className="text-sm text-[#3F433E] leading-relaxed">
            Contrast deep noir chapters with warm gallery stone surfaces so photography, quotes, and case-study essays breathe like a museum monograph.
          </p>
        </div>
      </section>

      {/* Selected Work / Portfolio with Filter Tabs */}
      <section id="ed-work" className="px-6 sm:px-10 py-14 space-y-8 border-b border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-extrabold text-white">Selected Work</h2>
          <div className="inline-flex rounded-lg bg-white/5 border border-white/10 p-1">
            {(['All', 'Identity', 'Digital', 'Exhibition'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setWorkFilter(cat)}
                className={`px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors ${
                  workFilter === cat ? 'bg-[#22C55E] text-[#050806]' : 'text-[#D6D1C7] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visibleWorks.map((w) => (
            <div key={w.id} className="group space-y-3">
              <div className="overflow-hidden rounded-xl aspect-[4/3] bg-[#141814] border border-white/10">
                <img
                  src={w.image}
                  alt={w.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.1] group-hover:scale-[1.16] transition-transform duration-500"
                />
              </div>
              <div className="space-y-0.5">
                <p className="text-[11px] text-[#4ADE80]">{w.category} · {w.year}</p>
                <h3 className="font-display text-lg font-bold text-white">{w.title}</h3>
                <p className="text-xs text-[#C7C2B8]">{w.client}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Audience-Specific Services + Recognition */}
      <section className="px-6 sm:px-10 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-white/10">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-medium text-[#4ADE80]">Tailored Collaborations</p>
          <div className="flex flex-wrap gap-2">
            {audiences.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setAudienceId(a.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  audienceId === a.id
                    ? 'bg-[#EFECE6] text-[#050806]'
                    : 'border border-white/15 text-[#D6D1C7] hover:border-white/40'
                }`}
              >
                {a.label}
              </button>
            ))}
          </div>
          <p className="text-base text-white leading-relaxed pt-2 max-w-xl">{activeAudience.copy}</p>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs font-medium text-[#4ADE80]">Recognition & Partners</p>
          <div className="divide-y divide-white/10 text-xs text-[#D6D1C7]">
            <p className="py-2.5 flex justify-between"><span>International Editorial Design Award</span><span className="font-mono-data">Slot</span></p>
            <p className="py-2.5 flex justify-between"><span>Cultural Biennale Press Feature</span><span className="font-mono-data">Slot</span></p>
            <p className="py-2.5 flex justify-between"><span>Strategic Partner Directory</span><span className="font-mono-data">Slot</span></p>
          </div>
        </div>
      </section>

      {/* Founder / About — Asymmetric Portrait */}
      <section id="ed-founder" className="px-6 sm:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-white/10">
        <div className="md:col-span-5 overflow-hidden rounded-xl aspect-[3/4] max-h-[400px] bg-[#141814]">
          <img
            src={FLAGSHIP_IMAGES.editorialFounder}
            alt="Founder editorial portrait inside concrete art gallery"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="md:col-span-7 space-y-4">
          <p className="text-xs font-medium text-[#4ADE80]">Founder & Creative Direction</p>
          <h2 className="font-display text-3xl font-extrabold text-white">[Founder Name]</h2>
          <p className="text-sm text-[#D6D1C7] leading-relaxed max-w-xl">
            Replace with the founder’s biography, creative philosophy, institutional collaborations, and exhibition highlights. The asymmetrical editorial layout adapts cleanly across widescreen, tablet, and mobile.
          </p>
          <p className="text-xs text-[#9CA3AF]">
            Custom typography · Modular CMS export · AI section regeneration ready
          </p>
        </div>
      </section>

      {/* Contact & Collaboration */}
      <section id="ed-contact" className="px-6 sm:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-3">
          <h2 className="font-display text-3xl font-extrabold text-white">Start a Collaboration</h2>
          <p className="text-sm text-[#C7C2B8]">Connect inquiries straight to LocalBoost CRM, WhatsApp, or your quotation workflow.</p>
          <div className="space-y-1.5 text-xs text-[#D6D1C7] pt-2">
            <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-[#4ADE80]" /> studio@noirandfield.example</p>
            <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-[#4ADE80]" /> +33 1 00 00 00 00</p>
            <p className="flex items-center gap-2"><Globe className="h-3.5 w-3.5 text-[#4ADE80]" /> Paris · New York · Remote</p>
          </div>
        </div>
        <div className="md:col-span-7">
          {contactSent ? (
            <div className="rounded-xl border border-[#22C55E]/40 bg-[#22C55E]/10 p-6 text-sm text-white">
              Inquiry preview recorded. When exported, this form routes directly to your configured webhook or CRM.
            </div>
          ) : (
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                setContactSent(true);
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input required placeholder="Your name" className="rounded-lg bg-white/5 border border-white/15 px-3 py-2.5 text-xs text-white placeholder:text-slate-400" />
                <input required type="email" placeholder="Work email" className="rounded-lg bg-white/5 border border-white/15 px-3 py-2.5 text-xs text-white placeholder:text-slate-400" />
              </div>
              <textarea required rows={3} placeholder="Tell us about your project or exhibition..." className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2.5 text-xs text-white placeholder:text-slate-400" />
              <div className="flex flex-wrap items-center gap-3">
                <button type="submit" className="rounded-lg bg-[#22C55E] px-5 py-2.5 text-xs font-bold text-[#050806] hover:bg-[#34D399]">
                  Send Collaboration Brief
                </button>
                <button type="button" onClick={onUseTemplate} className="text-xs font-semibold text-[#4ADE80] hover:underline">
                  Customize in AI Website Builder →
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   MODAL WRAPPER
   ============================================================================ */
export function FlagshipFullPagePreview({
  templateId,
  lang,
  onClose,
  onUseTemplate,
}: FlagshipFullPagePreviewProps) {
  const meta: Record<FlagshipPreviewId, { title: string; subtitle: string; icon: typeof Box }> = {
    threadlab: {
      title: 'Atelier Loom 3D',
      subtitle: '3D Fashion & Product Configurator · Inspired by ThreadLab workflow',
      icon: Box,
    },
    autopilot: {
      title: 'StrataPilot',
      subtitle: '10-Section Dark SaaS & Fintech Launch · Inspired by Autopilot architecture',
      icon: Layers,
    },
    editorial: {
      title: 'Noir & Field',
      subtitle: 'Creative Agency & Cultural Intelligence · Inspired by The Future in Black',
      icon: Sparkles,
    },
  };
  const info = meta[templateId];
  const Icon = info.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={info.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl h-[92vh] rounded-2xl bg-[#0B1426] border border-white/15 overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top browser chrome */}
        <div className="px-4 sm:px-5 py-3 bg-[#070B14] border-b border-white/10 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <Icon className="h-4 w-4 text-[#16B8A6] shrink-0" />
            <div className="truncate">
              <span className="font-display text-sm font-bold text-white">{info.title}</span>
              <span className="hidden sm:inline text-xs text-slate-400 ml-2">· {info.subtitle}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onUseTemplate}
              className="rounded-lg bg-[#16B8A6] px-3.5 py-1.5 text-xs font-bold text-[#070B14] hover:bg-[#19ccb8] whitespace-nowrap"
            >
              {lang === 'fr' ? 'Utiliser ce modèle' : 'Use Template'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
              aria-label="Close full page preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable full-page interactive experience */}
        <div className="flex-1 overflow-y-auto">
          {templateId === 'threadlab' && <ThreadLabPreview lang={lang} onUseTemplate={onUseTemplate} />}
          {templateId === 'autopilot' && <AutopilotPreview lang={lang} onUseTemplate={onUseTemplate} />}
          {templateId === 'editorial' && <EditorialAgencyPreview lang={lang} onUseTemplate={onUseTemplate} />}
        </div>
      </div>
    </div>
  );
}
