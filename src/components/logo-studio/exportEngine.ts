import JSZip from 'jszip';
import { buildPdfFromJpegPages } from './pdfGenerator';
import { buildLogoSvgString, hexToRgbString } from './svgBuilder';
import { SOCIAL_ASSET_SPECS } from './data/brandLibrary';
import type {
  BrandInfo,
  ColorPalette3,
  ExportSettings,
  LogoConceptMeta,
  LogoCustomizations,
  SocialAssetSpec,
  TypographySystem,
} from './types';

export function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1200);
}

export function safeFileSlug(name: string): string {
  return (name || 'brand')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'brand';
}

export function loadSvgToImage(svgMarkup: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

export async function renderSvgToPngBlob(
  svgMarkup: string,
  width: number,
  height: number,
  background: string | null = null,
): Promise<Blob> {
  const img = await loadSvgToImage(svgMarkup);
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(64, Math.round(width));
  canvas.height = Math.max(64, Math.round(height));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');

  if (background) {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  // Fit preserving aspect ratio cleanly with generous safe margin
  const pad = Math.round(Math.min(canvas.width, canvas.height) * 0.08);
  const availW = canvas.width - pad * 2;
  const availH = canvas.height - pad * 2;
  const srcRatio = img.naturalWidth > 0 && img.naturalHeight > 0 ? img.naturalWidth / img.naturalHeight : 1;
  let drawW = availW;
  let drawH = availW / srcRatio;
  if (drawH > availH) {
    drawH = availH;
    drawW = availH * srcRatio;
  }
  const dx = (canvas.width - drawW) / 2;
  const dy = (canvas.height - drawH) / 2;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, dx, dy, drawW, drawH);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('PNG export failed'))),
      'image/png',
    );
  });
}

export function resolveExportDimensions(settings: ExportSettings): { w: number; h: number } {
  if (settings.resolution === 'custom') {
    return {
      w: Math.max(128, Math.min(4096, Math.round(settings.customWidth || 1200))),
      h: Math.max(128, Math.min(4096, Math.round(settings.customHeight || 1200))),
    };
  }
  const mult = settings.resolution === 'ultra' ? 2 : settings.resolution === 'high' ? 1.5 : 1;
  if (settings.aspect === 'horizontal') {
    return { w: Math.round(1600 * mult), h: Math.round(640 * mult) };
  }
  if (settings.aspect === 'vertical') {
    return { w: Math.round(1000 * mult), h: Math.round(1200 * mult) };
  }
  return { w: Math.round(1200 * mult), h: Math.round(1200 * mult) };
}

export function resolveExportBg(settings: ExportSettings): string | null {
  if (settings.background === 'transparent') return null;
  if (settings.background === 'white') return '#FFFFFF';
  if (settings.background === 'dark') return '#0B1426';
  return settings.customBgHex || '#FFFFFF';
}

export async function renderSocialAssetCanvas(
  spec: SocialAssetSpec,
  brand: BrandInfo,
  concept: LogoConceptMeta,
  palette: ColorPalette3,
  custom: LogoCustomizations,
): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = spec.width;
  canvas.height = spec.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');

  const p = palette.primary.hex;
  const s = palette.secondary.hex;
  const a = palette.accent.hex;

  // Base 60/30/10 composition tailored per platform format
  ctx.fillStyle = p;
  ctx.fillRect(0, 0, spec.width, spec.height);

  // Subtle decorative geometry using Secondary (30%) and Accent (10%)
  ctx.fillStyle = s;
  if (spec.kind === 'profile') {
    ctx.globalAlpha = 0.22;
    ctx.beginPath();
    ctx.arc(spec.width * 0.85, spec.height * 0.18, spec.width * 0.36, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.fillStyle = a;
    ctx.fillRect(spec.width * 0.38, spec.height * 0.88, spec.width * 0.24, Math.max(8, spec.height * 0.015));

    const iconSvg = buildLogoSvgString({
      brand,
      concept,
      palette,
      custom,
      iconOnly: true,
      variation: 'white',
      background: null,
    });
    const img = await loadSvgToImage(iconSvg);
    const size = spec.width * 0.58;
    ctx.drawImage(img, (spec.width - size) / 2, (spec.height - size) / 2, size, size);
  } else {
    // Cover / Post / Story rich brand layout
    ctx.globalAlpha = 0.18;
    ctx.beginPath();
    ctx.arc(spec.width * 0.92, spec.height * 0.15, Math.min(spec.width, spec.height) * 0.52, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.12;
    ctx.beginPath();
    ctx.arc(spec.width * 0.08, spec.height * 0.92, Math.min(spec.width, spec.height) * 0.38, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Accent bar
    ctx.fillStyle = s;
    const barH = Math.max(8, Math.round(spec.height * 0.014));
    ctx.fillRect(0, spec.height - barH, spec.width, barH);
    ctx.fillStyle = a;
    ctx.fillRect(0, spec.height - barH, Math.round(spec.width * 0.25), barH);

    const layout = spec.kind === 'cover' ? 'horizontal' : 'vertical';
    const logoSvg = buildLogoSvgString({
      brand,
      concept,
      palette,
      custom,
      layoutOverride: layout,
      variation: 'white',
      background: null,
    });
    const img = await loadSvgToImage(logoSvg);
    const maxW = spec.kind === 'cover' ? spec.width * 0.56 : spec.width * 0.72;
    const maxH = spec.kind === 'cover' ? spec.height * 0.54 : spec.height * 0.42;
    const ratio = img.naturalWidth / Math.max(1, img.naturalHeight);
    let drawW = maxW;
    let drawH = drawW / ratio;
    if (drawH > maxH) {
      drawH = maxH;
      drawW = drawH * ratio;
    }
    const dx = (spec.width - drawW) / 2;
    const dy = spec.kind === 'story' ? spec.height * 0.24 : (spec.height - drawH) / 2 - spec.height * 0.03;
    ctx.drawImage(img, dx, dy, drawW, drawH);

    if (spec.kind === 'post' || spec.kind === 'story') {
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.textAlign = 'center';
      const subSize = Math.round(spec.width * 0.03);
      ctx.font = `600 ${subSize}px "${custom.fontFamily}", system-ui, sans-serif`;
      const caption = brand.slogan.trim() || brand.domain.trim() || brand.industry || 'Official Brand Identity';
      ctx.fillText(caption, spec.width / 2, dy + drawH + subSize * 2.2);
    } else if (brand.domain.trim()) {
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.textAlign = 'center';
      const domSize = Math.max(18, Math.round(spec.height * 0.052));
      ctx.font = `500 ${domSize}px "${custom.fontFamily}", system-ui, sans-serif`;
      ctx.fillText(brand.domain.trim(), spec.width / 2, spec.height - barH - domSize * 1.1);
    }
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Social asset export failed'))),
      'image/png',
    );
  });
}

async function drawBrandCoverPage(
  brand: BrandInfo,
  concept: LogoConceptMeta,
  palette: ColorPalette3,
  custom: LogoCustomizations,
): Promise<string> {
  const W = 1684;
  const H = 1190;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = palette.primary.hex;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = palette.secondary.hex;
  ctx.fillRect(0, H - 22, W, 22);
  ctx.fillStyle = palette.accent.hex;
  ctx.fillRect(0, H - 22, 420, 22);

  const logoSvg = buildLogoSvgString({
    brand,
    concept,
    palette,
    custom,
    layoutOverride: 'horizontal',
    variation: 'white',
    background: null,
  });
  const img = await loadSvgToImage(logoSvg);
  ctx.drawImage(img, 140, 260, 760, 246);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 72px Manrope, system-ui, sans-serif';
  ctx.fillText('Brand Identity Guidelines', 140, 700);
  ctx.fillStyle = palette.secondary.hex;
  ctx.font = '600 32px Inter, system-ui, sans-serif';
  ctx.fillText(`${brand.name || 'Your Brand'} · ${brand.style.toUpperCase()} EDITION`, 140, 762);
  if (brand.slogan.trim()) {
    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.font = '400 28px Inter, system-ui, sans-serif';
    ctx.fillText(brand.slogan.trim(), 140, 822);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.font = '500 22px Inter, system-ui, sans-serif';
  ctx.fillText(
    [brand.domain.trim(), brand.industry, new Date().getFullYear()].filter(Boolean).join('  ·  '),
    140,
    1080,
  );
  return c.toDataURL('image/jpeg', 0.9);
}

async function drawLogoVariationsPage(
  brand: BrandInfo,
  concept: LogoConceptMeta,
  palette: ColorPalette3,
  custom: LogoCustomizations,
): Promise<string> {
  const W = 1684;
  const H = 1190;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#F7F9FC';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#14213D';
  ctx.font = '800 44px Manrope, system-ui, sans-serif';
  ctx.fillText('01. Logo System & Variations', 96, 118);
  ctx.fillStyle = '#64748B';
  ctx.font = '400 22px Inter, system-ui, sans-serif';
  ctx.fillText('Positive, negative, horizontal, vertical, monochrome & icon-only marks.', 96, 158);

  const tiles: Array<{ label: string; bg: string; svg: string }> = [
    { label: 'Full Color (Horizontal)', bg: '#FFFFFF', svg: buildLogoSvgString({ brand, concept, palette, custom, layoutOverride: 'horizontal', variation: 'full-color' }) },
    { label: 'White on Dark', bg: '#0B1426', svg: buildLogoSvgString({ brand, concept, palette, custom, layoutOverride: 'horizontal', variation: 'white' }) },
    { label: 'Vertical Stacked', bg: '#FFFFFF', svg: buildLogoSvgString({ brand, concept, palette, custom, layoutOverride: 'vertical', variation: 'full-color' }) },
    { label: 'Black & White', bg: '#FFFFFF', svg: buildLogoSvgString({ brand, concept, palette, custom, layoutOverride: 'horizontal', variation: 'black' }) },
    { label: 'Monochrome', bg: '#F1F5F9', svg: buildLogoSvgString({ brand, concept, palette, custom, layoutOverride: 'horizontal', variation: 'monochrome' }) },
    { label: 'Brand Icon Only', bg: palette.primary.hex, svg: buildLogoSvgString({ brand, concept, palette, custom, iconOnly: true, variation: 'white' }) },
  ];

  const cols = 3;
  const gap = 36;
  const cardW = (W - 192 - gap * (cols - 1)) / cols;
  const cardH = 380;

  for (let i = 0; i < tiles.length; i++) {
    const t = tiles[i];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = 96 + col * (cardW + gap);
    const y = 216 + row * (cardH + gap + 36);

    ctx.fillStyle = t.bg;
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 20);
    ctx.fill();
    ctx.stroke();

    const img = await loadSvgToImage(t.svg);
    const ratio = img.naturalWidth / Math.max(1, img.naturalHeight);
    let dw = cardW * 0.78;
    let dh = dw / ratio;
    if (dh > cardH * 0.68) {
      dh = cardH * 0.68;
      dw = dh * ratio;
    }
    ctx.drawImage(img, x + (cardW - dw) / 2, y + (cardH - dh) / 2, dw, dh);

    ctx.fillStyle = '#14213D';
    ctx.font = '700 20px Inter, system-ui, sans-serif';
    ctx.fillText(t.label, x + 6, y + cardH + 28);
  }
  return c.toDataURL('image/jpeg', 0.9);
}

async function drawPaletteAndTypePage(
  brand: BrandInfo,
  palette: ColorPalette3,
  typography: TypographySystem,
): Promise<string> {
  const W = 1684;
  const H = 1190;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#14213D';
  ctx.font = '800 44px Manrope, system-ui, sans-serif';
  ctx.fillText('02. Color Palette (60 / 30 / 10) & Typography', 96, 118);

  // 60/30/10 Bar
  const barW = W - 192;
  ctx.fillStyle = palette.primary.hex;
  ctx.fillRect(96, 175, barW * 0.6, 56);
  ctx.fillStyle = palette.secondary.hex;
  ctx.fillRect(96 + barW * 0.6, 175, barW * 0.3, 56);
  ctx.fillStyle = palette.accent.hex;
  ctx.fillRect(96 + barW * 0.9, 175, barW * 0.1, 56);

  const roles = [
    { role: '60% PRIMARY', item: palette.primary },
    { role: '30% SECONDARY', item: palette.secondary },
    { role: '10% ACCENT', item: palette.accent },
  ];
  const cw = (barW - 64) / 3;
  roles.forEach((r, i) => {
    const x = 96 + i * (cw + 32);
    ctx.fillStyle = r.item.hex;
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, 268, cw, 230, 18);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#14213D';
    ctx.font = '700 18px Inter, system-ui, sans-serif';
    ctx.fillText(r.role, x, 536);
    ctx.font = '700 28px Manrope, system-ui, sans-serif';
    ctx.fillText(r.item.name, x, 576);
    ctx.fillStyle = '#475569';
    ctx.font = '500 22px JetBrains Mono, monospace';
    ctx.fillText(`HEX: ${r.item.hex.toUpperCase()}`, x, 616);
    ctx.fillText(`RGB: ${hexToRgbString(r.item.hex)}`, x, 650);
  });

  // Typography System
  ctx.strokeStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.moveTo(96, 715);
  ctx.lineTo(W - 96, 715);
  ctx.stroke();

  ctx.fillStyle = '#14213D';
  ctx.font = '800 34px Manrope, system-ui, sans-serif';
  ctx.fillText('Typography System', 96, 782);

  const typeRows = [
    { label: 'Primary Brand Font', font: typography.primaryFont, sample: brand.name || 'Your Brand' },
    { label: 'Secondary Font', font: typography.secondaryFont, sample: brand.slogan || 'Clarity, trust, and enduring value.' },
    { label: 'Heading Font', font: typography.headingFont, sample: 'Built to stand out on every screen' },
    { label: 'Body Text Font', font: typography.bodyFont, sample: 'Aa Bb Cc Dd Ee Ff Gg 0123456789' },
  ];
  typeRows.forEach((tr, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 96 + col * (barW / 2 + 24);
    const y = 846 + row * 160;
    ctx.fillStyle = '#64748B';
    ctx.font = '600 18px Inter, system-ui, sans-serif';
    ctx.fillText(`${tr.label} — ${tr.font}`, x, y);
    ctx.fillStyle = '#14213D';
    ctx.font = `700 36px "${tr.font}", system-ui, sans-serif`;
    ctx.fillText(tr.sample.slice(0, 32), x, y + 54);
  });

  return c.toDataURL('image/jpeg', 0.9);
}

export async function generateBrandGuidelinesPdf(
  brand: BrandInfo,
  concept: LogoConceptMeta,
  palette: ColorPalette3,
  custom: LogoCustomizations,
  typography: TypographySystem,
): Promise<Blob> {
  const p1 = await drawBrandCoverPage(brand, concept, palette, custom);
  const p2 = await drawLogoVariationsPage(brand, concept, palette, custom);
  const p3 = await drawPaletteAndTypePage(brand, palette, typography);
  return buildPdfFromJpegPages([
    { jpegDataUrl: p1, pixelWidth: 1684, pixelHeight: 1190 },
    { jpegDataUrl: p2, pixelWidth: 1684, pixelHeight: 1190 },
    { jpegDataUrl: p3, pixelWidth: 1684, pixelHeight: 1190 },
  ]);
}

export async function generateColorPalettePdf(
  brand: BrandInfo,
  palette: ColorPalette3,
  typography: TypographySystem,
): Promise<Blob> {
  const p = await drawPaletteAndTypePage(brand, palette, typography);
  return buildPdfFromJpegPages([{ jpegDataUrl: p, pixelWidth: 1684, pixelHeight: 1190 }]);
}

export async function generateCompleteBrandZip(
  brand: BrandInfo,
  concept: LogoConceptMeta,
  palette: ColorPalette3,
  custom: LogoCustomizations,
  typography: TypographySystem,
  onProgress?: (pct: number, step: string) => void,
  mockupBlobs?: Array<{ name: string; blob: Blob }>,
): Promise<Blob> {
  const zip = new JSZip();
  const slug = safeFileSlug(brand.name);
  const logosFolder = zip.folder('logos')!;
  const colorsFolder = zip.folder('colors')!;
  const socialFolder = zip.folder('social-media')!;
  const guidelinesFolder = zip.folder('guidelines')!;
  const typographyFolder = zip.folder('typography')!;
  const projectFolder = zip.folder('project')!;

  onProgress?.(10, 'Generating vector SVG logos...');
  const primarySvg = buildLogoSvgString({ brand, concept, palette, custom, layoutOverride: 'horizontal', variation: 'full-color' });
  const secondarySvg = buildLogoSvgString({ brand, concept, palette, custom, layoutOverride: 'vertical', variation: 'full-color' });
  const iconSvg = buildLogoSvgString({ brand, concept, palette, custom, iconOnly: true, variation: 'full-color' });
  const blackSvg = buildLogoSvgString({ brand, concept, palette, custom, layoutOverride: 'horizontal', variation: 'black' });
  const whiteSvg = buildLogoSvgString({ brand, concept, palette, custom, layoutOverride: 'horizontal', variation: 'white' });
  const monoSvg = buildLogoSvgString({ brand, concept, palette, custom, layoutOverride: 'horizontal', variation: 'monochrome' });

  logosFolder.file(`${slug}-primary-logo.svg`, primarySvg);
  logosFolder.file(`${slug}-secondary-vertical.svg`, secondarySvg);
  logosFolder.file(`${slug}-icon-only.svg`, iconSvg);
  logosFolder.file(`${slug}-black.svg`, blackSvg);
  logosFolder.file(`${slug}-white.svg`, whiteSvg);
  logosFolder.file(`${slug}-monochrome.svg`, monoSvg);

  onProgress?.(30, 'Rendering transparent & HD PNG logos...');
  logosFolder.file(`${slug}-primary-transparent.png`, await renderSvgToPngBlob(primarySvg, 1800, 720, null));
  logosFolder.file(`${slug}-primary-white-bg.png`, await renderSvgToPngBlob(primarySvg, 1800, 720, '#FFFFFF'));
  logosFolder.file(`${slug}-secondary-vertical.png`, await renderSvgToPngBlob(secondarySvg, 1400, 1050, null));
  logosFolder.file(`${slug}-icon-only.png`, await renderSvgToPngBlob(iconSvg, 1024, 1024, null));
  logosFolder.file(`${slug}-black.png`, await renderSvgToPngBlob(blackSvg, 1800, 720, '#FFFFFF'));
  logosFolder.file(`${slug}-white.png`, await renderSvgToPngBlob(whiteSvg, 1800, 720, '#0B1426'));

  onProgress?.(52, 'Generating Brand Guidelines & Color Palette PDFs...');
  const guidelinesPdf = await generateBrandGuidelinesPdf(brand, concept, palette, custom, typography);
  const palettePdf = await generateColorPalettePdf(brand, palette, typography);
  guidelinesFolder.file(`${slug}-brand-guidelines.pdf`, guidelinesPdf);
  colorsFolder.file(`${slug}-color-palette.pdf`, palettePdf);
  colorsFolder.file(
    'palette.json',
    JSON.stringify(
      {
        name: palette.name,
        rule: '60/30/10',
        primary_60: { ...palette.primary, rgb: hexToRgbString(palette.primary.hex) },
        secondary_30: { ...palette.secondary, rgb: hexToRgbString(palette.secondary.hex) },
        accent_10: { ...palette.accent, rgb: hexToRgbString(palette.accent.hex) },
      },
      null,
      2,
    ),
  );

  typographyFolder.file(
    'typography-guide.txt',
    [
      `${brand.name || 'Your Brand'} — Typography System`,
      '=========================================',
      `Primary Brand Font : ${typography.primaryFont}`,
      `Secondary Font     : ${typography.secondaryFont}`,
      `Heading Font       : ${typography.headingFont}`,
      `Body Text Font     : ${typography.bodyFont}`,
      '',
      'All selected fonts are licensed under SIL Open Font License 1.1 (commercial use approved).',
      'Download free from https://fonts.google.com',
    ].join('\n'),
  );

  onProgress?.(70, 'Rendering 9 social media branding assets...');
  for (let i = 0; i < SOCIAL_ASSET_SPECS.length; i++) {
    const spec = SOCIAL_ASSET_SPECS[i];
    const blob = await renderSocialAssetCanvas(spec, brand, concept, palette, custom);
    socialFolder.file(`${slug}-${spec.id}-${spec.width}x${spec.height}.png`, blob);
  }

  if (mockupBlobs && mockupBlobs.length > 0) {
    onProgress?.(86, `Adding ${mockupBlobs.length} realistic mockups...`);
    const mockupsFolder = zip.folder('mockups')!;
    for (const item of mockupBlobs) {
      mockupsFolder.file(`${slug}-${safeFileSlug(item.name)}.png`, item.blob);
    }
  }

  onProgress?.(94, 'Bundling project backup & ZIP archive...');
  projectFolder.file(
    `${slug}-brand-project.json`,
    JSON.stringify({ brand, conceptId: concept.id, palette, custom, typography, exportedAt: new Date().toISOString() }, null, 2),
  );

  const out = await zip.generateAsync({ type: 'blob' });
  onProgress?.(100, 'Complete!');
  return out;
}
