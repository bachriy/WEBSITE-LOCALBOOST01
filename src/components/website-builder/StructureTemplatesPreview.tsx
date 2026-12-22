import { useEffect, useState } from 'react';
import {
  X,
  ArrowRight,
  ArrowUpRight,
  Check,
  Phone,
  ShieldCheck,
  Sparkles,
  Heart,
  Star,
  Calendar,
  Zap,
  Layers,
  Headphones,
  Sliders,
  CheckCircle2,
  Hammer,
  Wrench,
  Paintbrush,
  Grid2x2,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import type { StructurePreviewId } from '../../types/websiteBuilder';
import { ASSETS } from '../../data/assets';
import {
  ChenePreview,
  LamePreview,
  ClartePreview,
  PattePreview,
  MoreauPreview,
  SerenitePreview,
  CelestePreview,
} from './StructureTemplatesExtraPreviews';

interface StructureTemplatesPreviewProps {
  templateId: StructurePreviewId;
  lang: Lang;
  onClose: () => void;
  onUseTemplate: () => void;
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return reduced;
}

function AnimatedNumber({
  target,
  prefix = '',
  suffix = '',
  duration = 1100,
  format = false,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  format?: boolean;
}) {
  const reduced = useReducedMotion();
  const [val, setVal] = useState(reduced ? target : 0);

  useEffect(() => {
    if (reduced) {
      setVal(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, reduced]);

  const text = format ? val.toLocaleString('fr-FR') : String(val);
  return (
    <span className="tabular-nums">
      {prefix}
      {text}
      {suffix}
    </span>
  );
}

const META_BY_ID: Record<
  StructurePreviewId,
  { code: string; name: string; label: string; mode: 'preserved' | 'adapted' }
> = {
  'kinetik-01': {
    code: '01',
    name: 'Kinetik Dev',
    label: 'Services B2B & Tech Bento',
    mode: 'adapted',
  },
  'folio-02': {
    code: '02',
    name: 'Folio House',
    label: 'Catalogue de services & packs éditoriaux',
    mode: 'adapted',
  },
  'voltride-03': {
    code: '03',
    name: 'VoltRide Studio',
    label: 'Showroom écomobilité & configurateur',
    mode: 'adapted',
  },
  'clearsmile-04': {
    code: '04',
    name: 'ClearSmile Dental',
    label: 'Dentiste & clinique dentaire',
    mode: 'preserved',
  },
  'solenne-05': {
    code: '05',
    name: 'Solenne Skin',
    label: 'Institut esthétique & soins directs',
    mode: 'adapted',
  },
  'craftline-06': {
    code: '06',
    name: 'CraftLine Rénovation',
    label: 'Rénovation intérieure & bâtiment',
    mode: 'preserved',
  },
  'chene-07': {
    code: '07',
    name: 'Chêne & Atelier',
    label: 'Menuiserie & ébénisterie sur mesure',
    mode: 'preserved',
  },
  'lame-08': {
    code: '08',
    name: 'Atelier Lame & Fils',
    label: 'Barbier & coiffeur homme',
    mode: 'preserved',
  },
  'clarte-09': {
    code: '09',
    name: 'Clarté Propre',
    label: 'Nettoyage résidentiel & commercial',
    mode: 'preserved',
  },
  'patte-10': {
    code: '10',
    name: 'Patte & Compagnie',
    label: 'Animalerie & boutique animaux',
    mode: 'preserved',
  },
  'moreau-11': {
    code: '11',
    name: 'Moreau & Associés',
    label: 'Cabinet d’avocats & droit',
    mode: 'preserved',
  },
  'serenite-12': {
    code: '12',
    name: 'Sérénité Studio',
    label: 'Studio de yoga & bien-être',
    mode: 'preserved',
  },
  'celeste-13': {
    code: '13',
    name: 'Maison Céleste',
    label: 'Wedding planner & mariages',
    mode: 'preserved',
  },
};

export function StructureTemplatesPreview({
  templateId,
  lang,
  onClose,
  onUseTemplate,
}: StructureTemplatesPreviewProps) {
  const meta = META_BY_ID[templateId];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-[#05080C]/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${meta.name} full-page preview`}
    >
      {/* Interactive Browser Bar */}
      <div className="h-14 shrink-0 px-4 sm:px-6 bg-[#0B111B] border-b border-white/10 flex items-center justify-between gap-4 text-white">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs font-semibold text-[#16B8A6] shrink-0">
            {meta.code}
          </span>
          <span className="font-display text-sm font-bold truncate">{meta.name}</span>
          <span className="hidden sm:inline text-xs text-slate-400 truncate">
            · {meta.label} ·{' '}
            {meta.mode === 'preserved'
              ? lang === 'fr'
                ? 'Structure métier conservée'
                : 'Activity structure kept'
              : lang === 'fr'
              ? 'Adapté services directs'
              : 'Direct-service adaptation'}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onUseTemplate}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-3.5 py-2 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {lang === 'fr'
                ? 'Utiliser ce modèle'
                : lang === 'es'
                ? 'Usar plantilla'
                : 'Use this template'}
            </span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
            aria-label="Close preview"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Full-Page Experience */}
      <div className="flex-1 overflow-y-auto">
        {templateId === 'kinetik-01' && <KinetikPreview onUse={onUseTemplate} />}
        {templateId === 'folio-02' && <FolioPreview onUse={onUseTemplate} />}
        {templateId === 'voltride-03' && <VoltRidePreview onUse={onUseTemplate} />}
        {templateId === 'clearsmile-04' && <ClearSmilePreview onUse={onUseTemplate} />}
        {templateId === 'solenne-05' && <SolennePreview onUse={onUseTemplate} />}
        {templateId === 'craftline-06' && <CraftLinePreview onUse={onUseTemplate} />}
        {templateId === 'chene-07' && <ChenePreview onUse={onUseTemplate} />}
        {templateId === 'lame-08' && <LamePreview onUse={onUseTemplate} />}
        {templateId === 'clarte-09' && <ClartePreview onUse={onUseTemplate} />}
        {templateId === 'patte-10' && <PattePreview onUse={onUseTemplate} />}
        {templateId === 'moreau-11' && <MoreauPreview onUse={onUseTemplate} />}
        {templateId === 'serenite-12' && <SerenitePreview onUse={onUseTemplate} />}
        {templateId === 'celeste-13' && <CelestePreview onUse={onUseTemplate} />}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 01. KINETIK DEV — Dark Emerald Bento (Adapted direct B2B/tech services)     */
/* -------------------------------------------------------------------------- */
function KinetikPreview({ onUse }: { onUse: () => void }) {
  const [activePillar, setActivePillar] = useState<'apps' | 'auto' | 'billing'>('apps');
  const [sent, setSent] = useState(false);

  const pillars = {
    apps: {
      title: 'Applications & Portails Clients',
      desc: 'Espaces clients rapides sur mobile et desktop pour réserver, suivre vos dossiers et signer vos devis en 2 minutes.',
      metric: '99,9 %',
      metricLabel: 'Disponibilité garantie',
    },
    auto: {
      title: 'Automatisation & Connexions CRM',
      desc: 'Vos formulaires, appels et rappels SMS synchronisés sans ressaisie avec vos outils internes et votre agenda.',
      metric: '14 h',
      metricLabel: 'Gagnées par équipe / semaine',
    },
    billing: {
      title: 'Facturation & Paiements Directs',
      desc: 'Acomptes, abonnements et relances automatiques sécurisés pour accélérer votre trésorerie sans friction.',
      metric: '+38 %',
      metricLabel: 'Encaissements plus rapides',
    },
  };

  return (
    <div className="bg-[#060E09] text-white font-sans min-h-full">
      {/* Header */}
      <header className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between gap-8 border-b border-[#16301F]">
        <span className="font-display text-lg font-extrabold tracking-tight flex items-center gap-2 whitespace-nowrap shrink-0">
          <span className="h-6 w-6 rounded-md bg-[#22C55E] inline-flex items-center justify-center text-[#060E09]">
            <Zap className="h-3.5 w-3.5" />
          </span>
          Kinetik Dev
        </span>
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-emerald-100/75">
          {['Accueil', 'Services', 'Architecture', 'Résultats', 'Support'].map((item) => (
            <span key={item} className="whitespace-nowrap shrink-0 hover:text-white transition-colors">
              {item}
            </span>
          ))}
        </nav>
        <button
          type="button"
          onClick={onUse}
          className="rounded-lg bg-[#22C55E] px-4 py-2 text-xs font-bold text-[#060E09] hover:bg-[#4ADE80] transition-colors whitespace-nowrap shrink-0"
        >
          Démarrer un projet
        </button>
      </header>

      {/* Hero Split + Bento Metrics */}
      <section className="max-w-7xl mx-auto px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.06] tracking-tight text-balance">
            Nous bâtissons des services numériques qui{' '}
            <span className="text-[#4ADE80]">accélèrent</span> vos équipes.
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/75 leading-relaxed max-w-xl">
            Conception d’applications métiers, automatisation des flux et support dédié pour les
            entreprises de services qui exigent performance et clarté.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onUse}
              className="inline-flex items-center gap-2 rounded-lg bg-[#22C55E] px-5 py-3 text-xs font-bold text-[#060E09] hover:bg-[#4ADE80] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>Lancer mon audit gratuit</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setActivePillar('auto')}
              className="inline-flex items-center gap-2 rounded-lg border border-[#22C55E]/40 px-5 py-3 text-xs font-semibold text-white hover:bg-[#22C55E]/10 transition-colors"
            >
              <span>Voir nos solutions</span>
            </button>
          </div>
          <div className="pt-2 flex items-center gap-3 text-xs text-emerald-100/70">
            <div className="flex items-center gap-0.5 text-[#4ADE80]">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <span className="tabular-nums font-semibold text-white">4.9 / 5</span>
            <span>· Plébiscité par des dirigeants B2B exigeants</span>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-stretch">
          <div className="rounded-2xl bg-gradient-to-b from-[#11331D] to-[#08190E] border border-[#22C55E]/30 p-6 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
            <div>
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#4ADE80]">
                <AnimatedNumber target={500} suffix=" 000 €" />
              </p>
              <p className="mt-2 text-xs text-emerald-100/80 leading-relaxed">
                D’économies opérationnelles cumulées grâce à l’automatisation et la centralisation.
              </p>
            </div>
            <div className="mt-6 h-24 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/25 flex items-end gap-1.5 p-3">
              {[32, 48, 42, 65, 58, 82, 95].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm bg-gradient-to-t from-[#16A34A] to-[#4ADE80] transition-transform duration-500 origin-bottom hover:scale-y-110"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#1E3B28] relative min-h-[240px]">
            <img
              src={ASSETS.structTech01}
              alt="Ingénieur logiciel Kinetik Dev"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060E09]/70 via-transparent to-transparent" />
          </div>

          <div className="rounded-2xl bg-[#0D1E14] border border-[#1E3B28] p-5 flex items-center gap-4">
            <span className="font-display text-2xl font-extrabold text-[#4ADE80]">
              <AnimatedNumber target={100} suffix="%" />
            </span>
            <p className="text-xs text-emerald-100/80 leading-snug">Qualité & sécurité du code livré</p>
          </div>

          <div className="rounded-2xl bg-[#0D1E14] border border-[#1E3B28] p-5 flex flex-col justify-center">
            <span className="font-display text-3xl font-extrabold text-white">
              <AnimatedNumber target={10} suffix="+" />
            </span>
            <p className="text-xs text-emerald-100/75">Années d’ingénierie de service</p>
          </div>
        </div>
      </section>

      {/* Big Green Animated Counters */}
      <section className="max-w-7xl mx-auto px-6 py-10 border-y border-[#16301F] grid grid-cols-1 sm:grid-cols-4 gap-6 items-center">
        <h2 className="font-display text-xl font-bold leading-tight">
          Transformer vos idées en impact mesurable
        </h2>
        {[
          { val: 500, suf: '+', lbl: 'Projets livrés avec succès' },
          { val: 60, suf: '%', lbl: 'Mise en ligne plus rapide' },
          { val: 120, suf: '%', lbl: 'Croissance moyenne de capacité' },
        ].map((item) => (
          <div key={item.lbl}>
            <p className="font-display text-4xl sm:text-5xl font-extrabold text-[#4ADE80]">
              <AnimatedNumber target={item.val} suffix={item.suf} />
            </p>
            <p className="text-xs text-emerald-100/70 mt-1">{item.lbl}</p>
          </div>
        ))}
      </section>

      {/* Interactive Bento Capabilities */}
      <section className="max-w-7xl mx-auto px-6 py-14 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold max-w-xl">
            Découvrez nos expertises conçues pour les services directs
          </h2>
          <div className="inline-flex rounded-xl bg-[#0D1E14] border border-[#1E3B28] p-1">
            {(
              [
                { id: 'apps', label: 'Applications' },
                { id: 'auto', label: 'Automatisation' },
                { id: 'billing', label: 'Facturation' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActivePillar(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  activePillar === tab.id
                    ? 'bg-[#22C55E] text-[#060E09]'
                    : 'text-emerald-100/75 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 rounded-2xl bg-[#0B1A11] border border-[#1E3B28] p-7 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="h-10 w-10 rounded-xl bg-[#22C55E] text-[#060E09] inline-flex items-center justify-center">
                <Layers className="h-5 w-5" />
              </span>
              <h3 className="font-display text-2xl font-bold">{pillars[activePillar].title}</h3>
              <p className="text-sm text-emerald-100/75 max-w-xl leading-relaxed">
                {pillars[activePillar].desc}
              </p>
            </div>
            <div className="flex items-end justify-between border-t border-[#1E3B28] pt-5">
              <div>
                <p className="font-display text-3xl font-extrabold text-[#4ADE80] tabular-nums">
                  {pillars[activePillar].metric}
                </p>
                <p className="text-xs text-emerald-100/70">{pillars[activePillar].metricLabel}</p>
              </div>
              <button
                type="button"
                onClick={onUse}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4ADE80] hover:text-white transition-colors"
              >
                Configurer ce module <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl bg-gradient-to-br from-[#144324] to-[#08170E] border border-[#22C55E]/35 p-7 flex flex-col justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#4ADE80]">Support multilingue</p>
              <h3 className="font-display text-xl font-bold leading-snug">
                Assistance dédiée 24h/24 et 7j/7
              </h3>
              <p className="text-xs text-emerald-100/80 leading-relaxed">
                Conseils d’experts pour le déploiement, maintenance continue et SLA clair.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSent(true)}
              className="mt-6 w-full rounded-lg bg-[#22C55E] px-4 py-2.5 text-xs font-bold text-[#060E09] hover:bg-[#4ADE80] transition-colors inline-flex items-center justify-center gap-2"
            >
              <Headphones className="h-3.5 w-3.5" />
              {sent ? 'Demande transmise (démo)' : 'Parler à un architecte'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 02. FOLIO HOUSE — Editorial Light Orange Catalog (Adapted direct services)  */
/* -------------------------------------------------------------------------- */
function FolioPreview({ onUse }: { onUse: () => void }) {
  const [cat, setCat] = useState('Tous');
  const [favorites, setFavorites] = useState<string[]>(['pack-1']);
  const [quoteCount, setQuoteCount] = useState(1);

  const items = [
    { id: 'pack-1', cat: 'Audit', title: 'Diagnostic Visibilité', price: '290 €', img: ASSETS.heroStorefront, note: '48 h · Rapport complet' },
    { id: 'pack-2', cat: 'Design', title: 'Refonte Vitrine Pro', price: '1 490 €', img: ASSETS.websitesStudio, note: 'Sur mesure · Mobile-first' },
    { id: 'pack-3', cat: 'Local', title: 'Pack Avis & QR Comptoir', price: '180 €', img: ASSETS.qrStand, note: 'Livraison incluse' },
    { id: 'pack-4', cat: 'Conseil', title: 'Atelier Conversion IA', price: '450 €', img: ASSETS.aiVoiceDesk, note: 'Session live 2 h' },
  ];
  const cats = ['Tous', 'Audit', 'Design', 'Local', 'Conseil'];
  const visible = cat === 'Tous' ? items : items.filter((i) => i.cat === cat);

  return (
    <div className="bg-white text-[#0E1012] font-sans min-h-full">
      <header className="max-w-7xl mx-auto px-6 py-4 border-b border-neutral-200 flex items-center justify-between gap-6">
        <span className="font-display text-lg font-extrabold tracking-tight flex items-center gap-2 whitespace-nowrap shrink-0">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#F97316]" aria-hidden="true" />
          Folio House
        </span>
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-neutral-600">
          {['Catalogue', 'Ateliers', 'Équipe', 'Guides'].map((n) => (
            <span key={n} className="hover:text-[#0E1012] whitespace-nowrap shrink-0">{n}</span>
          ))}
        </nav>
        <button
          type="button"
          onClick={onUse}
          className="rounded-lg bg-[#0E1012] px-4 py-2 text-xs font-semibold text-white hover:bg-[#F97316] transition-colors whitespace-nowrap shrink-0 tabular-nums"
        >
          Mon devis ({quoteCount})
        </button>
      </header>

      {/* Asymmetric 4-card Editorial Hero */}
      <section className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        {[
          { title: 'Des services pensés pour convaincre', img: ASSETS.blogStreetfront, span: 'md:col-span-3' },
          { title: 'Packs locaux prêts à déployer', img: ASSETS.phoneBusinessSalon, span: 'md:col-span-3' },
          { title: 'Accompagnement humain direct', img: ASSETS.phoneBusinessBistro, span: 'md:col-span-3' },
        ].map((card) => (
          <div
            key={card.title}
            className={`${card.span} relative rounded-2xl overflow-hidden min-h-[280px] group`}
          >
            <img
              src={card.img}
              alt={card.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 flex flex-col justify-between">
              <div className="flex justify-end">
                <span className="h-8 w-8 rounded-full bg-white text-[#0E1012] inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <p className="font-display text-lg font-bold text-white leading-snug">{card.title}</p>
            </div>
          </div>
        ))}
        <div className="md:col-span-3 rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#EA580C]">Offre directe</p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0E1012] leading-tight">
              −<AnimatedNumber target={15} suffix="%" /> sur votre premier pack
            </h2>
            <p className="mt-2 text-xs text-neutral-600 leading-relaxed">
              Sélectionnez vos prestations et obtenez une proposition chiffrée en moins de 24 h.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setQuoteCount((c) => c + 1)}
            className="mt-6 w-full rounded-lg bg-[#F97316] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#EA580C] transition-colors"
          >
            Ajouter une sélection
          </button>
        </div>
      </section>

      {/* Filterable Service-Pack Grid */}
      <section className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-extrabold">Catalogue de prestations</h2>
          <div className="inline-flex rounded-xl bg-neutral-100 p-1 gap-1">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  cat === c ? 'bg-white text-[#0E1012] shadow-sm' : 'text-neutral-600 hover:text-[#0E1012]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visible.map((item) => {
            const fav = favorites.includes(item.id);
            return (
              <div
                key={item.id}
                className="group rounded-2xl border border-neutral-200 bg-white overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#F97316]"
              >
                <div className="relative aspect-[4/3] bg-neutral-100 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setFavorites((prev) =>
                        prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]
                      )
                    }
                    className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/95 flex items-center justify-center shadow-sm"
                    aria-label="Favori"
                  >
                    <Heart className={`h-4 w-4 ${fav ? 'fill-[#F97316] text-[#F97316]' : 'text-neutral-700'}`} />
                  </button>
                </div>
                <div className="p-4 space-y-2">
                  <p className="text-[11px] font-medium text-[#EA580C]">{item.cat} · {item.note}</p>
                  <h3 className="font-display text-base font-bold">{item.title}</h3>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-display text-lg font-extrabold tabular-nums">{item.price}</span>
                    <button
                      type="button"
                      onClick={() => setQuoteCount((c) => c + 1)}
                      className="rounded-lg bg-[#0E1012] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#F97316] transition-colors"
                    >
                      Ajouter
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Oval Founder Spotlight */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="rounded-3xl bg-[#F3F4F6] p-8 lg:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 flex justify-center">
            <img
              src={ASSETS.flagshipEditorialFounder}
              alt="Direction éditoriale"
              referrerPolicy="no-referrer"
              className="h-56 w-44 rounded-full object-cover shadow-md"
            />
          </div>
          <div className="md:col-span-8 space-y-3">
            <p className="text-xs font-semibold text-[#EA580C]">Méthode éditoriale · Services directs</p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
              La clarté d’un catalogue, la proximité d’un artisan local.
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-2xl">
              Chaque offre est présentée avec prix indicatif, délais réels et prise de rendez-vous immédiate pour rassurer dès la première visite.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 03. VOLTRIDE STUDIO — Electric Yellow & Charcoal (Adapted direct showroom)  */
/* -------------------------------------------------------------------------- */
function VoltRidePreview({ onUse }: { onUse: () => void }) {
  const swatches = [
    { id: 'volt', label: 'Jaune Électrique', hex: '#FACC15', price: '1 890 €' },
    { id: 'carbon', label: 'Carbone Mat', hex: '#18181B', price: '1 990 €' },
    { id: 'teal', label: 'Bleu Boréal', hex: '#0D9488', price: '1 940 €' },
    { id: 'sand', label: 'Sable Minéral', hex: '#D6D3D1', price: '1 890 €' },
  ];
  const [selected, setSelected] = useState(swatches[0]);
  const [booked, setBooked] = useState(false);

  return (
    <div className="bg-[#121212] text-white font-sans min-h-full">
      {/* Electric Yellow Top Contact Strip */}
      <div className="bg-[#FACC15] text-[#121212] px-6 py-2 text-xs font-bold flex items-center justify-between">
        <span>Showroom & installation à domicile · Garantie 3 ans incluse</span>
        <span className="hidden sm:inline tabular-nums">Lun–Sam 09:00–19:00 · Devis en 2 h</span>
      </div>

      <header className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between gap-6 border-b border-white/10">
        <span className="font-display text-lg font-extrabold tracking-tight text-[#FACC15] whitespace-nowrap shrink-0">
          VoltRide Studio
        </span>
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-neutral-300">
          {['Modèles', 'Finitions', 'Showrooms', 'Entretien'].map((n) => (
            <span key={n} className="hover:text-[#FACC15] whitespace-nowrap shrink-0">{n}</span>
          ))}
        </nav>
        <button
          type="button"
          onClick={onUse}
          className="rounded-lg bg-[#FACC15] px-4 py-2 text-xs font-bold text-[#121212] hover:bg-yellow-300 transition-colors whitespace-nowrap shrink-0"
        >
          Réserver un essai
        </button>
      </header>

      {/* Stacked Hero + Animated Stats */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.06] tracking-tight text-balance">
              Mobilité & équipements <span className="text-[#FACC15]">haute énergie</span> posés chez vous.
            </h1>
            <p className="text-sm text-neutral-300 leading-relaxed max-w-lg">
              Configurez la finition en direct, comparez nos forfaits d’installation rapide et réservez un essai showroom ou domicile.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
            <div>
              <p className="font-display text-3xl font-extrabold text-[#FACC15]">
                <AnimatedNumber target={47} suffix="k" />
              </p>
              <p className="text-xs text-neutral-400">Clients accompagnés</p>
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold text-white">
                <AnimatedNumber target={57} />
              </p>
              <p className="text-xs text-neutral-400">Centres partenaires</p>
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold text-white">
                <AnimatedNumber target={3} suffix=" ans" />
              </p>
              <p className="text-xs text-neutral-400">Garantie service</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-white/10 relative min-h-[340px]">
          <img
            src={ASSETS.structEbike03}
            alt="Showroom mobilité électrique VoltRide Studio"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 mix-blend-color opacity-25 transition-colors duration-300"
            style={{ backgroundColor: selected.hex }}
          />
          <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#121212]/90 backdrop-blur-sm p-4 border border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] text-neutral-400">Finition sélectionnée</p>
              <p className="font-display text-sm font-bold">{selected.label}</p>
            </div>
            <div className="flex items-center gap-2">
              {swatches.map((sw) => (
                <button
                  key={sw.id}
                  type="button"
                  onClick={() => setSelected(sw)}
                  aria-label={sw.label}
                  className={`h-7 w-7 rounded-full border-2 transition-transform duration-150 ${
                    selected.id === sw.id ? 'border-[#FACC15] scale-110' : 'border-white/40 hover:scale-105'
                  }`}
                  style={{ backgroundColor: sw.hex }}
                />
              ))}
            </div>
            <span className="font-display text-lg font-extrabold text-[#FACC15] tabular-nums">
              {selected.price}
            </span>
          </div>
        </div>
      </section>

      {/* High-Contrast White 3-Pillar Strip */}
      <section className="bg-white text-[#121212] py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: 'Installation express 48 h', desc: 'Équipe certifiée et mise en route complète à votre adresse.' },
            { icon: ShieldCheck, title: 'Garantie pièces & main-d’œuvre', desc: 'Couverture intégrale de 3 ans avec intervention prioritaire.' },
            { icon: Sliders, title: 'Finitions personnalisables', desc: 'Couleurs, accessoires et packs entretien configurables en ligne.' },
          ].map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="rounded-2xl border border-neutral-200 p-6 space-y-2 transition-transform duration-200 hover:-translate-y-1">
                <Icon className="h-5 w-5 text-[#121212]" />
                <h3 className="font-display text-base font-bold">{p.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Overlapping Yellow CTA */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="rounded-2xl bg-[#FACC15] text-[#121212] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Prêt à essayer la finition {selected.label} ?
            </h2>
            <p className="text-sm text-[#121212]/80 mt-1">
              Rappel immédiat par un conseiller technique local.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setBooked(true)}
            className="rounded-lg bg-[#121212] px-6 py-3 text-xs font-bold text-white hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
          >
            {booked ? 'Rendez-vous demandé (démo)' : 'Planifier un essai'}
          </button>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 04. CLEARSMILE DENTAL — Dentiste / Clinique dentaire (STRUCTURE CONSERVÉE)  */
/* -------------------------------------------------------------------------- */
function ClearSmilePreview({ onUse }: { onUse: () => void }) {
  const [careTab, setCareTab] = useState(0);
  const [booked, setBooked] = useState(false);

  const testimonials = [
    { quote: 'Grâce au Dr Laurent et à son équipe, j’aborde désormais chaque visite chez le dentiste sereinement.', name: 'Jaeden H.', role: 'Patient suivi depuis 3 ans' },
    { quote: 'Prise en charge d’urgence dans la journée et devis clair avant chaque intervention.', name: 'Camille R.', role: 'Consultation urgence 24/7' },
  ];

  const dentists = [
    { name: 'Dr. Amélie Laurent', role: 'Dentiste esthétique', quote: 'Un accueil rassurant et un sourire transformé en douceur.' },
    { name: 'Dr. Nicolas Moreau', role: 'Implantologie 3D', quote: 'Des équipements numériques qui garantissent une précision indolore.' },
    { name: 'Dr. Olivia Martin', role: 'Soins familiaux', quote: 'Chaque patient bénéficie d’un plan de soin clair et personnalisé.' },
  ];

  return (
    <div className="bg-white text-[#1E3A6E] font-sans min-h-full">
      {/* Header with Emergency 24/7 Pill */}
      <header className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between gap-6">
        <span className="font-display text-lg font-extrabold tracking-tight flex items-center gap-2 whitespace-nowrap shrink-0">
          <span className="h-7 w-7 rounded-full bg-[#1E3A6E] text-white inline-flex items-center justify-center">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          ClearSmile Dental
        </span>
        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-[#1E3A6E]/80">
          {['Accueil', 'Services', 'À propos', 'Équipe', 'Contact'].map((n) => (
            <span key={n} className="whitespace-nowrap shrink-0">{n}</span>
          ))}
        </nav>
        <div className="inline-flex items-center gap-2.5 rounded-full bg-[#F3F7FB] border border-blue-100 px-4 py-2 text-xs font-bold shrink-0">
          <Phone className="h-3.5 w-3.5 text-[#1E3A6E]" />
          <div className="leading-tight">
            <p className="tabular-nums">+33 1 84 22 90 10</p>
            <p className="text-[10px] font-medium text-slate-500">Urgences dentaires 24h/24 · 7j/7</p>
          </div>
        </div>
      </header>

      {/* Rounded Ice-Blue Hero Card + Dentist Portrait + Navy Partner Bar */}
      <section className="max-w-7xl mx-auto px-6 pb-10">
        <div className="rounded-3xl bg-[#F3F7FB] border border-blue-100 overflow-hidden">
          <div className="p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight text-balance">
                Votre chemin confortable vers des sourires éclatants et sains.
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                Soins dentaires de haute qualité, blanchiment esthétique, extractions douces et implants 3D dans une clinique lumineuse.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setBooked(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E3A6E] px-6 py-3 text-xs font-bold text-white hover:bg-[#162C54] transition-colors"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  {booked ? 'Rendez-vous demandé (démo)' : 'Prendre rendez-vous'}
                </button>
                <span className="text-xs font-semibold text-slate-600">
                  +150 000 patients nous font confiance
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="relative h-72 w-72 sm:h-80 sm:w-80 rounded-full bg-[#FDE6D4] flex items-center justify-center p-2 overflow-hidden shadow-lg">
                <img
                  src={ASSETS.structDentist04}
                  alt="Docteure dentiste ClearSmile Dental"
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="bg-[#1E3A6E] text-white/90 px-8 py-4 flex flex-wrap items-center justify-around gap-4 text-xs font-semibold tracking-wide">
            <span>Mutuelles agréées</span>
            <span>Implantologie guidée</span>
            <span>Radio panoramique 3D</span>
            <span>Stérilisation certifiée</span>
            <span>Soins indolores</span>
          </div>
        </div>
      </section>

      {/* 3 Pricing Cards with Peach Price Pills */}
      <section className="max-w-7xl mx-auto px-6 py-10 space-y-8 text-center">
        <div className="space-y-2">
          <h2 className="font-display text-3xl font-extrabold">Meilleurs prix pour tous types de services</h2>
          <p className="text-xs text-slate-500">Devis transparent avant chaque intervention dentaire.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Blanchiment des dents', price: '150 €', desc: 'Examen complet, détartrage doux et éclaircissement lumineux en une séance.' },
            { title: 'Extraction dentaire', price: '180 €', desc: 'Intervention sécurisée sous anesthésie locale avec suivi post-opératoire.' },
            { title: 'Implants dentaires', price: '220 €*', desc: 'Consultation et planification numérique 3D pour un sourire naturel et durable.' },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl bg-white border border-slate-200 p-7 flex flex-col items-center justify-between gap-5 transition-transform duration-200 hover:-translate-y-1 hover:border-[#1E3A6E]/40"
            >
              <span className="inline-block rounded-full bg-[#FDE6D4] px-4 py-1 text-xs font-extrabold text-[#1E3A6E] tabular-nums">
                {card.price}
              </span>
              <h3 className="font-display text-lg font-bold">{card.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
              <button
                type="button"
                onClick={onUse}
                className="text-xs font-bold text-[#1E3A6E] hover:underline"
              >
                En savoir plus ↗
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Ce que les gens disent + Navy Quote Banner */}
      <section className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        <h2 className="font-display text-3xl font-extrabold text-center">Ce que les gens disent de nous</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {dentists.map((d) => (
            <div key={d.name} className="rounded-2xl bg-[#F3F7FB] border border-blue-100 p-6 space-y-3">
              <p className="text-xs text-slate-600 leading-relaxed italic">« {d.quote} »</p>
              <div className="pt-2 border-t border-blue-100">
                <p className="font-display text-sm font-bold">{d.name}</p>
                <p className="text-[11px] text-slate-500">{d.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-[#1E3A6E] text-white p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-display text-xl sm:text-2xl font-bold leading-snug">
              « {testimonials[careTab].quote} »
            </p>
            <p className="text-xs text-blue-200">
              {testimonials[careTab].name} · {testimonials[careTab].role}
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCareTab(idx)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                  careTab === idx ? 'bg-white text-[#1E3A6E]' : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                Avis 0{idx + 1}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Split Clinic Room + Checklist */}
      <section className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-display text-3xl font-extrabold">Une clinique dentaire de confiance</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Des équipements modernes, une hygiène irréprochable et une équipe attentive pour toute la famille.
          </p>
          <ul className="space-y-2 text-xs font-semibold text-[#1E3A6E]">
            {['Dentistes professionnels diplômés', 'Assurance qualité & traçabilité', 'Procédure indolore & écoute'].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#16B8A6]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-lg">
          <img
            src={ASSETS.structClinicRoom04}
            alt="Salle de soins moderne ClearSmile Dental"
            referrerPolicy="no-referrer"
            className="w-full h-72 object-cover"
          />
        </div>
      </section>

      {/* Bottom Rounded Navy Animated Stats Banner */}
      <section className="max-w-7xl mx-auto px-6 pb-12">
        <div className="rounded-3xl bg-[#1E3A6E] text-white p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold">Des résultats prouvés chaque jour</h3>
            <div className="grid grid-cols-3 gap-5">
              <div>
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#FDE6D4]">
                  <AnimatedNumber target={644} suffix="+" />
                </p>
                <p className="text-xs text-blue-100 mt-1">Implants posés</p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#FDE6D4]">
                  <AnimatedNumber target={219} suffix="+" />
                </p>
                <p className="text-xs text-blue-100 mt-1">Sourires éclaircis</p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#FDE6D4]">
                  <AnimatedNumber target={82} suffix="K" />
                </p>
                <p className="text-xs text-blue-100 mt-1">Heures de soins</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setBooked(true)}
              className="rounded-full bg-white px-6 py-2.5 text-xs font-bold text-[#1E3A6E] hover:bg-[#FDE6D4] transition-colors"
            >
              Prendre rendez-vous ↗
            </button>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <img
              src={ASSETS.structDentist04}
              alt="Sourire patient"
              referrerPolicy="no-referrer"
              className="h-48 w-48 rounded-full object-cover object-top border-4 border-[#FDE6D4]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 05. SOLENNE SKIN — Editorial Beauty & Wellness (Adapted direct services)    */
/* -------------------------------------------------------------------------- */
function SolennePreview({ onUse }: { onUse: () => void }) {
  const [size, setSize] = useState<'30 min' | '60 min' | 'Cure 5×'>('60 min');
  const [emailSent, setEmailSent] = useState(false);

  const multiplier = size === '30 min' ? 0.7 : size === '60 min' ? 1 : 4.2;
  const treatments = [
    { name: 'Hydra Éclat Minéral', base: 95, desc: 'Nettoyage profond et infusion hydratante immédiate.' },
    { name: 'Soin Fermeté Botanical', base: 120, desc: 'Modelage sculptant et actifs botaniques concentrés.' },
    { name: 'Rituel Apaisant', base: 85, desc: 'Idéal peaux sensibles · barrière cutanée restaurée.' },
    { name: 'Lissage Contour Yeux', base: 70, desc: 'Décongestion et éclat ciblé dès la première séance.' },
  ];

  return (
    <div className="bg-[#F5F5F4] text-[#111114] font-sans min-h-full">
      <header className="max-w-7xl mx-auto px-6 py-5 border-b border-neutral-200 flex items-center justify-between gap-6">
        <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0">
          Solenne Skin
        </span>
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-neutral-600">
          {['Soins', 'Rituels', 'Cure', 'Institut'].map((n) => (
            <span key={n} className="whitespace-nowrap shrink-0">{n}</span>
          ))}
        </nav>
        <button
          type="button"
          onClick={onUse}
          className="rounded-lg bg-[#111114] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C9835E] transition-colors whitespace-nowrap shrink-0"
        >
          Réserver
        </button>
      </header>

      {/* Split Editorial Hero + 3 Quiet Counters */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-balance">
              Des rituels de soin sur mesure pour révéler votre éclat naturel.
            </h1>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-lg">
              Diagnostic cutané offert, soins en cabine et formules d’entretien adaptées à votre rythme.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-6 border-t border-neutral-300 pt-6">
            <div>
              <p className="font-display text-3xl font-bold"><AnimatedNumber target={56} suffix="+" /></p>
              <p className="text-xs text-neutral-500">Protocoles doux</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold"><AnimatedNumber target={141} suffix="+" /></p>
              <p className="text-xs text-neutral-500">Clientes fidèles</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold"><AnimatedNumber target={4} suffix="+" /></p>
              <p className="text-xs text-neutral-500">Praticiennes expertes</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 rounded-2xl overflow-hidden min-h-[300px]">
          <img
            src={ASSETS.structSkincare05}
            alt="Institut Solenne Skin"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Variant Selector + Treatment Grid */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold">Carte des soins & formats</h2>
            <div className="inline-flex rounded-xl bg-neutral-100 p-1 gap-1">
              {(['30 min', '60 min', 'Cure 5×'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSize(opt)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    size === opt ? 'bg-[#111114] text-white' : 'text-neutral-600 hover:text-[#111114]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {treatments.map((tr) => (
              <div
                key={tr.name}
                className="rounded-2xl border border-neutral-200 p-5 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#C9835E]"
              >
                <div>
                  <p className="text-[11px] font-medium text-[#C9835E]">{size}</p>
                  <h3 className="mt-1 font-display text-base font-bold">{tr.name}</h3>
                  <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">{tr.desc}</p>
                </div>
                <div className="flex items-center justify-between border-t border-neutral-100 pt-3">
                  <span className="font-display text-xl font-bold tabular-nums">
                    {Math.round(tr.base * multiplier)} €
                  </span>
                  <button
                    type="button"
                    onClick={onUse}
                    className="text-xs font-semibold text-[#111114] underline hover:text-[#C9835E]"
                  >
                    Choisir
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Luxury Ritual Banner */}
      <section className="bg-[#111114] text-white py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-medium text-[#C9835E]">Hydratation · Protection · Éclat</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Recevez votre bon découverte −20 € sur la première séance.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setEmailSent(true)}
            className="rounded-lg bg-[#C9835E] px-6 py-3 text-xs font-bold text-[#111114] hover:bg-[#d89470] transition-colors whitespace-nowrap shrink-0"
          >
            {emailSent ? 'Code envoyé (démo)' : 'Obtenir mon bon'}
          </button>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 06. CRAFTLINE RÉNOVATION — Rénovation intérieure (STRUCTURE CONSERVÉE)      */
/* -------------------------------------------------------------------------- */
function CraftLinePreview({ onUse }: { onUse: () => void }) {
  const [quoteSent, setQuoteSent] = useState(false);
  const [activeService, setActiveService] = useState('Rénovation de sous-sol');

  const services = [
    { icon: Hammer, title: 'Rénovation de sous-sol', desc: 'Isolation, cloisons, éclairage et finitions clés en main.' },
    { icon: Grid2x2, title: 'Pose de carrelage', desc: 'Grands formats, douches à l’italienne et joints étanches durables.' },
    { icon: Paintbrush, title: 'Peinture murale', desc: 'Préparation soignée des murs et finitions mates ou satinées.' },
    { icon: Wrench, title: 'Bois et revêtements de sol', desc: 'Parquet massif, stratifié et menuiserie intérieure sur mesure.' },
  ];

  const pillars = [
    { title: 'Garantie', desc: 'Tous les travaux sont couverts et garantis par écrit.' },
    { title: 'Qualité', desc: 'Matériaux durables et finitions contrôlées à chaque étape.' },
    { title: 'Responsabilité', desc: 'Interlocuteur unique et chantier propre livré à date.' },
    { title: 'Sécurité', desc: 'Équipes assurées décennale et respect strict des normes.' },
  ];

  return (
    <div className="bg-white text-[#1F2937] font-sans min-h-full">
      <header className="max-w-7xl mx-auto px-6 py-5 border-b border-neutral-200 flex items-center justify-between gap-6">
        <span className="font-display text-lg font-extrabold tracking-tight whitespace-nowrap shrink-0">
          CraftLine <span className="text-[#EA580C]">Rénovation</span>
        </span>
        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-neutral-600">
          {['Accueil', 'Services', 'À propos', 'Réalisations', 'Contact'].map((n) => (
            <span key={n} className="whitespace-nowrap shrink-0">{n}</span>
          ))}
        </nav>
        <button
          type="button"
          onClick={onUse}
          className="bg-[#1F2937] px-4 py-2 text-xs font-bold text-white hover:bg-[#EA580C] transition-colors whitespace-nowrap shrink-0"
        >
          Contactez-nous
        </button>
      </header>

      {/* Two-Tone Hero + Overlapping Orange Promise Bar */}
      <section className="max-w-7xl mx-auto px-6 pt-10 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.06] tracking-tight text-balance">
              <span className="text-[#EA580C]">Faire de</span> votre vision{' '}
              <span className="text-[#EA580C]">une réalité</span>
            </h1>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-md">
              Rénovation de cuisines, salles de bains, sous-sols et revêtements intérieurs par des artisans qualifiés.
            </p>
            <button
              type="button"
              onClick={() => setQuoteSent(true)}
              className="bg-[#1F2937] px-6 py-3 text-xs font-bold text-white hover:bg-[#EA580C] transition-colors"
            >
              {quoteSent ? 'Demande envoyée (démo)' : 'CONTACTEZ-NOUS'}
            </button>
          </div>
          <div className="lg:col-span-7 overflow-hidden">
            <img
              src={ASSETS.structRenovationTeam06}
              alt="Équipe d’artisans CraftLine Rénovation"
              referrerPolicy="no-referrer"
              className="w-full h-[340px] object-cover object-top"
            />
          </div>
        </div>

        <div className="-mt-8 relative z-10 lg:ml-auto lg:max-w-3xl bg-[#EA580C] text-white px-7 py-5 shadow-xl flex flex-wrap items-center justify-between gap-4">
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight flex items-center gap-3">
            <span className="h-7 w-7 bg-white text-[#EA580C] inline-flex items-center justify-center shrink-0">
              <Check className="h-4 w-4" />
            </span>
            Qualité. Sécurité. Fiabilité. À chaque fois.
          </span>
          <span className="text-xs font-semibold text-orange-100">Assurance décennale incluse</span>
        </div>
      </section>

      {/* Cream Guarantee Box + 2x2 Trade Services */}
      <section className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-4 bg-[#FFF3E8] p-8 flex flex-col justify-center space-y-3">
          <h2 className="font-display text-2xl font-extrabold text-[#1F2937] leading-snug">
            Tous les travaux sont garantis par écrit.
          </h2>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Devis détaillé poste par poste, respect du budget et réception de chantier signée.
          </p>
        </div>
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {services.map((s) => {
            const Icon = s.icon;
            const active = activeService === s.title;
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => setActiveService(s.title)}
                className={`border p-6 text-left flex items-start gap-4 transition-all duration-200 hover:-translate-y-0.5 ${
                  active ? 'border-[#EA580C] bg-[#FFF7ED]' : 'border-neutral-200 bg-white hover:border-[#EA580C]/60'
                }`}
              >
                <span className={`h-11 w-11 shrink-0 inline-flex items-center justify-center ${active ? 'bg-[#EA580C] text-white' : 'bg-[#FFF3E8] text-[#EA580C]'}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold">{s.title}</h3>
                  <p className="mt-1 text-xs text-neutral-600 leading-relaxed">{s.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Realisations Showcase */}
      <section className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        <h2 className="font-display text-3xl font-extrabold text-center">Nos réalisations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <img
            src={ASSETS.structRenovInterior06}
            alt="Rénovation salon moderne avec tasseaux bois"
            referrerPolicy="no-referrer"
            className="w-full h-64 object-cover"
          />
          <img
            src={ASSETS.structClinicRoom04}
            alt="Aménagement intérieur contemporain lumineux"
            referrerPolicy="no-referrer"
            className="w-full h-64 object-cover"
          />
        </div>
      </section>

      {/* Pourquoi nous choisir — 4 Pillars */}
      <section className="max-w-7xl mx-auto px-6 py-10 space-y-6">
        <h2 className="font-display text-3xl font-extrabold text-center">Pourquoi nous choisir</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((p) => (
            <div key={p.title} className="border border-neutral-200 p-5 space-y-2 bg-white">
              <h3 className="font-display text-base font-bold">{p.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">{p.desc}</p>
              <span className="inline-block bg-[#1F2937] text-white px-3 py-1 text-[11px] font-bold">LIRE LA SUITE</span>
            </div>
          ))}
        </div>
      </section>

      {/* Split Charcoal / Orange Animated Stats Bar */}
      <section className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-1 sm:grid-cols-4 gap-0">
        <div className="bg-[#1F2937] text-white p-7 text-center">
          <p className="font-display text-3xl font-extrabold"><AnimatedNumber target={21} /></p>
          <p className="text-xs text-slate-300 mt-1">Années d’expérience</p>
        </div>
        <div className="bg-[#EA580C] text-white p-7 text-center">
          <p className="font-display text-3xl font-extrabold"><AnimatedNumber target={14} /></p>
          <p className="text-xs text-orange-100 mt-1">Récompenses</p>
        </div>
        <div className="bg-[#D94E08] text-white p-7 text-center">
          <p className="font-display text-3xl font-extrabold"><AnimatedNumber target={98} suffix="%" /></p>
          <p className="text-xs text-orange-100 mt-1">Clients satisfaits</p>
        </div>
        <div className="bg-[#C2410C] text-white p-7 text-center">
          <p className="font-display text-3xl font-extrabold"><AnimatedNumber target={420} /></p>
          <p className="text-xs text-orange-100 mt-1">Projets terminés</p>
        </div>
      </section>

      {/* Orange CTA Banner */}
      <section className="bg-[#EA580C] text-white mt-8 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold max-w-xl">
            Vous souhaitez concrétiser vos rêves de rénovation ({activeService.toLowerCase()}) ?
          </h2>
          <button
            type="button"
            onClick={() => setQuoteSent(true)}
            className="bg-[#1F2937] text-white px-7 py-3 text-xs font-bold hover:bg-black transition-colors whitespace-nowrap shrink-0"
          >
            {quoteSent ? 'Demande transmise (démo)' : 'EN SAVOIR PLUS'}
          </button>
        </div>
      </section>
    </div>
  );
}
