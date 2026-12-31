import { useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronRight,
  MapPin,
  Plus,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import { buildSuggestedKeywords } from './localSeoIntelligenceData';

export interface NewLocationPayload {
  name: string;
  address: string;
  city: string;
  keyword: string;
  keywords: string[];
  pinX: number;
  pinY: number;
}

interface AddLocationWizardModalProps {
  lang: Lang;
  onClose: () => void;
  onComplete: (payload: NewLocationPayload) => void;
}

const SAMPLE_GBP_RESULTS = [
  { name: 'AG Nettoyage Et Services', address: '99 Boulevard de la Reine', city: 'Versailles, FR', primaryKw: 'nettoyage de tapis versailles' },
  { name: 'Boulangerie Saint-Honoré', address: '18 Rue du Faubourg', city: 'Paris, FR', primaryKw: 'boulangerie artisanale paris' },
  { name: 'Plomberie Martin & Fils', address: '42 Avenue Jean Jaurès', city: 'Lyon, FR', primaryKw: 'plombier urgence lyon' },
  { name: 'Cabinet Dentaire Bel Air', address: '7 Place Bellecour', city: 'Bordeaux, FR', primaryKw: 'dentiste bordeaux centre' },
];

export function AddLocationWizardModal({ lang, onClose, onComplete }: AddLocationWizardModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [query, setQuery] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pinPos, setPinPos] = useState({ x: 50, y: 50 });
  const [dragging, setDragging] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);

  const [kwInput, setKwInput] = useState('');
  const [selectedKws, setSelectedKws] = useState<string[]>([]);

  const suggestions = useMemo(() => {
    const base = selectedKws[0] || query || 'services locaux';
    return buildSuggestedKeywords(name || 'LocalBoost', base);
  }, [name, query, selectedKws]);

  const filteredGbp = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SAMPLE_GBP_RESULTS;
    return SAMPLE_GBP_RESULTS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.primaryKw.toLowerCase().includes(q),
    );
  }, [query]);

  const handleSelectSample = (sample: (typeof SAMPLE_GBP_RESULTS)[number]) => {
    setName(sample.name);
    setAddress(sample.address);
    setCity(sample.city);
    setQuery(sample.name);
    if (selectedKws.length === 0) setSelectedKws([sample.primaryKw]);
  };

  const updatePinFromPointer = (clientX: number, clientY: number) => {
    const rect = mapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(12, Math.min(88, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(14, Math.min(86, ((clientY - rect.top) / rect.height) * 100));
    setPinPos({ x, y });
  };

  const addKeyword = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    if (!selectedKws.some((k) => k.toLowerCase() === clean.toLowerCase())) {
      setSelectedKws((prev) => [...prev, clean]);
    }
    setKwInput('');
  };

  const addAllSuggestions = () => {
    setSelectedKws((prev) => {
      const next = [...prev];
      suggestions.slice(0, 5).forEach((s) => {
        if (!next.some((k) => k.toLowerCase() === s.toLowerCase())) next.push(s);
      });
      return next;
    });
  };

  const removeKeyword = (kw: string) => {
    setSelectedKws((prev) => prev.filter((item) => item !== kw));
  };

  const progressRatio = Math.min(100, Math.round((selectedKws.length / 5) * 100));
  const progressLabel =
    selectedKws.length === 0
      ? lang === 'fr' ? 'Ajoutez 3 à 5 mots-clés' : 'Add 3 to 5 keywords'
      : selectedKws.length < 3
      ? lang === 'fr' ? `Bon début ${selectedKws.length}/5` : `Good start ${selectedKws.length}/5`
      : lang === 'fr' ? `Parfait ${selectedKws.length}/5` : `Great ${selectedKws.length}/5`;

  const canGoStep2 = Boolean(name.trim() && (city.trim() || address.trim()));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1426]/65 backdrop-blur-xs p-4">
      <div className="w-full max-w-2xl rounded-2xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E5EAF1] dark:border-white/10 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0E7A6E] dark:text-[#2DD4BF]">
              {lang === 'fr' ? `Étape ${step} sur 2` : `Step ${step} of 2`}
            </p>
            <h2 className="font-display text-lg font-extrabold text-[#14213D] dark:text-white">
              {step === 1
                ? lang === 'fr' ? 'Ajouter un établissement' : 'Add a Business Location'
                : lang === 'fr' ? 'Mots-clés à suivre' : 'Keywords to Track'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="h-8 w-8 rounded-lg border border-[#E5EAF1] dark:border-white/15 flex items-center justify-center text-[#64748B] hover:text-[#14213D] dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {step === 1 ? (
            <>
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Rechercher un établissement Google Business' : 'Search Google Business Profile'}
                </label>
                <div className="relative">
                  <Search className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      if (!name || name === query) setName(e.target.value);
                    }}
                    placeholder={lang === 'fr' ? 'Ex. AG Nettoyage, Plomberie Martin...' : 'e.g. Northside Barber Studio...'}
                    className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 pl-10 pr-4 py-2.5 text-sm text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {filteredGbp.slice(0, 4).map((sample) => {
                    const active = name === sample.name;
                    return (
                      <button
                        key={sample.name}
                        type="button"
                        onClick={() => handleSelectSample(sample)}
                        className={`text-left rounded-xl border p-2.5 transition-colors ${
                          active
                            ? 'border-[#16B8A6] bg-[#ECFDF5] dark:bg-[#072220]'
                            : 'border-[#E5EAF1] dark:border-white/10 hover:border-[#16B8A6]/60'
                        }`}
                      >
                        <p className="text-xs font-bold text-[#14213D] dark:text-white truncate">{sample.name}</p>
                        <p className="text-[11px] text-[#64748B] truncate">{sample.address}, {sample.city}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                    {lang === 'fr' ? 'Adresse' : 'Address'}
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={lang === 'fr' ? '42 Rue Principale' : '412 Congress Ave'}
                    className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-xs text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                    {lang === 'fr' ? 'Ville' : 'City'}
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={lang === 'fr' ? 'Versailles, FR' : 'Austin, TX'}
                    className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-xs text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  />
                </div>
              </div>

              {/* Interactive Draggable Pin Map Preview */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#14213D] dark:text-white">
                    {lang === 'fr' ? 'Aperçu de l’emplacement' : 'Location Preview'}
                  </span>
                  <span className="text-[11px] text-[#64748B]">
                    {lang === 'fr' ? 'Déplacez le marqueur pour ajuster le centre du scan' : 'Drag marker to adjust scan center'}
                  </span>
                </div>
                <div
                  ref={mapRef}
                  onPointerMove={(e) => {
                    if (dragging) updatePinFromPointer(e.clientX, e.clientY);
                  }}
                  onPointerUp={() => setDragging(false)}
                  onPointerLeave={() => setDragging(false)}
                  onClick={(e) => updatePinFromPointer(e.clientX, e.clientY)}
                  className="relative h-52 rounded-xl border border-[#CBD5E1] bg-[#E9ECE6] overflow-hidden cursor-crosshair select-none lb-keep-light"
                >
                  <svg viewBox="0 0 600 260" className="w-full h-full block" aria-hidden="true">
                    <rect x="0" y="0" width="600" height="260" fill="#E9ECE6" />
                    <polygon points="0,30 140,12 165,110 10,130" fill="#CDE5BF" />
                    <polygon points="440,130 600,110 600,260 460,260" fill="#CDE5BF" />
                    <path d="M 380 0 Q 340 120 290 260" fill="none" stroke="#8AD0E6" strokeWidth="18" opacity="0.7" />
                    <g stroke="#FFFFFF" strokeWidth="3">
                      <line x1="0" y1="68" x2="600" y2="85" />
                      <line x1="0" y1="150" x2="600" y2="165" />
                      <line x1="120" y1="0" x2="100" y2="260" />
                      <line x1="250" y1="0" x2="265" y2="260" />
                      <line x1="460" y1="0" x2="430" y2="260" />
                    </g>
                    <line x1="0" y1="210" x2="600" y2="55" stroke="#F8E7B9" strokeWidth="6" />
                  </svg>

                  {/* Center pin ring */}
                  <div
                    style={{ left: `${pinPos.x}%`, top: `${pinPos.y}%` }}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      setDragging(true);
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-grab active:cursor-grabbing"
                  >
                    <span className="h-14 w-14 rounded-full border-2 border-[#16B8A6]/45 bg-[#16B8A6]/15 flex items-center justify-center">
                      <span className="h-8 w-8 rounded-full bg-[#2563EB] text-white shadow-lg border-2 border-white flex items-center justify-center">
                        <MapPin className="h-4 w-4" />
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-5">
              {/* Keyword input */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Ajoutez vos mots-clés principaux' : 'Add your target keywords'}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={kwInput}
                    onChange={(e) => setKwInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addKeyword(kwInput);
                      }
                    }}
                    placeholder={lang === 'fr' ? 'Ex. nettoyage canapé versailles' : 'e.g. emergency plumber austin'}
                    className="flex-1 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3.5 py-2.5 text-sm text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => addKeyword(kwInput)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2.5 text-xs font-bold text-white dark:text-[#0B1426]"
                  >
                    <Plus className="h-4 w-4" />
                    <span>{lang === 'fr' ? 'Ajouter' : 'Add'}</span>
                  </button>
                </div>
              </div>

              {/* Progress meter */}
              <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/5 p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#14213D] dark:text-white">{progressLabel}</span>
                  <span className="text-[11px] text-[#64748B]">
                    {lang === 'fr' ? '3 à 5 mots-clés recommandés' : '3–5 recommended'}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#E5EAF1] dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${progressRatio}%` }}
                  />
                </div>
                {selectedKws.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedKws.map((kw) => (
                      <span
                        key={kw}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E7A6E] text-white px-2.5 py-1 text-xs font-semibold"
                      >
                        <Check className="h-3 w-3" />
                        <span>{kw}</span>
                        <button type="button" onClick={() => removeKeyword(kw)} className="opacity-80 hover:opacity-100">
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* AI-Suggested keywords */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14213D] dark:text-white">
                    <Sparkles className="h-3.5 w-3.5 text-[#16B8A6]" />
                    <span>{lang === 'fr' ? 'Mots-clés suggérés' : 'Suggested Keywords'}</span>
                  </span>
                  <button
                    type="button"
                    onClick={addAllSuggestions}
                    className="text-xs font-bold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
                  >
                    {lang === 'fr' ? 'Tout ajouter' : 'Add all'}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((s) => {
                    const added = selectedKws.some((k) => k.toLowerCase() === s.toLowerCase());
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => (added ? removeKeyword(s) : addKeyword(s))}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          added
                            ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-white/5 text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]'
                        }`}
                      >
                        {added ? '✓ ' : '+ '}
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-[#081020] flex items-center justify-between">
          {step === 2 ? (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="rounded-xl border border-[#E5EAF1] dark:border-white/15 px-4 py-2 text-xs font-semibold text-[#334155] dark:text-slate-200 hover:bg-white dark:hover:bg-white/10"
            >
              {lang === 'fr' ? '← Retour' : '← Back'}
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E5EAF1] dark:border-white/15 px-4 py-2 text-xs font-semibold text-[#334155] dark:text-slate-200 hover:bg-white dark:hover:bg-white/10"
            >
              {lang === 'fr' ? 'Annuler' : 'Cancel'}
            </button>
          )}

          {step === 1 ? (
            <button
              type="button"
              disabled={!canGoStep2}
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-bold text-[#052E16] hover:bg-emerald-400 disabled:opacity-45"
            >
              <span>{lang === 'fr' ? 'Suivant : Mots-clés' : 'Next: Keywords'}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() =>
                onComplete({
                  name: name.trim() || 'Nouvel établissement',
                  address: address.trim() || 'Adresse principale',
                  city: city.trim() || 'Paris, FR',
                  keyword: selectedKws[0] || 'services locaux',
                  keywords: selectedKws.length > 0 ? selectedKws : ['services locaux'],
                  pinX: pinPos.x,
                  pinY: pinPos.y,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-bold text-[#052E16] hover:bg-emerald-400"
            >
              <Check className="h-4 w-4" />
              <span>{lang === 'fr' ? 'Ajouter l’établissement' : 'Add Location'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
