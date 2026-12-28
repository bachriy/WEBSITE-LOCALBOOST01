import { extractInitials } from './data/brandLibrary';
import type {
  BrandInfo,
  ColorPalette3,
  LogoConceptMeta,
  LogoCustomizations,
  LogoLayout,
  LogoVariationMode,
  ValidationResult,
} from './types';

function escapeXml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0');
  const num = parseInt(full.slice(0, 6), 16);
  if (Number.isNaN(num)) return [20, 33, 61];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function hexToLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function toGrayscaleHex(hex: string): string {
  const [r, g, b] = hexToRgb(hex);
  const v = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
  return `#${v.toString(16).padStart(2, '0').repeat(3)}`.toUpperCase();
}

export function hexToRgbString(hex: string): string {
  const [r, g, b] = hexToRgb(hex);
  return `${r}, ${g}, ${b}`;
}

export function contrastRatio(hexA: string, hexB: string): number {
  const l1 = hexToLuminance(hexA);
  const l2 = hexToLuminance(hexB);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

export function resolveVariationColors(
  palette: ColorPalette3,
  custom: LogoCustomizations,
  mode: LogoVariationMode,
): { p: string; s: string; a: string; text: string; slogan: string } {
  const baseP = custom.useCustomColors ? custom.customSymbolColor : palette.primary.hex;
  const baseS = palette.secondary.hex;
  const baseA = custom.useCustomColors ? custom.customAccentColor : palette.accent.hex;
  const baseText = custom.useCustomColors ? custom.customTextColor : palette.primary.hex;

  switch (mode) {
    case 'black':
      return { p: '#111111', s: '#3A3A3A', a: '#111111', text: '#111111', slogan: '#444444' };
    case 'white':
      return { p: '#FFFFFF', s: '#E2E8F0', a: '#FFFFFF', text: '#FFFFFF', slogan: '#CBD5E1' };
    case 'monochrome':
      return { p: baseP, s: baseP, a: baseP, text: baseP, slogan: baseP };
    case 'grayscale':
      return {
        p: toGrayscaleHex(baseP),
        s: toGrayscaleHex(baseS),
        a: toGrayscaleHex(baseA),
        text: toGrayscaleHex(baseText),
        slogan: toGrayscaleHex(baseS),
      };
    case 'transparent':
    case 'full-color':
    default:
      return { p: baseP, s: baseS, a: baseA, text: baseText, slogan: baseS };
  }
}

function buildFrameSvg(frame: LogoCustomizations['geometricFrame'], p: string, s: string, sw: number): string {
  const w = Math.max(2, sw * 5);
  switch (frame) {
    case 'circle':
      return `<circle cx="100" cy="100" r="92" fill="none" stroke="${s}" stroke-width="${w}"/>`;
    case 'ring':
      return `<circle cx="100" cy="100" r="93" fill="none" stroke="${p}" stroke-width="${w}" stroke-dasharray="10 6"/>`;
    case 'rounded-square':
      return `<rect x="8" y="8" width="184" height="184" rx="28" fill="none" stroke="${s}" stroke-width="${w}"/>`;
    case 'hexagon':
      return `<polygon points="100,6 184,53 184,147 100,194 16,147 16,53" fill="none" stroke="${s}" stroke-width="${w}"/>`;
    case 'diamond':
      return `<polygon points="100,4 196,100 100,196 4,100" fill="none" stroke="${s}" stroke-width="${w}"/>`;
    case 'underline':
      return `<line x1="22" y1="192" x2="178" y2="192" stroke="${s}" stroke-width="${w * 1.4}" stroke-linecap="round"/>`;
    case 'none':
    default:
      return '';
  }
}

function buildConceptMarkMarkup(
  concept: LogoConceptMeta,
  initials: string,
  colors: { p: string; s: string; a: string; text: string },
  custom: LogoCustomizations,
  variation: LogoVariationMode,
): string {
  const len = Math.max(1, initials.length);
  const baseFs = len === 1 ? 82 : len === 2 ? 64 : 48;
  const fs = (baseFs * custom.letterSize).toFixed(1);
  const fsSm = (baseFs * 0.8 * custom.letterSize).toFixed(1);
  const fsLg = (baseFs * 1.15 * custom.letterSize).toFixed(1);
  const fsXl = (baseFs * 1.32 * custom.letterSize).toFixed(1);

  const swScale = custom.strokeScale;
  const sw = (n: number) => (n * swScale).toFixed(2);

  // Pick smart inner-letter color with real readability against filled vs outlined shapes
  let tc = colors.text;
  if (concept.method === 'lettermark') {
    if (variation === 'white') {
      tc = concept.letterColorMode === 'accent' ? '#0F172A' : '#FFFFFF';
    } else if (variation === 'black') {
      tc = concept.letterColorMode === 'accent' ? '#FFFFFF' : '#111111';
    } else if (variation === 'monochrome') {
      tc = concept.letterColorMode === 'accent' ? '#FFFFFF' : colors.p;
    } else if (variation === 'grayscale') {
      tc = concept.letterColorMode === 'accent' ? '#FFFFFF' : colors.p;
    } else if (concept.letterColorMode === 'accent') {
      const cr = contrastRatio(colors.a, colors.p);
      tc = cr >= 3.2 ? colors.a : hexToLuminance(colors.p) < 0.45 ? '#FFFFFF' : '#111111';
    } else {
      tc = custom.useCustomColors ? custom.customTextColor : colors.p;
    }
  }

  let markup = concept.svgTemplate
    .replaceAll('{{P}}', colors.p)
    .replaceAll('{{S}}', colors.s)
    .replaceAll('{{A}}', colors.a)
    .replaceAll('{{TC}}', tc)
    .replaceAll('{{INIT}}', escapeXml(initials))
    .replaceAll('{{FONT}}', escapeXml(custom.fontFamily))
    .replaceAll('{{FW}}', String(custom.fontWeight))
    .replaceAll('{{LS}}', String(custom.letterSpacing))
    .replaceAll('{{FS}}', fs)
    .replaceAll('{{FS_SM}}', fsSm)
    .replaceAll('{{FS_LG}}', fsLg)
    .replaceAll('{{FS_XL}}', fsXl)
    .replaceAll('{{SW2}}', sw(2))
    .replaceAll('{{SW3}}', sw(3))
    .replaceAll('{{SW4}}', sw(4))
    .replaceAll('{{SW5}}', sw(5))
    .replaceAll('{{SW6}}', sw(6))
    .replaceAll('{{SW7}}', sw(7))
    .replaceAll('{{SW8}}', sw(8))
    .replaceAll('{{SW9}}', sw(9))
    .replaceAll('{{SW10}}', sw(10))
    .replaceAll('{{SW12}}', sw(12))
    .replaceAll('{{SW14}}', sw(14))
    .replaceAll('{{SW15}}', sw(15))
    .replaceAll('{{SW16}}', sw(16))
    .replaceAll('{{SW18}}', sw(18))
    .replaceAll('{{SW32}}', sw(32));

  // Respect layer visibility toggles cleanly
  if (!custom.layers.shape) {
    markup = markup.replace(/<g data-layer="shape">[\s\S]*?<\/g>/g, '');
  }
  if (!custom.layers.accent) {
    markup = markup.replace(/<g data-layer="accent">[\s\S]*?<\/g>/g, '');
  }
  if (!custom.layers.symbol) {
    markup = markup.replace(/<g data-layer="symbol">[\s\S]*?<\/g>/g, '');
  }
  if (!custom.layers.text && concept.method === 'lettermark') {
    markup = markup.replace(/<g data-layer="text">[\s\S]*?<\/g>/g, '');
  }

  // Replace pure white negative-space cutouts cleanly on dark white-variation logos
  if (variation === 'white') {
    markup = markup.replaceAll('fill="#FFFFFF"', 'fill="#0B1426"');
  }

  const frameSvg = buildFrameSvg(custom.geometricFrame, colors.p, colors.s, custom.strokeScale);
  return `${frameSvg}${markup}`;
}

export interface BuildLogoSvgOptions {
  brand: BrandInfo;
  concept: LogoConceptMeta;
  palette: ColorPalette3;
  custom: LogoCustomizations;
  layoutOverride?: LogoLayout;
  variation?: LogoVariationMode;
  iconOnly?: boolean;
  background?: string | null; // e.g. '#FFFFFF', '#0B1426', or null for true transparency
  width?: number;
  height?: number;
}

/**
 * Generates clean, commercial-ready, editable vector SVG markup.
 * Zero embedded raster images, crisp layer groups, valid XML & viewBox.
 */
export function buildLogoSvgString({
  brand,
  concept,
  palette,
  custom,
  layoutOverride,
  variation = 'full-color',
  iconOnly = false,
  background = null,
  width,
  height,
}: BuildLogoSvgOptions): string {
  const displayName = (brand.name || 'Your Brand').trim();
  const displaySlogan = custom.showSlogan && brand.slogan.trim() ? brand.slogan.trim() : '';
  const displayDomain = custom.showDomain && brand.domain.trim() ? brand.domain.trim() : '';
  const subline = [displaySlogan, displayDomain].filter(Boolean).join('  ·  ');
  const initials = extractInitials(brand.name, brand.domain, brand.initialsOverride);
  const colors = resolveVariationColors(palette, custom, variation);
  const layout = layoutOverride ?? custom.layout;
  const markInner = buildConceptMarkMarkup(concept, initials, colors, custom, variation);

  const bgRect = (vw: number, vh: number) =>
    background ? `<rect x="0" y="0" width="${vw}" height="${vh}" fill="${escapeXml(background)}"/>` : '';

  const textColor =
    variation === 'white'
      ? '#FFFFFF'
      : variation === 'black'
      ? '#111111'
      : background && hexToLuminance(background) < 0.35 && variation === 'full-color'
      ? '#FFFFFF'
      : colors.text;

  const subColor =
    variation === 'white'
      ? '#CBD5E1'
      : variation === 'black'
      ? '#444444'
      : background && hexToLuminance(background) < 0.35 && variation === 'full-color'
      ? colors.s
      : hexToLuminance(colors.s) > 0.72
      ? colors.p
      : colors.s;

  const rot = custom.rotation;
  const prop = custom.shapeProportion;
  const markTransform = (cx: number, cy: number, scale: number) =>
    `translate(${cx} ${cy}) rotate(${rot}) scale(${(scale * prop).toFixed(3)} ${scale.toFixed(3)}) translate(-100 -100)`;

  if (iconOnly) {
    const vw = 240;
    const vh = 240;
    const s = 0.92 * custom.symbolSize * custom.logoScale;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" width="${width ?? vw}" height="${height ?? vh}" role="img" aria-label="${escapeXml(displayName)} logo mark">${bgRect(vw, vh)}<g data-layer="brand-mark" transform="${markTransform(120, 120, s)}">${markInner}</g></svg>`;
  }

  const nameLen = Math.max(4, displayName.length);
  const nameFsBase = nameLen > 18 ? 30 : nameLen > 13 ? 36 : nameLen > 9 ? 44 : 50;
  const nameFs = nameFsBase * custom.letterSize;
  const subFs = Math.max(11, nameFs * 0.28);
  const gap = custom.symbolTextGap;
  const symScale = 0.62 * custom.symbolSize * custom.logoScale;

  if (layout === 'vertical') {
    const vw = 560;
    const vh = subline ? 420 : 380;
    const markCy = 132;
    const textAnchor = custom.alignment === 'left' ? 'start' : custom.alignment === 'right' ? 'end' : 'middle';
    const textX = custom.alignment === 'left' ? 72 : custom.alignment === 'right' ? vw - 72 : vw / 2;
    const textY = 230 + gap * 0.6 + nameFs * 0.65;
    const showText = custom.layers.text;
    const showSlogan = custom.layers.slogan && Boolean(subline);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" width="${width ?? vw}" height="${height ?? vh}" role="img" aria-label="${escapeXml(displayName)}"><g data-layer="bg">${bgRect(vw, vh)}</g><g data-layer="brand-mark" transform="${markTransform(vw / 2, markCy, symScale * 1.32)}">${markInner}</g>${showText ? `<g data-layer="wordmark"><text x="${textX}" y="${textY.toFixed(1)}" text-anchor="${textAnchor}" font-family="${escapeXml(custom.fontFamily)}, system-ui, sans-serif" font-weight="${custom.fontWeight}" font-size="${nameFs.toFixed(1)}" letter-spacing="${custom.letterSpacing}" fill="${textColor}">${escapeXml(displayName)}</text></g>` : ''}${showSlogan ? `<g data-layer="slogan"><text x="${textX}" y="${(textY + subFs * 2.15).toFixed(1)}" text-anchor="${textAnchor}" font-family="${escapeXml(custom.fontFamily)}, system-ui, sans-serif" font-weight="500" font-size="${subFs.toFixed(1)}" letter-spacing="2.4" fill="${subColor}">${escapeXml(subline.toUpperCase())}</text></g>` : ''}</svg>`;
  }

  if (layout === 'integrated') {
    const vw = 520;
    const vh = 320;
    const cx = vw / 2;
    const cy = vh / 2;
    const badgeScale = 1.24 * custom.symbolSize * custom.logoScale;
    const showText = custom.layers.text;
    const showSlogan = custom.layers.slogan && Boolean(subline);
    const pillW = Math.min(460, Math.max(220, displayName.length * nameFs * 0.54 + 54));
    const pillBg =
      variation === 'white'
        ? '#0B1426'
        : variation === 'black'
        ? '#FFFFFF'
        : background && hexToLuminance(background) < 0.35
        ? '#0B1426'
        : '#FFFFFF';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" width="${width ?? vw}" height="${height ?? vh}" role="img" aria-label="${escapeXml(displayName)}"><g data-layer="bg">${bgRect(vw, vh)}</g><g data-layer="brand-mark" opacity="0.96" transform="${markTransform(cx, cy - 8, badgeScale)}">${markInner}</g>${showText ? `<g data-layer="integrated-band"><rect x="${((vw - pillW) / 2).toFixed(1)}" y="${(cy - nameFs * 0.72).toFixed(1)}" width="${pillW.toFixed(1)}" height="${(nameFs * 1.44 + (showSlogan ? subFs * 1.6 : 0)).toFixed(1)}" rx="10" fill="${pillBg}" fill-opacity="0.94" stroke="${colors.s}" stroke-width="2"/><text x="${cx}" y="${(cy + nameFs * 0.28).toFixed(1)}" text-anchor="middle" font-family="${escapeXml(custom.fontFamily)}, system-ui, sans-serif" font-weight="${custom.fontWeight}" font-size="${(nameFs * 0.88).toFixed(1)}" letter-spacing="${custom.letterSpacing + 1}" fill="${textColor}">${escapeXml(displayName)}</text>${showSlogan ? `<text x="${cx}" y="${(cy + nameFs * 0.28 + subFs * 1.7).toFixed(1)}" text-anchor="middle" font-family="${escapeXml(custom.fontFamily)}, system-ui, sans-serif" font-weight="600" font-size="${(subFs * 0.92).toFixed(1)}" letter-spacing="2.2" fill="${subColor}">${escapeXml(subline.toUpperCase())}</text>` : ''}</g>` : ''}</svg>`;
  }

  // Horizontal layout (default)
  const vw = 680;
  const vh = 220;
  const markCx = 112;
  const markCy = vh / 2;
  const textX = markCx + 84 + gap;
  const nameY = subline ? vh / 2 + nameFs * 0.16 : vh / 2 + nameFs * 0.34;
  const showText = custom.layers.text;
  const showSlogan = custom.layers.slogan && Boolean(subline);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" width="${width ?? vw}" height="${height ?? vh}" role="img" aria-label="${escapeXml(displayName)}"><g data-layer="bg">${bgRect(vw, vh)}</g><g data-layer="brand-mark" transform="${markTransform(markCx, markCy, symScale * 1.18)}">${markInner}</g>${showText ? `<g data-layer="wordmark"><text x="${textX.toFixed(1)}" y="${nameY.toFixed(1)}" text-anchor="start" font-family="${escapeXml(custom.fontFamily)}, system-ui, sans-serif" font-weight="${custom.fontWeight}" font-size="${nameFs.toFixed(1)}" letter-spacing="${custom.letterSpacing}" fill="${textColor}">${escapeXml(displayName)}</text></g>` : ''}${showSlogan ? `<g data-layer="slogan"><text x="${textX.toFixed(1)}" y="${(nameY + subFs * 2.1).toFixed(1)}" text-anchor="start" font-family="${escapeXml(custom.fontFamily)}, system-ui, sans-serif" font-weight="500" font-size="${subFs.toFixed(1)}" letter-spacing="2.2" fill="${subColor}">${escapeXml(subline.toUpperCase())}</text></g>` : ''}</svg>`;
}

export function validateLogoSvg(
  svg: string,
  palette: ColorPalette3,
  brand: BrandInfo,
  transparentBg: boolean,
): ValidationResult {
  const checks: ValidationResult['checks'] = [];

  const hasXmlNs = svg.includes('xmlns="http://www.w3.org/2000/svg"');
  const hasViewBox = /viewBox="\d+(\.\d+)? \d+(\.\d+)? \d+(\.\d+)? \d+(\.\d+)?"/.test(svg);
  checks.push({
    id: 'xml-viewbox',
    label: 'Clean SVG markup & viewBox',
    ok: hasXmlNs && hasViewBox,
    detail: hasXmlNs && hasViewBox ? 'Scalable vector viewBox valid' : 'Missing xmlns or viewBox',
  });

  const noEmbeddedRaster = !/<image\b/i.test(svg) && !/data:image\//i.test(svg);
  checks.push({
    id: 'pure-vector',
    label: 'Pure vector (zero embedded raster)',
    ok: noEmbeddedRaster,
    detail: noEmbeddedRaster ? '100% editable vector paths & shapes' : 'Contains raster image tag',
  });

  const hasLayers = /data-layer=/.test(svg);
  checks.push({
    id: 'layered',
    label: 'Structured editable layers',
    ok: hasLayers,
    detail: hasLayers ? 'Grouped mark, accents, wordmark & slogan' : 'Flat structure',
  });

  checks.push({
    id: 'transparency',
    label: 'Alpha transparency preserved',
    ok: transparentBg ? !svg.includes('data-layer="bg"><rect') : true,
    detail: transparentBg ? 'No opaque background rect injected' : 'Custom solid background active',
  });

  const cr = contrastRatio(palette.primary.hex, '#FFFFFF');
  checks.push({
    id: 'contrast',
    label: 'Primary color contrast check',
    ok: cr >= 2.2,
    detail: `Contrast ratio vs. white: ${cr.toFixed(1)}:1`,
  });

  const nameOk = Boolean((brand.name || '').trim());
  checks.push({
    id: 'brand-text',
    label: 'Brand text & legibility',
    ok: nameOk,
    detail: nameOk ? `"${brand.name.trim()}" rendered cleanly` : 'Add a brand name in Step 1',
  });

  const passedCount = checks.filter((c) => c.ok).length;
  return {
    passed: passedCount >= checks.length - 1,
    score: Math.round((passedCount / checks.length) * 100),
    checks,
  };
}
