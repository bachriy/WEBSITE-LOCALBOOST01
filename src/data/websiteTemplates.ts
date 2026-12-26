import type {
  WbColorPalette,
  WbDesignStyle,
  WbPage,
  WbTemplateItem,
  WebsiteProject,
} from '../types/websiteBuilder';
import { ASSETS } from './assets';

export const WB_GOOGLE_FONTS: string[] = [
  'Plus Jakarta Sans',
  'Inter',
  'Manrope',
  'DM Sans',
  'Poppins',
  'Montserrat',
  'Sora',
  'Playfair Display',
  'Merriweather',
  'Lora',
  'Source Serif 4',
  'Oswald',
];

export const WB_DESIGN_STYLES: WbDesignStyle[] = [
  'Modern and Minimalist',
  'Luxury and Premium',
  'Corporate and Professional',
  'Creative and Artistic',
  'Elegant and Sophisticated',
  'Industrial and Construction',
  'Medical and Healthcare',
  'Technology and SaaS',
  'Local Business',
  'E-commerce',
  'Custom AI-generated style',
];

export const WB_COLOR_PALETTES: WbColorPalette[] = [
  {
    name: 'LocalBoost Navy & Teal',
    primary: '#14213D',
    secondary: '#0B1426',
    accent: '#16B8A6',
    background: '#F7F9FC',
    text: '#202B3C',
  },
  {
    name: 'Slate & Emerald',
    primary: '#0F172A',
    secondary: '#1E293B',
    accent: '#10B981',
    background: '#F8FAFC',
    text: '#1E293B',
  },
  {
    name: 'Warm Terracotta & Espresso',
    primary: '#3B2820',
    secondary: '#241813',
    accent: '#D97706',
    background: '#FCF9F5',
    text: '#2B211C',
  },
  {
    name: 'Clinical Blue & Sky',
    primary: '#0C4A6E',
    secondary: '#082F49',
    accent: '#0EA5E9',
    background: '#F4F9FD',
    text: '#1E293B',
  },
  {
    name: 'Editorial Charcoal & Gold',
    primary: '#18181B',
    secondary: '#09090B',
    accent: '#C99A45',
    background: '#FAFAF9',
    text: '#27272A',
  },
];

export interface WizardDefaultPage {
  slug: string;
  title: string;
  inNav: boolean;
  goal: string;
}

export const WB_DEFAULT_PAGES: WizardDefaultPage[] = [
  { slug: 'home', title: 'Home', inNav: true, goal: 'Capture calls, quotes, and bookings above the fold' },
  { slug: 'services', title: 'Services', inNav: true, goal: 'Explain core services clearly with transparent pricing' },
  { slug: 'about', title: 'About', inNav: true, goal: 'Build local trust with team story and credentials' },
  { slug: 'reviews', title: 'Reviews', inNav: true, goal: 'Showcase verified 5-star Google reviews' },
  { slug: 'contact', title: 'Contact', inNav: true, goal: 'Drive quote requests, WhatsApp messages, and calls' },
  { slug: 'privacy-policy', title: 'Privacy Policy', inNav: false, goal: 'Provide transparent privacy disclosures' },
];

export const WB_INDUSTRY_TEMPLATES: WbTemplateItem[] = [
  {
    id: 'tpl-kinetik-01',
    name: 'Kinetik SaaS & Tech',
    industry: 'Technology & SaaS',
    description: 'Clean high-contrast layout for software studios, IT consultants, and modern agencies.',
    style: 'Technology and SaaS',
    previewImage: ASSETS.structTech01,
    palette: WB_COLOR_PALETTES[0],
    headingFont: 'Manrope',
    bodyFont: 'Plus Jakarta Sans',
    heroLayout: 'split',
    defaultPages: ['home', 'services', 'about', 'contact'],
    mainServices: 'Web platforms, AI automation, managed IT',
    secondaryServices: 'Security audits, cloud hosting',
    structurePreviewId: 'kinetik-01',
    modelCode: '01',
  },
  {
    id: 'tpl-voltride-03',
    name: 'VoltRide Mobility',
    industry: 'Retail & E-Bikes',
    description: 'Bold storefront showcase with product highlights and showroom booking flow.',
    style: 'Modern and Minimalist',
    previewImage: ASSETS.structEbike03,
    palette: WB_COLOR_PALETTES[1],
    headingFont: 'Sora',
    bodyFont: 'Inter',
    heroLayout: 'fullbleed',
    defaultPages: ['home', 'services', 'reviews', 'contact'],
    mainServices: 'E-bike sales, repairs, test rides',
    secondaryServices: 'Accessories, fleet maintenance',
    structurePreviewId: 'voltride-03',
    modelCode: '03',
  },
  {
    id: 'tpl-clearsmile-04',
    name: 'ClearSmile Clinic',
    industry: 'Dental & Medical',
    description: 'Calm, reassuring healthcare layout built around patient trust and easy appointments.',
    style: 'Medical and Healthcare',
    previewImage: ASSETS.structDentist04,
    palette: WB_COLOR_PALETTES[3],
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'Inter',
    heroLayout: 'split',
    defaultPages: ['home', 'services', 'about', 'reviews', 'contact'],
    mainServices: 'Preventive care, implants, whitening',
    secondaryServices: 'Emergency dental visits',
    structurePreviewId: 'clearsmile-04',
    modelCode: '04',
  },
  {
    id: 'tpl-solenne-05',
    name: 'Solenne Skincare',
    industry: 'Beauty & Spa',
    description: 'Soft editorial elegance designed for spas, dermatology studios, and salons.',
    style: 'Luxury and Premium',
    previewImage: ASSETS.structSkincare05,
    palette: WB_COLOR_PALETTES[2],
    headingFont: 'Playfair Display',
    bodyFont: 'DM Sans',
    heroLayout: 'centered',
    defaultPages: ['home', 'services', 'about', 'contact'],
    mainServices: 'Facials, skincare plans, massage',
    secondaryServices: 'Gift cards, consultations',
    structurePreviewId: 'solenne-05',
    modelCode: '05',
  },
  {
    id: 'tpl-craftline-06',
    name: 'CraftLine Renovation',
    industry: 'Construction & Trades',
    description: 'Conversion-focused quote layout for remodelers, plumbers, roofers, and electricians.',
    style: 'Industrial and Construction',
    previewImage: ASSETS.structRenovationTeam06,
    palette: WB_COLOR_PALETTES[0],
    headingFont: 'Manrope',
    bodyFont: 'Plus Jakarta Sans',
    heroLayout: 'conversion-form',
    defaultPages: ['home', 'services', 'about', 'reviews', 'contact'],
    mainServices: 'Home renovation, kitchens, bathrooms',
    secondaryServices: 'Emergency repairs, free estimates',
    structurePreviewId: 'craftline-06',
    modelCode: '06',
  },
  {
    id: 'tpl-chene-07',
    name: 'Atelier Chêne Woodwork',
    industry: 'Carpentry & Design',
    description: 'Warm craft-focused showcase highlighting bespoke woodwork and local projects.',
    style: 'Elegant and Sophisticated',
    previewImage: ASSETS.structWoodwork07,
    palette: WB_COLOR_PALETTES[2],
    headingFont: 'Lora',
    bodyFont: 'Plus Jakarta Sans',
    heroLayout: 'split',
    defaultPages: ['home', 'services', 'about', 'contact'],
    mainServices: 'Custom cabinetry, stairs, interiors',
    secondaryServices: 'Restoration, design quotes',
    structurePreviewId: 'chene-07',
    modelCode: '07',
  },
  {
    id: 'tpl-clarte-09',
    name: 'Clarté Cleaning',
    industry: 'Home Services',
    description: 'Fresh, trustworthy cleaning services template with clear quote buttons.',
    style: 'Local Business',
    previewImage: ASSETS.structCleaning09,
    palette: WB_COLOR_PALETTES[0],
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'Inter',
    heroLayout: 'conversion-form',
    defaultPages: ['home', 'services', 'reviews', 'contact'],
    mainServices: 'Home cleaning, office cleaning, move-out',
    secondaryServices: 'Deep cleaning, windows',
    structurePreviewId: 'clarte-09',
    modelCode: '09',
  },
  {
    id: 'tpl-patte-10',
    name: 'Patte Douce Pet Care',
    industry: 'Pet Shop & Grooming',
    description: 'Friendly local shop template with grooming booking and store directions.',
    style: 'Local Business',
    previewImage: ASSETS.structPetShop10,
    palette: WB_COLOR_PALETTES[1],
    headingFont: 'Poppins',
    bodyFont: 'Inter',
    heroLayout: 'split',
    defaultPages: ['home', 'services', 'reviews', 'contact'],
    mainServices: 'Pet grooming, nutrition, boarding',
    secondaryServices: 'Puppy care, daycare',
    structurePreviewId: 'patte-10',
    modelCode: '10',
  },
  {
    id: 'tpl-moreau-11',
    name: 'Cabinet Moreau Legal',
    industry: 'Legal & Advisory',
    description: 'Composed authoritative typography tailored to law firms and local advisors.',
    style: 'Corporate and Professional',
    previewImage: ASSETS.structLawyer11,
    palette: WB_COLOR_PALETTES[4],
    headingFont: 'Source Serif 4',
    bodyFont: 'Inter',
    heroLayout: 'split',
    defaultPages: ['home', 'services', 'about', 'contact'],
    mainServices: 'Business law, real estate, family counsel',
    secondaryServices: 'Contract review, mediation',
    structurePreviewId: 'moreau-11',
    modelCode: '11',
  },
  {
    id: 'tpl-serenite-12',
    name: 'Sérénité Yoga Studio',
    industry: 'Fitness & Wellness',
    description: 'Minimal calm studio layout with class schedules and trial bookings.',
    style: 'Elegant and Sophisticated',
    previewImage: ASSETS.structYoga12,
    palette: WB_COLOR_PALETTES[2],
    headingFont: 'Lora',
    bodyFont: 'DM Sans',
    heroLayout: 'centered',
    defaultPages: ['home', 'services', 'about', 'contact'],
    mainServices: 'Yoga classes, pilates, private coaching',
    secondaryServices: 'Workshops, retreats',
    structurePreviewId: 'serenite-12',
    modelCode: '12',
  },
  {
    id: 'tpl-celeste-13',
    name: 'Céleste Events & Weddings',
    industry: 'Events & Photography',
    description: 'Atmospheric gallery-first template for planners, venues, and photographers.',
    style: 'Creative and Artistic',
    previewImage: ASSETS.structWedding13,
    palette: WB_COLOR_PALETTES[4],
    headingFont: 'Playfair Display',
    bodyFont: 'Plus Jakarta Sans',
    heroLayout: 'fullbleed',
    defaultPages: ['home', 'services', 'about', 'contact'],
    mainServices: 'Wedding planning, venue styling, florals',
    secondaryServices: 'Private events, coordination',
    structurePreviewId: 'celeste-13',
    modelCode: '13',
  },
];

export function buildTemplateDraftProject(
  base: Omit<WebsiteProject, 'pages' | 'tagline' | 'heroBadge' | 'seoKeywords'>,
  pagesInput: WizardDefaultPage[]
): WebsiteProject {
  const biz = base.business.businessName.trim() || 'Local Business';
  const city = base.business.city.trim() || 'Your City';
  const serviceList = (base.business.mainServices || 'Core Services')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const builtPages: WbPage[] = pagesInput.map((p) => {
    const isHome = p.slug === 'home';
    const isContact = p.slug === 'contact';
    return {
      id: p.slug,
      slug: p.slug,
      title: p.title,
      navLabel: p.title,
      inNav: p.inNav,
      seoTitle: `${p.title} — ${biz} | ${city}`,
      metaDescription: `${biz} in ${city}: ${p.goal}.`,
      h1: isHome ? `${biz} — Trusted Local Services in ${city}` : `${p.title} — ${biz}`,
      targetKeyword: `${base.business.category || 'Local service'} ${city}`.trim(),
      conversionGoal: p.goal,
      sections: isHome
        ? [
            {
              id: `${p.slug}-hero`,
              type: 'hero',
              eyebrow: `${base.business.category || 'Local Specialist'} · ${city}`,
              heading: `${biz} — Quality Work You Can Rely On`,
              subheading: base.business.description || `Serving ${city} with fast quotes, clear communication, and 5-star care.`,
              ctaLabel: 'Request a Free Quote',
              ctaHref: '#contact',
              secondaryCtaLabel: 'Call Us Now',
              items: [],
            },
            {
              id: `${p.slug}-services`,
              type: 'services',
              eyebrow: 'What We Do',
              heading: 'Core Services',
              subheading: `Popular solutions delivered across ${city}.`,
              items: (serviceList.length > 0 ? serviceList : ['Consultation', 'Installation', 'Maintenance']).map((s, idx) => ({
                id: `svc-${idx + 1}`,
                title: s,
                description: `Reliable, transparent ${s.toLowerCase()} tailored to your needs.`,
              })),
            },
            {
              id: `${p.slug}-cta`,
              type: 'cta',
              heading: 'Ready to get started?',
              subheading: 'Reach out today for a fast local estimate.',
              ctaLabel: 'Get in Touch',
              ctaHref: '#contact',
              items: [],
            },
          ]
        : isContact
        ? [
            {
              id: `${p.slug}-contact`,
              type: 'contact',
              eyebrow: 'Contact',
              heading: `Reach ${biz}`,
              subheading: `Call, message on WhatsApp, or request a quote in ${city}.`,
              items: [],
            },
          ]
        : [
            {
              id: `${p.slug}-main`,
              type: 'text',
              eyebrow: biz,
              heading: p.title,
              subheading: p.goal,
              body: `${biz} proudly serves customers in ${city}. Edit this section in the visual editor to add your story, pricing, FAQs, or testimonials.`,
              items: [],
            },
          ],
    };
  });

  return {
    ...base,
    tagline: `Trusted ${base.business.category || 'local service'} in ${city}`,
    heroBadge: `Serving ${city}`,
    seoKeywords: [
      base.business.category || 'local service',
      `${base.business.category || 'local service'} ${city}`,
      biz,
    ],
    pages: builtPages,
  };
}
