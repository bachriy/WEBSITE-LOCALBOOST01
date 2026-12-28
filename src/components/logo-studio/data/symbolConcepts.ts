import type { LogoConceptMeta } from '../types';

/**
 * 30 genuinely distinct Symbol / Icon original vector marks (200x200 viewBox).
 * Clean geometric principles: balance, negative space, symmetry, scalability.
 * Zero famous trademarks, zero embedded rasters.
 */
export const SYMBOL_CONCEPTS_30: LogoConceptMeta[] = [
  {
    id: 'sym-01',
    name: 'Prism Apex',
    method: 'symbol',
    category: 'geometric',
    description: 'Layered faceted prism suggesting clarity and elevation.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><polygon points="100,18 178,158 100,132" fill="{{P}}"/><polygon points="100,18 22,158 100,132" fill="{{S}}"/></g><g data-layer="accent"><polygon points="100,132 178,158 100,182 22,158" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-02',
    name: 'Interlock Rings',
    method: 'symbol',
    category: 'symmetrical',
    description: 'Two interlocking precision rings expressing partnership and continuity.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><circle cx="78" cy="100" r="48" fill="none" stroke="{{P}}" stroke-width="{{SW16}}"/><circle cx="122" cy="100" r="48" fill="none" stroke="{{S}}" stroke-width="{{SW16}}"/></g><g data-layer="accent"><circle cx="100" cy="100" r="10" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-03',
    name: 'Isometric Cube',
    method: 'symbol',
    category: 'geometric',
    description: 'Clean three-plane isometric cube for architectural and tech identities.',
    suggestedFontCategory: 'display',
    svgTemplate: `<g data-layer="symbol"><polygon points="100,20 172,62 100,104 28,62" fill="{{S}}"/><polygon points="28,62 100,104 100,182 28,140" fill="{{P}}"/><polygon points="172,62 172,140 100,182 100,104" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-04',
    name: 'Hex Core',
    method: 'symbol',
    category: 'negative-space',
    description: 'Folded geometric hexagon enclosing a luminous negative-space diamond.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><polygon points="100,16 172,58 172,142 100,184 28,142 28,58" fill="{{P}}"/><polygon points="100,56 140,100 100,144 60,100" fill="{{S}}"/></g><g data-layer="accent"><polygon points="100,76 122,100 100,124 78,100" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-05',
    name: 'Wave Pulse',
    method: 'symbol',
    category: 'organic',
    description: 'Triple flowing harmonic wave crest representing momentum and calm.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><path d="M18 82 C54 32 96 132 132 82 C152 54 168 54 182 70" fill="none" stroke="{{P}}" stroke-width="{{SW14}}" stroke-linecap="round"/><path d="M18 118 C54 68 96 168 132 118 C152 90 168 90 182 106" fill="none" stroke="{{S}}" stroke-width="{{SW14}}" stroke-linecap="round"/></g><g data-layer="accent"><circle cx="174" cy="48" r="10" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-06',
    name: 'Forward Chevron',
    method: 'symbol',
    category: 'creative-symbol',
    description: 'Stacked directional arrows projecting speed and progress.',
    suggestedFontCategory: 'display',
    svgTemplate: `<g data-layer="symbol"><polygon points="34,34 94,100 34,166 72,166 132,100 72,34" fill="{{P}}"/><polygon points="88,34 148,100 88,166 124,166 184,100 124,34" fill="{{S}}"/></g><g data-layer="accent"><polygon points="24,88 52,100 24,112" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-07',
    name: 'Polar Star',
    method: 'symbol',
    category: 'symmetrical',
    description: 'Razor-sharp four-point compass star balanced with corner sparks.',
    suggestedFontCategory: 'serif',
    svgTemplate: `<g data-layer="symbol"><path d="M100 14 L120 80 L186 100 L120 120 L100 186 L80 120 L14 100 L80 80 Z" fill="{{P}}"/></g><g data-layer="accent"><circle cx="100" cy="100" r="16" fill="{{S}}"/><circle cx="156" cy="44" r="7" fill="{{A}}"/><circle cx="44" cy="156" r="7" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-08',
    name: 'Infinity Loop',
    method: 'symbol',
    category: 'abstract',
    description: 'Continuous geometric ribbon twisted in balanced symmetry.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><path d="M62 66 A34 34 0 1 0 62 134 C86 134 114 66 138 66 A34 34 0 1 1 138 134 C114 134 86 66 62 66 Z" fill="none" stroke="{{P}}" stroke-width="{{SW15}}" stroke-linejoin="round"/></g><g data-layer="accent"><circle cx="138" cy="100" r="10" fill="{{S}}"/><circle cx="62" cy="100" r="10" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-09',
    name: 'Signal Bars',
    method: 'symbol',
    category: 'minimalist',
    description: 'Rising architectural columns expressing measurable growth.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><rect x="26" y="106" width="32" height="72" rx="10" fill="{{P}}"/><rect x="84" y="66" width="32" height="112" rx="10" fill="{{S}}"/><rect x="142" y="28" width="32" height="150" rx="10" fill="{{P}}"/></g><g data-layer="accent"><circle cx="158" cy="16" r="9" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-10',
    name: 'Spiral Vortex',
    method: 'symbol',
    category: 'abstract',
    description: 'Three curved blades rotating around a centered precision eye.',
    suggestedFontCategory: 'display',
    svgTemplate: `<g data-layer="symbol"><path d="M100 22 A78 78 0 0 1 174 124 L132 108 A36 36 0 0 0 100 64 Z" fill="{{P}}"/><path d="M174 124 A78 78 0 0 1 46 154 L76 122 A36 36 0 0 0 132 108 Z" fill="{{S}}"/><path d="M46 154 A78 78 0 0 1 100 22 L100 64 A36 36 0 0 0 76 122 Z" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-11',
    name: 'Botanic Twin Leaf',
    method: 'symbol',
    category: 'organic',
    description: 'Mirror-paired minimalist leaves evoking sustainability and wellness.',
    suggestedFontCategory: 'serif',
    svgTemplate: `<g data-layer="symbol"><path d="M100 174 C100 112 52 72 22 42 C22 110 56 154 100 174 Z" fill="{{P}}"/><path d="M100 174 C100 112 148 72 178 42 C178 110 144 154 100 174 Z" fill="{{S}}"/></g><g data-layer="accent"><circle cx="100" cy="48" r="14" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-12',
    name: 'Ribbon Fold S',
    method: 'symbol',
    category: 'monogram',
    description: 'Fluid folded ribbon forming an abstract sinuous S mark.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><rect x="44" y="24" width="112" height="46" rx="23" fill="{{P}}"/><rect x="44" y="130" width="112" height="46" rx="23" fill="{{S}}"/><path d="M68 47 L132 153" stroke="{{P}}" stroke-width="{{SW32}}" stroke-linecap="round"/></g><g data-layer="accent"><circle cx="136" cy="47" r="9" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-13',
    name: 'Sunburst Horizon',
    method: 'symbol',
    category: 'emblem',
    description: 'Rising geometric sun over crisp horizontal sea lines.',
    suggestedFontCategory: 'serif',
    svgTemplate: `<g data-layer="symbol"><path d="M36 116 A64 64 0 0 1 164 116 Z" fill="{{S}}"/><rect x="20" y="126" width="160" height="14" rx="7" fill="{{P}}"/><rect x="44" y="150" width="112" height="14" rx="7" fill="{{P}}"/></g><g data-layer="accent"><rect x="93" y="22" width="14" height="24" rx="7" fill="{{A}}"/><rect x="34" y="48" width="12" height="20" rx="6" transform="rotate(-45 40 58)" fill="{{A}}"/><rect x="154" y="48" width="12" height="20" rx="6" transform="rotate(45 160 58)" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-14',
    name: 'Cutout Shield',
    method: 'symbol',
    category: 'emblem',
    description: 'Protective architectural shield with bold inner chevron negative space.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><path d="M100 16 L172 42 V98 C172 142 140 172 100 186 C60 172 28 142 28 98 V42 Z" fill="{{P}}"/></g><g data-layer="accent"><path d="M68 100 L92 124 L136 74" fill="none" stroke="{{S}}" stroke-width="{{SW16}}" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  },
  {
    id: 'sym-15',
    name: 'Orbital Atom',
    method: 'symbol',
    category: 'creative-symbol',
    description: 'Intersecting ellipses orbiting a vibrant luminous core.',
    suggestedFontCategory: 'display',
    svgTemplate: `<g data-layer="symbol"><ellipse cx="100" cy="100" rx="82" ry="30" transform="rotate(-35 100 100)" fill="none" stroke="{{P}}" stroke-width="{{SW8}}"/><ellipse cx="100" cy="100" rx="82" ry="30" transform="rotate(35 100 100)" fill="none" stroke="{{S}}" stroke-width="{{SW8}}"/></g><g data-layer="accent"><circle cx="100" cy="100" r="18" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-16',
    name: 'Twin Pillars',
    method: 'symbol',
    category: 'minimalist',
    description: 'Monumental balanced columns bridged by a cantilevered beam.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><rect x="30" y="34" width="38" height="140" rx="6" fill="{{P}}"/><rect x="132" y="34" width="38" height="140" rx="6" fill="{{P}}"/><rect x="30" y="26" width="140" height="32" rx="6" fill="{{S}}"/></g><g data-layer="accent"><rect x="82" y="100" width="36" height="74" rx="6" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-17',
    name: 'Faceted Gem',
    method: 'symbol',
    category: 'symmetrical',
    description: 'Precision cut diamond gemstone conveying high craftsmanship and luxury.',
    suggestedFontCategory: 'serif',
    svgTemplate: `<g data-layer="symbol"><polygon points="56,34 144,34 182,78 100,176 18,78" fill="{{P}}"/><polygon points="56,34 100,78 144,34" fill="{{S}}"/><polygon points="100,78 182,78 100,176" fill="{{S}}" fill-opacity="0.55"/></g><g data-layer="accent"><circle cx="100" cy="78" r="8" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-18',
    name: 'Modular Cross',
    method: 'symbol',
    category: 'geometric',
    description: 'Four rounded quadrants forming a balanced modular emblem.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><rect x="24" y="24" width="68" height="68" rx="34" fill="{{P}}"/><rect x="108" y="24" width="68" height="68" rx="14" fill="{{S}}"/><rect x="24" y="108" width="68" height="68" rx="14" fill="{{S}}"/><rect x="108" y="108" width="68" height="68" rx="34" fill="{{P}}"/></g><g data-layer="accent"><circle cx="100" cy="100" r="14" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-19',
    name: 'Crown Peak',
    method: 'symbol',
    category: 'emblem',
    description: 'Minimal geometric three-peak crown designed for flagship positioning.',
    suggestedFontCategory: 'serif',
    svgTemplate: `<g data-layer="symbol"><polygon points="22,148 34,62 74,104 100,44 126,104 166,62 178,148" fill="{{P}}"/></g><g data-layer="accent"><rect x="22" y="158" width="156" height="14" rx="7" fill="{{S}}"/><circle cx="100" cy="30" r="8" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-20',
    name: 'Drop Ripple',
    method: 'symbol',
    category: 'organic',
    description: 'Clean liquid droplet nested inside concentric ripple geometry.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><path d="M100 20 C138 72 162 104 162 128 A62 62 0 1 1 38 128 C38 104 62 72 100 20 Z" fill="{{P}}"/></g><g data-layer="accent"><path d="M72 132 A28 28 0 0 0 100 160" fill="none" stroke="{{S}}" stroke-width="{{SW10}}" stroke-linecap="round"/><circle cx="118" cy="116" r="10" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-21',
    name: 'Bridge Arch',
    method: 'symbol',
    category: 'negative-space',
    description: 'Architectural dual-span bridge cutout suggesting connection.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><rect x="18" y="42" width="164" height="116" rx="22" fill="{{P}}"/><path d="M40 158 V116 A32 32 0 0 1 104 116 V158 Z" fill="#FFFFFF"/><path d="M116 158 V124 A22 22 0 0 1 160 124 V158 Z" fill="{{S}}"/></g><g data-layer="accent"><circle cx="138" cy="76" r="10" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-22',
    name: 'Compass Needle',
    method: 'symbol',
    category: 'creative-symbol',
    description: 'Clean directional north-east beacon inside a minimal horizon ring.',
    suggestedFontCategory: 'display',
    svgTemplate: `<g data-layer="symbol"><circle cx="100" cy="100" r="76" fill="none" stroke="{{P}}" stroke-width="{{SW10}}"/><polygon points="146,54 112,118 82,88" fill="{{S}}"/><polygon points="54,146 88,82 118,112" fill="{{P}}"/></g><g data-layer="accent"><circle cx="100" cy="100" r="9" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-23',
    name: 'Stacked Chevrons',
    method: 'symbol',
    category: 'minimalist',
    description: 'Three rising roof-like angles representing mastery and shelter.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><path d="M24 106 L100 42 L176 106" fill="none" stroke="{{P}}" stroke-width="{{SW18}}" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 150 L100 100 L158 150" fill="none" stroke="{{S}}" stroke-width="{{SW16}}" stroke-linecap="round" stroke-linejoin="round"/></g><g data-layer="accent"><circle cx="100" cy="154" r="12" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-24',
    name: 'Infinity Knot',
    method: 'symbol',
    category: 'symmetrical',
    description: 'Interwoven clover knot built from four symmetric corner arcs.',
    suggestedFontCategory: 'serif',
    svgTemplate: `<g data-layer="symbol"><circle cx="72" cy="72" r="36" fill="none" stroke="{{P}}" stroke-width="{{SW12}}"/><circle cx="128" cy="72" r="36" fill="none" stroke="{{S}}" stroke-width="{{SW12}}"/><circle cx="72" cy="128" r="36" fill="none" stroke="{{S}}" stroke-width="{{SW12}}"/><circle cx="128" cy="128" r="36" fill="none" stroke="{{P}}" stroke-width="{{SW12}}"/></g><g data-layer="accent"><circle cx="100" cy="100" r="10" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-25',
    name: 'Paper Plane',
    method: 'symbol',
    category: 'creative-symbol',
    description: 'Crisp origami vector jet conveying rapid delivery and reach.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><polygon points="18,98 182,26 118,176 92,118" fill="{{P}}"/><polygon points="182,26 92,118 76,154" fill="{{S}}"/></g><g data-layer="accent"><circle cx="164" cy="156" r="10" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-26',
    name: 'Aperture Lens',
    method: 'symbol',
    category: 'abstract',
    description: 'Precision optical shutter rings suitable for media and AI platforms.',
    suggestedFontCategory: 'display',
    svgTemplate: `<g data-layer="symbol"><circle cx="100" cy="100" r="76" fill="{{P}}"/><circle cx="100" cy="100" r="46" fill="#FFFFFF"/><path d="M100 54 L132 100 L100 100 Z" fill="{{S}}"/><path d="M146 100 L100 132 L100 100 Z" fill="{{P}}"/><path d="M100 146 L68 100 L100 100 Z" fill="{{S}}"/><path d="M54 100 L100 68 L100 100 Z" fill="{{P}}"/></g><g data-layer="accent"><circle cx="100" cy="100" r="14" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-27',
    name: 'Dual Arcs',
    method: 'symbol',
    category: 'negative-space',
    description: 'Opposing crescent arcs enclosing an energized diagonal gap.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><path d="M26 100 A74 74 0 0 1 136 35 L112 72 A32 32 0 0 0 68 100 Z" fill="{{P}}"/><path d="M174 100 A74 74 0 0 1 64 165 L88 128 A32 32 0 0 0 132 100 Z" fill="{{S}}"/></g><g data-layer="accent"><circle cx="100" cy="100" r="12" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-28',
    name: 'Hex Beehive',
    method: 'symbol',
    category: 'geometric',
    description: 'Cluster of three harmonious hexagons signifying network strength.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><polygon points="68,36 104,57 104,99 68,120 32,99 32,57" fill="{{P}}"/><polygon points="132,36 168,57 168,99 132,120 96,99 96,57" fill="{{S}}"/><polygon points="100,92 136,113 136,155 100,176 64,155 64,113" fill="{{P}}"/></g><g data-layer="accent"><circle cx="100" cy="134" r="11" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-29',
    name: 'Audio Equalizer',
    method: 'symbol',
    category: 'creative-symbol',
    description: 'Rhythmic vertical pulse bars inspired by voice AI and sound craft.',
    suggestedFontCategory: 'display',
    svgTemplate: `<g data-layer="symbol"><rect x="24" y="78" width="18" height="44" rx="9" fill="{{P}}"/><rect x="56" y="44" width="18" height="112" rx="9" fill="{{S}}"/><rect x="88" y="22" width="24" height="156" rx="12" fill="{{P}}"/><rect x="126" y="54" width="18" height="92" rx="9" fill="{{S}}"/><rect x="158" y="80" width="18" height="40" rx="9" fill="{{A}}"/></g>`,
  },
  {
    id: 'sym-30',
    name: 'Halo Map Pin',
    method: 'symbol',
    category: 'emblem',
    description: 'Sculpted geometric location beacon tailored for local leaders.',
    suggestedFontCategory: 'sans',
    svgTemplate: `<g data-layer="symbol"><path d="M100 18 C62 18 32 48 32 86 C32 134 100 184 100 184 C100 184 168 134 168 86 C168 48 138 18 100 18 Z" fill="{{P}}"/><circle cx="100" cy="84" r="30" fill="#FFFFFF"/></g><g data-layer="accent"><circle cx="100" cy="84" r="16" fill="{{S}}"/><path d="M74 166 H126" stroke="{{A}}" stroke-width="{{SW6}}" stroke-linecap="round"/></g>`,
  },
];

/**
 * 42 additional expandable composition structures so the internal library exceeds
 * 100 distinct logo structures (30 lettermarks + 30 symbols + 42 expandable = 102!).
 */
const EXTRA_CATEGORIES = [
  'geometric',
  'abstract',
  'minimalist',
  'monogram',
  'negative-space',
  'symmetrical',
  'organic',
  'emblem',
  'typographic',
  'creative-symbol',
] as const;

export const EXTRA_STRUCTURES_42: LogoConceptMeta[] = Array.from({ length: 42 }, (_, i) => {
  const idx = i + 1;
  const cat = EXTRA_CATEGORIES[i % EXTRA_CATEGORIES.length];
  const isLettermark = i % 2 === 0;
  const angle = (i * 17) % 360;
  const r1 = 56 + (i % 4) * 8;
  const sides = 3 + (i % 6);
  const pts = Array.from({ length: sides }, (__, k) => {
    const a = ((Math.PI * 2) / sides) * k - Math.PI / 2 + (angle * Math.PI) / 180;
    return `${(100 + Math.cos(a) * 74).toFixed(1)},${(100 + Math.sin(a) * 74).toFixed(1)}`;
  }).join(' ');

  if (isLettermark) {
    return {
      id: `ext-lm-${String(idx).padStart(2, '0')}`,
      name: `Studio Mark ${String(idx).padStart(2, '0')}`,
      method: 'lettermark',
      category: cat,
      description: `Expandable ${cat.replace('-', ' ')} monogram structure #${idx}.`,
      suggestedFontCategory: i % 3 === 0 ? 'serif' : i % 3 === 1 ? 'display' : 'sans',
      letterColorMode: i % 4 === 0 ? 'accent' : 'primary',
      svgTemplate:
        i % 4 === 0
          ? `<g data-layer="shape"><polygon points="${pts}" fill="{{P}}"/></g><g data-layer="accent"><circle cx="100" cy="100" r="${r1 - 14}" fill="none" stroke="{{S}}" stroke-width="{{SW3}}"/></g><g data-layer="text"><text x="100" y="119" text-anchor="middle" font-family="{{FONT}}" font-weight="{{FW}}" font-size="{{FS_SM}}" letter-spacing="{{LS}}" fill="{{TC}}">{{INIT}}</text></g>`
          : `<g data-layer="shape"><polygon points="${pts}" fill="none" stroke="{{P}}" stroke-width="{{SW7}}"/></g><g data-layer="accent"><circle cx="100" cy="24" r="6" fill="{{S}}"/><circle cx="100" cy="176" r="6" fill="{{A}}"/></g><g data-layer="text"><text x="100" y="119" text-anchor="middle" font-family="{{FONT}}" font-weight="{{FW}}" font-size="{{FS_SM}}" letter-spacing="{{LS}}" fill="{{TC}}">{{INIT}}</text></g>`,
    };
  }

  return {
    id: `ext-sym-${String(idx).padStart(2, '0')}`,
    name: `Geometric Emblem ${String(idx).padStart(2, '0')}`,
    method: 'symbol',
    category: cat,
    description: `Expandable ${cat.replace('-', ' ')} vector emblem #${idx}.`,
    suggestedFontCategory: i % 2 === 0 ? 'sans' : 'display',
    svgTemplate: `<g data-layer="symbol"><polygon points="${pts}" fill="{{P}}" fill-opacity="0.92"/><circle cx="100" cy="100" r="${r1 - 18}" fill="{{S}}"/></g><g data-layer="accent"><circle cx="100" cy="100" r="${Math.max(12, r1 - 40)}" fill="{{A}}"/></g>`,
  };
});

export const TOTAL_VECTOR_LIBRARY_COUNT = 30 + SYMBOL_CONCEPTS_30.length + EXTRA_STRUCTURES_42.length;
