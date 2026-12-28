import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileArchive,
  FileImage,
  FileText,
  Palette,
  Share2,
  ShieldCheck,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import { SOCIAL_ASSET_SPECS } from './data/brandLibrary';
import { MOCKUP_INFO_I18N, SOCIAL_LABEL_I18N, STUDIO_COPY, tr } from './i18n';
import { LogoPreviewBox } from './LogoPreviewBox';
import {
  generateBrandGuidelinesPdf,
  generateColorPalettePdf,
  generateCompleteBrandZip,
  renderSocialAssetCanvas,
  renderSvgToPngBlob,
  resolveExportBg,
  resolveExportDimensions,
  safeFileSlug,
  triggerBlobDownload,
} from './exportEngine';
import { buildLogoSvgString, hexToRgbString, validateLogoSvg } from './svgBuilder';
import { exportMockupToPngBlob } from './mockups/MockupRenderer';
import type {
  BrandInfo,
  ColorPalette3,
  ExportSettings,
  LogoConceptMeta,
  LogoCustomizations,
  LogoVariationMode,
  MockupAdjustment,
  MockupTemplateConfig,
  SocialAssetSpec,
  TypographySystem,
} from './types';

interface StepIdentityExportProps {
  lang: Lang;
  brand: BrandInfo;
  concept: LogoConceptMeta;
  palette: ColorPalette3;
  custom: LogoCustomizations;
  typography: TypographySystem;
  templates: MockupTemplateConfig[];
  selectedForZip: string[];
  adjustments: Record<string, MockupAdjustment>;
  onBack: () => void;
}

const DEFAULT_EXPORT: ExportSettings = {
  format: 'png',
  background: 'transparent',
  customBgHex: '#FFFFFF',
  resolution: 'high',
  customWidth: 1600,
  customHeight: 1600,
  aspect: 'horizontal',
  variation: 'full-color',
  outlineTextHint: false,
};

export const StepIdentityExport: React.FC<StepIdentityExportProps> = ({
  lang,
  brand,
  concept,
  palette,
  custom,
  typography,
  templates,
  selectedForZip,
  adjustments,
  onBack,
}) => {
  const t = STUDIO_COPY.exportStep;
  const s3 = STUDIO_COPY.step3;
  const s4 = STUDIO_COPY.step4;
  const [settings, setSettings] = useState<ExportSettings>(DEFAULT_EXPORT);
  const [busy, setBusy] = useState<string | null>(null);
  const [zipProgress, setZipProgress] = useState<{ pct: number; step: string } | null>(null);
  const [socialBusyId, setSocialBusyId] = useState<string | null>(null);

  const exportBg = resolveExportBg(settings);
  const exportDims = resolveExportDimensions(settings);

  const currentExportSvg = useMemo(
    () =>
      buildLogoSvgString({
        brand,
        concept,
        palette,
        custom,
        layoutOverride:
          settings.aspect === 'vertical'
            ? 'vertical'
            : settings.aspect === 'square'
            ? undefined
            : 'horizontal',
        iconOnly: settings.aspect === 'square' && custom.layout !== 'integrated',
        variation: settings.variation,
        background: exportBg,
      }),
    [brand, concept, palette, custom, settings.aspect, settings.variation, exportBg],
  );

  const validation = useMemo(
    () => validateLogoSvg(currentExportSvg, palette, brand, settings.background === 'transparent'),
    [currentExportSvg, palette, brand, settings.background],
  );

  const slug = safeFileSlug(brand.name);

  const handleDownloadLogo = async (fmt: 'png' | 'svg') => {
    try {
      setBusy(fmt);
      const layoutOverride = settings.aspect === 'vertical' ? 'vertical' : 'horizontal';
      const svg = buildLogoSvgString({
        brand,
        concept,
        palette,
        custom,
        layoutOverride,
        iconOnly: settings.aspect === 'square' && custom.layout !== 'integrated',
        variation: settings.variation,
        background: exportBg,
        width: exportDims.w,
        height: exportDims.h,
      });

      if (fmt === 'svg') {
        const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
        triggerBlobDownload(blob, `${slug}-${settings.variation}-${settings.aspect}.svg`);
      } else {
        const blob = await renderSvgToPngBlob(svg, exportDims.w, exportDims.h, exportBg);
        triggerBlobDownload(blob, `${slug}-${settings.variation}-${exportDims.w}x${exportDims.h}.png`);
      }
    } finally {
      setBusy(null);
    }
  };

  const handleDownloadGuidelinesPdf = async () => {
    try {
      setBusy('guidelines-pdf');
      const blob = await generateBrandGuidelinesPdf(brand, concept, palette, custom, typography);
      triggerBlobDownload(blob, `${slug}-brand-guidelines.pdf`);
    } finally {
      setBusy(null);
    }
  };

  const handleDownloadPalettePdf = async () => {
    try {
      setBusy('palette-pdf');
      const blob = await generateColorPalettePdf(brand, palette, typography);
      triggerBlobDownload(blob, `${slug}-color-palette.pdf`);
    } finally {
      setBusy(null);
    }
  };

  const handleDownloadSocial = async (spec: SocialAssetSpec) => {
    try {
      setSocialBusyId(spec.id);
      const blob = await renderSocialAssetCanvas(spec, brand, concept, palette, custom);
      triggerBlobDownload(blob, `${slug}-${spec.id}-${spec.width}x${spec.height}.png`);
    } finally {
      setSocialBusyId(null);
    }
  };

  const handleDownloadZip = async () => {
    try {
      setBusy('zip');
      setZipProgress({ pct: 5, step: tr(t.prepAssets, lang) });

      const chosenTemplates = templates.filter((tpl) => selectedForZip.includes(tpl.id));
      const mockupBlobs: Array<{ name: string; blob: Blob }> = [];
      for (let i = 0; i < chosenTemplates.length; i++) {
        const tpl = chosenTemplates[i];
        const tplLabel = MOCKUP_INFO_I18N[tpl.id] ? tr(MOCKUP_INFO_I18N[tpl.id].name, lang) : tpl.name;
        setZipProgress({
          pct: Math.round(6 + (i / Math.max(1, chosenTemplates.length)) * 18),
          step: `${tr(t.renderingMockup, lang)}: ${tplLabel}...`,
        });
        const blob = await exportMockupToPngBlob({
          template: tpl,
          brand,
          concept,
          palette,
          custom,
          typography,
          adjustment: adjustments[tpl.id],
        });
        mockupBlobs.push({ name: tpl.name, blob });
      }

      const zipBlob = await generateCompleteBrandZip(
        brand,
        concept,
        palette,
        custom,
        typography,
        (pct, step) => setZipProgress({ pct: Math.max(24, pct), step }),
        mockupBlobs,
      );
      triggerBlobDownload(zipBlob, `${slug}-complete-brand-identity.zip`);
    } finally {
      window.setTimeout(() => {
        setZipProgress(null);
        setBusy(null);
      }, 650);
    }
  };

  const variationTiles: Array<{
    label: string;
    bg: string;
    checker?: boolean;
    variation: LogoVariationMode;
    layout?: 'horizontal' | 'vertical';
    iconOnly?: boolean;
  }> = [
    { label: tr(t.variations.primaryH, lang), bg: '#FFFFFF', variation: 'full-color', layout: 'horizontal' },
    { label: tr(t.variations.secondaryV, lang), bg: '#FFFFFF', variation: 'full-color', layout: 'vertical' },
    { label: tr(t.variations.iconOnly, lang), bg: '#FFFFFF', variation: 'full-color', iconOnly: true },
    { label: tr(t.variations.lightDark, lang), bg: '#0B1426', variation: 'white', layout: 'horizontal' },
    { label: tr(t.variations.transparent, lang), bg: 'transparent', checker: true, variation: 'full-color', layout: 'horizontal' },
    { label: tr(t.variations.blackWhite, lang), bg: '#FFFFFF', variation: 'black', layout: 'horizontal' },
    { label: tr(t.variations.monochrome, lang), bg: '#F8FAFC', variation: 'monochrome', layout: 'horizontal' },
    { label: tr(t.variations.grayscale, lang), bg: '#FFFFFF', variation: 'grayscale', layout: 'horizontal' },
  ];

  return (
    <div className="space-y-8">
      <div
        className="rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl"
        style={{ backgroundColor: palette.primary.hex }}
      >
        <div
          className="absolute -right-12 -top-16 w-64 h-64 rounded-full opacity-20 pointer-events-none"
          style={{ backgroundColor: palette.secondary.hex }}
        />
        <div
          className="absolute right-24 -bottom-20 w-48 h-48 rounded-full opacity-15 pointer-events-none"
          style={{ backgroundColor: palette.accent.hex }}
        />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div
              className="text-xs font-bold uppercase tracking-[0.2em]"
              style={{ color: palette.secondary.hex }}
            >
              {tr(t.kicker, lang)}
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-1">
              {tr(t.heading, lang)}
            </h2>
            <p className="text-sm text-white/80 mt-2 max-w-xl">
              {tr(t.sub, lang)}
            </p>
          </div>

          <button
            type="button"
            disabled={busy === 'zip'}
            onClick={handleDownloadZip}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#16B8A6] hover:bg-[#0FA08E] text-white font-extrabold text-sm shadow-lg shrink-0 transition-all cursor-pointer disabled:opacity-60"
          >
            {busy === 'zip' ? <Loader2 className="w-5 h-5 animate-spin" /> : <FileArchive className="w-5 h-5" />}
            {tr(t.downloadZip, lang)}
          </button>
        </div>

        {zipProgress && (
          <div className="relative z-10 mt-5">
            <div className="flex justify-between text-xs font-semibold text-white/90 mb-1.5">
              <span>{zipProgress.step}</span>
              <span className="font-mono">{zipProgress.pct}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#16B8A6] transition-all duration-300"
                style={{ width: `${zipProgress.pct}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* 1. Complete Logo Variations Showcase */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-[#14213D] dark:text-white">
            {tr(t.sec1Title, lang)}
          </h3>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {tr(t.sec1Sub, lang)}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {variationTiles.map((tile) => (
            <div
              key={tile.label}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] p-3 flex flex-col gap-2"
            >
              <div
                className="rounded-xl border border-slate-200/70 dark:border-slate-800 overflow-hidden"
                style={tile.bg !== 'transparent' ? { backgroundColor: tile.bg } : undefined}
              >
                <LogoPreviewBox
                  brand={brand}
                  concept={concept}
                  palette={palette}
                  custom={custom}
                  layoutOverride={tile.layout}
                  iconOnly={tile.iconOnly}
                  variation={tile.variation}
                  checkerboard={tile.checker}
                  className="h-28 p-3"
                />
              </div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 px-1">
                {tile.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Custom Export Studio + Quality Validation */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] p-6 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-[#14213D] dark:text-white flex items-center gap-2">
              <FileImage className="w-5 h-5 text-[#16B8A6]" />
              {tr(t.sec2Title, lang)}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {tr(t.sec2Sub, lang)}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            <label className="block">
              <span className="font-bold text-slate-700 dark:text-slate-200 block mb-1">{tr(t.bgLabel, lang)}</span>
              <select
                value={settings.background}
                onChange={(e) => setSettings({ ...settings, background: e.target.value as ExportSettings['background'] })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-slate-900 dark:text-white"
              >
                <option value="transparent">{tr(t.bgTrans, lang)}</option>
                <option value="white">{tr(t.bgWhite, lang)}</option>
                <option value="dark">{tr(t.bgDark, lang)}</option>
                <option value="custom">{tr(t.bgCustom, lang)}</option>
              </select>
            </label>

            <label className="block">
              <span className="font-bold text-slate-700 dark:text-slate-200 block mb-1">{tr(t.compLabel, lang)}</span>
              <select
                value={settings.aspect}
                onChange={(e) => setSettings({ ...settings, aspect: e.target.value as ExportSettings['aspect'] })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-slate-900 dark:text-white"
              >
                <option value="horizontal">{tr(t.compH, lang)}</option>
                <option value="vertical">{tr(t.compV, lang)}</option>
                <option value="square">{tr(t.compSq, lang)}</option>
              </select>
            </label>

            <label className="block">
              <span className="font-bold text-slate-700 dark:text-slate-200 block mb-1">{tr(t.varLabel, lang)}</span>
              <select
                value={settings.variation}
                onChange={(e) => setSettings({ ...settings, variation: e.target.value as LogoVariationMode })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-slate-900 dark:text-white"
              >
                <option value="full-color">{tr(STUDIO_COPY.mockups.modeFull, lang)}</option>
                <option value="black">{tr(t.variations.blackWhite, lang)}</option>
                <option value="white">{tr(STUDIO_COPY.mockups.whiteDarkOpt, lang)}</option>
                <option value="monochrome">{tr(t.variations.monochrome, lang)}</option>
                <option value="grayscale">{tr(t.variations.grayscale, lang)}</option>
              </select>
            </label>

            <label className="block">
              <span className="font-bold text-slate-700 dark:text-slate-200 block mb-1">{tr(t.resLabel, lang)}</span>
              <select
                value={settings.resolution}
                onChange={(e) => setSettings({ ...settings, resolution: e.target.value as ExportSettings['resolution'] })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-slate-900 dark:text-white"
              >
                <option value="standard">{tr(t.resStd, lang)}</option>
                <option value="high">{tr(t.resHigh, lang)}</option>
                <option value="ultra">{tr(t.resUltra, lang)}</option>
                <option value="custom">{tr(t.resCustom, lang)}</option>
              </select>
            </label>

            {settings.background === 'custom' && (
              <label className="block">
                <span className="font-bold text-slate-700 dark:text-slate-200 block mb-1">{tr(t.customBgHex, lang)}</span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={settings.customBgHex}
                    onChange={(e) => setSettings({ ...settings, customBgHex: e.target.value })}
                    className="h-9 w-12 rounded-lg border border-slate-300 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={settings.customBgHex}
                    onChange={(e) => setSettings({ ...settings, customBgHex: e.target.value })}
                    className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 font-mono text-slate-900 dark:text-white"
                  />
                </div>
              </label>
            )}

            {settings.resolution === 'custom' && (
              <>
                <label className="block">
                  <span className="font-bold text-slate-700 dark:text-slate-200 block mb-1">{tr(t.widthPx, lang)}</span>
                  <input
                    type="number"
                    min={128}
                    max={4096}
                    value={settings.customWidth}
                    onChange={(e) => setSettings({ ...settings, customWidth: Number(e.target.value) })}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 font-mono text-slate-900 dark:text-white"
                  />
                </label>
                <label className="block">
                  <span className="font-bold text-slate-700 dark:text-slate-200 block mb-1">{tr(t.heightPx, lang)}</span>
                  <input
                    type="number"
                    min={128}
                    max={4096}
                    value={settings.customHeight}
                    onChange={(e) => setSettings({ ...settings, customHeight: Number(e.target.value) })}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 font-mono text-slate-900 dark:text-white"
                  />
                </label>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              disabled={busy !== null}
              onClick={() => handleDownloadLogo('png')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#14213D] dark:bg-[#16B8A6] text-white text-sm font-bold hover:opacity-90 disabled:opacity-60 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              {busy === 'png' ? tr(t.rendering, lang) : `${tr(t.dlPng, lang)} (${exportDims.w}×${exportDims.h})`}
            </button>
            <button
              type="button"
              disabled={busy !== null}
              onClick={() => handleDownloadLogo('svg')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-[#14213D] dark:text-white text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              {tr(t.dlSvg, lang)}
            </button>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={busy !== null}
              onClick={handleDownloadGuidelinesPdf}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4B942]/15 hover:bg-[#F4B942]/25 text-[#92660A] dark:text-[#F4B942] border border-[#F4B942]/30 text-xs font-bold cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              {busy === 'guidelines-pdf' ? tr(t.buildingPdf, lang) : tr(t.guidelinesPdf, lang)}
            </button>
            <button
              type="button"
              disabled={busy !== null}
              onClick={handleDownloadPalettePdf}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-bold cursor-pointer"
            >
              <Palette className="w-4 h-4" />
              {busy === 'palette-pdf' ? tr(t.buildingPdf, lang) : tr(t.palettePdf, lang)}
            </button>
          </div>
        </div>

        {/* Live Quality Validation Checklist */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-[#14213D] dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#16B8A6]" />
              {tr(t.qualityTitle, lang)}
            </h3>
            <span className="text-sm font-black font-mono text-[#16B8A6]">{validation.score}%</span>
          </div>

          <ul className="space-y-2.5">
            {validation.checks.map((chk) => (
              <li key={chk.id} className="flex items-start gap-2.5 text-xs">
                {chk.ok ? (
                  <CheckCircle2 className="w-4 h-4 text-[#16B8A6] shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="font-bold text-slate-800 dark:text-slate-100">
                    {STUDIO_COPY.validationLabels[chk.id]
                      ? tr(STUDIO_COPY.validationLabels[chk.id], lang)
                      : chk.label}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">{chk.detail}</div>
                </div>
              </li>
            ))}
          </ul>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-3 text-[11px] text-slate-500 dark:text-slate-400">
            <strong className="text-slate-700 dark:text-slate-200">{tr(t.zipIncluded, lang)}</strong>{' '}
            {tr(t.zipDesc1, lang)} {selectedForZip.length} {tr(t.zipDesc2, lang)}
          </div>
        </div>
      </section>

      {/* 3. Color Palette 60/30/10 & Typography Summary */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] p-6 space-y-4">
          <h3 className="text-lg font-extrabold text-[#14213D] dark:text-white">
            {tr(t.sec3Title, lang)}
          </h3>
          <div className="h-8 rounded-xl overflow-hidden flex border border-slate-200 dark:border-slate-700">
            <div style={{ width: '60%', backgroundColor: palette.primary.hex }} />
            <div style={{ width: '30%', backgroundColor: palette.secondary.hex }} />
            <div style={{ width: '10%', backgroundColor: palette.accent.hex }} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { role: tr(s4.primaryRole, lang), item: palette.primary },
              { role: tr(s4.secondaryRole, lang), item: palette.secondary },
              { role: tr(s4.accentRole, lang), item: palette.accent },
            ].map((r) => (
              <div key={r.role} className="space-y-1.5">
                <div
                  className="h-16 rounded-xl border border-slate-200 dark:border-slate-700"
                  style={{ backgroundColor: r.item.hex }}
                />
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{r.role}</div>
                <div className="text-xs font-bold text-[#14213D] dark:text-white truncate">{r.item.name}</div>
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {r.item.hex.toUpperCase()}
                </div>
                <div className="text-[10px] font-mono text-slate-400">RGB {hexToRgbString(r.item.hex)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] p-6 space-y-4">
          <h3 className="text-lg font-extrabold text-[#14213D] dark:text-white">
            {tr(t.sec4Title, lang)}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: tr(s3.primaryFont, lang), font: typography.primaryFont, sample: brand.name || tr(STUDIO_COPY.untitledBrand, lang) },
              { label: tr(s3.secondaryFont, lang), font: typography.secondaryFont, sample: brand.slogan || 'Design with clarity' },
              { label: tr(s3.headingFont, lang), font: typography.headingFont, sample: brand.name || 'Heading' },
              { label: tr(s3.bodyFont, lang), font: typography.bodyFont, sample: 'Aa Bb Cc Dd 0123456789' },
            ].map((row) => (
              <div
                key={row.label}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-3"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{row.label}</div>
                <div className="text-xs font-semibold text-[#16B8A6] mt-0.5">{row.font}</div>
                <div
                  className="text-lg font-bold text-[#14213D] dark:text-white mt-1.5 truncate"
                  style={{ fontFamily: `"${row.font}", system-ui, sans-serif` }}
                >
                  {row.sample}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Social Media Branding Kit (9 Platform PNGs) */}
      <section className="space-y-4">
        <div>
          <h3 className="text-lg font-extrabold text-[#14213D] dark:text-white flex items-center gap-2">
            <Share2 className="w-5 h-5 text-[#16B8A6]" />
            {tr(t.sec5Title, lang)}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {tr(t.sec5Sub, lang)}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SOCIAL_ASSET_SPECS.map((spec) => (
            <div
              key={spec.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131C] p-4 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 overflow-hidden p-1.5"
                  style={{ backgroundColor: palette.primary.hex }}
                >
                  <LogoPreviewBox
                    brand={brand}
                    concept={concept}
                    palette={palette}
                    custom={custom}
                    iconOnly={spec.kind === 'profile'}
                    variation="white"
                    className="w-full h-full"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#14213D] dark:text-white truncate">
                    {SOCIAL_LABEL_I18N[spec.id] ? tr(SOCIAL_LABEL_I18N[spec.id], lang) : spec.label}
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {spec.width} × {spec.height} px
                  </div>
                </div>
              </div>
              <button
                type="button"
                disabled={socialBusyId === spec.id}
                onClick={() => handleDownloadSocial(spec)}
                className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-[#16B8A6] text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-[#16B8A6] transition-colors shrink-0 cursor-pointer"
              >
                {socialBusyId === spec.id ? '...' : 'PNG'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Nav */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          {tr(t.back, lang)}
        </button>
        <button
          type="button"
          disabled={busy === 'zip'}
          onClick={handleDownloadZip}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#16B8A6] hover:bg-[#0FA08E] text-white text-sm font-bold shadow-md transition-colors cursor-pointer disabled:opacity-60"
        >
          <FileArchive className="w-4 h-4" />
          {tr(t.downloadZip, lang)}
        </button>
      </div>
    </div>
  );
};
