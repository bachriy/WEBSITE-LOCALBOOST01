export type BrandStyle =
  | 'minimalist'
  | 'modern'
  | 'luxury'
  | 'elegant'
  | 'corporate'
  | 'creative'
  | 'geometric'
  | 'vintage'
  | 'futuristic'
  | 'playful';

export type LogoMethod = 'lettermark' | 'symbol';

export type LogoLayout = 'horizontal' | 'vertical' | 'integrated';

export type LogoVariationMode =
  | 'full-color'
  | 'black'
  | 'white'
  | 'monochrome'
  | 'grayscale'
  | 'transparent';

export type PaletteCategory =
  | 'luxury'
  | 'modern'
  | 'corporate'
  | 'technology'
  | 'creative'
  | 'elegant'
  | 'nature'
  | 'bold'
  | 'neutral'
  | 'warm';

export type LibraryCategory =
  | 'geometric'
  | 'abstract'
  | 'minimalist'
  | 'monogram'
  | 'negative-space'
  | 'symmetrical'
  | 'organic'
  | 'emblem'
  | 'typographic'
  | 'creative-symbol';

export type MockupCategory =
  | 'business-cards'
  | 'letterheads'
  | 'office-signage'
  | 'storefront-signage'
  | 'product-packaging'
  | 'shopping-bags'
  | 't-shirts'
  | 'coffee-cups'
  | 'website-homepage'
  | 'social-profiles'
  | 'social-posts'
  | 'product-labels'
  | 'envelopes'
  | 'stationery'
  | 'mobile-app-icons'
  | 'email-signatures';

export interface BrandInfo {
  name: string;
  domain: string;
  slogan: string;
  industry: string;
  style: BrandStyle;
  initialsOverride: string;
}

export interface ColorRole {
  name: string;
  hex: string;
}

export interface ColorPalette3 {
  id: string;
  name: string;
  category: PaletteCategory;
  styles: BrandStyle[];
  /** 60% Primary (main background / dominant visual surface) */
  primary: ColorRole;
  /** 30% Secondary (supporting elements & secondary surfaces) */
  secondary: ColorRole;
  /** 10% Accent (highlights, details, callouts) */
  accent: ColorRole;
}

export interface FontOption {
  id: string;
  family: string;
  label: string;
  category: 'sans' | 'serif' | 'display' | 'mono';
  weights: number[];
  googleQuery: string;
  license: string;
  styles: BrandStyle[];
}

export interface TypographySystem {
  primaryFont: string;
  secondaryFont: string;
  headingFont: string;
  bodyFont: string;
}

export interface LogoConceptMeta {
  id: string;
  name: string;
  method: LogoMethod;
  category: LibraryCategory;
  description: string;
  /** Extra SVG elements appended inside 200x200 viewBox. Uses tokens {{P}}, {{S}}, {{A}}, {{BG}}, {{FG}}, {{STROKE}}, {{INIT}}, {{NAME}} */
  svgTemplate: string;
  /** Recommended font family category */
  suggestedFontCategory: 'sans' | 'serif' | 'display' | 'mono';
  /** Lettermark font scale multiplier */
  textScale?: number;
  /** Recommended stroke width for geometric elements */
  defaultStroke?: number;
  /** Whether the geometry inherently frames text inside it (great for 'integrated' layout) */
  supportsIntegratedText?: boolean;
  /** Default text color mode inside lettermark */
  letterColorMode?: 'light' | 'primary' | 'secondary' | 'accent';
}

export interface LogoCustomizations {
  fontFamily: string;
  fontWeight: number;
  letterSize: number;       // 0.65 to 1.45
  letterSpacing: number;    // -2 to 18 (SVG units)
  symbolSize: number;       // 0.65 to 1.45
  symbolTextGap: number;    // 8 to 56
  logoScale: number;        // 0.7 to 1.3
  shapeProportion: number;  // 0.8 to 1.25
  strokeScale: number;      // 0.5 to 2.0
  rotation: number;         // -45 to 45 deg
  alignment: 'left' | 'center' | 'right';
  geometricFrame: 'none' | 'circle' | 'rounded-square' | 'hexagon' | 'diamond' | 'ring' | 'underline';
  layout: LogoLayout;
  showSlogan: boolean;
  showDomain: boolean;
  useCustomColors: boolean;
  customSymbolColor: string;
  customTextColor: string;
  customAccentColor: string;
  layers: {
    shape: boolean;
    accent: boolean;
    symbol: boolean;
    text: boolean;
    slogan: boolean;
  };
}

export interface SavedVariation {
  id: string;
  label: string;
  createdAt: number;
  method: LogoMethod;
  conceptId: string;
  customizations: LogoCustomizations;
  palette: ColorPalette3;
  typography: TypographySystem;
}

export interface MockupZone {
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  width: number; // percentage 0..100
  height: number; // percentage 0..100
  rotation?: number;
  opacity?: number;
  logoMode?: LogoVariationMode;
}

export interface MockupTemplateConfig {
  id: string;
  name: string;
  category: MockupCategory;
  description: string;
  isCustom?: boolean;
  /** Built-in SVG mockup scene OR user-uploaded raster template */
  customImageUrl?: string;
  customLogoZone?: MockupZone;
  customShowBrandName?: boolean;
  customShowSlogan?: boolean;
  previewAspect: '4/3' | '16/10' | '1/1' | '16/9';
  exportWidth: number;
  exportHeight: number;
}

export interface MockupAdjustment {
  logoScale: number; // 0.5 .. 1.6
  offsetX: number;   // -30 .. 30 (%)
  offsetY: number;   // -30 .. 30 (%)
  forceMode?: 'auto' | 'full-color' | 'white' | 'black' | 'monochrome';
}

export interface ExportSettings {
  format: 'png' | 'svg';
  background: 'transparent' | 'white' | 'dark' | 'custom';
  customBgHex: string;
  resolution: 'standard' | 'high' | 'ultra' | 'custom';
  customWidth: number;
  customHeight: number;
  aspect: 'square' | 'horizontal' | 'vertical';
  variation: LogoVariationMode;
  outlineTextHint: boolean;
}

export interface ValidationResult {
  passed: boolean;
  score: number;
  checks: Array<{
    id: string;
    label: string;
    ok: boolean;
    detail: string;
  }>;
}

export interface SocialAssetSpec {
  id: string;
  platform: 'Facebook' | 'Instagram' | 'LinkedIn' | 'YouTube';
  label: string;
  width: number;
  height: number;
  kind: 'profile' | 'cover' | 'post' | 'story';
}
