import React, { useMemo, useRef, useState } from 'react';
import {
  CheckSquare,
  Download,
  Maximize2,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Square,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import { MOCKUP_CATEGORIES } from './data/brandLibrary';
import { MOCKUP_CAT_I18N, MOCKUP_INFO_I18N, STUDIO_COPY, tr } from './i18n';
import { exportMockupToPngBlob, MockupPreview } from './mockups/MockupRenderer';
import { safeFileSlug, triggerBlobDownload } from './exportEngine';
import type {
  BrandInfo,
  ColorPalette3,
  LogoConceptMeta,
  LogoCustomizations,
  LogoVariationMode,
  MockupAdjustment,
  MockupCategory,
  MockupTemplateConfig,
  TypographySystem,
} from './types';

interface StepMockupsProps {
  lang: Lang;
  templates: MockupTemplateConfig[];
  brand: BrandInfo;
  concept: LogoConceptMeta;
  palette: ColorPalette3;
  custom: LogoCustomizations;
  typography: TypographySystem;
  adjustments: Record<string, MockupAdjustment>;
  selectedForZip: string[];
  onUpdateAdjustment: (id: string, next: MockupAdjustment) => void;
  onToggleZipMockup: (id: string) => void;
  onAddCustomMockup: (template: MockupTemplateConfig) => void;
  onRemoveCustomMockup: (id: string) => void;
  onBack: () => void;
  onNext: () => void;
}

const DEFAULT_ADJ: MockupAdjustment = {
  logoScale: 1,
  offsetX: 0,
  offsetY: 0,
  forceMode: 'auto',
};

export const StepMockups: React.FC<StepMockupsProps> = ({
  lang,
  templates,
  brand,
  concept,
  palette,
  custom,
  typography,
  adjustments,
  selectedForZip,
  onUpdateAdjustment,
  onToggleZipMockup,
  onAddCustomMockup,
  onRemoveCustomMockup,
  onBack,
  onNext,
}) => {
  const m = STUDIO_COPY.mockups;
  const [categoryFilter, setCategoryFilter] = useState<MockupCategory | 'all'>('all');
  const [activePreview, setActivePreview] = useState<MockupTemplateConfig | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadName, setUploadName] = useState('');
  const [uploadCategory, setUploadCategory] = useState<MockupCategory>('business-cards');
  const [uploadDataUrl, setUploadDataUrl] = useState('');
  const [zoneX, setZoneX] = useState(50);
  const [zoneY, setZoneY] = useState(50);
  const [zoneW, setZoneW] = useState(32);
  const [zoneH, setZoneH] = useState(26);
  const [zoneRot, setZoneRot] = useState(0);
  const [zoneOpacity, setZoneOpacity] = useState(1);
  const [zoneMode, setZoneMode] = useState<LogoVariationMode>('full-color');

  const getTplName = (tpl: MockupTemplateConfig) =>
    MOCKUP_INFO_I18N[tpl.id] ? tr(MOCKUP_INFO_I18N[tpl.id].name, lang) : tpl.name;
  const getTplDesc = (tpl: MockupTemplateConfig) =>
    MOCKUP_INFO_I18N[tpl.id] ? tr(MOCKUP_INFO_I18N[tpl.id].desc, lang) : tpl.description;

  const filtered = useMemo(() => {
    if (categoryFilter === 'all') return templates;
    return templates.filter((t) => t.category === categoryFilter);
  }, [templates, categoryFilter]);

  const handleDownloadOne = async (tpl: MockupTemplateConfig) => {
    try {
      setDownloadingId(tpl.id);
      const blob = await exportMockupToPngBlob({
        template: tpl,
        brand,
        concept,
        palette,
        custom,
        typography,
        adjustment: adjustments[tpl.id],
      });
      triggerBlobDownload(blob, `${safeFileSlug(brand.name)}-${safeFileSlug(tpl.name)}.png`);
    } finally {
      setDownloadingId(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadDataUrl(reader.result);
        if (!uploadName.trim()) {
          setUploadName(file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '));
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveCustomTemplate = () => {
    if (!uploadDataUrl || !uploadName.trim()) return;
    const tpl: MockupTemplateConfig = {
      id: `custom-${Date.now()}`,
      name: uploadName.trim(),
      category: uploadCategory,
      description: tr(m.customDesc, lang),
      isCustom: true,
      customImageUrl: uploadDataUrl,
      customLogoZone: {
        x: zoneX,
        y: zoneY,
        width: zoneW,
        height: zoneH,
        rotation: zoneRot,
        opacity: zoneOpacity,
        logoMode: zoneMode,
      },
      previewAspect: '4/3',
      exportWidth: 1600,
      exportHeight: 1200,
    };
    onAddCustomMockup(tpl);
    setShowUploadModal(false);
    setUploadName('');
    setUploadDataUrl('');
    setZoneX(50);
    setZoneY(50);
    setZoneW(32);
    setZoneH(26);
    setZoneRot(0);
    setZoneOpacity(1);
    setZoneMode('full-color');
  };

  const previewAdj = activePreview ? adjustments[activePreview.id] ?? DEFAULT_ADJ : DEFAULT_ADJ;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#16B8A6]">
            {tr(m.kicker, lang)}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#14213D] dark:text-white tracking-tight mt-1">
            {tr(m.heading, lang)}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
            {tr(m.sub, lang)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowUploadModal(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#16B8A6]/40 bg-[#16B8A6]/10 hover:bg-[#16B8A6]/20 text-[#0F766E] dark:text-[#16B8A6] px-4 py-2.5 text-sm font-bold transition-colors shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {tr(m.uploadBtn, lang)}
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {MOCKUP_CATEGORIES.map((cat) => {
          const active = categoryFilter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`whitespace-nowrap px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.id === 'all' ? `${tr(m.allMockups, lang)} (${templates.length})` : tr(MOCKUP_CAT_I18N[cat.id], lang)}
            </button>
          );
        })}
      </div>

      {/* Mockup Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((tpl) => {
          const adj = adjustments[tpl.id] ?? DEFAULT_ADJ;
          const isEditing = editingId === tpl.id;
          const inZip = selectedForZip.includes(tpl.id);
          const name = getTplName(tpl);
          const desc = getTplDesc(tpl);

          return (
            <div
              key={tpl.id}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col"
            >
              <div className="relative">
                <MockupPreview
                  template={tpl}
                  brand={brand}
                  concept={concept}
                  palette={palette}
                  custom={custom}
                  typography={typography}
                  adjustment={adj}
                />
                <button
                  type="button"
                  onClick={() => setActivePreview(tpl)}
                  className="absolute top-3 right-3 p-2 rounded-lg bg-slate-900/70 hover:bg-slate-900 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
                  aria-label={name}
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleZipMockup(tpl.id)}
                  className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold backdrop-blur-sm transition-colors cursor-pointer ${
                    inZip
                      ? 'bg-[#16B8A6] text-white'
                      : 'bg-white/85 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:bg-white'
                  }`}
                >
                  {inZip ? <CheckSquare className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5" />}
                  {inZip ? tr(m.inZip, lang) : tr(m.addToZip, lang)}
                </button>
              </div>

              <div className="p-4 flex flex-col gap-3 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-sm text-[#14213D] dark:text-white leading-snug">
                      {name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                      {desc}
                    </p>
                  </div>
                  {tpl.isCustom && (
                    <button
                      type="button"
                      onClick={() => onRemoveCustomMockup(tpl.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 cursor-pointer shrink-0"
                      title={tr(m.deleteTpl, lang)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {isEditing && (
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-3 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-700 dark:text-slate-200">{tr(m.adjustHeading, lang)}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateAdjustment(tpl.id, DEFAULT_ADJ)}
                        className="inline-flex items-center gap-1 text-[11px] text-[#16B8A6] font-semibold hover:underline cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" /> {tr(m.reset, lang)}
                      </button>
                    </div>
                    <label className="block">
                      <span className="flex justify-between text-slate-500 dark:text-slate-400 mb-1">
                        <span>{tr(m.size, lang)}</span>
                        <span className="font-mono">{Math.round(adj.logoScale * 100)}%</span>
                      </span>
                      <input
                        type="range"
                        min={0.5}
                        max={1.6}
                        step={0.05}
                        value={adj.logoScale}
                        onChange={(e) => onUpdateAdjustment(tpl.id, { ...adj, logoScale: Number(e.target.value) })}
                        className="w-full accent-[#16B8A6]"
                      />
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <label className="block">
                        <span className="flex justify-between text-slate-500 dark:text-slate-400 mb-1">
                          <span>{tr(m.offsetX, lang)}</span>
                          <span className="font-mono">{adj.offsetX}%</span>
                        </span>
                        <input
                          type="range"
                          min={-30}
                          max={30}
                          step={2}
                          value={adj.offsetX}
                          onChange={(e) => onUpdateAdjustment(tpl.id, { ...adj, offsetX: Number(e.target.value) })}
                          className="w-full accent-[#16B8A6]"
                        />
                      </label>
                      <label className="block">
                        <span className="flex justify-between text-slate-500 dark:text-slate-400 mb-1">
                          <span>{tr(m.offsetY, lang)}</span>
                          <span className="font-mono">{adj.offsetY}%</span>
                        </span>
                        <input
                          type="range"
                          min={-30}
                          max={30}
                          step={2}
                          value={adj.offsetY}
                          onChange={(e) => onUpdateAdjustment(tpl.id, { ...adj, offsetY: Number(e.target.value) })}
                          className="w-full accent-[#16B8A6]"
                        />
                      </label>
                    </div>
                    <label className="block">
                      <span className="text-slate-500 dark:text-slate-400 block mb-1">{tr(m.colorMode, lang)}</span>
                      <select
                        value={adj.forceMode ?? 'auto'}
                        onChange={(e) =>
                          onUpdateAdjustment(tpl.id, {
                            ...adj,
                            forceMode: e.target.value as MockupAdjustment['forceMode'],
                          })
                        }
                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100"
                      >
                        <option value="auto">{tr(m.modeAuto, lang)}</option>
                        <option value="full-color">{tr(m.modeFull, lang)}</option>
                        <option value="white">{tr(m.modeWhite, lang)}</option>
                        <option value="black">{tr(m.modeBlack, lang)}</option>
                        <option value="monochrome">{tr(m.modeMono, lang)}</option>
                      </select>
                    </label>
                  </div>
                )}

                <div className="mt-auto pt-1 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingId(isEditing ? null : tpl.id)}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      isEditing
                        ? 'border-[#16B8A6] text-[#16B8A6] bg-[#16B8A6]/10'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    {tr(m.adjust, lang)}
                  </button>
                  <button
                    type="button"
                    disabled={downloadingId === tpl.id}
                    onClick={() => handleDownloadOne(tpl)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-[#14213D] dark:bg-[#16B8A6] text-white hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {downloadingId === tpl.id ? tr(m.exporting, lang) : tr(m.downloadPng, lang)}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          {tr(m.back, lang)}
        </button>
        <button
          type="button"
          onClick={onNext}
          className="px-6 py-2.5 rounded-xl bg-[#16B8A6] hover:bg-[#0FA08E] text-white text-sm font-bold shadow-md transition-colors cursor-pointer"
        >
          {tr(m.next, lang)}
        </button>
      </div>

      {/* Full-size Preview Modal */}
      {activePreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
          onClick={() => setActivePreview(null)}
        >
          <div
            className="w-full max-w-4xl rounded-2xl border border-slate-700 bg-white dark:bg-[#0D131C] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="font-bold text-[#14213D] dark:text-white">{getTplName(activePreview)}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {tr(m.exportRes, lang)}: {activePreview.exportWidth} × {activePreview.exportHeight} px (HD PNG)
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActivePreview(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-100 dark:bg-slate-950 p-4">
              <MockupPreview
                template={activePreview}
                brand={brand}
                concept={concept}
                palette={palette}
                custom={custom}
                typography={typography}
                adjustment={previewAdj}
                className="rounded-xl shadow-lg"
              />
            </div>
            <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => onToggleZipMockup(activePreview.id)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {selectedForZip.includes(activePreview.id) ? (
                  <CheckSquare className="w-4 h-4 text-[#16B8A6]" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400" />
                )}
                {tr(m.includeZipLabel, lang)}
              </button>
              <button
                type="button"
                onClick={() => handleDownloadOne(activePreview)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16B8A6] text-white text-sm font-bold hover:bg-[#0FA08E] cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {tr(m.downloadHdPng, lang)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Mockup Uploader Modal */}
      {showUploadModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          onClick={() => setShowUploadModal(false)}
        >
          <div
            className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D131C] shadow-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-xl font-extrabold text-[#14213D] dark:text-white">
                  {tr(m.uploadTitle, lang)}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {tr(m.uploadSub, lang)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
              <div className="space-y-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleFileChange}
                  className="hidden"
                />
                {uploadDataUrl ? (
                  <MockupPreview
                    template={{
                      id: 'preview-custom',
                      name: uploadName || 'Custom Mockup',
                      category: uploadCategory,
                      description: '',
                      isCustom: true,
                      customImageUrl: uploadDataUrl,
                      customLogoZone: {
                        x: zoneX,
                        y: zoneY,
                        width: zoneW,
                        height: zoneH,
                        rotation: zoneRot,
                        opacity: zoneOpacity,
                        logoMode: zoneMode,
                      },
                      previewAspect: '4/3',
                      exportWidth: 1600,
                      exportHeight: 1200,
                    }}
                    brand={brand}
                    concept={concept}
                    palette={palette}
                    custom={custom}
                    typography={typography}
                    className="rounded-xl border border-slate-200 dark:border-slate-700"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full aspect-[4/3] rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-[#16B8A6] flex flex-col items-center justify-center gap-2 text-slate-500 dark:text-slate-400 hover:text-[#16B8A6] transition-colors cursor-pointer"
                  >
                    <Upload className="w-8 h-8" />
                    <span className="text-sm font-bold">{tr(m.chooseImg, lang)}</span>
                    <span className="text-xs">PNG, JPG, WebP</span>
                  </button>
                )}
                {uploadDataUrl && (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-xs font-bold text-[#16B8A6] hover:underline cursor-pointer"
                  >
                    {tr(m.replaceImg, lang)}
                  </button>
                )}
              </div>

              <div className="space-y-3 text-xs">
                <label className="block">
                  <span className="font-bold text-slate-700 dark:text-slate-200 block mb-1">{tr(m.templateName, lang)}</span>
                  <input
                    type="text"
                    value={uploadName}
                    onChange={(e) => setUploadName(e.target.value)}
                    placeholder={tr(m.templateNamePh, lang)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </label>

                <label className="block">
                  <span className="font-bold text-slate-700 dark:text-slate-200 block mb-1">{tr(m.category, lang)}</span>
                  <select
                    value={uploadCategory}
                    onChange={(e) => setUploadCategory(e.target.value as MockupCategory)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                  >
                    {MOCKUP_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.id}>
                        {tr(MOCKUP_CAT_I18N[c.id as MockupCategory], lang)}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <label className="block">
                    <span className="flex justify-between text-slate-500 mb-1">
                      <span>{tr(m.zoneX, lang)}</span><span className="font-mono">{zoneX}%</span>
                    </span>
                    <input type="range" min={10} max={90} value={zoneX} onChange={(e) => setZoneX(Number(e.target.value))} className="w-full accent-[#16B8A6]" />
                  </label>
                  <label className="block">
                    <span className="flex justify-between text-slate-500 mb-1">
                      <span>{tr(m.zoneY, lang)}</span><span className="font-mono">{zoneY}%</span>
                    </span>
                    <input type="range" min={10} max={90} value={zoneY} onChange={(e) => setZoneY(Number(e.target.value))} className="w-full accent-[#16B8A6]" />
                  </label>
                  <label className="block">
                    <span className="flex justify-between text-slate-500 mb-1">
                      <span>{tr(m.width, lang)}</span><span className="font-mono">{zoneW}%</span>
                    </span>
                    <input type="range" min={8} max={85} value={zoneW} onChange={(e) => setZoneW(Number(e.target.value))} className="w-full accent-[#16B8A6]" />
                  </label>
                  <label className="block">
                    <span className="flex justify-between text-slate-500 mb-1">
                      <span>{tr(m.height, lang)}</span><span className="font-mono">{zoneH}%</span>
                    </span>
                    <input type="range" min={8} max={85} value={zoneH} onChange={(e) => setZoneH(Number(e.target.value))} className="w-full accent-[#16B8A6]" />
                  </label>
                  <label className="block">
                    <span className="flex justify-between text-slate-500 mb-1">
                      <span>{tr(m.rotation, lang)}</span><span className="font-mono">{zoneRot}°</span>
                    </span>
                    <input type="range" min={-45} max={45} value={zoneRot} onChange={(e) => setZoneRot(Number(e.target.value))} className="w-full accent-[#16B8A6]" />
                  </label>
                  <label className="block">
                    <span className="flex justify-between text-slate-500 mb-1">
                      <span>{tr(m.opacity, lang)}</span><span className="font-mono">{Math.round(zoneOpacity * 100)}%</span>
                    </span>
                    <input type="range" min={0.2} max={1} step={0.05} value={zoneOpacity} onChange={(e) => setZoneOpacity(Number(e.target.value))} className="w-full accent-[#16B8A6]" />
                  </label>
                </div>

                <label className="block">
                  <span className="font-bold text-slate-700 dark:text-slate-200 block mb-1">{tr(m.defaultVar, lang)}</span>
                  <select
                    value={zoneMode}
                    onChange={(e) => setZoneMode(e.target.value as LogoVariationMode)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                  >
                    <option value="full-color">{tr(m.modeFull, lang)}</option>
                    <option value="white">{tr(m.whiteDarkOpt, lang)}</option>
                    <option value="black">{tr(m.blackLightOpt, lang)}</option>
                    <option value="monochrome">{tr(m.modeMono, lang)}</option>
                  </select>
                </label>

                <button
                  type="button"
                  disabled={!uploadDataUrl || !uploadName.trim()}
                  onClick={handleSaveCustomTemplate}
                  className="w-full mt-2 py-2.5 px-4 rounded-xl bg-[#16B8A6] text-white text-sm font-bold hover:bg-[#0FA08E] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  {tr(m.saveTpl, lang)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
