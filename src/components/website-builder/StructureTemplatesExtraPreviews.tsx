import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Heart,
  MapPin,
  Phone,
  Play,
  Scale,
  Scissors,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Calendar,
  Mail,
} from 'lucide-react';
import { ASSETS } from '../../data/assets';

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
  duration = 1050,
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

/* -------------------------------------------------------------------------- */
/* 07. CHÊNE & ATELIER — Menuiserie & Ébénisterie (STRUCTURE CONSERVÉE)        */
/* -------------------------------------------------------------------------- */
export function ChenePreview({ onUse }: { onUse: () => void }) {
  const finishes = [
    { id: 'chene', name: 'Chêne naturel', hex: '#C69C6D' },
    { id: 'noyer', name: 'Noyer fumé', hex: '#5A3A28' },
    { id: 'frene', name: 'Frêne blanchi', hex: '#DDD3C4' },
  ];
  const [finish, setFinish] = useState(finishes[0]);
  const [selectedService, setSelectedService] = useState('01');
  const [videoNote, setVideoNote] = useState(false);

  const services = [
    { code: '01', title: 'Production de meubles', desc: 'Tables, bibliothèques et cuisines conçues sur mesure à l’atelier.' },
    { code: '02', title: 'Pose & rénovation de parquets', desc: 'Parquet massif, ponçage fin et huilage protecteur longue durée.' },
    { code: '03', title: 'Réparation & restauration', desc: 'Remise à neuf de pièces anciennes, assemblages et vernis naturels.' },
  ];

  return (
    <div className="bg-[#F5F2EC] text-[#241B16] font-sans min-h-full">
      <header className="bg-[#1A1412] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          <span className="font-display text-lg font-extrabold tracking-tight whitespace-nowrap shrink-0">
            Chêne <span className="text-[#D96B27]">&amp;</span> Atelier
          </span>
          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-stone-300">
            {['Accueil', 'Services', 'Atelier', 'Réalisations', 'Contact'].map((n) => (
              <span key={n} className="hover:text-[#D96B27] whitespace-nowrap shrink-0">{n}</span>
            ))}
          </nav>
          <button
            type="button"
            onClick={onUse}
            className="bg-[#D96B27] px-4 py-2 text-xs font-bold text-white hover:bg-[#B8541A] transition-colors whitespace-nowrap shrink-0"
          >
            Prendre rendez-vous
          </button>
        </div>
      </header>

      {/* Split Dark Hero + Workshop Media */}
      <section className="bg-[#1A1412] text-white">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.06] text-balance">
                Les plus beaux ouvrages en bois façonnés sur mesure.
              </h1>
              <p className="text-sm text-stone-300 leading-relaxed max-w-md">
                Menuiserie artisanale, mobilier durable et restauration d’exception pour particuliers et architectes.
              </p>
              <button
                type="button"
                onClick={onUse}
                className="bg-[#D96B27] px-5 py-3 text-xs font-bold text-white hover:bg-[#B8541A] transition-colors inline-flex items-center gap-2"
              >
                <span>Découvrir nos réalisations</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
              <span className="text-xs text-stone-400">Essence favorite :</span>
              <div className="flex items-center gap-2">
                {finishes.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFinish(f)}
                    className={`h-6 w-6 rounded-full border-2 transition-transform ${
                      finish.id === f.id ? 'border-[#D96B27] scale-110' : 'border-white/30'
                    }`}
                    style={{ backgroundColor: f.hex }}
                    title={f.name}
                    aria-label={f.name}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-[#F2B58F]">{finish.name}</span>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-sm overflow-hidden min-h-[340px]">
            <img
              src={ASSETS.structWoodwork07}
              alt="Mains d’ébéniste mesurant une planche de chêne massif"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setVideoNote((v) => !v)}
                className="h-14 w-14 rounded-full bg-[#D96B27] text-white inline-flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
                aria-label="Aperçu vidéo de l'atelier"
              >
                <Play className="h-5 w-5 fill-current ml-0.5" />
              </button>
            </div>
            {videoNote && (
              <div className="absolute bottom-4 left-4 right-4 bg-[#1A1412]/90 text-xs text-stone-200 px-4 py-2.5 border border-[#D96B27]/50">
                Film d’atelier prêt à intégrer (coupe, assemblage tenon-mortaise et finition huilée {finish.name.toLowerCase()}).
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Dark Wood-Grain Statement & Counters */}
      <section className="max-w-6xl mx-auto px-6 -mt-6 relative z-10">
        <div className="bg-[#2B1F1A] text-white p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center shadow-lg">
          <div>
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#F2B58F]">
              <AnimatedNumber target={18} suffix=" ans" />
            </p>
            <p className="text-xs text-stone-300 mt-1">De savoir-faire menuisier</p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#F2B58F]">
              <AnimatedNumber target={340} suffix="+" />
            </p>
            <p className="text-xs text-stone-300 mt-1">Pièces uniques livrées</p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#F2B58F]">
              <AnimatedNumber target={100} suffix="%" />
            </p>
            <p className="text-xs text-stone-300 mt-1">Bois certifiés durables</p>
          </div>
        </div>
      </section>

      {/* Numbered Services 01 / 02 / 03 */}
      <section className="bg-[#241B16] text-white mt-12 py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display text-3xl font-extrabold">Nos services d’ébénisterie</h2>
            <p className="text-xs text-stone-300">
              Cliquez sur un métier pour afficher les finitions et délais moyens.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {services.map((s) => {
              const active = selectedService === s.code;
              return (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => setSelectedService(s.code)}
                  className={`p-7 text-left border transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between gap-6 ${
                    active
                      ? 'bg-[#35261F] border-[#D96B27]'
                      : 'bg-[#1D1512] border-white/10 hover:border-[#D96B27]/50'
                  }`}
                >
                  <span className="font-display text-2xl font-extrabold text-[#D96B27]">{s.code}</span>
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-bold">{s.title}</h3>
                    <p className="text-xs text-stone-300 leading-relaxed">{s.desc}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#F2B58F]">
                    {active ? 'Sélectionné · Devis sous 48 h' : 'Voir le détail →'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Orange Strip Promise + Call Banner */}
      <section className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-0">
        <img src={ASSETS.artisanCarpenterBusy} alt="Atelier d’ébénisterie et finition bois" referrerPolicy="no-referrer" className="h-44 w-full object-cover" />
        <div className="bg-[#D96B27] text-white p-6 flex flex-col justify-center items-center text-center">
          <p className="font-display text-xl font-extrabold leading-snug">
            Des solutions simples à vos projets bois &amp; agencement.
          </p>
        </div>
        <div className="bg-[#1A1412] text-white p-6 flex flex-col justify-center items-center text-center gap-2">
          <p className="text-xs text-stone-300">Appelez notre atelier</p>
          <p className="font-display text-lg font-extrabold text-[#F2B58F] tabular-nums">+33 1 84 60 22 40</p>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 08. ATELIER LAME & FILS — Barbier & Grooming (STRUCTURE CONSERVÉE)          */
/* -------------------------------------------------------------------------- */
export function LamePreview({ onUse }: { onUse: () => void }) {
  const [cart, setCart] = useState(1);
  const [mode, setMode] = useState<'Express' | 'Signature'>('Signature');
  const [promoClaimed, setPromoClaimed] = useState(false);

  const services = [
    { name: 'Coupe de cheveux', time: mode === 'Express' ? '25 min' : '45 min', price: mode === 'Express' ? '24 €' : '34 €', img: ASSETS.artisanBarberBusy },
    { name: 'Rasage traditionnel', time: mode === 'Express' ? '20 min' : '35 min', price: mode === 'Express' ? '22 €' : '32 €', img: ASSETS.vcardPortraitClassic },
    { name: 'Taille de barbe', time: mode === 'Express' ? '15 min' : '30 min', price: mode === 'Express' ? '18 €' : '26 €', img: ASSETS.vcardPortraitArch },
    { name: 'Soin moustache', time: mode === 'Express' ? '15 min' : '25 min', price: mode === 'Express' ? '15 €' : '22 €', img: ASSETS.vcardPortraitSplit },
  ];

  const products = [
    { name: 'Huile barbe cèdre', price: '28 €', old: '34 €' },
    { name: 'Baume matifiant', price: '22 €', old: '27 €' },
    { name: 'Blaireau artisanal', price: '49 €', old: '59 €' },
    { name: 'Coffret soin complet', price: '64 €', old: '79 €' },
  ];

  return (
    <div className="bg-white text-[#1A1A1D] font-sans min-h-full">
      <header className="max-w-7xl mx-auto px-6 py-4 border-b border-neutral-200 flex items-center justify-between gap-6">
        <span className="font-display text-lg font-extrabold tracking-tight flex items-center gap-2 whitespace-nowrap shrink-0">
          <Scissors className="h-4 w-4 text-[#D96C4A]" />
          Atelier Lame &amp; Fils
        </span>
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-neutral-600">
          {['Accueil', 'Services', 'Produits', 'Journal', 'Contact'].map((n) => (
            <span key={n} className="whitespace-nowrap shrink-0">{n}</span>
          ))}
        </nav>
        <button
          type="button"
          onClick={onUse}
          className="inline-flex items-center gap-2 border border-[#1A1A1D] bg-[#F6F2EE] px-4 py-2 text-xs font-bold shadow-[3px_3px_0_#1A1A1D] hover:bg-[#D96C4A] hover:text-white transition-colors whitespace-nowrap shrink-0 tabular-nums"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Panier ({cart})
        </button>
      </header>

      {/* Split Editorial Hero */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5">
          <img
            src={ASSETS.artisanBarberBusy}
            alt="Atelier Lame & Fils"
            referrerPolicy="no-referrer"
            className="w-full aspect-[4/5] object-cover shadow-md"
          />
        </div>
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-semibold text-[#D96C4A]">Savoir-faire barbier · Depuis 2012</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.04] tracking-tight text-balance">
            De vraies coupes réalisées par de vrais artisans.
          </h1>
          <p className="text-sm text-neutral-600 max-w-lg leading-relaxed">
            Serviette chaude, rasoir droit et produits naturels sélectionnés pour un entretien précis en salon ou à la maison.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onUse}
              className="border border-[#1A1A1D] bg-[#F6F2EE] px-6 py-3 text-xs font-bold shadow-[4px_4px_0_#1A1A1D] hover:bg-[#1A1A1D] hover:text-white transition-colors"
            >
              Prendre rendez-vous
            </button>
            <div className="inline-flex border border-neutral-200 p-1 bg-neutral-50">
              {(['Express', 'Signature'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                    mode === m ? 'bg-[#1A1A1D] text-white' : 'text-neutral-600'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dark 4-Column Services Strip */}
      <section className="bg-[#1A1A1D] text-white py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold">Nos services ({mode})</h2>
            <span className="text-xs text-[#D96C4A] tabular-nums">
              <AnimatedNumber target={4} /> prestations phares
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s) => (
              <div
                key={s.name}
                className="bg-white text-[#1A1A1D] flex flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="relative h-40 overflow-hidden">
                  <img src={s.img} alt={s.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 h-9 w-9 bg-[#D96C4A] text-white inline-flex items-center justify-center shadow">
                    <Scissors className="h-4 w-4" />
                  </span>
                </div>
                <div className="p-6 pt-8 text-center space-y-1.5">
                  <h3 className="font-display text-base font-bold">{s.name}</h3>
                  <p className="text-xs text-neutral-500">{s.time} · <strong className="text-[#1A1A1D] tabular-nums">{s.price}</strong></p>
                </div>
              </div>
            ))}
          </div>

          {/* 4-Column Shop Row */}
          <div className="pt-8 border-t border-white/10 space-y-5">
            <h3 className="font-display text-2xl font-bold">Boutique de soins</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {products.map((p) => (
                <div key={p.name} className="bg-[#232327] border border-white/10 p-4 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold text-[#D96C4A]">−15 % en salon</p>
                    <h4 className="font-display text-base font-bold mt-1">{p.name}</h4>
                    <p className="text-xs text-neutral-300 mt-1 tabular-nums">
                      <strong>{p.price}</strong> <span className="line-through text-neutral-500 ml-1">{p.old}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCart((c) => c + 1)}
                    className="w-full border border-white/25 py-2 text-xs font-bold hover:bg-[#D96C4A] hover:border-[#D96C4A] transition-colors"
                  >
                    Ajouter au panier
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -30% Promo Block */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-[#F6F2EE] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-lg">
            <h3 className="font-display text-3xl font-bold">
              <AnimatedNumber target={30} suffix=" % de réduction" /> sur la première visite
            </h3>
            <p className="text-sm text-neutral-600">
              Applicable sur le forfait coupe &amp; taille de barbe avec diagnostic visagiste inclus.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPromoClaimed(true)}
            className="bg-[#D96C4A] text-white px-6 py-3 text-xs font-bold shadow-[4px_4px_0_#1A1A1D] hover:bg-[#c25b3b] transition-colors whitespace-nowrap shrink-0"
          >
            {promoClaimed ? 'Avantage réservé (démo)' : 'Profiter de l’offre'}
          </button>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 09. CLARTÉ PROPRE — Nettoyage résidentiel & pro (STRUCTURE CONSERVÉE)       */
/* -------------------------------------------------------------------------- */
export function ClartePreview({ onUse }: { onUse: () => void }) {
  const [freq, setFreq] = useState<'once' | 'weekly'>('once');
  const [booked, setBooked] = useState(false);
  const mult = freq === 'weekly' ? 0.85 : 1;

  const cards = [
    { title: 'Nettoyage de maison', base: 60, desc: 'Entretien complet des pièces, sols, cuisine et sanitaires.' },
    { title: 'Nettoyage de bureaux', base: 70, desc: 'Interventions discrètes hors horaires pour des espaces impeccables.' },
    { title: 'Service blanchisserie', base: 55, desc: 'Collecte, lavage soigné et repassage livrés sous 24 h.' },
  ];

  return (
    <div className="bg-white text-[#111110] font-sans min-h-full">
      <header className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-6 border-b border-neutral-200">
        <span className="font-display text-lg font-extrabold py-4 flex items-center gap-2 whitespace-nowrap shrink-0">
          <Sparkles className="h-4 w-4 text-[#E0AE00]" />
          Clarté Propre
        </span>
        <nav className="hidden md:flex items-center text-xs font-semibold">
          <span className="bg-[#F2C200] text-[#111110] px-5 py-5">Accueil</span>
          {['Services', 'À propos', 'Tarifs', 'Contact'].map((n) => (
            <span key={n} className="px-4 py-5 text-neutral-600 whitespace-nowrap shrink-0">{n}</span>
          ))}
        </nav>
        <span className="text-xs font-bold tabular-nums whitespace-nowrap shrink-0">+33 1 82 55 19 80</span>
      </header>

      {/* Full-bleed Hero + Overlapping Booking Bar */}
      <section className="relative bg-[#111110] text-white">
        <img
          src={ASSETS.structCleaning09}
          alt="Nettoyage professionnel avec gants jaunes et éponge"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-65"
        />
        <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-24 text-center space-y-4">
          <p className="text-xs font-semibold text-[#FACC15]">Services de nettoyage certifiés &amp; écologiques</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold max-w-3xl mx-auto leading-[1.08] text-balance">
            Nettoyage commercial et résidentiel sans compromis.
          </h1>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 -mt-12 relative z-10">
        <div className="bg-white border border-neutral-200 shadow-xl p-6 space-y-4">
          <p className="text-center font-display text-sm font-bold">Obtenez un rendez-vous gratuit</p>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input className="border border-neutral-200 px-3 py-2.5 text-xs" placeholder="Votre nom *" />
            <input className="border border-neutral-200 px-3 py-2.5 text-xs" placeholder="Votre téléphone" />
            <select className="border border-neutral-200 px-3 py-2.5 text-xs bg-white">
              <option>Nettoyage maison</option>
              <option>Nettoyage bureaux</option>
              <option>Blanchisserie</option>
            </select>
            <button
              type="button"
              onClick={() => setBooked(true)}
              className="bg-[#111110] text-white px-4 py-2.5 text-xs font-bold hover:bg-[#F2C200] hover:text-[#111110] transition-colors"
            >
              {booked ? 'Réservé (démo)' : 'Prendre rendez-vous'}
            </button>
          </div>
        </div>
      </div>

      {/* Dark Services Band */}
      <section className="bg-[#111110] text-white mt-10 py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-3xl font-extrabold">Nos formules directes</h2>
            <div className="inline-flex bg-white/10 p-1">
              <button
                type="button"
                onClick={() => setFreq('once')}
                className={`px-3.5 py-1.5 text-xs font-bold ${freq === 'once' ? 'bg-[#F2C200] text-[#111110]' : 'text-white'}`}
              >
                Ponctuel
              </button>
              <button
                type="button"
                onClick={() => setFreq('weekly')}
                className={`px-3.5 py-1.5 text-xs font-bold ${freq === 'weekly' ? 'bg-[#F2C200] text-[#111110]' : 'text-white'}`}
              >
                Hebdo −15 %
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {cards.map((c) => (
              <div key={c.title} className="bg-white text-[#111110] p-7 text-center space-y-3 transition-transform duration-200 hover:-translate-y-1">
                <h3 className="font-display text-lg font-bold">{c.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">{c.desc}</p>
                <p className="font-display text-2xl font-extrabold text-[#111110] tabular-nums">
                  À partir de {Math.round(c.base * mult)} €
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Process + Stats */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        {[
          { step: '01', title: 'Planifier en ligne', desc: 'Choisissez la fréquence et le créneau qui vous conviennent.' },
          { step: '02', title: 'Équipe dédiée', desc: 'Professionnels assurés, produits écolabel et matériel inclus.' },
          { step: '03', title: 'Résultat garanti', desc: 'Contrôle qualité après chaque passage et reprise gratuite si besoin.' },
        ].map((p) => (
          <div key={p.step} className="border border-neutral-200 p-6 space-y-2">
            <span className="font-mono text-xs font-bold text-[#C99B00]">{p.step}</span>
            <h3 className="font-display text-base font-bold">{p.title}</h3>
            <p className="text-xs text-neutral-600">{p.desc}</p>
          </div>
        ))}
      </section>

      <div className="bg-[#F2C200] text-[#111110] py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <div>
              <p className="font-display text-2xl font-extrabold"><AnimatedNumber target={1200} suffix="+" format /></p>
              <p className="text-xs font-semibold">Interventions réalisées</p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold"><AnimatedNumber target={99} suffix=" %" /></p>
              <p className="text-xs font-semibold">Satisfaction client</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onUse}
            className="bg-[#111110] text-white px-5 py-2.5 text-xs font-bold hover:bg-neutral-800 transition-colors"
          >
            Demander un devis pro
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. PATTE & COMPAGNIE — Animalerie & Soins (STRUCTURE CONSERVÉE)            */
/* -------------------------------------------------------------------------- */
export function PattePreview({ onUse }: { onUse: () => void }) {
  const [cat, setCat] = useState('Tous');
  const [cart, setCart] = useState(0);
  const [emailOk, setEmailOk] = useState(false);

  const products = [
    { cat: 'Couchages', name: 'Panier nuage apaisant', price: 42 },
    { cat: 'Nutrition', name: 'Croquettes saumon doux', price: 34 },
    { cat: 'Transport', name: 'Sac hublot respirant', price: 58 },
    { cat: 'Jouets', name: 'Cordon interactif naturel', price: 14 },
  ];
  const cats = ['Tous', 'Nutrition', 'Couchages', 'Transport', 'Jouets'];
  const visible = cat === 'Tous' ? products : products.filter((p) => p.cat === cat);

  return (
    <div className="bg-white text-[#173439] font-sans min-h-full">
      <header className="bg-[#173439] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          <span className="font-display text-lg font-extrabold flex items-center gap-2 whitespace-nowrap shrink-0">
            <Heart className="h-4 w-4 text-[#D07D5C] fill-current" />
            Patte &amp; Compagnie
          </span>
          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-teal-100/80">
            {['Accueil', 'Produits', 'Conseils', 'Contact'].map((n) => (
              <span key={n} className="whitespace-nowrap shrink-0">{n}</span>
            ))}
          </nav>
          <button
            type="button"
            onClick={onUse}
            className="inline-flex items-center gap-2 bg-[#D07D5C] px-4 py-2 text-xs font-bold text-white hover:bg-[#b86747] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Panier ({cart})
          </button>
        </div>
      </header>

      {/* Dark Teal Hero + Circular Portrait */}
      <section className="bg-[#173439] text-white pt-10 pb-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold text-[#F2B59D]">Boutique &amp; nutrition naturelle</p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.06] text-balance">
              L’adresse préférée de votre compagnon au quotidien.
            </h1>
            <p className="text-sm text-teal-100/80 max-w-lg leading-relaxed">
              Alimentation équilibrée, couchages durables et jouets sûrs livrés directement chez vous en 48 h.
            </p>
            <button
              type="button"
              onClick={onUse}
              className="bg-[#D07D5C] px-6 py-3 text-xs font-bold text-white hover:bg-[#b86747] transition-colors"
            >
              Explorer la boutique
            </button>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <div className="h-64 w-64 sm:h-72 sm:w-72 rounded-full bg-white p-2 shadow-2xl overflow-hidden">
              <img
                src={ASSETS.structPetDog10}
                alt="Chien heureux boutique Patte & Compagnie"
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Terracotta -20% Promo */}
      <div className="max-w-5xl mx-auto px-6 -mt-12 relative z-10">
        <div className="bg-[#D07D5C] text-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
          <div>
            <p className="font-display text-xl font-extrabold">
              −<AnimatedNumber target={20} suffix=" %" /> sur votre première commande
            </p>
            <p className="text-xs text-orange-50 mt-1">
              Sélection d’aliments naturels &amp; accessoires validés par des vétérinaires.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEmailOk(true)}
            className="bg-white text-[#173439] px-5 py-2.5 text-xs font-bold hover:bg-[#F6E6DF] transition-colors whitespace-nowrap shrink-0"
          >
            {emailOk ? 'Code activé (démo)' : 'Activer −20 %'}
          </button>
        </div>
      </div>

      {/* Category Filter + Bestsellers */}
      <section className="max-w-7xl mx-auto px-6 py-12 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold">Meilleures ventes</h2>
          <div className="inline-flex rounded-xl bg-[#F3F6F5] p-1 gap-1 overflow-x-auto">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  cat === c ? 'bg-[#173439] text-white' : 'text-[#173439]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visible.map((p) => (
            <div key={p.name} className="border border-neutral-200 p-5 flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-1 hover:border-[#D07D5C]">
              <div>
                <p className="text-[11px] font-semibold text-[#D07D5C]">{p.cat}</p>
                <h3 className="font-display text-base font-bold mt-1">{p.name}</h3>
                <p className="font-display text-xl font-extrabold mt-2 tabular-nums">{p.price} €</p>
              </div>
              <button
                type="button"
                onClick={() => setCart((c) => c + 1)}
                className="w-full bg-[#D07D5C] text-white py-2 text-xs font-bold hover:bg-[#b86747] transition-colors"
              >
                Ajouter au panier
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Pale Blush Newsletter Banner */}
      <section className="max-w-7xl mx-auto px-6 pb-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#F6E6DF] overflow-hidden">
          <div className="md:col-span-7 p-8 space-y-2">
            <p className="text-xs font-semibold text-[#D07D5C]">Accessoires &amp; nutrition naturelle</p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold">
              Déjà <AnimatedNumber target={4500} suffix="+" format /> foyers équipés
            </p>
            <p className="text-xs text-[#173439]/80">Conseils vétérinaires, nouveautés couchages &amp; croquettes chaque mois.</p>
          </div>
          <div className="md:col-span-5">
            <img
              src={ASSETS.structPetShop10}
              alt="Panier douillet, gamelle croquettes et jouet naturel"
              referrerPolicy="no-referrer"
              className="w-full h-52 object-cover"
            />
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-neutral-200 pt-6">
          <p className="text-xs font-semibold text-[#173439]">Catégories : Nourriture · Lits · Transporteurs · Jouets</p>
          <div className="flex items-center gap-1 text-[#D07D5C]">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} className="h-4 w-4 fill-current" />
            ))}
            <span className="ml-2 text-xs font-bold text-[#173439] tabular-nums">4.9 / 5</span>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 11. CABINET MOREAU & ASSOCIÉS — Droit / Avocats (STRUCTURE CONSERVÉE)       */
/* -------------------------------------------------------------------------- */
export function MoreauPreview({ onUse }: { onUse: () => void }) {
  const [practice, setPractice] = useState('Droit de la famille');
  const [sent, setSent] = useState(false);

  const areas = [
    'Droit de la famille',
    'Immigration',
    'Consommation',
    'Banque & finance',
    'Droit civil',
    'Assurances',
    'Préjudice routier',
    'Immobilier',
    'Droit des sociétés',
  ];

  return (
    <div className="bg-[#F5F4F2] text-[#24211E] font-sans min-h-full">
      <header className="bg-[#24211E] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          <span className="font-display text-lg font-bold flex items-center gap-2 whitespace-nowrap shrink-0">
            <Scale className="h-4 w-4 text-[#C2A47E]" />
            Moreau &amp; Associés
          </span>
          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-stone-300">
            {['Accueil', 'Domaines', 'Avocats', 'Honoraires', 'Contact'].map((n) => (
              <span key={n} className="whitespace-nowrap shrink-0">{n}</span>
            ))}
          </nav>
          <span className="rounded-full bg-[#3A342F] px-4 py-1.5 text-xs font-semibold tabular-nums whitespace-nowrap shrink-0">
            +33 1 86 20 44 10
          </span>
        </div>
      </header>

      {/* Dark Hero + 3 Quick Actions */}
      <section className="bg-[#24211E] text-white py-12">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.08] text-balance">
                Vous méritez une défense rigoureuse et équitable.
              </h1>
              <p className="text-sm text-stone-300 max-w-lg leading-relaxed">
                Conseil stratégique, représentation devant les juridictions et accompagnement humain à chaque étape de votre dossier.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setSent(true)}
                  className="bg-[#A68B6B] px-5 py-3 text-xs font-bold text-white hover:bg-[#8E7558] transition-colors"
                >
                  Consultation gratuite
                </button>
                <button
                  type="button"
                  onClick={onUse}
                  className="border border-white/25 px-5 py-3 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Nos domaines
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <img
                src={ASSETS.structLawyer11}
                alt="Avocat associé Cabinet Moreau & Associés"
                referrerPolicy="no-referrer"
                className="w-full h-80 object-cover object-top rounded-sm shadow-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/15 pt-6 text-xs">
            {['Prendre rendez-vous en cabinet', 'Évaluation initiale de dossier', 'Règlement sécurisé en ligne'].map((act) => (
              <div key={act} className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-[#A68B6B] text-white inline-flex items-center justify-center shrink-0">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="font-semibold">{act}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating Warm-Taupe Stats Card */}
      <section className="max-w-5xl mx-auto px-6 -mt-6 relative z-10">
        <div className="bg-[#5C534A] text-white p-7 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center shadow-lg">
          <div>
            <p className="font-display text-3xl font-bold"><AnimatedNumber target={6} suffix="K" /></p>
            <p className="text-xs text-stone-200 mt-1">Clients accompagnés</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold"><AnimatedNumber target={95} suffix=" %" /></p>
            <p className="text-xs text-stone-200 mt-1">Dossiers aboutis</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold"><AnimatedNumber target={6} suffix=" M€" /></p>
            <p className="text-xs text-stone-200 mt-1">Indemnités obtenues</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold"><AnimatedNumber target={14} suffix=" ans" /></p>
            <p className="text-xs text-stone-200 mt-1">D’exercice au barreau</p>
          </div>
        </div>
      </section>

      {/* 3x3 Dark Practice Areas */}
      <section className="bg-[#1C1917] text-white mt-10 py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold">Domaines de pratique juridique</h2>
            <span className="text-xs text-[#C2A47E]">Sélection : {practice}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {areas.map((area) => {
              const active = practice === area;
              return (
                <button
                  key={area}
                  type="button"
                  onClick={() => setPractice(area)}
                  className={`p-5 text-left border transition-colors ${
                    active
                      ? 'bg-[#2E2924] border-[#C2A47E]'
                      : 'bg-[#24211E] border-white/10 hover:border-[#C2A47E]/50'
                  }`}
                >
                  <p className="font-display text-base font-bold">{area}</p>
                  <p className="text-xs text-stone-400 mt-1">Conseil, médiation et représentation contentieuse.</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Overlapping Consultation Box */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white border border-stone-200 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold">Consultation · {practice}</h3>
            <p className="text-xs text-stone-600 mt-1">Réponse confidentielle sous 24 h ouvrées par un associé dédié.</p>
          </div>
          <button
            type="button"
            onClick={() => setSent(true)}
            className="bg-[#24211E] text-white px-6 py-3 text-xs font-bold hover:bg-[#A68B6B] transition-colors whitespace-nowrap shrink-0"
          >
            {sent ? 'Demande transmise (démo)' : 'Demander un entretien'}
          </button>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 12. SÉRÉNITÉ STUDIO — Yoga & Bien-être (STRUCTURE CONSERVÉE)                */
/* -------------------------------------------------------------------------- */
export function SerenitePreview({ onUse }: { onUse: () => void }) {
  const [plan, setPlan] = useState<'single' | 'monthly' | 'annual'>('monthly');
  const [level, setLevel] = useState<'Tous' | 'Doux' | 'Dynamique'>('Tous');
  const [subOk, setSubOk] = useState(false);

  const styles = [
    { name: 'Hatha Yoga', lvl: 'Doux', desc: 'Postures tenues, ancrage et respiration consciente.' },
    { name: 'Vinyasa Flow', lvl: 'Dynamique', desc: 'Enchaînements fluides synchronisés au souffle.' },
    { name: 'Yin Restauratif', lvl: 'Doux', desc: 'Relâchement profond des tensions musculaires.' },
    { name: 'Ashtanga Matinal', lvl: 'Dynamique', desc: 'Énergie, tonicité et concentration dès l’aube.' },
    { name: 'Prénatal', lvl: 'Doux', desc: 'Accompagnement doux et adapté à chaque trimestre.' },
    { name: 'Méditation Guidée', lvl: 'Doux', desc: 'Clarté mentale et gestion sereine du stress.' },
  ];
  const visible = level === 'Tous' ? styles : styles.filter((s) => s.lvl === level);

  return (
    <div className="bg-white text-[#1F2B2A] font-sans min-h-full">
      <header className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6 border-b border-neutral-100">
        <span className="font-display text-lg font-bold text-[#4C6866] flex items-center gap-2 whitespace-nowrap shrink-0">
          <Sparkles className="h-4 w-4 text-[#5E7A78]" />
          Sérénité Studio
        </span>
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-neutral-600">
          {['Accueil', 'Cours', 'Tarifs', 'Professeurs', 'Contact'].map((n) => (
            <span key={n} className="whitespace-nowrap shrink-0">{n}</span>
          ))}
        </nav>
        <button
          type="button"
          onClick={onUse}
          className="rounded-full bg-[#5E7A78] px-4 py-2 text-xs font-bold text-white hover:bg-[#49615F] transition-colors whitespace-nowrap shrink-0 tabular-nums"
        >
          Essai offert
        </button>
      </header>

      {/* Calm Sage Hero */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] text-balance">
            Studio de yoga lumineux au cœur de la ville.
          </h1>
          <p className="text-sm text-neutral-600 max-w-md leading-relaxed">
            Petits groupes, professeurs certifiés et atmosphère apaisante pour cultiver force et souplesse durablement.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onUse}
              className="rounded-full bg-[#5E7A78] px-6 py-3 text-xs font-bold text-white hover:bg-[#49615F] transition-colors"
            >
              Rejoindre un cours
            </button>
            <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500 px-2">
              <MapPin className="h-3.5 w-3.5 text-[#5E7A78]" />
              <AnimatedNumber target={32} suffix=" cours / semaine" />
            </span>
          </div>
        </div>
        <div className="lg:col-span-6 flex justify-center">
          <div className="relative p-4 rounded-full bg-[#F3F6F5]">
            <img
              src={ASSETS.structYoga12}
              alt="Pratique du yoga Sérénité Studio"
              referrerPolicy="no-referrer"
              className="h-72 w-72 sm:h-80 sm:w-80 rounded-full object-cover object-top shadow-md"
            />
          </div>
        </div>
      </section>

      {/* Studio Class Banner */}
      <section className="max-w-7xl mx-auto px-6 pb-6">
        <div className="relative rounded-3xl overflow-hidden shadow-lg">
          <img
            src={ASSETS.structYogaClass12}
            alt="Cours collectif lumineux au studio Sérénité"
            referrerPolicy="no-referrer"
            className="w-full h-64 sm:h-72 object-cover"
          />
          <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
            <span className="h-14 w-14 rounded-full bg-white/95 text-[#5E7A78] inline-flex items-center justify-center shadow-lg">
              <Play className="h-5 w-5 fill-current ml-0.5" />
            </span>
          </div>
        </div>
      </section>

      {/* Filterable Yoga Styles */}
      <section className="max-w-7xl mx-auto px-6 py-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">Des pratiques pour tous les rythmes</h2>
          <div className="inline-flex rounded-full bg-[#F3F6F5] p-1 gap-1">
            {(['Tous', 'Doux', 'Dynamique'] as const).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevel(lv)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  level === lv ? 'bg-[#5E7A78] text-white' : 'text-[#4C6866]'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((s) => (
            <div key={s.name} className="rounded-2xl bg-[#F3F6F5] p-6 text-center space-y-2 transition-transform duration-200 hover:-translate-y-1">
              <p className="text-[11px] font-semibold text-[#5E7A78]">{s.lvl}</p>
              <h3 className="font-display text-lg font-bold">{s.name}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Column Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-10 space-y-6 text-center">
        <h2 className="font-display text-3xl font-bold">Tarification simple</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { id: 'single' as const, label: 'Une séance', price: '12 €', desc: 'Sans engagement, tapis prêté sur place.' },
            { id: 'monthly' as const, label: 'Mensuel', price: '59 €', desc: 'Accès illimité aux 32 cours de la semaine.' },
            { id: 'annual' as const, label: 'Annuel', price: '490 €', desc: '2 mois offerts + 2 ateliers bien-être.' },
          ].map((p) => {
            const active = plan === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPlan(p.id)}
                className={`rounded-2xl p-7 flex flex-col justify-between gap-5 transition-all duration-200 ${
                  active
                    ? 'bg-[#5E7A78] text-white shadow-lg -translate-y-1'
                    : 'bg-[#F3F6F5] text-[#1F2B2A] hover:bg-[#E7EEEC]'
                }`}
              >
                <p className="font-display text-lg font-bold">{p.label}</p>
                <p className="font-display text-4xl font-extrabold tabular-nums">{p.price}</p>
                <p className={`text-xs ${active ? 'text-teal-50' : 'text-neutral-600'}`}>{p.desc}</p>
                <span className={`rounded-full py-2.5 text-xs font-bold ${active ? 'bg-white text-[#5E7A78]' : 'bg-[#5E7A78] text-white'}`}>
                  {active ? 'Formule choisie' : 'Choisir'}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Dark Sage Newsletter */}
      <section className="max-w-7xl mx-auto px-6 pb-12">
        <div className="rounded-3xl bg-[#344645] text-white p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-2xl font-bold">
              Déjà <AnimatedNumber target={650} suffix="+" /> élèves actifs au studio
            </p>
            <p className="text-xs text-teal-100/80 mt-1">Recevez le planning des ateliers et stages saisonniers.</p>
          </div>
          <button
            type="button"
            onClick={() => setSubOk(true)}
            className="rounded-full bg-[#7FA09D] px-6 py-3 text-xs font-bold text-[#14201F] hover:bg-white transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2"
          >
            <Mail className="h-3.5 w-3.5" />
            {subOk ? 'Inscrit (démo)' : 'S’abonner'}
          </button>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 13. MAISON CÉLESTE — Mariages & Événements (STRUCTURE CONSERVÉE)            */
/* -------------------------------------------------------------------------- */
export function CelestePreview({ onUse }: { onUse: () => void }) {
  const [formula, setFormula] = useState<'Essentiel' | 'Signature' | 'Prestige'>('Signature');
  const [sent, setSent] = useState(false);

  const formulas = [
    { name: 'Essentiel' as const, price: '2 400 €', items: ['Coordination jour J', 'Planning & prestataires', 'Présence 2 coordinatrices'] },
    { name: 'Signature' as const, price: '4 800 €', items: ['Organisation complète', 'Direction artistique florale', 'Suivi budget & invités'] },
    { name: 'Prestige' as const, price: '7 900 €', items: ['Week-end sur mesure', 'Scénographie & lumières', 'Conciergerie privée VIP'] },
  ];

  return (
    <div className="bg-white text-[#0F0F0F] font-sans min-h-full">
      {/* Full-bleed Floral/Editorial Hero */}
      <section className="relative bg-[#0F0F0F] text-white min-h-[380px] flex flex-col justify-between">
        <img
          src={ASSETS.structWedding13}
          alt="Bouquet de mariée Maison Céleste"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <header className="relative max-w-7xl w-full mx-auto px-6 py-5 flex items-center justify-between gap-6">
          <span className="text-xs font-medium tracking-wide text-white/80 whitespace-nowrap shrink-0">
            Organisation &amp; Scénographie
          </span>
          <span className="font-display text-2xl font-bold tracking-tight whitespace-nowrap shrink-0">
            Maison Céleste
          </span>
          <button
            type="button"
            onClick={onUse}
            className="border border-white/70 px-4 py-2 text-xs font-semibold hover:bg-white hover:text-[#0F0F0F] transition-colors whitespace-nowrap shrink-0"
          >
            Écrivons-nous
          </button>
        </header>

        <div className="relative max-w-3xl mx-auto px-6 pb-16 text-center space-y-3">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] text-balance">
            Votre conte de fées commence ici.
          </h1>
          <p className="text-xs sm:text-sm text-stone-200">
            Mariages élégants et réceptions intemporelles orchestrés dans chaque détail.
          </p>
        </div>
      </section>

      {/* Quiet Editorial Intro + Asymmetric Collage */}
      <section className="max-w-6xl mx-auto px-6 py-12 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="font-display text-2xl font-bold">
            <AnimatedNumber target={120} suffix="+" /> célébrations orchestrées sur mesure
          </p>
          <p className="text-sm text-neutral-600 leading-relaxed">
            De la recherche du lieu idéal à la scénographie florale, nous créons une journée fluide, chaleureuse et fidèle à votre histoire.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          <div className="md:col-span-7 overflow-hidden">
            <img
              src={ASSETS.structWeddingCouple13}
              alt="Histoire de mariage Camille et Thomas"
              referrerPolicy="no-referrer"
              className="w-full h-80 object-cover object-top"
            />
          </div>
          <div className="md:col-span-5 bg-[#0F0F0F] text-white p-8 flex flex-col justify-between">
            <p className="font-display text-xl italic leading-relaxed">
              « On ne retient pas seulement le décor, mais l’émotion pure de chaque instant partagé. »
            </p>
            <p className="text-xs text-[#E8C4B4] pt-4">Camille &amp; Thomas · Domaine des Vignes</p>
          </div>
        </div>
      </section>

      {/* 3-Column Pricing Formulas */}
      <section className="bg-[#F7F5F2] py-14">
        <div className="max-w-6xl mx-auto px-6 space-y-8 text-center">
          <h2 className="font-display text-3xl font-bold">Formules tarifaires</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {formulas.map((f) => {
              const active = formula === f.name;
              return (
                <button
                  key={f.name}
                  type="button"
                  onClick={() => setFormula(f.name)}
                  className={`bg-white p-8 border flex flex-col justify-between gap-6 transition-all duration-200 ${
                    active ? 'border-[#0F0F0F] shadow-lg -translate-y-1' : 'border-neutral-200 hover:border-[#E8C4B4]'
                  }`}
                >
                  <div className="space-y-2">
                    <span className="inline-block h-3 w-12 rounded-full bg-[#E8C4B4]" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-bold">{f.name}</h3>
                    <p className="font-display text-xl font-semibold text-neutral-700 tabular-nums">{f.price}</p>
                  </div>
                  <ul className="space-y-2 text-xs text-neutral-600">
                    {f.items.map((it) => (
                      <li key={it} className="inline-flex items-center gap-2 justify-center w-full">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#C99682] shrink-0" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                  <span className={`py-2.5 text-xs font-bold ${active ? 'bg-[#0F0F0F] text-white' : 'border border-[#0F0F0F] text-[#0F0F0F]'}`}>
                    {active ? 'Formule sélectionnée' : 'Sélectionner'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Minimal Inquiry Form */}
      <section className="max-w-3xl mx-auto px-6 py-12 text-center space-y-6">
        <h3 className="font-display text-3xl font-bold">Parlons de votre mariage de rêve</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <input className="border-b border-neutral-300 py-2 text-xs outline-none focus:border-[#0F0F0F]" placeholder="Nom complet" />
          <input className="border-b border-neutral-300 py-2 text-xs outline-none focus:border-[#0F0F0F]" placeholder="Adresse courriel" />
          <div className="border-b border-neutral-300 py-2 text-xs font-semibold flex items-center gap-1.5 text-neutral-700">
            <Calendar className="h-3.5 w-3.5 text-[#C99682]" />
            Formule : {formula}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSent(true)}
          className="bg-[#0F0F0F] text-white px-8 py-3 text-xs font-bold hover:bg-[#333] transition-colors inline-flex items-center gap-2"
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          {sent ? 'Message envoyé (démo)' : 'Envoyer mon message'}
        </button>
        <p className="text-[11px] text-neutral-500 flex items-center justify-center gap-2">
          <Phone className="h-3 w-3" /> Réponse confidentielle sous 24 h
        </p>
      </section>
    </div>
  );
}
