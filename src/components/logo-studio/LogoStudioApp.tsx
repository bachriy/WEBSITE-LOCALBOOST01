import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  BookmarkPlus,
  Check,
  Columns,
  Eye,
  EyeOff,
  Grid3X3,
  Layers,
  Maximize2,
  Palette,
  Redo2,
  RotateCcw,
  Shuffle,
  Sparkles,
  Sun,
  Moon,
  Trash2,
  Type,
  Undo2,
  X,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  BRAND_FONTS,
  BRAND_STYLES,
  COLOR_PALETTES_30,
  extractInitials,
  getSuggestedTypography,
  GOOGLE_FONTS_HREF,
  INDUSTRY_OPTIONS,
  LIBRARY_CATEGORIES,
  PALETTE_CATEGORIES,
} from './data/brandLibrary';
import { LETTERMARK_CONCEPTS_30 } from './data/lettermarkConcepts';
import { EXTRA_STRUCTURES_42, SYMBOL_CONCEPTS_30, TOTAL_VECTOR_LIBRARY_COUNT } from './data/symbolConcepts';
import {
  INDUSTRY_I18N,
  LIBRARY_CAT_I18N,
  PALETTE_CAT_I18N,
  STUDIO_COPY,
  STYLE_I18N,
  tr,
} from './i18n';
import { BUILT_IN_MOCKUPS, loadCustomMockups, saveCustomMockups } from './mockups/mockupTemplates';
import { LogoPreviewBox } from './LogoPreviewBox';
import { LogoComparisonModal } from './LogoComparisonModal';
import { StepMockups } from './StepMockups';
import { StepIdentityExport } from './StepIdentityExport';
import type {
  BrandInfo,
  BrandStyle,
  ColorPalette3,
  LibraryCategory,
  LogoConceptMeta,
  LogoCustomizations,
  LogoLayout,
  LogoMethod,
  MockupAdjustment,
  MockupTemplateConfig,
  PaletteCategory,
  SavedVariation,
  TypographySystem,
} from './types';

const STORAGE_KEY = 'lb_logo_studio_project_v1';

const DEFAULT_BRAND: BrandInfo = {
  name: 'LocalBoost',
  domain: 'localboost.io',
  slogan: 'Built for local leaders',
  industry: 'Technology & SaaS',
  style: 'modern',
  initialsOverride: '',
};

const DEFAULT_CUSTOM: LogoCustomizations = {
  fontFamily: 'Plus Jakarta Sans',
  fontWeight: 800,
  letterSize: 1,
  letterSpacing: 1,
  symbolSize: 1,
  symbolTextGap: 24,
  logoScale: 1,
  shapeProportion: 1,
  strokeScale: 1,
  rotation: 0,
  alignment: 'center',
  geometricFrame: 'none',
  layout: 'horizontal',
  showSlogan: true,
  showDomain: false,
  useCustomColors: false,
  customSymbolColor: '#14213D',
  customTextColor: '#14213D',
  customAccentColor: '#F4B942',
  layers: {
    shape: true,
    accent: true,
    symbol: true,
    text: true,
    slogan: true,
  },
};

const DEFAULT_PALETTE: ColorPalette3 = COLOR_PALETTES_30[3];

const ALL_CONCEPTS: LogoConceptMeta[] = [
  ...LETTERMARK_CONCEPTS_30,
  ...SYMBOL_CONCEPTS_30,
  ...EXTRA_STRUCTURES_42,
];

function randomHexColor(minLum = 0, maxLum = 255): string {
  const c = () => Math.floor(minLum + Math.random() * (maxLum - minLum)).toString(16).padStart(2, '0');
  return `#${c()}${c()}${c()}`.toUpperCase();
}

export interface LogoStudioAppProps {
  lang?: Lang;
}

export const LogoStudioApp: React.FC<LogoStudioAppProps> = ({ lang = 'en' }) => {
  const s1 = STUDIO_COPY.step1;
  const s2 = STUDIO_COPY.step2;
  const s3 = STUDIO_COPY.step3;
  const s4 = STUDIO_COPY.step4;

  useEffect(() => {
    const id = 'lb-logo-studio-fonts';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href = GOOGLE_FONTS_HREF;
      document.head.appendChild(link);
    }
  }, []);

  const [step, setStep] = useState<number>(1);
  const [brand, setBrand] = useState<BrandInfo>(DEFAULT_BRAND);
  const [method, setMethod] = useState<LogoMethod>('symbol');
  const [selectedConceptId, setSelectedConceptId] = useState<string>('sym-01');
  const [palette, setPalette] = useState<ColorPalette3>(DEFAULT_PALETTE);
  const [custom, setCustom] = useState<LogoCustomizations>(DEFAULT_CUSTOM);
  const [typography, setTypography] = useState<TypographySystem>(() => getSuggestedTypography('modern'));
  const [savedVariations, setSavedVariations] = useState<SavedVariation[]>([]);
  const [customMockups, setCustomMockups] = useState<MockupTemplateConfig[]>(() =>
    typeof window !== 'undefined' ? loadCustomMockups() : [],
  );
  const [mockupAdjustments, setMockupAdjustments] = useState<Record<string, MockupAdjustment>>({});
  const [selectedForZip, setSelectedForZip] = useState<string[]>([
    'mk-business-cards',
    'mk-letterheads',
    'mk-stationery',
    'mk-website-homepage',
    'mk-social-profiles',
    'mk-mobile-app-icons',
  ]);

  const [history, setHistory] = useState<LogoCustomizations[]>([DEFAULT_CUSTOM]);
  const [historyIdx, setHistoryIdx] = useState<number>(0);

  const [catFilter, setCatFilter] = useState<LibraryCategory | 'all'>('all');
  const [showExpandedLibrary, setShowExpandedLibrary] = useState(false);
  const [paletteCatFilter, setPaletteCatFilter] = useState<PaletteCategory | 'all'>('all');
  const [enlargedConcept, setEnlargedConcept] = useState<LogoConceptMeta | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  const [canvasBg, setCanvasBg] = useState<'light' | 'dark' | 'transparent'>('light');
  const [showGrid, setShowGrid] = useState(false);
  const [savedToast, setSavedToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.brand) setBrand({ ...DEFAULT_BRAND, ...saved.brand });
      if (saved.method === 'lettermark' || saved.method === 'symbol') setMethod(saved.method);
      if (saved.selectedConceptId && ALL_CONCEPTS.some((c) => c.id === saved.selectedConceptId)) {
        setSelectedConceptId(saved.selectedConceptId);
      }
      if (saved.palette?.primary?.hex) setPalette(saved.palette);
      if (saved.custom) {
        const merged = { ...DEFAULT_CUSTOM, ...saved.custom, layers: { ...DEFAULT_CUSTOM.layers, ...saved.custom.layers } };
        setCustom(merged);
        setHistory([merged]);
        setHistoryIdx(0);
      }
      if (saved.typography) setTypography(saved.typography);
      if (Array.isArray(saved.savedVariations)) setSavedVariations(saved.savedVariations);
      if (Array.isArray(saved.selectedForZip)) setSelectedForZip(saved.selectedForZip);
    } catch {
      // Ignore corrupt saved state
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          brand,
          method,
          selectedConceptId,
          palette,
          custom,
          typography,
          savedVariations,
          selectedForZip,
        }),
      );
    } catch {
      // Ignore quota errors
    }
  }, [brand, method, selectedConceptId, palette, custom, typography, savedVariations, selectedForZip]);

  const selectedConcept = useMemo(
    () => ALL_CONCEPTS.find((c) => c.id === selectedConceptId) ?? SYMBOL_CONCEPTS_30[0],
    [selectedConceptId],
  );

  const initials = useMemo(
    () => extractInitials(brand.name, brand.domain, brand.initialsOverride),
    [brand.name, brand.domain, brand.initialsOverride],
  );

  const allMockups = useMemo(() => [...BUILT_IN_MOCKUPS, ...customMockups], [customMockups]);

  const galleryConcepts = useMemo(() => {
    const base =
      method === 'lettermark'
        ? showExpandedLibrary
          ? [...LETTERMARK_CONCEPTS_30, ...EXTRA_STRUCTURES_42.filter((c) => c.method === 'lettermark')]
          : LETTERMARK_CONCEPTS_30
        : showExpandedLibrary
        ? [...SYMBOL_CONCEPTS_30, ...EXTRA_STRUCTURES_42.filter((c) => c.method === 'symbol')]
        : SYMBOL_CONCEPTS_30;
    if (catFilter === 'all') return base;
    return base.filter((c) => c.category === catFilter);
  }, [method, catFilter, showExpandedLibrary]);

  const filteredPalettes = useMemo(() => {
    if (paletteCatFilter === 'all') return COLOR_PALETTES_30;
    return COLOR_PALETTES_30.filter((p) => p.category === paletteCatFilter);
  }, [paletteCatFilter]);

  const pushCustom = (next: LogoCustomizations) => {
    setCustom(next);
    setHistory((prev) => {
      const sliced = prev.slice(0, historyIdx + 1);
      const updated = [...sliced, next].slice(-30);
      setHistoryIdx(updated.length - 1);
      return updated;
    });
  };

  const handleUndo = () => {
    if (historyIdx <= 0) return;
    const nextIdx = historyIdx - 1;
    setHistoryIdx(nextIdx);
    setCustom(history[nextIdx]);
  };

  const handleRedo = () => {
    if (historyIdx >= history.length - 1) return;
    const nextIdx = historyIdx + 1;
    setHistoryIdx(nextIdx);
    setCustom(history[nextIdx]);
  };

  const handleRestoreOriginal = () => {
    const suggested = getSuggestedTypography(brand.style);
    setTypography(suggested);
    pushCustom({ ...DEFAULT_CUSTOM, fontFamily: suggested.primaryFont });
  };

  const handleSaveVariation = () => {
    const nextVar: SavedVariation = {
      id: `var-${Date.now()}`,
      label: `${selectedConcept.name} · v${savedVariations.length + 1}`,
      createdAt: Date.now(),
      method,
      conceptId: selectedConcept.id,
      customizations: JSON.parse(JSON.stringify(custom)),
      palette: JSON.parse(JSON.stringify(palette)),
      typography: { ...typography },
    };
    setSavedVariations((prev) => [nextVar, ...prev].slice(0, 12));
    setSavedToast(`${tr(s3.savedToast, lang)} : "${nextVar.label}"`);
    window.setTimeout(() => setSavedToast(null), 2200);
  };

  const handleLoadVariation = (v: SavedVariation) => {
    setMethod(v.method);
    setSelectedConceptId(v.conceptId);
    setPalette(v.palette);
    setTypography(v.typography);
    pushCustom(v.customizations);
  };

  const handleStyleSelect = (styleId: BrandStyle) => {
    setBrand((prev) => ({ ...prev, style: styleId }));
    const suggested = getSuggestedTypography(styleId);
    setTypography(suggested);
    pushCustom({ ...custom, fontFamily: suggested.primaryFont });
    const matchedPal = COLOR_PALETTES_30.find((p) => p.styles.includes(styleId));
    if (matchedPal) setPalette(matchedPal);
  };

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const handleSwapColors = (pair: 'ps' | 'sa' | 'pa') => {
    setPalette((prev) => {
      const label = tr(s4.customSwapped, lang);
      if (pair === 'ps') return { ...prev, name: label, primary: prev.secondary, secondary: prev.primary };
      if (pair === 'sa') return { ...prev, name: label, secondary: prev.accent, accent: prev.secondary };
      return { ...prev, name: label, primary: prev.accent, accent: prev.primary };
    });
  };

  const handleGenerateRandomPalette = () => {
    const newPal: ColorPalette3 = {
      id: `custom-${Date.now()}`,
      name: tr(s4.generatedHarmony, lang),
      category: palette.category,
      styles: [brand.style],
      primary: { name: tr(s4.primaryRole, lang), hex: randomHexColor(14, 72) },
      secondary: { name: tr(s4.secondaryRole, lang), hex: randomHexColor(65, 195) },
      accent: { name: tr(s4.accentRole, lang), hex: randomHexColor(150, 246) },
    };
    setPalette(newPal);
    setCustom((prev) => ({ ...prev, useCustomColors: false }));
  };

  const handleAddCustomMockup = (tpl: MockupTemplateConfig) => {
    const updated = [...customMockups, tpl];
    setCustomMockups(updated);
    saveCustomMockups(updated);
  };

  const handleRemoveCustomMockup = (id: string) => {
    const updated = customMockups.filter((m) => m.id !== id);
    setCustomMockups(updated);
    saveCustomMockups(updated);
    setSelectedForZip((prev) => prev.filter((x) => x !== id));
  };

  const compareConcepts = useMemo(
    () => compareIds.map((id) => ALL_CONCEPTS.find((c) => c.id === id)).filter(Boolean) as LogoConceptMeta[],
    [compareIds],
  );

  return (
    <div className="space-y-6">
      {/* Studio Header + 6-Step Progress Bar */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] shadow-sm p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#16B8A6]">
              <Sparkles className="w-3.5 h-3.5" />
              {tr(STUDIO_COPY.badge, lang)}
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#14213D] dark:text-white tracking-tight mt-0.5">
              {tr(STUDIO_COPY.title, lang)}
            </h1>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-[#14213D] dark:text-white">
              {brand.name || tr(STUDIO_COPY.untitledBrand, lang)}
            </span>
            <span className="font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[#16B8A6] font-bold">
              {initials}
            </span>
            <div className="flex items-center gap-1" title={tr(STUDIO_COPY.activePaletteTooltip, lang)}>
              <span className="w-4 h-4 rounded-full border border-white/40 shadow-sm" style={{ backgroundColor: palette.primary.hex }} />
              <span className="w-3.5 h-3.5 rounded-full border border-white/40 shadow-sm" style={{ backgroundColor: palette.secondary.hex }} />
              <span className="w-3 h-3 rounded-full border border-white/40 shadow-sm" style={{ backgroundColor: palette.accent.hex }} />
            </div>
          </div>
        </div>

        {/* Stepper */}
        <nav aria-label={tr(STUDIO_COPY.title, lang)} className="mt-4 grid grid-cols-3 sm:grid-cols-6 gap-2">
          {STUDIO_COPY.steps.map((s) => {
            const active = step === s.id;
            const done = step > s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id)}
                className={`flex items-center justify-center sm:justify-start gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white shadow-sm'
                    : done
                    ? 'bg-[#16B8A6]/12 text-[#0F766E] dark:text-[#16B8A6] hover:bg-[#16B8A6]/20'
                    : 'bg-slate-100 dark:bg-slate-800/70 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${
                    active ? 'bg-white/20 text-white' : done ? 'bg-[#16B8A6] text-white' : 'bg-slate-300/60 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {done ? <Check className="w-3 h-3" /> : s.id}
                </span>
                <span className="truncate hidden sm:inline">{tr(s.label, lang)}</span>
                <span className="truncate sm:hidden">{tr(s.short, lang)}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* ============================ STEP 1: BRAND INFO ============================ */}
      {step === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] p-6 sm:p-8 space-y-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#16B8A6]">
                {tr(s1.kicker, lang)}
              </div>
              <h2 className="text-2xl font-extrabold text-[#14213D] dark:text-white tracking-tight mt-1">
                {tr(s1.heading, lang)}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {tr(s1.sub, lang)}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block sm:col-span-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block mb-1.5">
                  {tr(s1.brandName, lang)} <span className="text-rose-500">*</span>
                </span>
                <input
                  type="text"
                  value={brand.name}
                  onChange={(e) => setBrand({ ...brand, name: e.target.value })}
                  placeholder={tr(s1.brandNamePh, lang)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-base font-bold text-[#14213D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16B8A6]"
                />
              </label>

              <label className="block">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block mb-1.5">
                  {tr(s1.initialsLabel, lang)}
                </span>
                <input
                  type="text"
                  maxLength={3}
                  value={brand.initialsOverride}
                  onChange={(e) => setBrand({ ...brand, initialsOverride: e.target.value.toUpperCase() })}
                  placeholder={`${tr(s1.autoPrefix, lang)}: ${extractInitials(brand.name, brand.domain)}`}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm font-mono font-bold text-[#14213D] dark:text-white uppercase focus:outline-none focus:ring-2 focus:ring-[#16B8A6]"
                />
              </label>

              <label className="block">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block mb-1.5">
                  {tr(s1.domainLabel, lang)}
                </span>
                <input
                  type="text"
                  value={brand.domain}
                  onChange={(e) => setBrand({ ...brand, domain: e.target.value })}
                  placeholder={tr(s1.domainPh, lang)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-[#14213D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16B8A6]"
                />
              </label>

              <label className="block">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block mb-1.5">
                  {tr(s1.sloganLabel, lang)}
                </span>
                <input
                  type="text"
                  value={brand.slogan}
                  onChange={(e) => setBrand({ ...brand, slogan: e.target.value })}
                  placeholder={tr(s1.sloganPh, lang)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-[#14213D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16B8A6]"
                />
              </label>

              <label className="block">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block mb-1.5">
                  {tr(s1.industryLabel, lang)}
                </span>
                <select
                  value={brand.industry}
                  onChange={(e) => setBrand({ ...brand, industry: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm text-[#14213D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#16B8A6]"
                >
                  {INDUSTRY_OPTIONS.map((ind) => (
                    <option key={ind} value={ind}>
                      {INDUSTRY_I18N[ind] ? tr(INDUSTRY_I18N[ind], lang) : ind}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {tr(s1.styleLabel, lang)}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {BRAND_STYLES.map((st) => {
                  const active = brand.style === st.id;
                  const meta = STYLE_I18N[st.id];
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => handleStyleSelect(st.id)}
                      className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? 'border-[#16B8A6] bg-[#16B8A6]/10 ring-1 ring-[#16B8A6]'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="text-xs font-extrabold text-[#14213D] dark:text-white">{tr(meta.label, lang)}</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2 leading-tight">
                        {tr(meta.desc, lang)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                disabled={!brand.name.trim()}
                onClick={() => setStep(2)}
                className="px-7 py-3 rounded-xl bg-[#16B8A6] hover:bg-[#0FA08E] text-white font-bold text-sm shadow-md disabled:opacity-40 transition-colors cursor-pointer"
              >
                {tr(s1.ctaNext, lang)}
              </button>
            </div>
          </div>

          {/* Live Brand Direction Card */}
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] p-6 flex flex-col gap-5">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">{tr(s1.livePreview, lang)}</div>
              <div className="mt-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white lb-keep-light p-4">
                <LogoPreviewBox
                  brand={brand}
                  concept={selectedConcept}
                  palette={palette}
                  custom={custom}
                  layoutOverride="horizontal"
                  variation="full-color"
                  className="h-32"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0B1426] p-4">
              <LogoPreviewBox
                brand={brand}
                concept={selectedConcept}
                palette={palette}
                custom={custom}
                layoutOverride="vertical"
                variation="white"
                className="h-32"
              />
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">{tr(s1.extractedInitials, lang)}</span>
                <span className="font-mono font-bold text-[#14213D] dark:text-white">{initials}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">{tr(s1.matchedType, lang)}</span>
                <span className="font-bold text-[#16B8A6]">{typography.primaryFont}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">{tr(s1.activePalette, lang)}</span>
                <span className="font-bold text-[#14213D] dark:text-white">{palette.name}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-500">{tr(s1.vectorLibrary, lang)}</span>
                <span className="font-bold text-[#14213D] dark:text-white">
                  {TOTAL_VECTOR_LIBRARY_COUNT} {tr(s1.structuresSuffix, lang)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================ STEP 2: LOGO GENERATOR GALLERY ============================ */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#16B8A6]">
                {tr(s2.kicker, lang)}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#14213D] dark:text-white tracking-tight mt-1">
                {tr(s2.heading, lang)}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {tr(s2.sub, lang)} {TOTAL_VECTOR_LIBRARY_COUNT} {tr(s2.vectorStructures, lang)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {compareIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowCompareModal(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4B942] hover:bg-[#E2A932] text-[#14213D] text-xs font-extrabold shadow-sm cursor-pointer"
                >
                  <Columns className="w-4 h-4" />
                  {tr(s2.compareBtn, lang)} ({compareIds.length}/3)
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowExpandedLibrary((v) => !v)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  showExpandedLibrary
                    ? 'border-[#16B8A6] bg-[#16B8A6]/15 text-[#0F766E] dark:text-[#16B8A6]'
                    : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Shuffle className="w-4 h-4" />
                {showExpandedLibrary
                  ? `${tr(s2.showingExpanded, lang)} (${galleryConcepts.length})`
                  : `${tr(s2.expandLibrary, lang)} (${TOTAL_VECTOR_LIBRARY_COUNT})`}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setMethod('lettermark');
                setCatFilter('all');
              }}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                method === 'lettermark'
                  ? 'border-[#16B8A6] bg-[#16B8A6]/10 ring-1 ring-[#16B8A6]'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] hover:border-slate-400'
              }`}
            >
              <div className="text-xs font-bold uppercase tracking-wider text-[#16B8A6]">{tr(s2.methodA, lang)}</div>
              <div className="text-base font-extrabold text-[#14213D] dark:text-white mt-0.5">
                {tr(s2.methodATitle, lang)}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {tr(s2.methodADesc1, lang)}{' '}
                <strong className="font-mono text-[#14213D] dark:text-white">{initials}</strong>{' '}
                {tr(s2.methodADesc2, lang)}
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setMethod('symbol');
                setCatFilter('all');
              }}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                method === 'symbol'
                  ? 'border-[#16B8A6] bg-[#16B8A6]/10 ring-1 ring-[#16B8A6]'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] hover:border-slate-400'
              }`}
            >
              <div className="text-xs font-bold uppercase tracking-wider text-[#16B8A6]">{tr(s2.methodB, lang)}</div>
              <div className="text-base font-extrabold text-[#14213D] dark:text-white mt-0.5">
                {tr(s2.methodBTitle, lang)}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {tr(s2.methodBDesc, lang)}
              </div>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {LIBRARY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCatFilter(cat.id)}
                className={`whitespace-nowrap px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  catFilter === cat.id
                    ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {tr(LIBRARY_CAT_I18N[cat.id], lang)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
            {galleryConcepts.map((c) => {
              const isSelected = c.id === selectedConceptId;
              const isCompared = compareIds.includes(c.id);
              return (
                <div
                  key={c.id}
                  className={`group rounded-2xl border overflow-hidden bg-white dark:bg-[#0D131C] transition-all flex flex-col ${
                    isSelected
                      ? 'border-[#16B8A6] ring-2 ring-[#16B8A6]/40 shadow-md'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedConceptId(c.id)}
                    className="relative w-full aspect-square bg-white lb-keep-light p-4 flex items-center justify-center cursor-pointer"
                  >
                    <LogoPreviewBox
                      brand={brand}
                      concept={c}
                      palette={palette}
                      custom={custom}
                      iconOnly
                      variation="full-color"
                      className="w-full h-full"
                    />
                    {isSelected && (
                      <span className="absolute top-2.5 left-2.5 w-6 h-6 rounded-full bg-[#16B8A6] text-white flex items-center justify-center shadow">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEnlargedConcept(c);
                      }}
                      className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-slate-900/70 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
                      aria-label={`${tr(s2.enlargeAria, lang)} ${c.name}`}
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </button>

                  <div className="px-3 py-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#14213D] dark:text-white truncate">{c.name}</div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {tr(LIBRARY_CAT_I18N[c.category], lang)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggleCompare(c.id)}
                      className={`px-2 py-1 rounded-md text-[10px] font-bold transition-colors shrink-0 cursor-pointer ${
                        isCompared
                          ? 'bg-[#F4B942] text-[#14213D]'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      {isCompared ? tr(s2.added, lang) : tr(s2.compareShort, lang)}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              {tr(s2.back, lang)}
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="px-6 py-2.5 rounded-xl bg-[#16B8A6] hover:bg-[#0FA08E] text-white text-sm font-bold shadow-md cursor-pointer"
            >
              {tr(s2.next, lang)}
            </button>
          </div>
        </div>
      )}

      {/* ============================ STEP 3: CUSTOMIZE LOGO & TYPOGRAPHY ============================ */}
      {step === 3 && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-7 space-y-4">
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={historyIdx <= 0}
                    onClick={handleUndo}
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-35 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                    title={tr(s3.undo, lang)}
                  >
                    <Undo2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={historyIdx >= history.length - 1}
                    onClick={handleRedo}
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-35 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                    title={tr(s3.redo, lang)}
                  >
                    <Redo2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleRestoreOriginal}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> {tr(s3.restore, lang)}
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveVariation}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#16B8A6]/12 text-[#0F766E] dark:text-[#16B8A6] text-xs font-bold hover:bg-[#16B8A6]/20 cursor-pointer"
                  >
                    <BookmarkPlus className="w-3.5 h-3.5" /> {tr(s3.saveVariation, lang)}
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setCanvasBg('light')}
                    className={`p-2 rounded-lg text-xs cursor-pointer ${canvasBg === 'light' ? 'bg-slate-900 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}
                    title={tr(s3.lightCanvas, lang)}
                  >
                    <Sun className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCanvasBg('dark')}
                    className={`p-2 rounded-lg text-xs cursor-pointer ${canvasBg === 'dark' ? 'bg-slate-900 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}
                    title={tr(s3.darkCanvas, lang)}
                  >
                    <Moon className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCanvasBg('transparent')}
                    className={`px-2.5 py-2 rounded-lg text-[11px] font-bold cursor-pointer ${canvasBg === 'transparent' ? 'bg-slate-900 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}
                    title={tr(s3.alphaTitle, lang)}
                  >
                    {tr(s3.alphaCanvas, lang)}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowGrid((g) => !g)}
                    className={`p-2 rounded-lg text-xs cursor-pointer ${showGrid ? 'bg-[#16B8A6] text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}
                    title={tr(s3.gridTitle, lang)}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {savedToast && (
                <div className="text-xs font-bold text-[#16B8A6] bg-[#16B8A6]/10 px-3 py-1.5 rounded-lg">
                  {savedToast}
                </div>
              )}

              <div
                className={`rounded-2xl border overflow-hidden ${
                  canvasBg === 'dark'
                    ? 'bg-[#0B1426] border-slate-700'
                    : canvasBg === 'light'
                    ? 'bg-white lb-keep-light border-slate-200'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <LogoPreviewBox
                  brand={brand}
                  concept={selectedConcept}
                  palette={palette}
                  custom={custom}
                  variation={canvasBg === 'dark' ? 'white' : 'full-color'}
                  checkerboard={canvasBg === 'transparent'}
                  showGrid={showGrid}
                  className="h-72 sm:h-96 p-8"
                />
              </div>

              <div>
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  {tr(s3.layoutHeading, lang)}
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {([
                    { id: 'horizontal', label: tr(s3.layoutHorizontal, lang) },
                    { id: 'vertical', label: tr(s3.layoutVertical, lang) },
                    { id: 'integrated', label: tr(s3.layoutIntegrated, lang) },
                  ] as Array<{ id: LogoLayout; label: string }>).map((lay) => (
                    <button
                      key={lay.id}
                      type="button"
                      onClick={() => pushCustom({ ...custom, layout: lay.id })}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        custom.layout === lay.id
                          ? 'border-[#16B8A6] bg-[#16B8A6]/12 text-[#0F766E] dark:text-[#16B8A6]'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {lay.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {savedVariations.length > 0 && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] p-4 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {tr(s3.savedVariations, lang)} ({savedVariations.length})
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {savedVariations.map((v) => (
                    <div
                      key={v.id}
                      className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs shrink-0"
                    >
                      <button
                        type="button"
                        onClick={() => handleLoadVariation(v)}
                        className="font-bold text-[#14213D] dark:text-white hover:text-[#16B8A6] cursor-pointer"
                      >
                        {v.label}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSavedVariations((prev) => prev.filter((x) => x.id !== v.id))}
                        className="text-slate-400 hover:text-rose-500 cursor-pointer"
                        title={tr(s3.deleteVariation, lang)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Type className="w-4 h-4 text-[#16B8A6]" />
                <h3 className="text-sm font-extrabold text-[#14213D] dark:text-white">
                  {tr(s3.typeSystemHeading, lang)}
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {(
                  [
                    { key: 'primaryFont', label: tr(s3.primaryFont, lang) },
                    { key: 'secondaryFont', label: tr(s3.secondaryFont, lang) },
                    { key: 'headingFont', label: tr(s3.headingFont, lang) },
                    { key: 'bodyFont', label: tr(s3.bodyFont, lang) },
                  ] as Array<{ key: keyof TypographySystem; label: string }>
                ).map((item) => (
                  <label key={item.key} className="block">
                    <span className="font-bold text-slate-600 dark:text-slate-300 block mb-1">{item.label}</span>
                    <select
                      value={typography[item.key]}
                      onChange={(e) => {
                        const val = e.target.value;
                        setTypography((prev) => ({ ...prev, [item.key]: val }));
                        if (item.key === 'primaryFont') {
                          pushCustom({ ...custom, fontFamily: val });
                        }
                      }}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-slate-900 dark:text-white"
                    >
                      {BRAND_FONTS.map((f) => (
                        <option key={f.id} value={f.family}>
                          {f.label} ({f.category})
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Right Editing Sidebar */}
          <div className="xl:col-span-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] p-5 space-y-5 text-xs h-fit">
            <div className="font-extrabold text-sm text-[#14213D] dark:text-white flex items-center justify-between">
              <span>{tr(s3.customizeHeading, lang)}</span>
              <span className="text-[11px] font-semibold text-[#16B8A6]">{selectedConcept.name}</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="font-bold text-slate-600 dark:text-slate-300 block mb-1">{tr(s3.logoFont, lang)}</span>
                <select
                  value={custom.fontFamily}
                  onChange={(e) => {
                    pushCustom({ ...custom, fontFamily: e.target.value });
                    setTypography((prev) => ({ ...prev, primaryFont: e.target.value }));
                  }}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-slate-900 dark:text-white"
                >
                  {BRAND_FONTS.map((f) => (
                    <option key={f.id} value={f.family}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="font-bold text-slate-600 dark:text-slate-300 block mb-1">{tr(s3.weight, lang)}</span>
                <select
                  value={custom.fontWeight}
                  onChange={(e) => pushCustom({ ...custom, fontWeight: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-slate-900 dark:text-white"
                >
                  {[400, 500, 600, 700, 800, 900].map((w) => (
                    <option key={w} value={w}>{w}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {[
                { label: tr(s3.letterSize, lang), val: custom.letterSize, min: 0.65, max: 1.45, step: 0.05, disp: `${Math.round(custom.letterSize * 100)}%`, onChange: (n: number) => pushCustom({ ...custom, letterSize: n }) },
                { label: tr(s3.letterSpacing, lang), val: custom.letterSpacing, min: -2, max: 16, step: 0.5, disp: `${custom.letterSpacing}`, onChange: (n: number) => pushCustom({ ...custom, letterSpacing: n }) },
                { label: tr(s3.symbolSize, lang), val: custom.symbolSize, min: 0.65, max: 1.45, step: 0.05, disp: `${Math.round(custom.symbolSize * 100)}%`, onChange: (n: number) => pushCustom({ ...custom, symbolSize: n }) },
                { label: tr(s3.symbolGap, lang), val: custom.symbolTextGap, min: 8, max: 56, step: 2, disp: `${custom.symbolTextGap}px`, onChange: (n: number) => pushCustom({ ...custom, symbolTextGap: n }) },
                { label: tr(s3.overallScale, lang), val: custom.logoScale, min: 0.7, max: 1.3, step: 0.05, disp: `${Math.round(custom.logoScale * 100)}%`, onChange: (n: number) => pushCustom({ ...custom, logoScale: n }) },
                { label: tr(s3.shapeProp, lang), val: custom.shapeProportion, min: 0.8, max: 1.25, step: 0.05, disp: `${custom.shapeProportion.toFixed(2)}×`, onChange: (n: number) => pushCustom({ ...custom, shapeProportion: n }) },
                { label: tr(s3.strokeWeight, lang), val: custom.strokeScale, min: 0.5, max: 2, step: 0.1, disp: `${custom.strokeScale.toFixed(1)}×`, onChange: (n: number) => pushCustom({ ...custom, strokeScale: n }) },
                { label: tr(s3.rotation, lang), val: custom.rotation, min: -45, max: 45, step: 1, disp: `${custom.rotation}°`, onChange: (n: number) => pushCustom({ ...custom, rotation: n }) },
              ].map((sl) => (
                <label key={sl.label} className="block">
                  <span className="flex justify-between text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    <span>{sl.label}</span>
                    <span className="font-mono text-[#16B8A6]">{sl.disp}</span>
                  </span>
                  <input
                    type="range"
                    min={sl.min}
                    max={sl.max}
                    step={sl.step}
                    value={sl.val}
                    onChange={(e) => sl.onChange(Number(e.target.value))}
                    className="w-full accent-[#16B8A6]"
                  />
                </label>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="font-bold text-slate-600 dark:text-slate-300 block mb-1">{tr(s3.frameLabel, lang)}</span>
                <select
                  value={custom.geometricFrame}
                  onChange={(e) => pushCustom({ ...custom, geometricFrame: e.target.value as LogoCustomizations['geometricFrame'] })}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-slate-900 dark:text-white"
                >
                  <option value="none">{tr(s3.frameNone, lang)}</option>
                  <option value="circle">{tr(s3.frameCircle, lang)}</option>
                  <option value="ring">{tr(s3.frameRing, lang)}</option>
                  <option value="rounded-square">{tr(s3.frameRounded, lang)}</option>
                  <option value="hexagon">{tr(s3.frameHex, lang)}</option>
                  <option value="diamond">{tr(s3.frameDiamond, lang)}</option>
                  <option value="underline">{tr(s3.frameUnderline, lang)}</option>
                </select>
              </label>

              <label className="block">
                <span className="font-bold text-slate-600 dark:text-slate-300 block mb-1">{tr(s3.alignment, lang)}</span>
                <div className="grid grid-cols-3 gap-1">
                  {([
                    { id: 'left', label: tr(s3.alignLeft, lang) },
                    { id: 'center', label: tr(s3.alignCenter, lang) },
                    { id: 'right', label: tr(s3.alignRight, lang) },
                  ] as const).map((al) => (
                    <button
                      key={al.id}
                      type="button"
                      onClick={() => pushCustom({ ...custom, alignment: al.id })}
                      className={`py-2 rounded-lg font-bold border cursor-pointer ${
                        custom.alignment === al.id
                          ? 'border-[#16B8A6] bg-[#16B8A6]/12 text-[#16B8A6]'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {al.label}
                    </button>
                  ))}
                </div>
              </label>
            </div>

            <div className="flex items-center gap-4 pt-1">
              <label className="inline-flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={custom.showSlogan}
                  onChange={(e) => pushCustom({ ...custom, showSlogan: e.target.checked })}
                  className="accent-[#16B8A6] w-4 h-4"
                />
                {tr(s3.showSlogan, lang)}
              </label>
              <label className="inline-flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={custom.showDomain}
                  onChange={(e) => pushCustom({ ...custom, showDomain: e.target.checked })}
                  className="accent-[#16B8A6] w-4 h-4"
                />
                {tr(s3.showDomain, lang)}
              </label>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-3 space-y-2.5">
              <label className="flex items-center justify-between font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
                <span>{tr(s3.overrideColors, lang)}</span>
                <input
                  type="checkbox"
                  checked={custom.useCustomColors}
                  onChange={(e) => pushCustom({ ...custom, useCustomColors: e.target.checked })}
                  className="accent-[#16B8A6] w-4 h-4"
                />
              </label>
              {custom.useCustomColors && (
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {([
                    { label: tr(s3.colorSymbol, lang), key: 'customSymbolColor' },
                    { label: tr(s3.colorText, lang), key: 'customTextColor' },
                    { label: tr(s3.colorAccent, lang), key: 'customAccentColor' },
                  ] as const).map((item) => (
                    <label key={item.key} className="block text-center">
                      <input
                        type="color"
                        value={custom[item.key]}
                        onChange={(e) => pushCustom({ ...custom, [item.key]: e.target.value })}
                        className="w-full h-8 rounded-lg border border-slate-300 cursor-pointer"
                      />
                      <span className="text-[10px] font-bold text-slate-500 block mt-0.5">{item.label}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200">
                <Layers className="w-4 h-4 text-[#16B8A6]" />
                {tr(s3.layersHeading, lang)}
              </div>
              <div className="flex flex-wrap gap-2">
                {(['shape', 'accent', 'symbol', 'text', 'slogan'] as const).map((layer) => {
                  const visible = custom.layers[layer];
                  return (
                    <button
                      key={layer}
                      type="button"
                      onClick={() =>
                        pushCustom({
                          ...custom,
                          layers: { ...custom.layers, [layer]: !visible },
                        })
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold capitalize border transition-colors cursor-pointer ${
                        visible
                          ? 'border-[#16B8A6]/40 bg-[#16B8A6]/10 text-[#0F766E] dark:text-[#16B8A6]'
                          : 'border-slate-200 dark:border-slate-700 text-slate-400 line-through'
                      }`}
                    >
                      {visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      {tr(s3.layerNames[layer], lang)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {tr(s3.back, lang)}
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="px-5 py-2.5 rounded-xl bg-[#16B8A6] hover:bg-[#0FA08E] text-white font-bold shadow-md cursor-pointer"
              >
                {tr(s3.next, lang)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================ STEP 4: 30 COLOR PALETTES (60/30/10) ============================ */}
      {step === 4 && (
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#16B8A6]">
                {tr(s4.kicker, lang)}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#14213D] dark:text-white tracking-tight mt-1">
                {tr(s4.heading, lang)}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {tr(s4.sub, lang)}
              </p>
            </div>

            <button
              type="button"
              onClick={handleGenerateRandomPalette}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#16B8A6]/40 bg-[#16B8A6]/10 hover:bg-[#16B8A6]/20 text-[#0F766E] dark:text-[#16B8A6] text-xs font-bold shrink-0 cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              {tr(s4.generateAlt, lang)}
            </button>
          </div>

          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Palette className="w-5 h-5 text-[#16B8A6]" />
                <span className="font-extrabold text-[#14213D] dark:text-white">
                  {tr(s4.activePalette, lang)}: {palette.name}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => handleSwapColors('ps')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" /> {tr(s4.swap6030, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => handleSwapColors('sa')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" /> {tr(s4.swap3010, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => handleSwapColors('pa')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" /> {tr(s4.swap6010, lang)}
                </button>
              </div>
            </div>

            <div className="h-6 rounded-xl overflow-hidden flex border border-slate-200 dark:border-slate-700">
              <div style={{ width: '60%', backgroundColor: palette.primary.hex }} />
              <div style={{ width: '30%', backgroundColor: palette.secondary.hex }} />
              <div style={{ width: '10%', backgroundColor: palette.accent.hex }} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {([
                { key: 'primary', role: tr(s4.primaryRole, lang) },
                { key: 'secondary', role: tr(s4.secondaryRole, lang) },
                { key: 'accent', role: tr(s4.accentRole, lang) },
              ] as const).map((slot) => (
                <div key={slot.key} className="flex items-center gap-3 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50">
                  <input
                    type="color"
                    value={palette[slot.key].hex}
                    onChange={(e) => {
                      const hex = e.target.value.toUpperCase();
                      setPalette((prev) => ({
                        ...prev,
                        [slot.key]: { ...prev[slot.key], hex },
                      }));
                      setCustom((prev) => ({ ...prev, useCustomColors: false }));
                    }}
                    className="w-12 h-12 rounded-xl border border-slate-300 cursor-pointer shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{slot.role}</div>
                    <div className="text-xs font-bold text-[#14213D] dark:text-white truncate">{palette[slot.key].name}</div>
                    <input
                      type="text"
                      value={palette[slot.key].hex}
                      onChange={(e) => {
                        const v = e.target.value;
                        if (/^#[0-9A-Fa-f]{0,6}$/.test(v)) {
                          setPalette((prev) => ({
                            ...prev,
                            [slot.key]: { ...prev[slot.key], hex: v.toUpperCase() },
                          }));
                        }
                      }}
                      className="mt-1 w-24 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-0.5 text-[11px] font-mono text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PALETTE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setPaletteCatFilter(cat.id)}
                className={`whitespace-nowrap px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  paletteCatFilter === cat.id
                    ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.id === 'all'
                  ? `${tr(PALETTE_CAT_I18N.all, lang).replace(/\s*\(\d+\)/, '')} (${COLOR_PALETTES_30.length})`
                  : tr(PALETTE_CAT_I18N[cat.id], lang)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPalettes.map((pal) => {
              const active = pal.id === palette.id;
              return (
                <button
                  key={pal.id}
                  type="button"
                  onClick={() => {
                    setPalette(pal);
                    setCustom((prev) => ({ ...prev, useCustomColors: false }));
                  }}
                  className={`text-left rounded-2xl border overflow-hidden bg-white dark:bg-[#0D131C] transition-all cursor-pointer ${
                    active
                      ? 'border-[#16B8A6] ring-2 ring-[#16B8A6]/40 shadow-md'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                  }`}
                >
                  <div className="bg-white lb-keep-light p-3 border-b border-slate-100 dark:border-slate-800">
                    <LogoPreviewBox
                      brand={brand}
                      concept={selectedConcept}
                      palette={pal}
                      custom={{ ...custom, useCustomColors: false }}
                      layoutOverride="horizontal"
                      variation="full-color"
                      className="h-20"
                    />
                  </div>
                  <div className="h-3 flex">
                    <div style={{ width: '60%', backgroundColor: pal.primary.hex }} />
                    <div style={{ width: '30%', backgroundColor: pal.secondary.hex }} />
                    <div style={{ width: '10%', backgroundColor: pal.accent.hex }} />
                  </div>
                  <div className="p-3.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold text-[#14213D] dark:text-white">{pal.name}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {tr(PALETTE_CAT_I18N[pal.category], lang)}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 text-[10px]">
                      {[
                        { pct: '60%', c: pal.primary },
                        { pct: '30%', c: pal.secondary },
                        { pct: '10%', c: pal.accent },
                      ].map((sw) => (
                        <div key={sw.pct} className="min-w-0">
                          <div className="h-5 rounded-md border border-slate-200 dark:border-slate-700" style={{ backgroundColor: sw.c.hex }} />
                          <div className="font-mono font-bold text-slate-700 dark:text-slate-300 mt-1 truncate">{sw.c.hex}</div>
                          <div className="text-slate-400 truncate">{sw.c.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {tr(s4.back, lang)}
            </button>
            <button
              type="button"
              onClick={() => setStep(5)}
              className="px-6 py-2.5 rounded-xl bg-[#16B8A6] hover:bg-[#0FA08E] text-white text-sm font-bold shadow-md cursor-pointer"
            >
              {tr(s4.next, lang)}
            </button>
          </div>
        </div>
      )}

      {/* ============================ STEP 5: 16 REALISTIC MOCKUPS ============================ */}
      {step === 5 && (
        <StepMockups
          lang={lang}
          templates={allMockups}
          brand={brand}
          concept={selectedConcept}
          palette={palette}
          custom={custom}
          typography={typography}
          adjustments={mockupAdjustments}
          selectedForZip={selectedForZip}
          onUpdateAdjustment={(id, next) =>
            setMockupAdjustments((prev) => ({ ...prev, [id]: next }))
          }
          onToggleZipMockup={(id) =>
            setSelectedForZip((prev) =>
              prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
            )
          }
          onAddCustomMockup={handleAddCustomMockup}
          onRemoveCustomMockup={handleRemoveCustomMockup}
          onBack={() => setStep(4)}
          onNext={() => setStep(6)}
        />
      )}

      {/* ============================ STEP 6: COMPLETE BRAND IDENTITY & EXPORT ============================ */}
      {step === 6 && (
        <StepIdentityExport
          lang={lang}
          brand={brand}
          concept={selectedConcept}
          palette={palette}
          custom={custom}
          typography={typography}
          templates={allMockups}
          selectedForZip={selectedForZip}
          adjustments={mockupAdjustments}
          onBack={() => setStep(5)}
        />
      )}

      {/* Enlarged Concept Preview Modal */}
      {enlargedConcept && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          onClick={() => setEnlargedConcept(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-slate-700 bg-white dark:bg-[#0D131C] overflow-hidden shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-extrabold text-[#14213D] dark:text-white">{enlargedConcept.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{enlargedConcept.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setEnlargedConcept(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200 bg-white lb-keep-light p-5">
                <LogoPreviewBox
                  brand={brand}
                  concept={enlargedConcept}
                  palette={palette}
                  custom={custom}
                  layoutOverride="vertical"
                  variation="full-color"
                  className="h-44"
                />
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#0B1426] p-5">
                <LogoPreviewBox
                  brand={brand}
                  concept={enlargedConcept}
                  palette={palette}
                  custom={custom}
                  layoutOverride="vertical"
                  variation="white"
                  className="h-44"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => handleToggleCompare(enlargedConcept.id)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {compareIds.includes(enlargedConcept.id) ? tr(s2.removeCompare, lang) : tr(s2.addCompare, lang)}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedConceptId(enlargedConcept.id);
                  setEnlargedConcept(null);
                  setStep(3);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#16B8A6] text-white text-xs font-bold hover:bg-[#0FA08E] cursor-pointer"
              >
                {tr(s2.selectCustomize, lang)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-side Logo Comparison Modal */}
      {showCompareModal && (
        <LogoComparisonModal
          lang={lang}
          concepts={compareConcepts}
          selectedConceptId={selectedConceptId}
          brand={brand}
          palette={palette}
          custom={custom}
          onSelect={(c) => setSelectedConceptId(c.id)}
          onRemove={(id) => {
            const next = compareIds.filter((x) => x !== id);
            setCompareIds(next);
            if (next.length === 0) setShowCompareModal(false);
          }}
          onClose={() => setShowCompareModal(false)}
        />
      )}
    </div>
  );
};

export default LogoStudioApp;
