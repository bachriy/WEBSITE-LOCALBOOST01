import type {
  WbColorPalette,
  WbDesignStyle,
  WbPage,
  WbTemplateItem,
  WebsiteProject,
} from '../types/websiteBuilder';
import { ASSETS } from './assets';

export const WB_GOOGLE_FONTS: string[] = [
  'Inter',
  'Manrope',
  'Plus Jakarta Sans',
  'DM Sans',
  'Playfair Display',
  'Sora',
  'Outfit',
  'Lato',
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
    primary: '#0B1426',
    secondary: '#14213D',
    accent: '#16B8A6',
    background: '#FFFFFF',
    text: '#202B3C',
  },
  {
    name: 'Royal Slate & Blue',
    primary: '#0F172A',
    secondary: '#1E293B',
    accent: '#3B6BFF',
    background: '#F8FAFC',
    text: '#1E293B',
  },
  {
    name: 'Warm Editorial',
    primary: '#1C1917',
    secondary: '#44403C',
    accent: '#B45309',
    background: '#FFFDF8',
    text: '#292524',
  },
  {
    name: 'Clinic Calm',
    primary: '#0F3D3E',
    secondary: '#1B5E60',
    accent: '#16B8A6',
    background: '#FFFFFF',
    text: '#1F2937',
  },
];

export const WB_DEFAULT_PAGES: Array<{
  slug: string;
  title: string;
  inNav: boolean;
  goal: string;
}> = [
  { slug: 'home', title: 'Home', inNav: true, goal: 'Convert visitors into calls & quotes' },
  { slug: 'services', title: 'Services', inNav: true, goal: 'Showcase core local services' },
  { slug: 'about', title: 'About', inNav: true, goal: 'Build local trust & story' },
  { slug: 'reviews', title: 'Reviews', inNav: true, goal: 'Highlight 5-star customer proof' },
  { slug: 'contact', title: 'Contact', inNav: true, goal: 'Capture phone, WhatsApp & quote forms' },
  { slug: 'privacy-policy', title: 'Privacy Policy', inNav: false, goal: 'Legal transparency' },
];

export const WB_INDUSTRY_TEMPLATES: WbTemplateItem[] = [
  {
    id: 'tpl-threadlab',
    name: 'ThreadLab 3D Studio',
    industry: 'Local Brand & Studio',
    description: 'Flagship dark interactive website layout with bold typography and smooth conversion flows.',
    style: 'Modern and Minimalist',
    previewImage: ASSETS.flagshipThreadlabHero,
    palette: WB_COLOR_PALETTES[0],
    headingFont: 'Manrope',
    bodyFont: 'Inter',
    heroLayout: 'fullbleed',
    defaultPages: ['home', 'services', 'about', 'reviews', 'contact'],
    mainServices: 'Custom service packages, consultations, bookings',
    secondaryServices: 'Local delivery, support, maintenance',
    is3dFeatured: true,
    scene3dPreset: 'saas-glass',
    flagshipPreviewId: 'threadlab',
  },
  {
    id: 'tpl-autopilot',
    name: 'Autopilot Conversion',
    industry: 'Home Services & Trades',
    description: 'Fast quote-focused website tailored for plumbers, electricians, HVAC, and contractors.',
    style: 'Industrial and Construction',
    previewImage: ASSETS.flagshipAutopilotHero,
    palette: WB_COLOR_PALETTES[1],
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'Inter',
    heroLayout: 'conversion-form',
    defaultPages: ['home', 'services', 'about', 'reviews', 'contact'],
    mainServices: 'Emergency repairs, installations, maintenance',
    secondaryServices: 'Inspections, preventive plans',
    is3dFeatured: true,
    scene3dPreset: 'automotive-studio',
    flagshipPreviewId: 'autopilot',
  },
  {
    id: 'tpl-editorial',
    name: 'Editorial Signature',
    industry: 'Boutique & Consulting',
    description: 'Warm, story-driven editorial site crafted for clinics, studios, and advisors.',
    style: 'Elegant and Sophisticated',
    previewImage: ASSETS.flagshipEditorialHero,
    palette: WB_COLOR_PALETTES[2],
    headingFont: 'Playfair Display',
    bodyFont: 'Inter',
    heroLayout: 'split',
    defaultPages: ['home', 'services', 'about', 'contact'],
    mainServices: 'Private consultations, bespoke packages',
    secondaryServices: 'Follow-up care, workshops',
    is3dFeatured: true,
    scene3dPreset: 'luxury-product',
    flagshipPreviewId: 'editorial',
  },
  {
    id: 'tpl-clearsmile',
    name: 'ClearSmile Clinic',
    industry: 'Dental & Medical',
    description: 'Clean, reassuring healthcare template with prominent booking and review sections.',
    style: 'Medical and Healthcare',
    previewImage: ASSETS.structDentist04,
    palette: WB_COLOR_PALETTES[3],
    headingFont: 'DM Sans',
    bodyFont: 'Inter',
    heroLayout: 'split',
    defaultPages: ['home', 'services', 'about', 'reviews', 'contact'],
    mainServices: 'Checkups, cleanings, cosmetic care',
    secondaryServices: 'Emergency appointments, family care',
    structurePreviewId: 'clearsmile-04',
  },
  {
    id: 'tpl-craftline',
    name: 'CraftLine Renovation',
    industry: 'Renovation & Architecture',
    description: 'Portfolio-forward layout for remodelers, woodworkers, and interior builders.',
    style: 'Industrial and Construction',
    previewImage: ASSETS.structRenovInterior06,
    palette: WB_COLOR_PALETTES[0],
    headingFont: 'Sora',
    bodyFont: 'Inter',
    heroLayout: 'centered',
    defaultPages: ['home', 'services', 'about', 'reviews', 'contact'],
    mainServices: 'Kitchen & bath remodeling, extensions',
    secondaryServices: 'Design planning, custom carpentry',
    structurePreviewId: 'craftline-06',
  },
  {
    id: 'tpl-serenite',
    name: 'Sérénité Wellness',
    industry: 'Yoga, Spa & Wellness',
    description: 'Calm, spacious site built for studios, coaches, and beauty clinics.',
    style: 'Modern and Minimalist',
    previewImage: ASSETS.structYogaClass12,
    palette: WB_COLOR_PALETTES[3],
    headingFont: 'Outfit',
    bodyFont: 'Inter',
    heroLayout: 'centered',
    defaultPages: ['home', 'services', 'about', 'contact'],
    mainServices: 'Group classes, private sessions, memberships',
    secondaryServices: 'Workshops, retreats',
    structurePreviewId: 'serenite-12',
  },
];

export function buildTemplateDraftProject(
  base: Omit<WebsiteProject, 'id' | 'createdAt' | 'updatedAt' | 'status' | 'pages' | 'tagline' | 'heroBadge' | 'seoKeywords'>,
  pagesInput: Array<{ slug: string; title: string; inNav: boolean; goal: string }>
): WebsiteProject {
  const now = new Date().toISOString();
  const bizName = base.business.businessName || 'Your Local Business';
  const city = base.business.city || 'your area';
  const pages: WbPage[] = pagesInput.map((p, idx) => ({
    id: `pg-${p.slug}-${idx}`,
    slug: p.slug,
    title: p.title,
    navLabel: p.title,
    inNav: p.inNav,
    seoTitle: `${p.title} | ${bizName}`,
    metaDescription: `${bizName} in ${city} — ${p.goal}.`,
    h1: p.slug === 'home' ? `${bizName} — Trusted Local Service in ${city}` : `${p.title} · ${bizName}`,
    targetKeyword: `${base.business.category || 'local service'} ${city}`,
    conversionGoal: p.goal,
    sections: [
      {
        id: `sec-hero-${p.slug}`,
        type: p.slug === 'home' ? 'hero' : 'text',
        eyebrow: bizName,
        heading: p.slug === 'home' ? `Reliable ${base.business.category || 'local services'} in ${city}` : p.title,
        subheading: base.business.objectives || `Fast response, clear quotes, and 5-star service in ${city}.`,
        ctaLabel: 'Request Free Quote',
        ctaHref: '#contact',
        items: [],
      },
      {
        id: `sec-services-${p.slug}`,
        type: 'services',
        heading: 'Core Services',
        subheading: base.business.mainServices || 'Quality local work backed by customer reviews.',
        items: [
          {
            id: `item-1-${p.slug}`,
            title: 'Fast Local Response',
            description: `Serving ${city} and surrounding neighborhoods promptly.`,
          },
          {
            id: `item-2-${p.slug}`,
            title: 'Transparent Quotes',
            description: 'Clear upfront estimates with zero hidden fees.',
          },
          {
            id: `item-3-${p.slug}`,
            title: 'Verified 5-Star Care',
            description: 'Trusted by local homeowners and businesses.',
          },
        ],
      },
    ],
  }));

  return {
    ...base,
    id: `wb-${Date.now()}`,
    status: 'draft',
    createdAt: now,
    updatedAt: now,
    tagline: `${bizName} in ${city}`,
    heroBadge: `Trusted in ${city}`,
    seoKeywords: [base.business.category, city, bizName].filter(Boolean),
    pages,
  };
}
