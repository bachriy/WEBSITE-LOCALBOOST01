import type {
  BrandStyle,
  ColorPalette3,
  FontOption,
  LibraryCategory,
  MockupCategory,
  PaletteCategory,
  SocialAssetSpec,
  TypographySystem,
} from '../types';

export const BRAND_STYLES: Array<{
  id: BrandStyle;
  label: string;
  desc: string;
  pairing: { primary: string; secondary: string; heading: string; body: string };
}> = [
  {
    id: 'minimalist',
    label: 'Minimalist',
    desc: 'Clean space, razor focus, calm confidence',
    pairing: { primary: 'Inter', secondary: 'Manrope', heading: 'Manrope', body: 'Inter' },
  },
  {
    id: 'modern',
    label: 'Modern',
    desc: 'Balanced contemporary SaaS & studio aesthetic',
    pairing: { primary: 'Plus Jakarta Sans', secondary: 'DM Sans', heading: 'Plus Jakarta Sans', body: 'Inter' },
  },
  {
    id: 'luxury',
    label: 'Luxury',
    desc: 'Editorial serif grace, refined spacing, prestige',
    pairing: { primary: 'Cinzel', secondary: 'Cormorant Garamond', heading: 'Playfair Display', body: 'Inter' },
  },
  {
    id: 'elegant',
    label: 'Elegant',
    desc: 'Timeless proportions, delicate contrast, poise',
    pairing: { primary: 'Cormorant Garamond', secondary: 'Lora', heading: 'Playfair Display', body: 'DM Sans' },
  },
  {
    id: 'corporate',
    label: 'Corporate',
    desc: 'Structured authority built for trust at scale',
    pairing: { primary: 'Montserrat', secondary: 'Inter', heading: 'Montserrat', body: 'Inter' },
  },
  {
    id: 'creative',
    label: 'Creative',
    desc: 'Expressive character with editorial personality',
    pairing: { primary: 'Syne', secondary: 'Space Grotesk', heading: 'Syne', body: 'DM Sans' },
  },
  {
    id: 'geometric',
    label: 'Geometric',
    desc: 'Precision curves, grids, and architectural rhythm',
    pairing: { primary: 'Outfit', secondary: 'Space Grotesk', heading: 'Outfit', body: 'Inter' },
  },
  {
    id: 'vintage',
    label: 'Vintage',
    desc: 'Heritage craft, stamps, classic display gravitas',
    pairing: { primary: 'Playfair Display', secondary: 'Lora', heading: 'Playfair Display', body: 'Lora' },
  },
  {
    id: 'futuristic',
    label: 'Futuristic',
    desc: 'Forward-leaning tech energy and crisp mono accents',
    pairing: { primary: 'Sora', secondary: 'JetBrains Mono', heading: 'Space Grotesk', body: 'Inter' },
  },
  {
    id: 'playful',
    label: 'Playful',
    desc: 'Warm rounded geometry and approachable charm',
    pairing: { primary: 'Poppins', secondary: 'Outfit', heading: 'Poppins', body: 'Plus Jakarta Sans' },
  },
];

export const INDUSTRY_OPTIONS: string[] = [
  'Technology & SaaS',
  'Local Services & Trades',
  'Architecture & Interior Design',
  'Healthcare & Dental',
  'Real Estate & Property',
  'Finance & Consulting',
  'Legal & Advisory',
  'Restaurant, Café & Hospitality',
  'Beauty, Wellness & Spa',
  'Retail & E-Commerce',
  'Fitness & Coaching',
  'Education & Training',
  'Creative Agency & Studio',
  'Automotive & Mobility',
  'Sustainability & Energy',
  'Food & Artisan Goods',
  'Events & Photography',
  'Logistics & Construction',
];

export const BRAND_FONTS: FontOption[] = [
  { id: 'manrope', family: 'Manrope', label: 'Manrope', category: 'sans', weights: [400, 500, 600, 700, 800], googleQuery: 'Manrope:wght@400;500;600;700;800', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['minimalist', 'modern', 'corporate'] },
  { id: 'plus-jakarta-sans', family: 'Plus Jakarta Sans', label: 'Plus Jakarta Sans', category: 'sans', weights: [400, 500, 600, 700, 800], googleQuery: 'Plus+Jakarta+Sans:wght@400;500;600;700;800', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['modern', 'minimalist', 'playful'] },
  { id: 'inter', family: 'Inter', label: 'Inter', category: 'sans', weights: [400, 500, 600, 700, 800], googleQuery: 'Inter:wght@400;500;600;700;800', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['minimalist', 'corporate', 'modern'] },
  { id: 'montserrat', family: 'Montserrat', label: 'Montserrat', category: 'sans', weights: [400, 500, 600, 700, 800, 900], googleQuery: 'Montserrat:wght@400;500;600;700;800;900', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['corporate', 'geometric', 'modern'] },
  { id: 'poppins', family: 'Poppins', label: 'Poppins', category: 'sans', weights: [400, 500, 600, 700, 800], googleQuery: 'Poppins:wght@400;500;600;700;800', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['playful', 'modern', 'creative'] },
  { id: 'outfit', family: 'Outfit', label: 'Outfit', category: 'sans', weights: [400, 500, 600, 700, 800], googleQuery: 'Outfit:wght@400;500;600;700;800', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['geometric', 'modern', 'playful'] },
  { id: 'dm-sans', family: 'DM Sans', label: 'DM Sans', category: 'sans', weights: [400, 500, 600, 700], googleQuery: 'DM+Sans:wght@400;500;600;700', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['minimalist', 'modern', 'elegant'] },
  { id: 'space-grotesk', family: 'Space Grotesk', label: 'Space Grotesk', category: 'display', weights: [400, 500, 600, 700], googleQuery: 'Space+Grotesk:wght@400;500;600;700', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['futuristic', 'geometric', 'creative'] },
  { id: 'sora', family: 'Sora', label: 'Sora', category: 'display', weights: [400, 500, 600, 700, 800], googleQuery: 'Sora:wght@400;500;600;700;800', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['futuristic', 'modern', 'geometric'] },
  { id: 'syne', family: 'Syne', label: 'Syne', category: 'display', weights: [500, 600, 700, 800], googleQuery: 'Syne:wght@500;600;700;800', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['creative', 'futuristic', 'modern'] },
  { id: 'oswald', family: 'Oswald', label: 'Oswald', category: 'display', weights: [400, 500, 600, 700], googleQuery: 'Oswald:wght@400;500;600;700', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['corporate', 'vintage', 'geometric'] },
  { id: 'bebas-neue', family: 'Bebas Neue', label: 'Bebas Neue', category: 'display', weights: [400], googleQuery: 'Bebas+Neue', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['creative', 'vintage', 'modern'] },
  { id: 'playfair-display', family: 'Playfair Display', label: 'Playfair Display', category: 'serif', weights: [400, 500, 600, 700, 800], googleQuery: 'Playfair+Display:wght@400;500;600;700;800', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['luxury', 'elegant', 'vintage'] },
  { id: 'cormorant-garamond', family: 'Cormorant Garamond', label: 'Cormorant Garamond', category: 'serif', weights: [400, 500, 600, 700], googleQuery: 'Cormorant+Garamond:wght@400;500;600;700', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['luxury', 'elegant', 'minimalist'] },
  { id: 'cinzel', family: 'Cinzel', label: 'Cinzel', category: 'serif', weights: [400, 500, 600, 700, 800], googleQuery: 'Cinzel:wght@400;500;600;700;800', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['luxury', 'vintage', 'elegant'] },
  { id: 'lora', family: 'Lora', label: 'Lora', category: 'serif', weights: [400, 500, 600, 700], googleQuery: 'Lora:wght@400;500;600;700', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['elegant', 'vintage', 'minimalist'] },
  { id: 'jetbrains-mono', family: 'JetBrains Mono', label: 'JetBrains Mono', category: 'mono', weights: [400, 500, 600, 700], googleQuery: 'JetBrains+Mono:wght@400;500;600;700', license: 'SIL OFL 1.1 (Commercial OK)', styles: ['futuristic', 'minimalist', 'geometric'] },
];

export const GOOGLE_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=' +
  BRAND_FONTS.filter((f) => !['manrope', 'plus-jakarta-sans', 'jetbrains-mono'].includes(f.id))
    .map((f) => f.googleQuery)
    .join('&family=') +
  '&display=swap';

export function getSuggestedTypography(style: BrandStyle): TypographySystem {
  const entry = BRAND_STYLES.find((s) => s.id === style) ?? BRAND_STYLES[1];
  return {
    primaryFont: entry.pairing.primary,
    secondaryFont: entry.pairing.secondary,
    headingFont: entry.pairing.heading,
    bodyFont: entry.pairing.body,
  };
}

export const PALETTE_CATEGORIES: Array<{ id: PaletteCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All (68)' },
  { id: 'luxury', label: 'Luxury & Premium' },
  { id: 'modern', label: 'Modern & Minimal' },
  { id: 'corporate', label: 'Corporate & Pro' },
  { id: 'technology', label: 'Technology' },
  { id: 'creative', label: 'Creative & Artistic' },
  { id: 'elegant', label: 'Elegant' },
  { id: 'nature', label: 'Nature & Organic' },
  { id: 'bold', label: 'Bold & Powerful' },
  { id: 'neutral', label: 'Neutral' },
  { id: 'warm', label: 'Warm & Friendly' },
];

/**
 * 68 unique 3-color palettes engineered under the 60 / 30 / 10 rule.
 * Primary (60%) is assigned to a high-contrast anchor tone for crisp logo legibility.
 */
export const COLOR_PALETTES_30: ColorPalette3[] = [
  // 1-3 Luxury & Premium
  { id: 'pal-01', name: 'Obsidian & Gold', category: 'luxury', styles: ['luxury', 'elegant'], primary: { name: 'Obsidian Black', hex: '#0F1115' }, secondary: { name: 'Champagne Gold', hex: '#C6A15B' }, accent: { name: 'Warm Ivory', hex: '#F5EFE2' } },
  { id: 'pal-02', name: 'Velvet Bordeaux', category: 'luxury', styles: ['luxury', 'vintage'], primary: { name: 'Deep Bordeaux', hex: '#3D0F1E' }, secondary: { name: 'Brushed Brass', hex: '#B98C4E' }, accent: { name: 'Silk Cream', hex: '#F6F1EA' } },
  { id: 'pal-03', name: 'Royal Emerald', category: 'luxury', styles: ['luxury', 'elegant'], primary: { name: 'Imperial Emerald', hex: '#0C2D26' }, secondary: { name: 'Antique Gold', hex: '#D4AF37' }, accent: { name: 'Alabaster', hex: '#F7F5EE' } },

  // 4-6 Modern & Minimal
  { id: 'pal-04', name: 'LocalBoost Flagship', category: 'modern', styles: ['modern', 'corporate', 'minimalist'], primary: { name: 'Midnight Navy', hex: '#14213D' }, secondary: { name: 'Signal Teal', hex: '#16B8A6' }, accent: { name: 'Solar Amber', hex: '#F4B942' } },
  { id: 'pal-05', name: 'Swiss Carbon', category: 'modern', styles: ['minimalist', 'modern', 'geometric'], primary: { name: 'Graphite', hex: '#18181B' }, secondary: { name: 'Slate Mist', hex: '#E4E4E7' }, accent: { name: 'Signal Red', hex: '#E11D48' } },
  { id: 'pal-06', name: 'Nordic Harbour', category: 'modern', styles: ['minimalist', 'modern'], primary: { name: 'Harbour Ink', hex: '#1B2A41' }, secondary: { name: 'Ice Slate', hex: '#CBD5E1' }, accent: { name: 'Glacier Blue', hex: '#3B82F6' } },

  // 7-9 Corporate & Professional
  { id: 'pal-07', name: 'Executive Cobalt', category: 'corporate', styles: ['corporate', 'modern'], primary: { name: 'Deep Cobalt', hex: '#102A5C' }, secondary: { name: 'Steel Blue', hex: '#4F7CAC' }, accent: { name: 'Crisp Silver', hex: '#E5EAF1' } },
  { id: 'pal-08', name: 'Boardroom Slate', category: 'corporate', styles: ['corporate', 'minimalist'], primary: { name: 'Charcoal Slate', hex: '#1E293B' }, secondary: { name: 'Petrol Blue', hex: '#0F766E' }, accent: { name: 'Warm Sand', hex: '#E2E8F0' } },
  { id: 'pal-09', name: 'Private Bank', category: 'corporate', styles: ['corporate', 'luxury'], primary: { name: 'Oxford Blue', hex: '#0B1F3A' }, secondary: { name: 'Muted Slate', hex: '#64748B' }, accent: { name: 'Copper Leaf', hex: '#C87D55' } },

  // 10-12 Technology & Innovation
  { id: 'pal-10', name: 'Quantum Violet', category: 'technology', styles: ['futuristic', 'modern'], primary: { name: 'Deep Space', hex: '#0E102B' }, secondary: { name: 'Electric Indigo', hex: '#6366F1' }, accent: { name: 'Neon Cyan', hex: '#22D3EE' } },
  { id: 'pal-11', name: 'Synth Emerald', category: 'technology', styles: ['futuristic', 'geometric'], primary: { name: 'Void Slate', hex: '#0A0F14' }, secondary: { name: 'Hyper Emerald', hex: '#10B981' }, accent: { name: 'Pulse Mint', hex: '#99F6E4' } },
  { id: 'pal-12', name: 'Cloud Horizon', category: 'technology', styles: ['modern', 'futuristic'], primary: { name: 'Abyss Navy', hex: '#0F172A' }, secondary: { name: 'Sky Azure', hex: '#0EA5E9' }, accent: { name: 'Soft Violet', hex: '#A78BFA' } },

  // 13-15 Creative & Artistic
  { id: 'pal-13', name: 'Studio Coral', category: 'creative', styles: ['creative', 'playful'], primary: { name: 'Ink Plum', hex: '#2B193D' }, secondary: { name: 'Coral Flame', hex: '#F97362' }, accent: { name: 'Buttercream', hex: '#FDE68A' } },
  { id: 'pal-14', name: 'Bauhaus Primary', category: 'creative', styles: ['geometric', 'creative', 'playful'], primary: { name: 'Jet Ink', hex: '#121212' }, secondary: { name: 'Cobalt Dot', hex: '#2563EB' }, accent: { name: 'Ochre Sun', hex: '#F59E0B' } },
  { id: 'pal-15', name: 'Gallery Magenta', category: 'creative', styles: ['creative', 'futuristic'], primary: { name: 'Midnight Aubergine', hex: '#24112E' }, secondary: { name: 'Berry Pulse', hex: '#DB2777' }, accent: { name: 'Pearl White', hex: '#FDF2F8' } },

  // 16-18 Elegant & Sophisticated
  { id: 'pal-16', name: 'Parisian Mauve', category: 'elegant', styles: ['elegant', 'minimalist'], primary: { name: 'Espresso Plum', hex: '#342430' }, secondary: { name: 'Dusty Rose', hex: '#C08E96' }, accent: { name: 'Porcelain', hex: '#F8F2F0' } },
  { id: 'pal-17', name: 'Riviera Linen', category: 'elegant', styles: ['elegant', 'luxury'], primary: { name: 'Mediterranean Ink', hex: '#1E3A4C' }, secondary: { name: 'Linen Stone', hex: '#D8CFC4' }, accent: { name: 'Muted Terracotta', hex: '#C57B57' } },
  { id: 'pal-18', name: 'Champagne Slate', category: 'elegant', styles: ['elegant', 'minimalist'], primary: { name: 'Soft Charcoal', hex: '#2D3138' }, secondary: { name: 'Champagne Mist', hex: '#D9C5B2' }, accent: { name: 'Warm Chalk', hex: '#F7F5F2' } },

  // 19-21 Nature & Organic
  { id: 'pal-19', name: 'Alpine Forest', category: 'nature', styles: ['minimalist', 'modern', 'elegant'], primary: { name: 'Pine Deep', hex: '#163A2C' }, secondary: { name: 'Sage Leaf', hex: '#6B9080' }, accent: { name: 'Birch Cream', hex: '#F2EFE6' } },
  { id: 'pal-20', name: 'Olive Grove', category: 'nature', styles: ['vintage', 'elegant'], primary: { name: 'Deep Olive', hex: '#2D3B22' }, secondary: { name: 'Moss Gold', hex: '#A4AC86' }, accent: { name: 'Raw Clay', hex: '#C98B5A' } },
  { id: 'pal-21', name: 'Coastal Tide', category: 'nature', styles: ['modern', 'minimalist'], primary: { name: 'Ocean Trench', hex: '#0F3D4C' }, secondary: { name: 'Seafoam', hex: '#4BA3A3' }, accent: { name: 'Driftwood', hex: '#E9DFCE' } },

  // 22-24 Bold & Powerful
  { id: 'pal-22', name: 'Apex Crimson', category: 'bold', styles: ['corporate', 'modern', 'geometric'], primary: { name: 'Obsidian Ink', hex: '#111114' }, secondary: { name: 'Crimson Power', hex: '#DC2626' }, accent: { name: 'Pure Chalk', hex: '#F8FAFC' } },
  { id: 'pal-23', name: 'Titan Orange', category: 'bold', styles: ['modern', 'geometric', 'creative'], primary: { name: 'Carbon Dark', hex: '#151922' }, secondary: { name: 'Kinetic Orange', hex: '#EA580C' }, accent: { name: 'Titanium', hex: '#E5E7EB' } },
  { id: 'pal-24', name: 'Voltage Lime', category: 'bold', styles: ['futuristic', 'playful'], primary: { name: 'Night Asphalt', hex: '#101418' }, secondary: { name: 'Acid Lime', hex: '#84CC16' }, accent: { name: 'Concrete Light', hex: '#F1F5F9' } },

  // 25-27 Neutral & Minimalist
  { id: 'pal-25', name: 'Monolith Stone', category: 'neutral', styles: ['minimalist', 'geometric'], primary: { name: 'Ink Stone', hex: '#222222' }, secondary: { name: 'Warm Concrete', hex: '#8A847C' }, accent: { name: 'Paper White', hex: '#F6F4F0' } },
  { id: 'pal-26', name: 'Espresso & Paper', category: 'neutral', styles: ['minimalist', 'vintage', 'elegant'], primary: { name: 'Roasted Bean', hex: '#2E231D' }, secondary: { name: 'Oatmeal', hex: '#C7B8A5' }, accent: { name: 'Warm Milk', hex: '#FBF8F3' } },
  { id: 'pal-27', name: 'Ash & Fog', category: 'neutral', styles: ['minimalist', 'corporate'], primary: { name: 'Deep Ash', hex: '#2F3437' }, secondary: { name: 'Cloud Grey', hex: '#94A3B8' }, accent: { name: 'Ice White', hex: '#F4F6F8' } },

  // 28-30 Warm & Friendly
  { id: 'pal-28', name: 'Terracotta Sun', category: 'warm', styles: ['playful', 'creative', 'vintage'], primary: { name: 'Espresso Clay', hex: '#3B231B' }, secondary: { name: 'Terracotta', hex: '#D46A43' }, accent: { name: 'Honey Glow', hex: '#F4C95D' } },
  { id: 'pal-29', name: 'Citrus Bakery', category: 'warm', styles: ['playful', 'creative'], primary: { name: 'Cocoa Ink', hex: '#3A2618' }, secondary: { name: 'Tangerine', hex: '#F59E0B' }, accent: { name: 'Soft Peach', hex: '#FFE8D6' } },
  { id: 'pal-30', name: 'Amber Hospitality', category: 'warm', styles: ['luxury', 'vintage', 'elegant'], primary: { name: 'Mahogany', hex: '#3E1F16' }, secondary: { name: 'Saffron Gold', hex: '#E09F3E' }, accent: { name: 'Vanilla Cream', hex: '#FFF5E1' } },

  // 31-68 Curated Editorial Additions (38 unique 60/30/10 palettes)
  { id: 'pal-31', name: 'Signal Form', category: 'technology', styles: ['modern', 'futuristic', 'geometric'], primary: { name: 'Midnight Ink', hex: '#080F1B' }, secondary: { name: 'Azure Blue', hex: '#329DD2' }, accent: { name: 'Vermilion Orange', hex: '#FF4C2B' } },
  { id: 'pal-32', name: 'Dew Water', category: 'warm', styles: ['playful', 'creative'], primary: { name: 'Mandarin Orange', hex: '#FD671C' }, secondary: { name: 'Blush Pink', hex: '#FDBDC8' }, accent: { name: 'Daffodil Yellow', hex: '#EDEB59' } },
  { id: 'pal-33', name: 'Toma Studio', category: 'creative', styles: ['playful', 'creative', 'vintage'], primary: { name: 'Galactic Purple', hex: '#55263D' }, secondary: { name: 'Coral Orange', hex: '#F34E3D' }, accent: { name: 'Butter Cream', hex: '#F5EBCC' } },
  { id: 'pal-34', name: 'Aero Tennis', category: 'bold', styles: ['modern', 'geometric', 'playful'], primary: { name: 'Sky Blue', hex: '#2D98D0' }, secondary: { name: 'Scarlet Red', hex: '#E9322E' }, accent: { name: 'Cloud White', hex: '#F8F9FB' } },
  { id: 'pal-35', name: 'Vyra Move', category: 'modern', styles: ['modern', 'minimalist'], primary: { name: 'Graphite', hex: '#202626' }, secondary: { name: 'Coral Pink', hex: '#FE6675' }, accent: { name: 'Mist Blue', hex: '#CBDCEC' } },
  { id: 'pal-36', name: 'Rove Electric', category: 'technology', styles: ['futuristic', 'creative'], primary: { name: 'Galactic Blue', hex: '#031837' }, secondary: { name: 'True Blue', hex: '#2A90E4' }, accent: { name: 'Magenta Pink', hex: '#EB20A0' } },
  { id: 'pal-37', name: 'Day Blue', category: 'creative', styles: ['modern', 'playful', 'creative'], primary: { name: 'Coffee Blue', hex: '#2489D9' }, secondary: { name: 'Tangerine', hex: '#FF783E' }, accent: { name: 'Oat Cream', hex: '#E7E0D0' } },
  { id: 'pal-38', name: 'Lights Out', category: 'bold', styles: ['futuristic', 'modern', 'geometric'], primary: { name: 'Cyan Navy', hex: '#092742' }, secondary: { name: 'Neon Pear', hex: '#D2FA00' }, accent: { name: 'Ghost White', hex: '#FEFFFA' } },
  { id: 'pal-39', name: 'Fonte Glass', category: 'nature', styles: ['minimalist', 'elegant', 'vintage'], primary: { name: 'Espresso', hex: '#2D241F' }, secondary: { name: 'Celadon', hex: '#ABC79F' }, accent: { name: 'Linen', hex: '#E1DAC7' } },
  { id: 'pal-40', name: 'Vernis Atelier', category: 'luxury', styles: ['luxury', 'elegant'], primary: { name: 'Oxblood', hex: '#471224' }, secondary: { name: 'Lacquer Red', hex: '#BF3034' }, accent: { name: 'Shell Pink', hex: '#E1C4C0' } },
  { id: 'pal-41', name: 'Vesper Olive', category: 'luxury', styles: ['luxury', 'minimalist', 'elegant'], primary: { name: 'Black Olive', hex: '#282C1D' }, secondary: { name: 'Butterlight', hex: '#E6CD7B' }, accent: { name: 'Alabaster', hex: '#E7E5D8' } },
  { id: 'pal-42', name: 'Lucent Ion', category: 'technology', styles: ['futuristic', 'minimalist', 'modern'], primary: { name: 'Obsidian', hex: '#08090D' }, secondary: { name: 'Ion Blue', hex: '#2454FF' }, accent: { name: 'Porcelain', hex: '#EEF0F6' } },
  { id: 'pal-43', name: 'Frostline', category: 'corporate', styles: ['corporate', 'modern', 'geometric'], primary: { name: 'Navy', hex: '#101D49' }, secondary: { name: 'Glacier Blue', hex: '#82B0DB' }, accent: { name: 'Lemon', hex: '#F7EB4F' } },
  { id: 'pal-44', name: 'Afterimage', category: 'elegant', styles: ['elegant', 'luxury'], primary: { name: 'Oxblood', hex: '#411827' }, secondary: { name: 'Ballet Pink', hex: '#EAC4D4' }, accent: { name: 'Liquid Silver', hex: '#CDD1DC' } },
  { id: 'pal-45', name: 'Glasshouse', category: 'creative', styles: ['creative', 'modern', 'minimalist'], primary: { name: 'Ink', hex: '#080808' }, secondary: { name: 'Orchid Pink', hex: '#C85BB8' }, accent: { name: 'Cream', hex: '#E8E6D7' } },
  { id: 'pal-46', name: 'Ember & Burr', category: 'nature', styles: ['vintage', 'modern', 'elegant'], primary: { name: 'Deep Teal', hex: '#133532' }, secondary: { name: 'Orange', hex: '#ED8137' }, accent: { name: 'Cream', hex: '#F1EBDD' } },
  { id: 'pal-47', name: 'Split Studio', category: 'neutral', styles: ['minimalist', 'corporate'], primary: { name: 'Freezing Blue', hex: '#054960' }, secondary: { name: 'Cool Gray', hex: '#3E4044' }, accent: { name: 'Ghost White', hex: '#FCFCFC' } },
  { id: 'pal-48', name: 'Velum', category: 'elegant', styles: ['elegant', 'luxury'], primary: { name: 'Black Cherry', hex: '#3B1228' }, secondary: { name: 'Powder Blue', hex: '#A9D9F0' }, accent: { name: 'Porcelain', hex: '#F4EBDC' } },
  { id: 'pal-49', name: 'Serra Craft', category: 'nature', styles: ['vintage', 'elegant', 'modern'], primary: { name: 'Pine', hex: '#184133' }, secondary: { name: 'Persimmon', hex: '#D36041' }, accent: { name: 'Oat', hex: '#E7E6D4' } },
  { id: 'pal-50', name: 'Nerée', category: 'elegant', styles: ['elegant', 'futuristic', 'luxury'], primary: { name: 'Black Plum', hex: '#241427' }, secondary: { name: 'Glacial Mint', hex: '#A8F0D1' }, accent: { name: 'Pearl', hex: '#F2EBE5' } },
  { id: 'pal-51', name: 'Kilnfold', category: 'luxury', styles: ['luxury', 'corporate', 'elegant'], primary: { name: 'Indigo', hex: '#0B1325' }, secondary: { name: 'Celadon', hex: '#A9CDBE' }, accent: { name: 'Gold', hex: '#F2B53A' } },
  { id: 'pal-52', name: 'Lido Marea', category: 'warm', styles: ['vintage', 'creative', 'luxury'], primary: { name: 'Cobalt', hex: '#0C45B0' }, secondary: { name: 'Terracotta', hex: '#7A3E26' }, accent: { name: 'Sand', hex: '#DFBFA0' } },
  { id: 'pal-53', name: 'After Dusk', category: 'bold', styles: ['vintage', 'luxury', 'creative'], primary: { name: 'Bottle Green', hex: '#0F3728' }, secondary: { name: 'Vermilion', hex: '#E83928' }, accent: { name: 'Bone', hex: '#EFE7DA' } },
  { id: 'pal-54', name: 'Offset Office', category: 'corporate', styles: ['geometric', 'creative', 'corporate'], primary: { name: 'Ultramarine', hex: '#293CA2' }, secondary: { name: 'Geranium', hex: '#DD3745' }, accent: { name: 'Newsprint', hex: '#EAE9D5' } },
  { id: 'pal-55', name: 'Amarena', category: 'warm', styles: ['vintage', 'luxury', 'elegant'], primary: { name: 'Roast', hex: '#3B2929' }, secondary: { name: 'Morello', hex: '#97153B' }, accent: { name: 'Butter', hex: '#EAD991' } },
  { id: 'pal-56', name: 'Hackle Supply', category: 'creative', styles: ['creative', 'futuristic', 'playful'], primary: { name: 'Damson', hex: '#362134' }, secondary: { name: 'Chartreuse', hex: '#D7FC4C' }, accent: { name: 'Vellum', hex: '#E7DAB7' } },
  { id: 'pal-57', name: 'Ash Form', category: 'neutral', styles: ['minimalist', 'modern', 'elegant'], primary: { name: 'Charcoal', hex: '#242329' }, secondary: { name: 'Copper', hex: '#DF855D' }, accent: { name: 'Mist', hex: '#BECFD4' } },
  { id: 'pal-58', name: 'Lido Sole', category: 'warm', styles: ['playful', 'vintage', 'creative'], primary: { name: 'Turquoise', hex: '#0B9E8E' }, secondary: { name: 'Coral', hex: '#BA4847' }, accent: { name: 'Butter', hex: '#EEDD97' } },
  { id: 'pal-59', name: 'Crackle', category: 'warm', styles: ['creative', 'vintage', 'playful'], primary: { name: 'Cacao', hex: '#3C191D' }, secondary: { name: 'Morello', hex: '#BB034D' }, accent: { name: 'Milk', hex: '#F8EBD8' } },
  { id: 'pal-60', name: 'Side B', category: 'bold', styles: ['futuristic', 'minimalist', 'geometric'], primary: { name: 'Carbon', hex: '#151618' }, secondary: { name: 'Laser Lime', hex: '#C9FF35' }, accent: { name: 'Fog', hex: '#D6D8CB' } },
  { id: 'pal-61', name: 'Inside Edge', category: 'technology', styles: ['futuristic', 'modern', 'geometric'], primary: { name: 'Black Ice', hex: '#121921' }, secondary: { name: 'Flare', hex: '#EE462B' }, accent: { name: 'Frost', hex: '#CFEFEE' } },
  { id: 'pal-62', name: 'Vela', category: 'creative', styles: ['playful', 'creative', 'futuristic'], primary: { name: 'Electric Blue', hex: '#0845F5' }, secondary: { name: 'Plum Pink', hex: '#9C3779' }, accent: { name: 'Flamingo Pink', hex: '#F1BCDA' } },
  { id: 'pal-63', name: 'Borough', category: 'nature', styles: ['modern', 'playful', 'creative'], primary: { name: 'Mocha Green', hex: '#464727' }, secondary: { name: 'Watermelon Pink', hex: '#F164B2' }, accent: { name: 'Soft Sand', hex: '#E4E1D2' } },
  { id: 'pal-64', name: 'Still Force', category: 'corporate', styles: ['corporate', 'modern'], primary: { name: 'Egyptian Blue', hex: '#03203D' }, secondary: { name: 'Stone Blue', hex: '#639CC5' }, accent: { name: 'Scarlet Red', hex: '#EB2F33' } },
  { id: 'pal-65', name: 'Blackridge', category: 'bold', styles: ['modern', 'luxury', 'corporate'], primary: { name: 'Noir de jais', hex: '#0B0B0C' }, secondary: { name: 'Rouge cerise', hex: '#C8102E' }, accent: { name: 'Gris fumée', hex: '#8A8D93' } },
  { id: 'pal-66', name: 'Tidewell', category: 'corporate', styles: ['modern', 'corporate', 'minimalist'], primary: { name: 'Bleu encre', hex: '#141B2D' }, secondary: { name: 'Corail électrique', hex: '#FF5A4E' }, accent: { name: 'Blanc perle', hex: '#F4F1EA' } },
  { id: 'pal-67', name: 'Mossgrove', category: 'nature', styles: ['modern', 'minimalist', 'elegant'], primary: { name: 'Vert émeraude', hex: '#0F5C45' }, secondary: { name: 'Mandarine', hex: '#F28C28' }, accent: { name: 'Blanc', hex: '#FFFFFF' } },
  { id: 'pal-68', name: 'Vuelo', category: 'creative', styles: ['creative', 'vintage', 'playful'], primary: { name: 'Mulberry', hex: '#40233D' }, secondary: { name: 'Poppy', hex: '#FF5146' }, accent: { name: 'Cream', hex: '#F8E9CF' } },
];

export const LIBRARY_CATEGORIES: Array<{ id: LibraryCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All Concepts' },
  { id: 'geometric', label: 'Geometric' },
  { id: 'abstract', label: 'Abstract' },
  { id: 'minimalist', label: 'Minimalist' },
  { id: 'monogram', label: 'Monogram' },
  { id: 'negative-space', label: 'Negative Space' },
  { id: 'symmetrical', label: 'Symmetrical' },
  { id: 'organic', label: 'Organic' },
  { id: 'emblem', label: 'Modern Emblems' },
  { id: 'typographic', label: 'Typographic' },
  { id: 'creative-symbol', label: 'Creative Symbols' },
];

export const MOCKUP_CATEGORIES: Array<{ id: MockupCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All Mockups (16)' },
  { id: 'business-cards', label: 'Business Cards' },
  { id: 'letterheads', label: 'Letterheads' },
  { id: 'office-signage', label: 'Office Signage' },
  { id: 'storefront-signage', label: 'Storefront Signage' },
  { id: 'product-packaging', label: 'Packaging' },
  { id: 'shopping-bags', label: 'Shopping Bags' },
  { id: 't-shirts', label: 'T-Shirts & Uniforms' },
  { id: 'coffee-cups', label: 'Coffee Cups' },
  { id: 'website-homepage', label: 'Website Homepage' },
  { id: 'social-profiles', label: 'Social Profiles' },
  { id: 'social-posts', label: 'Social Posts' },
  { id: 'product-labels', label: 'Product Labels' },
  { id: 'envelopes', label: 'Envelopes' },
  { id: 'stationery', label: 'Stationery Kit' },
  { id: 'mobile-app-icons', label: 'App Icons' },
  { id: 'email-signatures', label: 'Email Signatures' },
];

export const SOCIAL_ASSET_SPECS: SocialAssetSpec[] = [
  { id: 'fb-profile', platform: 'Facebook', label: 'Facebook Profile Picture', width: 800, height: 800, kind: 'profile' },
  { id: 'fb-cover', platform: 'Facebook', label: 'Facebook Cover', width: 1640, height: 624, kind: 'cover' },
  { id: 'ig-profile', platform: 'Instagram', label: 'Instagram Profile Picture', width: 800, height: 800, kind: 'profile' },
  { id: 'ig-post', platform: 'Instagram', label: 'Instagram Post Template', width: 1080, height: 1080, kind: 'post' },
  { id: 'ig-story', platform: 'Instagram', label: 'Instagram Story Template', width: 1080, height: 1920, kind: 'story' },
  { id: 'li-profile', platform: 'LinkedIn', label: 'LinkedIn Profile Picture', width: 800, height: 800, kind: 'profile' },
  { id: 'li-cover', platform: 'LinkedIn', label: 'LinkedIn Company Cover', width: 1584, height: 396, kind: 'cover' },
  { id: 'yt-profile', platform: 'YouTube', label: 'YouTube Profile Picture', width: 800, height: 800, kind: 'profile' },
  { id: 'yt-banner', platform: 'YouTube', label: 'YouTube Channel Art', width: 2560, height: 1440, kind: 'cover' },
];

export function extractInitials(brandName: string, domain = '', override = ''): string {
  const cleanOverride = override.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (cleanOverride) return cleanOverride.slice(0, 3);
  const cleaned = (brandName || '').trim();
  if (cleaned) {
    const words = cleaned
      .replace(/[^a-zA-Z0-9\s&-]/g, ' ')
      .split(/[\s&-]+/)
      .filter(Boolean);
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    if (words.length === 1 && words[0].length >= 2) {
      return words[0].slice(0, 2).toUpperCase();
    }
    if (words.length === 1) {
      return words[0][0].toUpperCase();
    }
  }
  const domClean = domain.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split('.')[0];
  if (domClean && domClean.length >= 2) return domClean.slice(0, 2).toUpperCase();
  return 'LB';
}
