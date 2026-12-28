import React from 'react';
import { buildLogoSvgString, hexToLuminance } from '../svgBuilder';
import { loadSvgToImage } from '../exportEngine';
import type {
  BrandInfo,
  ColorPalette3,
  LogoConceptMeta,
  LogoCustomizations,
  LogoLayout,
  LogoVariationMode,
  MockupAdjustment,
  MockupTemplateConfig,
  TypographySystem,
} from '../types';

function esc(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function extractSvgInner(svg: string): { vw: number; vh: number; inner: string } {
  const vbMatch = svg.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
  const vw = vbMatch ? Number(vbMatch[1]) : 240;
  const vh = vbMatch ? Number(vbMatch[2]) : 240;
  const startIdx = svg.indexOf('>');
  const endIdx = svg.lastIndexOf('</svg>');
  const inner = startIdx >= 0 && endIdx > startIdx ? svg.slice(startIdx + 1, endIdx) : '';
  return { vw, vh, inner };
}

function placeInlineLogo(
  opts: {
    brand: BrandInfo;
    concept: LogoConceptMeta;
    palette: ColorPalette3;
    custom: LogoCustomizations;
    layout?: LogoLayout;
    iconOnly?: boolean;
    variation: LogoVariationMode;
    background?: string | null;
  },
  cx: number,
  cy: number,
  maxW: number,
  maxH: number,
  adj?: MockupAdjustment,
  extraTransform = '',
): string {
  const forcedMode = adj?.forceMode && adj.forceMode !== 'auto' ? adj.forceMode : opts.variation;
  const scaleAdj = adj?.logoScale ?? 1;
  const ox = ((adj?.offsetX ?? 0) / 100) * 160;
  const oy = ((adj?.offsetY ?? 0) / 100) * 120;

  const svg = buildLogoSvgString({
    brand: opts.brand,
    concept: opts.concept,
    palette: opts.palette,
    custom: opts.custom,
    layoutOverride: opts.layout,
    iconOnly: opts.iconOnly,
    variation: forcedMode,
    background: opts.background ?? null,
  });
  const { vw, vh, inner } = extractSvgInner(svg);
  const ratio = vw / Math.max(1, vh);
  let w = maxW * scaleAdj;
  let h = w / ratio;
  if (h > maxH * scaleAdj) {
    h = maxH * scaleAdj;
    w = h * ratio;
  }
  const s = w / vw;
  const tx = cx + ox - (vw * s) / 2;
  const ty = cy + oy - (vh * s) / 2;
  return `<g transform="${extraTransform} translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${s.toFixed(4)})">${inner}</g>`;
}

export interface BuildMockupParams {
  template: MockupTemplateConfig;
  brand: BrandInfo;
  concept: LogoConceptMeta;
  palette: ColorPalette3;
  custom: LogoCustomizations;
  typography: TypographySystem;
  adjustment?: MockupAdjustment;
}

/**
 * Generates pure self-contained vector SVG (viewBox 0 0 800 600) for all 16 built-in
 * brand mockups — zero nested <image> elements for flawless Canvas PNG export.
 */
export function buildMockupSceneSvg({
  template,
  brand,
  concept,
  palette,
  custom,
  typography,
  adjustment,
}: BuildMockupParams): string {
  const p = palette.primary.hex;
  const s = palette.secondary.hex;
  const a = palette.accent.hex;
  const pIsDark = hexToLuminance(p) < 0.45;
  const pText = pIsDark ? '#FFFFFF' : '#111827';
  const sText = hexToLuminance(s) < 0.45 ? '#FFFFFF' : '#111827';
  const brandName = (brand.name || 'Your Brand').trim();
  const slogan = (brand.slogan || 'Crafted for distinction').trim();
  const domain = (brand.domain || `www.${brandName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'brand'}.com`).trim();
  const email = `hello@${domain.replace(/^https?:\/\//i, '').replace(/^www\./i, '') || 'brand.com'}`;
  const headingFont = esc(typography.headingFont || custom.fontFamily);
  const bodyFont = esc(typography.bodyFont || 'Inter');
  const commonLogo = { brand, concept, palette, custom };

  const defs = `
    <defs>
      <filter id="sh1" x="-20%" y="-20%" width="145%" height="150%">
        <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#0F172A" flood-opacity="0.18"/>
      </filter>
      <filter id="shSm" x="-20%" y="-20%" width="145%" height="150%">
        <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#0F172A" flood-opacity="0.14"/>
      </filter>
      <linearGradient id="studioBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#EEF2F6"/>
        <stop offset="100%" stop-color="#DCE4EE"/>
      </linearGradient>
      <linearGradient id="darkWall" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#222A36"/>
        <stop offset="100%" stop-color="#111827"/>
      </linearGradient>
      <linearGradient id="brushed" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="100%" stop-color="#E5EBF2"/>
      </linearGradient>
      <linearGradient id="clothShade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#000000" stop-opacity="0.14"/>
        <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.06"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0.18"/>
      </linearGradient>
      <linearGradient id="cupShade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#000000" stop-opacity="0.16"/>
        <stop offset="28%" stop-color="#FFFFFF" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0.22"/>
      </linearGradient>
    </defs>`;

  let scene = '';

  switch (template.category) {
    case 'business-cards': {
      scene = `
        <rect width="800" height="600" fill="url(#studioBg)"/>
        <circle cx="720" cy="80" r="190" fill="${s}" opacity="0.09"/>
        <circle cx="90" cy="540" r="210" fill="${p}" opacity="0.06"/>
        <!-- Back card (Primary) -->
        <g transform="rotate(-7 290 250)" filter="url(#sh1)">
          <rect x="115" y="135" width="380" height="224" rx="14" fill="${p}"/>
          <rect x="115" y="347" width="380" height="12" rx="4" fill="${s}"/>
          <rect x="115" y="347" width="110" height="12" rx="4" fill="${a}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'vertical', variation: pIsDark ? 'white' : 'black' }, 305, 240, 210, 130, adjustment)}
        </g>
        <!-- Front card (White) -->
        <g transform="rotate(4 500 370)" filter="url(#sh1)">
          <rect x="305" y="255" width="390" height="230" rx="14" fill="#FFFFFF"/>
          <rect x="305" y="255" width="10" height="230" rx="4" fill="${s}"/>
          <rect x="650" y="255" width="45" height="6" fill="${a}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'horizontal', variation: 'full-color' }, 435, 315, 195, 62, adjustment)}
          <line x1="340" y1="364" x2="660" y2="364" stroke="#E2E8F0" stroke-width="1.5"/>
          <text x="340" y="395" font-family="${headingFont}, sans-serif" font-weight="700" font-size="16" fill="#0F172A">Alex Laurent</text>
          <text x="340" y="415" font-family="${bodyFont}, sans-serif" font-weight="500" font-size="11.5" fill="${s}">Founder &amp; Creative Director</text>
          <text x="340" y="444" font-family="${bodyFont}, sans-serif" font-size="11" fill="#475569">${esc(email)}</text>
          <text x="340" y="462" font-family="${bodyFont}, sans-serif" font-size="11" fill="#475569">${esc(domain)}  ·  +1 (555) 294-8810</text>
        </g>`;
      break;
    }

    case 'letterheads': {
      scene = `
        <rect width="800" height="600" fill="url(#studioBg)"/>
        <rect x="200" y="46" width="400" height="516" rx="6" fill="#FFFFFF" filter="url(#sh1)"/>
        <rect x="200" y="46" width="400" height="14" fill="${p}"/>
        <rect x="200" y="60" width="160" height="5" fill="${s}"/>
        <rect x="360" y="60" width="54" height="5" fill="${a}"/>
        ${placeInlineLogo({ ...commonLogo, layout: 'horizontal', variation: 'full-color' }, 315, 108, 175, 50, adjustment)}
        <text x="568" y="102" text-anchor="end" font-family="${bodyFont}, sans-serif" font-size="9.5" fill="#64748B">${esc(domain)}</text>
        <text x="568" y="117" text-anchor="end" font-family="${bodyFont}, sans-serif" font-size="9.5" fill="#64748B">${esc(email)}</text>
        <line x1="232" y1="146" x2="568" y2="146" stroke="#E2E8F0" stroke-width="1"/>
        <text x="232" y="184" font-family="${headingFont}, sans-serif" font-weight="700" font-size="13" fill="${p}">Official Brand Proposal</text>
        <text x="232" y="203" font-family="${bodyFont}, sans-serif" font-size="9.5" fill="#94A3B8">December 2026  ·  Ref #LB-2026-014</text>
        <g opacity="0.06">${placeInlineLogo({ ...commonLogo, iconOnly: true, variation: 'monochrome' }, 440, 360, 240, 240)}</g>
        <g fill="#CBD5E1">
          <rect x="232" y="228" width="320" height="7" rx="3.5"/>
          <rect x="232" y="244" width="336" height="7" rx="3.5"/>
          <rect x="232" y="260" width="290" height="7" rx="3.5"/>
          <rect x="232" y="292" width="330" height="7" rx="3.5"/>
          <rect x="232" y="308" width="310" height="7" rx="3.5"/>
          <rect x="232" y="324" width="336" height="7" rx="3.5"/>
          <rect x="232" y="340" width="240" height="7" rx="3.5"/>
          <rect x="232" y="372" width="300" height="7" rx="3.5"/>
          <rect x="232" y="388" width="265" height="7" rx="3.5"/>
        </g>
        <line x1="232" y1="452" x2="352" y2="452" stroke="${p}" stroke-width="1.5"/>
        <text x="232" y="470" font-family="${headingFont}, sans-serif" font-weight="700" font-size="11" fill="#0F172A">${esc(brandName)}</text>
        <text x="232" y="486" font-family="${bodyFont}, sans-serif" font-size="9.5" fill="#64748B">${esc(slogan)}</text>
        <rect x="200" y="544" width="400" height="18" fill="${p}"/>
        <rect x="200" y="544" width="90" height="18" fill="${s}"/>
        <text x="572" y="556" text-anchor="end" font-family="${bodyFont}, sans-serif" font-size="8.5" fill="#FFFFFF">${esc(domain)}</text>`;
      break;
    }

    case 'office-signage': {
      scene = `
        <rect width="800" height="600" fill="url(#darkWall)"/>
        <!-- Subtle architectural wall slats -->
        ${Array.from({ length: 18 }, (_, i) => `<rect x="${i * 46}" y="0" width="2" height="600" fill="#FFFFFF" opacity="0.035"/>`).join('')}
        <!-- Overhead spotlight cone -->
        <polygon points="240,0 560,0 680,600 120,600" fill="#FFFFFF" opacity="0.05"/>
        <!-- Mounted frosted acrylic / metal plaque -->
        <g filter="url(#sh1)">
          <rect x="145" y="138" width="510" height="310" rx="16" fill="url(#brushed)" stroke="#CBD5E1" stroke-width="2"/>
          <rect x="145" y="432" width="510" height="16" rx="4" fill="${p}"/>
          <rect x="145" y="432" width="160" height="16" rx="4" fill="${s}"/>
          <!-- 4 Metallic standoff bolts -->
          <circle cx="176" cy="168" r="10" fill="#94A3B8"/><circle cx="173" cy="165" r="4" fill="#E2E8F0"/>
          <circle cx="624" cy="168" r="10" fill="#94A3B8"/><circle cx="621" cy="165" r="4" fill="#E2E8F0"/>
          <circle cx="176" cy="404" r="10" fill="#94A3B8"/><circle cx="173" cy="401" r="4" fill="#E2E8F0"/>
          <circle cx="624" cy="404" r="10" fill="#94A3B8"/><circle cx="621" cy="401" r="4" fill="#E2E8F0"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'vertical', variation: 'full-color' }, 400, 278, 340, 200, adjustment)}
        </g>
        <text x="400" y="520" text-anchor="middle" font-family="${bodyFont}, sans-serif" letter-spacing="4" font-size="11" fill="#94A3B8">RECEPTION  ·  MAIN HEADQUARTERS</text>`;
      break;
    }

    case 'storefront-signage': {
      scene = `
        <rect width="800" height="600" fill="#CBD5E1"/>
        <!-- Building facade -->
        <rect x="52" y="42" width="696" height="516" fill="#E2E8F0" filter="url(#sh1)"/>
        <!-- Roof trim -->
        <rect x="44" y="34" width="712" height="18" fill="${p}"/>
        <!-- Main Illuminated Fascia Sign -->
        <rect x="82" y="88" width="636" height="132" rx="10" fill="${p}" filter="url(#sh1)"/>
        <rect x="82" y="210" width="636" height="10" fill="${s}"/>
        <rect x="82" y="210" width="180" height="10" fill="${a}"/>
        ${placeInlineLogo({ ...commonLogo, layout: 'horizontal', variation: pIsDark ? 'white' : 'black' }, 400, 148, 390, 92, adjustment)}
        <!-- Glass storefront windows -->
        <rect x="96" y="256" width="236" height="278" fill="#1E293B"/>
        <rect x="352" y="256" width="116" height="278" fill="#0F172A"/>
        <rect x="488" y="256" width="216" height="278" fill="#1E293B"/>
        <!-- Diagonal glass reflections -->
        <polygon points="96,256 170,256 96,420" fill="#FFFFFF" opacity="0.09"/>
        <polygon points="488,256 580,256 488,430" fill="#FFFFFF" opacity="0.09"/>
        <!-- Window decal mark -->
        ${placeInlineLogo({ ...commonLogo, iconOnly: true, variation: 'white' }, 214, 386, 108, 108, adjustment)}
        <text x="596" y="392" text-anchor="middle" font-family="${headingFont}, sans-serif" font-weight="700" font-size="14" fill="${s}" letter-spacing="2">OPEN DAILY</text>
        <text x="596" y="416" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-size="11" fill="#CBD5E1">${esc(domain)}</text>
        <!-- Door handle -->
        <rect x="444" y="376" width="8" height="44" rx="4" fill="${a}"/>
        <!-- Sidewalk -->
        <rect x="0" y="534" width="800" height="66" fill="#94A3B8"/>`;
      break;
    }

    case 'product-packaging': {
      scene = `
        <rect width="800" height="600" fill="url(#studioBg)"/>
        <ellipse cx="400" cy="498" rx="220" ry="32" fill="#0F172A" opacity="0.14"/>
        <!-- Isometric 3D retail box -->
        <g filter="url(#sh1)">
          <!-- Top lid -->
          <polygon points="400,82 610,164 400,248 190,164" fill="${s}"/>
          <!-- Left front face -->
          <polygon points="190,164 400,248 400,492 190,408" fill="${p}"/>
          <!-- Right side face -->
          <polygon points="400,248 610,164 610,408 400,492" fill="#FFFFFF"/>
          <!-- Side accent band -->
          <polygon points="400,440 610,356 610,382 400,466" fill="${a}"/>
          <!-- Front accent stripe -->
          <polygon points="190,378 400,462 400,478 190,394" fill="${a}"/>
          <!-- Top seam -->
          <line x1="295" y1="123" x2="505" y2="206" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="2"/>
          <!-- Logo on left dark panel -->
          ${placeInlineLogo({ ...commonLogo, layout: 'vertical', variation: pIsDark ? 'white' : 'black' }, 294, 314, 152, 128, adjustment)}
          <!-- Icon on right white panel -->
          ${placeInlineLogo({ ...commonLogo, iconOnly: true, variation: 'full-color' }, 508, 304, 86, 86)}
          <text x="508" y="422" text-anchor="middle" font-family="${headingFont}, sans-serif" font-weight="700" font-size="11" fill="${p}" letter-spacing="1.5">PREMIUM EDITION</text>
        </g>`;
      break;
    }

    case 'shopping-bags': {
      scene = `
        <rect width="800" height="600" fill="url(#studioBg)"/>
        <ellipse cx="400" cy="526" rx="190" ry="24" fill="#0F172A" opacity="0.14"/>
        <!-- Handles -->
        <path d="M332 184 C332 92 452 92 452 184" fill="none" stroke="${p}" stroke-width="11" stroke-linecap="round"/>
        <path d="M352 188 C352 104 470 104 470 188" fill="none" stroke="${s}" stroke-width="8" stroke-linecap="round" opacity="0.75"/>
        <!-- Bag body -->
        <g filter="url(#sh1)">
          <rect x="242" y="176" width="290" height="342" rx="4" fill="#FFFFFF"/>
          <!-- Side gusset -->
          <polygon points="532,176 588,200 588,500 532,518" fill="#E2E8F0"/>
          <polygon points="532,176 588,200 588,260 532,236" fill="${s}"/>
          <!-- Bottom band -->
          <rect x="242" y="458" width="290" height="60" fill="${p}"/>
          <rect x="242" y="450" width="290" height="8" fill="${a}"/>
          <!-- Eyelets -->
          <circle cx="332" cy="204" r="6" fill="#64748B"/>
          <circle cx="452" cy="204" r="6" fill="#64748B"/>
          <!-- Center logo -->
          ${placeInlineLogo({ ...commonLogo, layout: 'vertical', variation: 'full-color' }, 387, 336, 200, 155, adjustment)}
          <text x="387" y="494" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-size="11" letter-spacing="2" fill="${pText}">${esc(domain.toUpperCase())}</text>
        </g>`;
      break;
    }

    case 't-shirts': {
      scene = `
        <rect width="800" height="600" fill="url(#studioBg)"/>
        <!-- Front T-shirt (Primary color) -->
        <g transform="translate(46 66)" filter="url(#sh1)">
          <path d="M126 30 C148 56 196 56 218 30 L282 54 L344 134 L294 176 L264 138 L264 434 L80 434 L80 138 L50 176 L0 134 L62 54 Z" fill="${p}"/>
          <path d="M126 30 C148 56 196 56 218 30 L282 54 L344 134 L294 176 L264 138 L264 434 L80 434 L80 138 L50 176 L0 134 L62 54 Z" fill="url(#clothShade)"/>
          <path d="M126 30 C148 70 196 70 218 30" fill="none" stroke="${s}" stroke-width="6"/>
          <rect x="80" y="408" width="184" height="10" fill="${s}"/>
          <rect x="80" y="408" width="60" height="10" fill="${a}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'vertical', variation: pIsDark ? 'white' : 'black' }, 172, 198, 128, 108, adjustment)}
          <text x="172" y="468" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-weight="600" font-size="11" fill="#475569">FRONT — CHEST EMBLEM</text>
        </g>
        <!-- Back T-shirt (White) -->
        <g transform="translate(426 66)" filter="url(#sh1)">
          <path d="M126 30 C148 48 196 48 218 30 L282 54 L344 134 L294 176 L264 138 L264 434 L80 434 L80 138 L50 176 L0 134 L62 54 Z" fill="#FFFFFF"/>
          <path d="M126 30 C148 48 196 48 218 30 L282 54 L344 134 L294 176 L264 138 L264 434 L80 434 L80 138 L50 176 L0 134 L62 54 Z" fill="url(#clothShade)" opacity="0.25"/>
          <rect x="80" y="408" width="184" height="10" fill="${p}"/>
          <rect x="132" y="408" width="64" height="10" fill="${a}"/>
          ${placeInlineLogo({ ...commonLogo, iconOnly: true, variation: 'full-color' }, 172, 150, 52, 52)}
          <text x="172" y="218" text-anchor="middle" font-family="${headingFont}, sans-serif" font-weight="800" font-size="15" fill="${p}" letter-spacing="1.5">${esc(brandName.toUpperCase())}</text>
          <text x="172" y="242" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-size="10.5" fill="#64748B">${esc(domain)}</text>
          <text x="172" y="468" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-weight="600" font-size="11" fill="#475569">BACK — TEAM UNIFORM</text>
        </g>`;
      break;
    }

    case 'coffee-cups': {
      scene = `
        <rect width="800" height="600" fill="url(#studioBg)"/>
        <ellipse cx="290" cy="492" rx="95" ry="18" fill="#0F172A" opacity="0.16"/>
        <ellipse cx="535" cy="492" rx="115" ry="20" fill="#0F172A" opacity="0.16"/>
        <!-- Takeaway coffee cup -->
        <g filter="url(#sh1)">
          <polygon points="200,152 380,152 356,482 224,482" fill="#FFFFFF"/>
          <polygon points="206,248 374,248 364,386 216,386" fill="${p}"/>
          <rect x="210" y="378" width="160" height="8" fill="${a}"/>
          <polygon points="200,152 380,152 356,482 224,482" fill="url(#cupShade)"/>
          <!-- Lid -->
          <rect x="184" y="130" width="212" height="26" rx="8" fill="${s}"/>
          <polygon points="198,130 220,104 360,104 382,130" fill="${p}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'vertical', variation: pIsDark ? 'white' : 'black' }, 290, 314, 134, 96, adjustment)}
        </g>
        <!-- Ceramic Mug -->
        <g filter="url(#sh1)">
          <path d="M622 268 C684 268 684 422 622 422" fill="none" stroke="#FFFFFF" stroke-width="26" stroke-linecap="round"/>
          <path d="M622 268 C684 268 684 422 622 422" fill="none" stroke="#CBD5E1" stroke-width="2" opacity="0.6"/>
          <rect x="434" y="232" width="194" height="250" rx="16" fill="#FFFFFF"/>
          <rect x="434" y="454" width="194" height="28" rx="6" fill="${p}"/>
          <rect x="434" y="446" width="194" height="8" fill="${s}"/>
          <rect x="434" y="232" width="194" height="250" rx="16" fill="url(#cupShade)" opacity="0.45"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'vertical', variation: 'full-color' }, 531, 336, 138, 118, adjustment)}
        </g>`;
      break;
    }

    case 'website-homepage': {
      scene = `
        <rect width="800" height="600" fill="url(#studioBg)"/>
        <!-- Desktop Browser Window -->
        <g filter="url(#sh1)">
          <rect x="64" y="64" width="672" height="472" rx="14" fill="#FFFFFF"/>
          <!-- Title bar -->
          <path d="M64 78 A14 14 0 0 1 78 64 L722 64 A14 14 0 0 1 736 78 L736 104 L64 104 Z" fill="#F1F5F9"/>
          <circle cx="92" cy="84" r="6" fill="#EF4444"/><circle cx="112" cy="84" r="6" fill="#F59E0B"/><circle cx="132" cy="84" r="6" fill="#10B981"/>
          <rect x="206" y="73" width="388" height="22" rx="11" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="400" y="88" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-size="10.5" fill="#64748B">https://${esc(domain.replace(/^https?:\/\//i, ''))}</text>
          <!-- Site Nav -->
          ${placeInlineLogo({ ...commonLogo, layout: 'horizontal', variation: 'full-color' }, 168, 138, 152, 42, adjustment)}
          <g font-family="${bodyFont}, sans-serif" font-size="11" fill="#475569">
            <text x="424" y="142">Services</text><text x="488" y="142">About</text><text x="540" y="142">Cases</text>
          </g>
          <rect x="608" y="122" width="96" height="32" rx="8" fill="${s}"/>
          <text x="656" y="142" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-weight="700" font-size="11" fill="${sText}">Get Started</text>
          <!-- Hero Banner -->
          <rect x="88" y="172" width="624" height="206" rx="14" fill="${p}"/>
          <circle cx="628" cy="260" r="102" fill="${s}" opacity="0.22"/>
          <circle cx="654" cy="300" r="60" fill="${a}" opacity="0.22"/>
          <rect x="122" y="212" width="90" height="8" rx="4" fill="${a}"/>
          <text x="122" y="256" font-family="${headingFont}, sans-serif" font-weight="800" font-size="30" fill="${pText}">${esc(brandName)}</text>
          <text x="122" y="286" font-family="${bodyFont}, sans-serif" font-size="13.5" fill="${pText}" opacity="0.82">${esc(slogan)}</text>
          <rect x="122" y="310" width="136" height="36" rx="8" fill="${s}"/>
          <text x="190" y="332" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-weight="700" font-size="11.5" fill="${sText}">Explore Now</text>
          <!-- 3 Feature Cards -->
          <rect x="88" y="400" width="196" height="108" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
          <rect x="108" y="420" width="32" height="8" rx="4" fill="${s}"/>
          <rect x="108" y="440" width="140" height="10" rx="5" fill="#CBD5E1"/>
          <rect x="108" y="460" width="110" height="8" rx="4" fill="#E2E8F0"/>
          <rect x="302" y="400" width="196" height="108" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
          <rect x="322" y="420" width="32" height="8" rx="4" fill="${a}"/>
          <rect x="322" y="440" width="140" height="10" rx="5" fill="#CBD5E1"/>
          <rect x="322" y="460" width="110" height="8" rx="4" fill="#E2E8F0"/>
          <rect x="516" y="400" width="196" height="108" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
          <rect x="536" y="420" width="32" height="8" rx="4" fill="${p}"/>
          <rect x="536" y="440" width="140" height="10" rx="5" fill="#CBD5E1"/>
          <rect x="536" y="460" width="110" height="8" rx="4" fill="#E2E8F0"/>
        </g>`;
      break;
    }

    case 'social-profiles': {
      scene = `
        <rect width="800" height="600" fill="url(#studioBg)"/>
        <g filter="url(#sh1)">
          <rect x="104" y="84" width="592" height="432" rx="18" fill="#FFFFFF"/>
          <!-- Cover Banner -->
          <path d="M104 102 A18 18 0 0 1 122 84 L678 84 A18 18 0 0 1 696 102 L696 276 L104 276 Z" fill="${p}"/>
          <circle cx="620" cy="140" r="96" fill="${s}" opacity="0.22"/>
          <rect x="104" y="268" width="592" height="8" fill="${a}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'horizontal', variation: pIsDark ? 'white' : 'black' }, 446, 178, 280, 96, adjustment)}
          <!-- Avatar circle -->
          <circle cx="196" cy="276" r="62" fill="#FFFFFF"/>
          <circle cx="196" cy="276" r="54" fill="${p}"/>
          ${placeInlineLogo({ ...commonLogo, iconOnly: true, variation: pIsDark ? 'white' : 'black' }, 196, 276, 72, 72)}
          <!-- Profile Meta -->
          <text x="140" y="376" font-family="${headingFont}, sans-serif" font-weight="800" font-size="24" fill="#0F172A">${esc(brandName)}</text>
          <text x="140" y="400" font-family="${bodyFont}, sans-serif" font-size="13" fill="#64748B">@${esc(brandName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'brand')}  ·  ${esc(brand.industry || 'Official Page')}</text>
          <text x="140" y="432" font-family="${bodyFont}, sans-serif" font-size="13.5" fill="#334155">${esc(slogan)}</text>
          <rect x="540" y="346" width="124" height="38" rx="19" fill="${s}"/>
          <text x="602" y="370" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-weight="700" font-size="13" fill="${sText}">Follow</text>
          <line x1="140" y1="458" x2="664" y2="458" stroke="#E2E8F0"/>
          <g font-family="${bodyFont}, sans-serif" font-size="12.5" font-weight="700" fill="${p}">
            <text x="140" y="490">24.8K Followers</text>
            <text x="290" y="490" fill="#64748B" font-weight="500">186 Posts</text>
            <text x="410" y="490" fill="${s}">${esc(domain)}</text>
          </g>
        </g>`;
      break;
    }

    case 'social-posts': {
      scene = `
        <rect width="800" height="600" fill="url(#studioBg)"/>
        <g filter="url(#sh1)">
          <rect x="190" y="36" width="420" height="528" rx="18" fill="#FFFFFF"/>
          <!-- Post Header -->
          <circle cx="228" cy="74" r="18" fill="${p}"/>
          ${placeInlineLogo({ ...commonLogo, iconOnly: true, variation: pIsDark ? 'white' : 'black' }, 228, 74, 24, 24)}
          <text x="258" y="72" font-family="${headingFont}, sans-serif" font-weight="700" font-size="13" fill="#0F172A">${esc(brandName)}</text>
          <text x="258" y="88" font-family="${bodyFont}, sans-serif" font-size="10.5" fill="#64748B">Sponsored · ${esc(brand.industry || 'Official')}</text>
          <!-- Square Post Artwork -->
          <rect x="190" y="108" width="420" height="360" fill="${p}"/>
          <circle cx="560" cy="148" r="120" fill="${s}" opacity="0.22"/>
          <circle cx="220" cy="430" r="95" fill="${a}" opacity="0.18"/>
          <rect x="190" y="458" width="420" height="10" fill="${s}"/>
          <rect x="190" y="458" width="120" height="10" fill="${a}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'vertical', variation: pIsDark ? 'white' : 'black' }, 400, 260, 240, 165, adjustment)}
          <text x="400" y="400" text-anchor="middle" font-family="${headingFont}, sans-serif" font-weight="700" font-size="15" fill="${pText}">${esc(slogan)}</text>
          <text x="400" y="426" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-size="11.5" fill="${s}">${esc(domain)}</text>
          <!-- Footer Reaction Bar -->
          <g fill="none" stroke="#334155" stroke-width="2" stroke-linecap="round">
            <path d="M222 500 C216 490 202 492 204 506 C206 516 222 524 222 524 C222 524 238 516 240 506 C242 492 228 490 222 500 Z"/>
            <circle cx="272" cy="508" r="12"/>
            <path d="M306 500 L330 508 L314 522 Z"/>
          </g>
          <text x="582" y="512" text-anchor="end" font-family="${bodyFont}, sans-serif" font-weight="700" font-size="11.5" fill="#475569">1,284 likes</text>
          <text x="210" y="546" font-family="${bodyFont}, sans-serif" font-size="11" fill="#475569"><tspan font-weight="700" fill="#0F172A">${esc(brandName)}</tspan>  New brand identity live now.</text>
        </g>`;
      break;
    }

    case 'product-labels': {
      scene = `
        <rect width="800" height="600" fill="url(#studioBg)"/>
        <!-- Circular Artisan Seal Sticker -->
        <g filter="url(#sh1)">
          <circle cx="250" cy="296" r="144" fill="#FFFFFF"/>
          <circle cx="250" cy="296" r="130" fill="none" stroke="${p}" stroke-width="5"/>
          <circle cx="250" cy="296" r="120" fill="none" stroke="${s}" stroke-width="2" stroke-dasharray="6 5"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'vertical', variation: 'full-color' }, 250, 290, 175, 130, adjustment)}
          <text x="250" y="388" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-weight="700" font-size="9.5" letter-spacing="2.2" fill="${p}">EST. ${new Date().getFullYear()} · ORIGINAL</text>
        </g>
        <!-- Bottle / Wrap Label -->
        <g filter="url(#sh1)">
          <rect x="444" y="138" width="256" height="330" rx="14" fill="${p}"/>
          <rect x="444" y="138" width="256" height="46" rx="10" fill="${s}"/>
          <rect x="444" y="180" width="256" height="6" fill="${a}"/>
          <text x="572" y="166" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-weight="700" font-size="11" letter-spacing="2.5" fill="${sText}">SMALL BATCH</text>
          ${placeInlineLogo({ ...commonLogo, layout: 'vertical', variation: pIsDark ? 'white' : 'black' }, 572, 296, 170, 130, adjustment)}
          <line x1="484" y1="388" x2="660" y2="388" stroke="${a}" stroke-width="2"/>
          <text x="572" y="416" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-size="10.5" fill="${pText}" opacity="0.85">${esc(slogan.slice(0, 30))}</text>
          <text x="572" y="442" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-size="10" fill="${s}">250 ML  ·  ${esc(domain)}</text>
        </g>`;
      break;
    }

    case 'envelopes': {
      scene = `
        <rect width="800" height="600" fill="url(#studioBg)"/>
        <!-- Back open envelope -->
        <g transform="rotate(-5 350 200)" filter="url(#sh1)">
          <rect x="132" y="150" width="430" height="232" rx="8" fill="${p}"/>
          <polygon points="132,150 347,48 562,150" fill="${s}"/>
          <polygon points="154,150 347,70 540,150" fill="#FFFFFF" opacity="0.92"/>
          <circle cx="347" cy="150" r="24" fill="${a}"/>
          ${placeInlineLogo({ ...commonLogo, iconOnly: true, variation: 'white' }, 347, 150, 26, 26)}
        </g>
        <!-- Front mailing envelope -->
        <g transform="rotate(3 460 390)" filter="url(#sh1)">
          <rect x="236" y="266" width="450" height="248" rx="8" fill="#FFFFFF"/>
          <rect x="236" y="266" width="14" height="248" fill="${p}"/>
          <rect x="250" y="266" width="6" height="248" fill="${s}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'horizontal', variation: 'full-color' }, 362, 326, 178, 52, adjustment)}
          <rect x="614" y="294" width="44" height="54" rx="4" fill="#F1F5F9" stroke="${s}" stroke-width="2" stroke-dasharray="4 3"/>
          <g fill="#CBD5E1">
            <rect x="424" y="408" width="184" height="8" rx="4"/>
            <rect x="424" y="426" width="148" height="8" rx="4"/>
            <rect x="424" y="444" width="120" height="8" rx="4"/>
          </g>
          <text x="278" y="488" font-family="${bodyFont}, sans-serif" font-size="10.5" fill="#64748B">${esc(domain)}</text>
        </g>`;
      break;
    }

    case 'stationery': {
      // Flat-lay Corporate Identity Kit inspired by attached reference boards
      scene = `
        <rect width="800" height="600" fill="#E6EBF1"/>
        <!-- Subtle dot grid desk mat -->
        ${Array.from({ length: 16 }, (_, r) =>
          Array.from({ length: 20 }, (__, c) => `<circle cx="${c * 42 + 12}" cy="${r * 40 + 12}" r="1.2" fill="#94A3B8" opacity="0.22"/>`).join('')
        ).join('')}
        <!-- 1. Letterhead (top-left) -->
        <g filter="url(#shSm)">
          <rect x="42" y="40" width="186" height="252" rx="4" fill="#FFFFFF"/>
          <rect x="42" y="40" width="186" height="10" fill="${p}"/>
          <rect x="42" y="50" width="70" height="4" fill="${s}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'horizontal', variation: 'full-color' }, 104, 80, 96, 28, adjustment)}
          <g fill="#CBD5E1">${Array.from({ length: 9 }, (_, i) => `<rect x="58" y="${116 + i * 14}" width="${i % 3 === 2 ? 110 : 150}" height="5" rx="2.5"/>`).join('')}</g>
          <rect x="42" y="280" width="186" height="12" fill="${p}"/>
        </g>
        <!-- 2. Ceramic Mug (top-center-left) -->
        <g filter="url(#shSm)">
          <circle cx="298" cy="96" r="44" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
          <circle cx="298" cy="96" r="30" fill="${p}"/>
          ${placeInlineLogo({ ...commonLogo, iconOnly: true, variation: pIsDark ? 'white' : 'black' }, 298, 96, 36, 36)}
        </g>
        <!-- 3. Pen & Pencil -->
        <g filter="url(#shSm)">
          <rect x="276" y="172" width="14" height="118" rx="7" fill="${p}"/>
          <rect x="276" y="192" width="14" height="14" fill="${a}"/>
          <rect x="306" y="172" width="12" height="118" rx="5" fill="${s}"/>
        </g>
        <!-- 4. Hardcover Notebook (center) -->
        <g filter="url(#shSm)">
          <rect x="352" y="48" width="148" height="214" rx="8" fill="${p}"/>
          <rect x="352" y="48" width="18" height="214" rx="4" fill="${s}"/>
          <rect x="478" y="48" width="6" height="214" fill="${a}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'vertical', variation: pIsDark ? 'white' : 'black' }, 430, 148, 86, 74, adjustment)}
        </g>
        <!-- 5. Envelope (top-right) -->
        <g filter="url(#shSm)">
          <rect x="530" y="48" width="114" height="74" rx="4" fill="#FFFFFF"/>
          <polygon points="530,48 587,88 644,48" fill="${s}"/>
          <rect x="530" y="136" width="114" height="72" rx="4" fill="${p}"/>
          <rect x="530" y="198" width="114" height="10" fill="${a}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'horizontal', variation: pIsDark ? 'white' : 'black' }, 587, 168, 86, 28)}
        </g>
        <!-- 6. Tote / Shopping Bag (right) -->
        <g filter="url(#shSm)">
          <path d="M694 98 C694 56 742 56 742 98" fill="none" stroke="${p}" stroke-width="6"/>
          <rect x="668" y="96" width="102" height="166" rx="4" fill="#FFFFFF"/>
          <rect x="668" y="230" width="102" height="32" fill="${p}"/>
          <rect x="668" y="224" width="102" height="6" fill="${a}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'vertical', variation: 'full-color' }, 719, 162, 70, 56)}
        </g>
        <!-- 7. ID Badge (bottom-left) -->
        <g filter="url(#shSm)">
          <rect x="56" y="330" width="106" height="156" rx="10" fill="#FFFFFF"/>
          <rect x="56" y="330" width="106" height="44" rx="8" fill="${p}"/>
          <rect x="92" y="318" width="34" height="18" rx="4" fill="${s}"/>
          <circle cx="109" cy="404" r="24" fill="#E2E8F0"/>
          ${placeInlineLogo({ ...commonLogo, iconOnly: true, variation: 'full-color' }, 109, 404, 30, 30)}
          <rect x="74" y="442" width="70" height="8" rx="4" fill="${p}"/>
          <rect x="84" y="458" width="50" height="6" rx="3" fill="${s}"/>
        </g>
        <!-- 8. Folder & CD Sleeve (bottom-center) -->
        <g filter="url(#shSm)">
          <rect x="192" y="328" width="210" height="218" rx="8" fill="${p}"/>
          <rect x="192" y="518" width="210" height="28" rx="4" fill="${s}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'vertical', variation: pIsDark ? 'white' : 'black' }, 297, 418, 128, 96, adjustment)}
        </g>
        <!-- 9. Stacked Business Cards -->
        <g filter="url(#shSm)">
          <rect x="434" y="328" width="144" height="84" rx="6" fill="#FFFFFF"/>
          <rect x="434" y="404" width="144" height="8" fill="${s}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'horizontal', variation: 'full-color' }, 506, 366, 106, 32)}
          <rect x="434" y="432" width="144" height="84" rx="6" fill="${p}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'horizontal', variation: pIsDark ? 'white' : 'black' }, 506, 474, 106, 32)}
        </g>
        <!-- 10. Smartphone preview (bottom-right) -->
        <g filter="url(#shSm)">
          <rect x="614" y="314" width="134" height="236" rx="22" fill="#0F172A"/>
          <rect x="622" y="326" width="118" height="212" rx="14" fill="${p}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'vertical', variation: pIsDark ? 'white' : 'black' }, 681, 424, 86, 70)}
          <rect x="646" y="492" width="70" height="10" rx="5" fill="${a}"/>
        </g>
        <text x="400" y="578" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-weight="600" letter-spacing="3" font-size="10.5" fill="#475569">${esc(brandName.toUpperCase())}  ·  COMPLETE BRAND STATIONERY KIT</text>`;
      break;
    }

    case 'mobile-app-icons': {
      scene = `
        <rect width="800" height="600" fill="url(#studioBg)"/>
        <!-- 3 large app icon showcases -->
        <g filter="url(#sh1)">
          <!-- Primary -->
          <rect x="120" y="138" width="164" height="164" rx="38" fill="${p}"/>
          ${placeInlineLogo({ ...commonLogo, iconOnly: true, variation: pIsDark ? 'white' : 'black' }, 202, 220, 102, 102, adjustment)}
          <text x="202" y="334" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-weight="700" font-size="12" fill="#334155">Primary Icon</text>
          <!-- White -->
          <rect x="318" y="138" width="164" height="164" rx="38" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
          ${placeInlineLogo({ ...commonLogo, iconOnly: true, variation: 'full-color' }, 400, 220, 102, 102, adjustment)}
          <text x="400" y="334" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-weight="700" font-size="12" fill="#334155">Light App Icon</text>
          <!-- Secondary -->
          <rect x="516" y="138" width="164" height="164" rx="38" fill="${s}"/>
          ${placeInlineLogo({ ...commonLogo, iconOnly: true, variation: hexToLuminance(s) < 0.45 ? 'white' : 'black' }, 598, 220, 102, 102, adjustment)}
          <text x="598" y="334" text-anchor="middle" font-family="${bodyFont}, sans-serif" font-weight="700" font-size="12" fill="#334155">Accent Edition</text>
        </g>
        <!-- Homescreen Dock Bar -->
        <g filter="url(#shSm)">
          <rect x="150" y="400" width="500" height="114" rx="30" fill="#FFFFFF" fill-opacity="0.78" stroke="#FFFFFF" stroke-width="2"/>
          <rect x="182" y="421" width="72" height="72" rx="18" fill="#CBD5E1"/>
          <rect x="278" y="421" width="72" height="72" rx="18" fill="#94A3B8"/>
          <rect x="374" y="421" width="72" height="72" rx="18" fill="${p}"/>
          ${placeInlineLogo({ ...commonLogo, iconOnly: true, variation: pIsDark ? 'white' : 'black' }, 410, 457, 44, 44)}
          <rect x="470" y="421" width="72" height="72" rx="18" fill="#CBD5E1"/>
          <rect x="566" y="421" width="54" height="72" rx="18" fill="#E2E8F0"/>
        </g>`;
      break;
    }

    case 'email-signatures':
    default: {
      scene = `
        <rect width="800" height="600" fill="url(#studioBg)"/>
        <g filter="url(#sh1)">
          <rect x="76" y="106" width="648" height="388" rx="16" fill="#FFFFFF"/>
          <!-- Email client header -->
          <path d="M76 122 A16 16 0 0 1 92 106 L708 106 A16 16 0 0 1 724 122 L724 166 L76 166 Z" fill="#F8FAFC"/>
          <line x1="76" y1="166" x2="724" y2="166" stroke="#E2E8F0"/>
          <text x="112" y="141" font-family="${bodyFont}, sans-serif" font-weight="600" font-size="12" fill="#475569">Subject:  Welcome to ${esc(brandName)}</text>
          <!-- Email Body Placeholder -->
          <g fill="#E2E8F0">
            <rect x="112" y="198" width="460" height="10" rx="5"/>
            <rect x="112" y="218" width="520" height="10" rx="5"/>
            <rect x="112" y="238" width="380" height="10" rx="5"/>
          </g>
          <text x="112" y="286" font-family="${bodyFont}, sans-serif" font-size="12.5" fill="#475569">Best regards,</text>
          <!-- Signature Block -->
          <rect x="112" y="312" width="576" height="148" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
          <rect x="112" y="312" width="8" height="148" rx="4" fill="${p}"/>
          <rect x="112" y="424" width="8" height="36" fill="${a}"/>
          ${placeInlineLogo({ ...commonLogo, layout: 'vertical', variation: 'full-color' }, 216, 386, 134, 96, adjustment)}
          <line x1="306" y1="336" x2="306" y2="436" stroke="${s}" stroke-width="2"/>
          <text x="332" y="358" font-family="${headingFont}, sans-serif" font-weight="800" font-size="20" fill="${p}">Alex Laurent</text>
          <text x="332" y="378" font-family="${bodyFont}, sans-serif" font-weight="600" font-size="12" fill="${s}">Founder &amp; Managing Director  ·  ${esc(brandName)}</text>
          <text x="332" y="406" font-family="${bodyFont}, sans-serif" font-size="11.5" fill="#475569">${esc(email)}   |   +1 (555) 294-8810</text>
          <text x="332" y="426" font-family="${bodyFont}, sans-serif" font-size="11.5" fill="${p}">${esc(domain)}</text>
        </g>`;
      break;
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" role="img" aria-label="${esc(template.name)}">${defs}${scene}</svg>`;
}

export async function exportMockupToPngBlob(params: BuildMockupParams): Promise<Blob> {
  const { template, brand, concept, palette, custom, adjustment } = params;
  const width = template.exportWidth || 1600;
  const height = template.exportHeight || 1200;

  if (template.isCustom && template.customImageUrl && template.customLogoZone) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas unavailable');

    const bgImg = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.crossOrigin = 'anonymous';
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = template.customImageUrl!;
    });
    ctx.drawImage(bgImg, 0, 0, width, height);

    const z = template.customLogoZone;
    const mode: LogoVariationMode =
      adjustment?.forceMode && adjustment.forceMode !== 'auto'
        ? adjustment.forceMode
        : z.logoMode ?? 'full-color';
    const logoSvg = buildLogoSvgString({
      brand,
      concept,
      palette,
      custom,
      variation: mode,
      background: null,
    });
    const logoImg = await loadSvgToImage(logoSvg);

    const scale = adjustment?.logoScale ?? 1;
    const ox = ((adjustment?.offsetX ?? 0) / 100) * width * 0.25;
    const oy = ((adjustment?.offsetY ?? 0) / 100) * height * 0.25;
    const boxW = (z.width / 100) * width * scale;
    const boxH = (z.height / 100) * height * scale;
    const cx = (z.x / 100) * width + ox;
    const cy = (z.y / 100) * height + oy;

    const ratio = logoImg.naturalWidth / Math.max(1, logoImg.naturalHeight);
    let drawW = boxW;
    let drawH = drawW / ratio;
    if (drawH > boxH) {
      drawH = boxH;
      drawW = drawH * ratio;
    }

    ctx.save();
    ctx.globalAlpha = z.opacity ?? 1;
    ctx.translate(cx, cy);
    if (z.rotation) ctx.rotate((z.rotation * Math.PI) / 180);
    ctx.drawImage(logoImg, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();

    return new Promise((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Export failed'))), 'image/png');
    });
  }

  const svg = buildMockupSceneSvg(params);
  const img = await loadSvgToImage(svg);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, width, height);

  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Mockup export failed'))), 'image/png');
  });
}

export const MockupPreview: React.FC<BuildMockupParams & { className?: string }> = (props) => {
  const { template, brand, concept, palette, custom, adjustment, className = '' } = props;

  if (template.isCustom && template.customImageUrl && template.customLogoZone) {
    const z = template.customLogoZone;
    const mode: LogoVariationMode =
      adjustment?.forceMode && adjustment.forceMode !== 'auto'
        ? adjustment.forceMode
        : z.logoMode ?? 'full-color';
    const logoSvg = buildLogoSvgString({
      brand,
      concept,
      palette,
      custom,
      variation: mode,
      background: null,
    });
    const logoSrc = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(logoSvg)}`;
    const scale = adjustment?.logoScale ?? 1;
    const ox = (adjustment?.offsetX ?? 0) * 0.25;
    const oy = (adjustment?.offsetY ?? 0) * 0.25;

    return (
      <div className={`relative w-full aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-900 ${className}`}>
        <img
          src={template.customImageUrl}
          alt={template.name}
          className="w-full h-full object-cover select-none"
          draggable={false}
        />
        <img
          src={logoSrc}
          alt={`${brand.name || 'Brand'} logo`}
          style={{
            position: 'absolute',
            left: `${z.x + ox}%`,
            top: `${z.y + oy}%`,
            width: `${z.width * scale}%`,
            height: `${z.height * scale}%`,
            transform: `translate(-50%, -50%) rotate(${z.rotation ?? 0}deg)`,
            opacity: z.opacity ?? 1,
            objectFit: 'contain',
          }}
          className="pointer-events-none select-none"
          draggable={false}
        />
      </div>
    );
  }

  const svg = buildMockupSceneSvg(props);
  const src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  return (
    <div className={`relative w-full aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-900 ${className}`}>
      <img
        src={src}
        alt={`${template.name} mockup for ${brand.name || 'brand'}`}
        className="w-full h-full object-cover select-none"
        draggable={false}
      />
    </div>
  );
};
