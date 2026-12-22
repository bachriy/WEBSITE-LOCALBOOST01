import { ASSETS } from './assets';
import type {
  WbColorPalette,
  WbDesignStyle,
  WbPage,
  WbSection,
  WbTemplateItem,
  WebsiteProject,
} from '../types/websiteBuilder';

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

export const WB_GOOGLE_FONTS = [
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
    primary: '#0F3D3E',
    secondary: '#0A2627',
    accent: '#10B981',
    background: '#F4F8F7',
    text: '#1B2A2A',
  },
  {
    name: 'Charcoal & Brass',
    primary: '#1E1E24',
    secondary: '#121216',
    accent: '#C28B3B',
    background: '#FAF8F5',
    text: '#262320',
  },
  {
    name: 'Steel Blue & Amber',
    primary: '#163A5F',
    secondary: '#0C223A',
    accent: '#D97706',
    background: '#F6F8FB',
    text: '#1E293B',
  },
  {
    name: 'Clinical Teal & White',
    primary: '#0C4A6E',
    secondary: '#082F49',
    accent: '#0EA5A4',
    background: '#F8FAFC',
    text: '#0F172A',
  },
  {
    name: 'Forest & Terracotta',
    primary: '#233D33',
    secondary: '#162620',
    accent: '#C2593F',
    background: '#FAF7F2',
    text: '#24211D',
  },
  {
    name: 'Espresso & Linen',
    primary: '#3B2820',
    secondary: '#241712',
    accent: '#B07D56',
    background: '#FBF8F3',
    text: '#2C221E',
  },
  {
    name: 'Midnight & Cobalt',
    primary: '#1E293B',
    secondary: '#0F172A',
    accent: '#2563EB',
    background: '#F8FAFC',
    text: '#1E293B',
  },
];

export const WB_DEFAULT_PAGES: Array<{ slug: string; title: string; inNav: boolean; goal: string }> = [
  { slug: 'index', title: 'Home', inNav: true, goal: 'Drive instant quote requests and phone calls' },
  { slug: 'about', title: 'About', inNav: true, goal: 'Build local credibility and introduce the team' },
  { slug: 'services', title: 'Services', inNav: true, goal: 'Present core services with clear quote CTAs' },
  { slug: 'service-detail', title: 'Featured Service', inNav: false, goal: 'Deep-dive SEO/AEO landing page for primary service' },
  { slug: 'portfolio', title: 'Projects & Gallery', inNav: true, goal: 'Show completed work and visual proof' },
  { slug: 'testimonials', title: 'Testimonials', inNav: false, goal: 'Reinforce buyer trust with verified feedback' },
  { slug: 'faq', title: 'FAQ', inNav: true, goal: 'Answer buyer objections and qualify for AI answer engines' },
  { slug: 'contact', title: 'Contact', inNav: true, goal: 'Capture leads via form, phone, WhatsApp, and map' },
  { slug: 'blog', title: 'Blog', inNav: false, goal: 'Publish ongoing local SEO & advice articles' },
  { slug: 'privacy-policy', title: 'Privacy Policy', inNav: false, goal: 'Legal transparency & compliance' },
  { slug: 'terms', title: 'Terms & Conditions', inNav: false, goal: 'Clear service terms' },
];

export const WB_INDUSTRY_TEMPLATES: WbTemplateItem[] = [
  {
    id: 'tpl-flagship-threadlab',
    name: 'Atelier Loom 3D',
    industry: '3D Fashion & Product Configurator',
    description: 'Studio 3D garment prototyping platform with fabric/color switcher, live production costing simulator, and sketch-to-factory workflow.',
    style: 'Luxury and Premium',
    previewImage: ASSETS.flagshipThreadlabHero,
    palette: {
      name: 'Obsidian Studio & Emerald',
      primary: '#111317',
      secondary: '#0B0C0E',
      accent: '#16B8A6',
      background: '#F4F5F7',
      text: '#111317',
    },
    headingFont: 'Sora',
    bodyFont: 'DM Sans',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'portfolio', 'about', 'faq', 'contact'],
    mainServices: '3D garment visualization, Digital textile libraries, Interactive product configurators, Production costing sheets',
    secondaryServices: 'Colorway variants, Studio WebGL views, Tech-pack workflows, B2B brand portals',
    is3dFeatured: true,
    scene3dPreset: 'luxury-product',
    flagshipPreviewId: 'threadlab',
    benchmarkStyle: 'Signature Flagship · 3D Fashion Platform (ThreadLab style)',
    bestFor: 'Fashion Labels, Product Configurators, Industrial Studios',
    features3d: ['Interactive textile & colorway switcher', 'Live batch costing & lead-time slider', 'Built-in 360° WebGL inspection mode'],
  },
  {
    id: 'tpl-flagship-autopilot',
    name: 'StrataPilot',
    industry: 'Dark Fintech & SaaS Launch',
    description: '10-section dark editorial launch site with animated counters, interactive 3-step onboarding, stories, FAQ accordion, and Hostinger ZIP export.',
    style: 'Technology and SaaS',
    previewImage: ASSETS.flagshipAutopilotHero,
    palette: {
      name: 'Deep Obsidian & Teal Glass',
      primary: '#0B1426',
      secondary: '#070B14',
      accent: '#16B8A6',
      background: '#F7F9FC',
      text: '#0F172A',
    },
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'DM Sans',
    heroLayout: 'fullbleed',
    defaultPages: ['index', 'services', 'about', 'testimonials', 'faq', 'contact'],
    mainServices: 'Automated workflows, Multi-user SaaS platforms, Real-time analytics, Client portals & APIs',
    secondaryServices: 'Enterprise onboarding, Security & compliance pages, Conversion funnels, Hostinger deployment packs',
    is3dFeatured: true,
    scene3dPreset: 'saas-glass',
    flagshipPreviewId: 'autopilot',
    benchmarkStyle: 'Signature Flagship · 10-Section SaaS Launch (Autopilot style)',
    bestFor: 'Fintech, SaaS Platforms, High-Trust Tech Launches',
    features3d: ['Complete 10-section launch architecture', 'Live placeholder customizer & animated counters', 'Hostinger-ready ZIP export with .htaccess'],
  },
  {
    id: 'tpl-flagship-editorial',
    name: 'Noir & Field',
    industry: 'Creative Agency & Cultural Studio',
    description: 'Experimental dark obsidian, warm travertine, and vibrant emerald editorial showcase with filterable portfolio, storytelling, and founder portrait.',
    style: 'Creative and Artistic',
    previewImage: ASSETS.flagshipEditorialHero,
    palette: {
      name: 'Noir, Travertine & Vivid Emerald',
      primary: '#050806',
      secondary: '#0B0F0C',
      accent: '#22C55E',
      background: '#EFECE6',
      text: '#111411',
    },
    headingFont: 'Playfair Display',
    bodyFont: 'Manrope',
    heroLayout: 'fullbleed',
    defaultPages: ['index', 'services', 'portfolio', 'about', 'contact'],
    mainServices: 'Brand & visual systems, Cultural intelligence research, Interactive digital experiences, Film & editorial photography',
    secondaryServices: 'Exhibition scenography, Monograph direction, Partnerships & press kits, Founder advisory',
    is3dFeatured: true,
    scene3dPreset: 'creative-kinetic',
    flagshipPreviewId: 'editorial',
    benchmarkStyle: 'Signature Flagship · Editorial Studio (The Future in Black style)',
    bestFor: 'Creative Agencies, Art Studios, Architecture, Luxury Culture',
    features3d: ['Obsidian / travertine / emerald contrast pacing', 'Filterable Selected Work portfolio grid', 'Audience-specific collaboration tracks & founder essay'],
  },
  {
    id: 'tpl-struct-kinetik-01',
    name: 'Kinetik Dev',
    industry: 'Services B2B & Tech',
    description: 'Dark emerald bento architecture adapted to direct B2B/tech services with animated counters, interactive capability tabs, and 24/7 support banner.',
    style: 'Technology and SaaS',
    previewImage: ASSETS.structTech01,
    palette: {
      name: 'Forest Black & Emerald',
      primary: '#22C55E',
      secondary: '#060E09',
      accent: '#4ADE80',
      background: '#060E09',
      text: '#FFFFFF',
    },
    headingFont: 'Sora',
    bodyFont: 'DM Sans',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'about', 'faq', 'contact'],
    mainServices: 'Applications métiers, Automatisation CRM, Intégrations API, Facturation en ligne',
    secondaryServices: 'Maintenance proactive, Audit performance, Support multilingue 24/7',
    structurePreviewId: 'kinetik-01',
    modelCode: '01',
    activityMode: 'adapted',
    benchmarkStyle: 'Modèle 01 · Adapté services directs · Bento Émeraude Animé',
    bestFor: 'Agences digitales, prestataires IT, automatisation B2B',
  },
  {
    id: 'tpl-struct-folio-02',
    name: 'Folio House',
    industry: 'Catalogue & Packs de Services',
    description: 'Light editorial grid with vivid orange accents, asymmetric hero story cards, category filter tabs, favorites, and instant quote cart.',
    style: 'E-commerce',
    previewImage: ASSETS.blogStreetfront,
    palette: {
      name: 'Gallery White & Vivid Orange',
      primary: '#0E1012',
      secondary: '#F3F4F6',
      accent: '#F97316',
      background: '#FFFFFF',
      text: '#0E1012',
    },
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'DM Sans',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'portfolio', 'about', 'contact'],
    mainServices: 'Audit visibilité, Refonte vitrine, Packs QR & avis locaux, Ateliers conseil',
    secondaryServices: 'Accompagnement mensuel, Guides sectoriels, Devis express',
    structurePreviewId: 'folio-02',
    modelCode: '02',
    activityMode: 'adapted',
    benchmarkStyle: 'Modèle 02 · Adapté services directs · Catalogue Éditorial Orange',
    bestFor: 'Studios conseil, boutiques de services, ateliers locaux',
  },
  {
    id: 'tpl-struct-voltride-03',
    name: 'VoltRide Studio',
    industry: 'Showroom & Installations Directes',
    description: 'High-energy electric yellow and matte charcoal showroom with live finish/color swatch configurator, animated KPIs, and booking CTA.',
    style: 'Industrial and Construction',
    previewImage: ASSETS.structEbike03,
    palette: {
      name: 'Charcoal & Electric Yellow',
      primary: '#121212',
      secondary: '#18181B',
      accent: '#FACC15',
      background: '#121212',
      text: '#FFFFFF',
    },
    headingFont: 'Oswald',
    bodyFont: 'Manrope',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'portfolio', 'faq', 'contact'],
    mainServices: 'Écomobilité & vélos électriques, Bornes & solaire, Installation express 48h, Garantie 3 ans',
    secondaryServices: 'Entretien à domicile, Finitions sur mesure, Réservation essai showroom',
    structurePreviewId: 'voltride-03',
    modelCode: '03',
    activityMode: 'adapted',
    benchmarkStyle: 'Modèle 03 · Adapté services directs · Configurateur Showroom Jaune',
    bestFor: 'Installateurs mobilité, solaire, garages & showrooms techniques',
  },
  {
    id: 'tpl-struct-clearsmile-04',
    name: 'ClearSmile Dental',
    industry: 'Dentiste & Clinique Dentaire',
    description: 'Trust-first ice-blue and royal navy dental clinic layout preserving the dentist flow with peach portrait framing, 3 pricing pills (150€/180€/220€), team reviews, clinic room, and animated stats.',
    style: 'Medical and Healthcare',
    previewImage: ASSETS.structDentist04,
    palette: {
      name: 'Ice Blue, Navy & Warm Peach',
      primary: '#1E3A6E',
      secondary: '#162C54',
      accent: '#FDE6D4',
      background: '#F3F7FB',
      text: '#1E3A6E',
    },
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'DM Sans',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'about', 'testimonials', 'faq', 'contact'],
    mainServices: 'Blanchiment & esthétique, Soins & prévention, Implantologie 3D, Urgences dentaires 24/7',
    secondaryServices: 'Bilans familiaux, Orthodontie discrète, Suivi post-opératoire',
    structurePreviewId: 'clearsmile-04',
    modelCode: '04',
    activityMode: 'preserved',
    benchmarkStyle: 'Modèle 04 · Structure dentaire conservée · Identité différenciée',
    bestFor: 'Cabinets dentaires, cliniques santé, centres médicaux',
  },
  {
    id: 'tpl-struct-solenne-05',
    name: 'Solenne Skin',
    industry: 'Institut Esthétique & Bien-être',
    description: 'Minimal gallery layout with warm terracotta accents, animated counters, and interactive duration/format chips updating treatment prices live.',
    style: 'Elegant and Sophisticated',
    previewImage: ASSETS.structSkincare05,
    palette: {
      name: 'Gallery Stone & Terracotta',
      primary: '#111114',
      secondary: '#F5F5F4',
      accent: '#C9835E',
      background: '#F5F5F4',
      text: '#111114',
    },
    headingFont: 'Playfair Display',
    bodyFont: 'DM Sans',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'portfolio', 'about', 'contact'],
    mainServices: 'Soins visage éclat, Modelage fermeté, Rituels apaisants, Cures personnalisées',
    secondaryServices: 'Diagnostic cutané offert, Bons cadeaux, Conseils entretien maison',
    structurePreviewId: 'solenne-05',
    modelCode: '05',
    activityMode: 'adapted',
    benchmarkStyle: 'Modèle 05 · Adapté services directs · Sélecteur de Soins Terracotta',
    bestFor: 'Instituts de beauté, spas urbains, cliniques esthétiques',
  },
  {
    id: 'tpl-struct-craftline-06',
    name: 'CraftLine Rénovation',
    industry: 'Rénovation Intérieure & Bâtiment',
    description: 'Crisp white and construction orange renovation structure preserving the trade flow with contractor hero, overlapping promise bar, 2×2 services grid, realisations, 4 pillars, and animated stats.',
    style: 'Industrial and Construction',
    previewImage: ASSETS.structRenovationTeam06,
    palette: {
      name: 'Charcoal Slate & Build Orange',
      primary: '#1F2937',
      secondary: '#111827',
      accent: '#EA580C',
      background: '#FFFFFF',
      text: '#1F2937',
    },
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'Manrope',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'portfolio', 'testimonials', 'faq', 'contact'],
    mainServices: 'Aménagement sous-sol, Carrelage & faïence, Peinture & enduits, Parquet & menuiserie',
    secondaryServices: 'Rénovation cuisine, Salle de bains clé en main, Assurance décennale',
    structurePreviewId: 'craftline-06',
    modelCode: '06',
    activityMode: 'preserved',
    benchmarkStyle: 'Modèle 06 · Structure rénovation conservée · Identité différenciée',
    bestFor: 'Entreprises de rénovation, artisans bâtiment, second œuvre',
  },
  {
    id: 'tpl-struct-chene-07',
    name: 'Chêne & Atelier',
    industry: 'Menuiserie & Ébénisterie',
    description: 'Deep espresso wood-grain and burnt terracotta carpentry structure preserving the woodworking flow with essence swatches, numbered services (01-03), and video story trigger.',
    style: 'Industrial and Construction',
    previewImage: ASSETS.structWoodwork07,
    palette: {
      name: 'Espresso Wood & Terracotta',
      primary: '#1A1412',
      secondary: '#2B1F1A',
      accent: '#D96B27',
      background: '#F5F2EC',
      text: '#241B16',
    },
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'DM Sans',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'portfolio', 'about', 'contact'],
    mainServices: 'Production de meubles sur mesure, Pose et rénovation de parquets, Restauration de pièces anciennes',
    secondaryServices: 'Agencement cuisines & dressings, Escalier bois, Finitions huilées écologiques',
    structurePreviewId: 'chene-07',
    modelCode: '07',
    activityMode: 'preserved',
    benchmarkStyle: 'Modèle 07 · Structure menuiserie conservée · Identité différenciée',
    bestFor: 'Menuisiers, ébénistes, agenceurs bois sur mesure',
  },
  {
    id: 'tpl-struct-lame-08',
    name: 'Atelier Lame & Fils',
    industry: 'Barbier & Grooming',
    description: 'Editorial white and matte charcoal barbershop layout with copper-coral accents, offset shadow CTAs, 4-col services strip, product shop cart, and -30% promo banner.',
    style: 'Luxury and Premium',
    previewImage: ASSETS.artisanBarberBusy,
    palette: {
      name: 'Gallery White, Charcoal & Copper',
      primary: '#1A1A1D',
      secondary: '#F6F2EE',
      accent: '#D96C4A',
      background: '#FFFFFF',
      text: '#1A1A1D',
    },
    headingFont: 'Playfair Display',
    bodyFont: 'DM Sans',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'portfolio', 'about', 'contact'],
    mainServices: 'Coupe de cheveux, Rasage traditionnel, Taille de barbe, Soin moustache',
    secondaryServices: 'Boutique huiles & baumes, Coffrets cadeaux, Forfait Express / Signature',
    structurePreviewId: 'lame-08',
    modelCode: '08',
    activityMode: 'preserved',
    benchmarkStyle: 'Modèle 08 · Structure barbier conservée · Identité différenciée',
    bestFor: 'Barbiers, salons masculins, grooming & boutique',
  },
  {
    id: 'tpl-struct-clarte-09',
    name: 'Clarté Propre',
    industry: 'Nettoyage Résidentiel & Pro',
    description: 'High-contrast obsidian, white, and sunshine yellow cleaning service site preserving the booking-first flow with overlapping appointment bar, 3 formula cards, and weekly toggle.',
    style: 'Local Business',
    previewImage: ASSETS.structCleaning09,
    palette: {
      name: 'Obsidian & Sunshine Yellow',
      primary: '#111110',
      secondary: '#F5F5F4',
      accent: '#F2C200',
      background: '#FFFFFF',
      text: '#111110',
    },
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'Manrope',
    heroLayout: 'conversion-form',
    defaultPages: ['index', 'services', 'about', 'faq', 'contact'],
    mainServices: 'Nettoyage de maison, Nettoyage de bureaux, Service blanchisserie, Remise en état',
    secondaryServices: 'Produits écolabel, Contrats hebdomadaires -15%, Devis express',
    structurePreviewId: 'clarte-09',
    modelCode: '09',
    activityMode: 'preserved',
    benchmarkStyle: 'Modèle 09 · Structure nettoyage conservée · Identité différenciée',
    bestFor: 'Entreprises de nettoyage, aide à domicile, blanchisseries',
  },
  {
    id: 'tpl-struct-patte-10',
    name: 'Patte & Compagnie',
    industry: 'Animalerie & Soins Animaux',
    description: 'Warm deep botanical teal and terracotta pet-care boutique keeping the commerce flow with circular hero framing, -20% banner, category filter, and cart counter.',
    style: 'E-commerce',
    previewImage: ASSETS.structPetDog10,
    palette: {
      name: 'Botanical Teal & Terracotta',
      primary: '#173439',
      secondary: '#F6E6DF',
      accent: '#D07D5C',
      background: '#FFFFFF',
      text: '#173439',
    },
    headingFont: 'Lora',
    bodyFont: 'DM Sans',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'portfolio', 'about', 'contact'],
    mainServices: 'Nutrition naturelle, Couchages apaisants, Sacs de transport, Jouets durables',
    secondaryServices: 'Livraison 48h, Conseils vétérinaires, Abonnements croquettes',
    structurePreviewId: 'patte-10',
    modelCode: '10',
    activityMode: 'preserved',
    benchmarkStyle: 'Modèle 10 · Structure animalerie conservée · Identité différenciée',
    bestFor: 'Animaleries, toiletteurs, boutiques accessoires animaux',
  },
  {
    id: 'tpl-struct-moreau-11',
    name: 'Moreau & Associés',
    industry: 'Cabinet d’Avocats & Droit',
    description: 'Distinguished bronze-charcoal and warm taupe-gold law firm site preserving the legal flow with quick actions, floating stats card, 3×3 practice areas, and consultation form.',
    style: 'Corporate and Professional',
    previewImage: ASSETS.structLawyer11,
    palette: {
      name: 'Bronze Charcoal & Warm Gold',
      primary: '#24211E',
      secondary: '#5C534A',
      accent: '#A68B6B',
      background: '#F5F4F2',
      text: '#24211E',
    },
    headingFont: 'Playfair Display',
    bodyFont: 'Source Serif 4',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'about', 'testimonials', 'contact'],
    mainServices: 'Droit de la famille, Immobilier, Droit civil & assurances, Droit des sociétés',
    secondaryServices: 'Immigration, Banque & finance, Consultation confidentielle 24h',
    structurePreviewId: 'moreau-11',
    modelCode: '11',
    activityMode: 'preserved',
    benchmarkStyle: 'Modèle 11 · Structure juridique conservée · Identité différenciée',
    bestFor: 'Cabinets d’avocats, notaires, médiateurs & conseil juridique',
  },
  {
    id: 'tpl-struct-serenite-12',
    name: 'Sérénité Studio',
    industry: 'Studio de Yoga & Bien-être',
    description: 'Calm white and sage-slate yoga studio layout keeping the wellness rhythm with level filter, 3-column pricing cards, animated class metrics, and newsletter strip.',
    style: 'Modern and Minimalist',
    previewImage: ASSETS.structYoga12,
    palette: {
      name: 'Mist White & Calm Sage',
      primary: '#5E7A78',
      secondary: '#344645',
      accent: '#7FA09D',
      background: '#FFFFFF',
      text: '#1F2B2A',
    },
    headingFont: 'Lora',
    bodyFont: 'DM Sans',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'about', 'faq', 'contact'],
    mainServices: 'Hatha Yoga, Vinyasa Flow, Yin Restauratif, Méditation guidée',
    secondaryServices: 'Cours prénatal, Pass mensuel illimité, Ateliers bien-être',
    structurePreviewId: 'serenite-12',
    modelCode: '12',
    activityMode: 'preserved',
    benchmarkStyle: 'Modèle 12 · Structure studio yoga conservée · Identité différenciée',
    bestFor: 'Studios de yoga, Pilates, coachs bien-être & respiration',
  },
  {
    id: 'tpl-struct-celeste-13',
    name: 'Maison Céleste',
    industry: 'Wedding Planner & Mariages',
    description: 'Romantic editorial wedding planner showcase preserving the bridal event flow with full-bleed bouquet hero, couple story quote, 3 pricing formulas, and inquiry form.',
    style: 'Luxury and Premium',
    previewImage: ASSETS.structWedding13,
    palette: {
      name: 'Obsidian, Pure White & Blush',
      primary: '#0F0F0F',
      secondary: '#F7F5F2',
      accent: '#E8C4B4',
      background: '#FFFFFF',
      text: '#0F0F0F',
    },
    headingFont: 'Playfair Display',
    bodyFont: 'DM Sans',
    heroLayout: 'fullbleed',
    defaultPages: ['index', 'portfolio', 'services', 'about', 'contact'],
    mainServices: 'Organisation complète, Coordination jour J, Scénographie florale, Suivi budget & invités',
    secondaryServices: 'Week-ends privés, Recherche de lieux d’exception, Conciergerie VIP',
    structurePreviewId: 'celeste-13',
    modelCode: '13',
    activityMode: 'preserved',
    benchmarkStyle: 'Modèle 13 · Structure mariage conservée · Identité différenciée',
    bestFor: 'Wedding planners, agences événementielles, décorateurs floraux',
  },
  {
    id: 'tpl-3d-masterplan',
    name: 'Horizon Tower 3D',
    industry: 'Real Estate & Architecture',
    description: 'Interactive 3D building massing with day/night lighting, glowing atrium layers, and private tour booking.',
    style: 'Luxury and Premium',
    previewImage: ASSETS.heroStorefront,
    palette: {
      name: 'Obsidian & Architectural Teal',
      primary: '#1E3A5F',
      secondary: '#0B1426',
      accent: '#16B8A6',
      background: '#F4F7FA',
      text: '#0F172A',
    },
    headingFont: 'Sora',
    bodyFont: 'Inter',
    heroLayout: 'split',
    defaultPages: ['index', 'portfolio', 'services', 'about', 'faq', 'contact'],
    mainServices: 'Architectural visualization, Property developments, Luxury residences, Commercial masterplans',
    secondaryServices: 'Virtual floor tours, Interior staging, Investment brochures, Private viewing booking',
    is3dFeatured: true,
    scene3dPreset: 'masterplan',
    benchmarkStyle: 'Architectural 3D Masterplan (WebGL + Day/Night)',
    bestFor: 'Developers, Architects, Luxury Real Estate',
    features3d: ['Interactive 3D tower massing', 'Day/Night lighting switch', 'Finish swatches (Glass/Bronze/Slate)'],
  },
  {
    id: 'tpl-3d-saas',
    name: 'Aether Core SaaS',
    industry: 'SaaS, AI & Tech Platforms',
    description: 'Spatial crystal hero with orbital rings, particle constellation, bento feature matrix, and fast HTML-first SEO.',
    style: 'Technology and SaaS',
    previewImage: ASSETS.blogStreetfront,
    palette: {
      name: 'Deep Space & Quantum Teal',
      primary: '#0F172A',
      secondary: '#020617',
      accent: '#16B8A6',
      background: '#F8FAFC',
      text: '#0F172A',
    },
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'Inter',
    heroLayout: 'centered',
    defaultPages: ['index', 'services', 'about', 'faq', 'contact'],
    mainServices: 'Cloud software platform, Automated workflows, Enterprise analytics, API integrations',
    secondaryServices: 'Onboarding & training, Dedicated SLA, Custom security audits, Team workspaces',
    is3dFeatured: true,
    scene3dPreset: 'saas-glass',
    benchmarkStyle: 'Spatial Glass & Orbital Nodes (Bento + 3D)',
    bestFor: 'SaaS Startups, AI Products, B2B Tech',
    features3d: ['Real-time faceted glass core', 'Orbital metallic gimbals', 'Progressive particle constellation'],
  },
  {
    id: 'tpl-3d-luxury',
    name: 'Chronos Atelier 3D',
    industry: 'Luxury Retail & Flagship Hardware',
    description: 'Studio-lit 3D product configurator with machined metallic PBR materials, procedural dial, and material swatches.',
    style: 'Luxury and Premium',
    previewImage: ASSETS.artisanBarberBusy,
    palette: {
      name: 'Midnight & Brushed Brass',
      primary: '#1E2430',
      secondary: '#0C0F14',
      accent: '#C8A252',
      background: '#FAF8F5',
      text: '#1C1917',
    },
    headingFont: 'Playfair Display',
    bodyFont: 'DM Sans',
    heroLayout: 'split',
    defaultPages: ['index', 'portfolio', 'about', 'services', 'contact'],
    mainServices: 'Flagship collections, Bespoke finishes, Private showroom appointments, Lifetime servicing',
    secondaryServices: 'Custom engraving, Collector editions, Insured express shipping, Trade-in program',
    is3dFeatured: true,
    scene3dPreset: 'luxury-product',
    benchmarkStyle: 'Interactive PBR Product Configurator',
    bestFor: 'Watchmakers, Jewelry, Audio & Hardware Brands',
    features3d: ['Procedural PBR dial & hands', '360° studio lighting inspection', 'Live metal/dial finish switcher'],
  },
  {
    id: 'tpl-3d-auto',
    name: 'Veloce Aero Studio',
    industry: 'Automotive, HVAC & Precision Trades',
    description: 'Clearcoat showroom turntable with rotating multi-blade turbine assembly and instant estimate intake.',
    style: 'Industrial and Construction',
    previewImage: ASSETS.artisanMechanicBusy,
    palette: {
      name: 'Carbon & Aero Teal',
      primary: '#0F172A',
      secondary: '#090D16',
      accent: '#16B8A6',
      background: '#F7F9FC',
      text: '#1E293B',
    },
    headingFont: 'Montserrat',
    bodyFont: 'Inter',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'portfolio', 'about', 'faq', 'contact'],
    mainServices: 'Precision diagnostics, Performance tuning, Industrial HVAC engineering, Custom builds',
    secondaryServices: 'Fleet maintenance, Certified inspections, Annual service plans, Express quoting',
    is3dFeatured: true,
    scene3dPreset: 'automotive-studio',
    benchmarkStyle: 'Showroom Turntable & Clearcoat Configurator',
    bestFor: 'Auto Studios, Engineering, Premium Trades',
    features3d: ['Live rotating turbine rotor', 'Clearcoat finish swatches', 'High-contrast turntable rim light'],
  },
  {
    id: 'tpl-3d-hospitality',
    name: 'Solstice Pavilion',
    industry: 'Boutique Hotels & Hospitality',
    description: 'Warm architectural pavilion with reflecting pool, timber pergola, ambient lanterns, and direct booking CTA.',
    style: 'Elegant and Sophisticated',
    previewImage: ASSETS.heroStorefront,
    palette: {
      name: 'Cedar, Stone & Lagoon',
      primary: '#6B4423',
      secondary: '#1B1612',
      accent: '#16B8A6',
      background: '#FAF7F2',
      text: '#262320',
    },
    headingFont: 'Lora',
    bodyFont: 'DM Sans',
    heroLayout: 'fullbleed',
    defaultPages: ['index', 'services', 'portfolio', 'about', 'faq', 'contact'],
    mainServices: 'Boutique suites, Private retreats, Culinary experiences, Event & wedding hosting',
    secondaryServices: 'Spa & wellness packages, Concierge transfers, Gift vouchers, Direct-rate booking',
    is3dFeatured: true,
    scene3dPreset: 'hospitality',
    benchmarkStyle: 'Warm Spatial Courtyard Pavilion',
    bestFor: 'Hotels, Spas, Fine Dining, Event Venues',
    features3d: ['Day/Dusk architectural ambience', 'Reflective infinity pool shader', 'Warm timber & limestone palettes'],
  },
  {
    id: 'tpl-3d-creative',
    name: 'Monolith Kinetic Lab',
    industry: 'Creative Agencies & Studios',
    description: 'Sculptural torus-knot kinetic centerpiece inside an obsidian portal frame paired with bold neo-grotesque type.',
    style: 'Creative and Artistic',
    previewImage: ASSETS.artisanPainterBusy,
    palette: {
      name: 'Gallery Obsidian & Chrome',
      primary: '#111827',
      secondary: '#030712',
      accent: '#16B8A6',
      background: '#F9FAFB',
      text: '#111827',
    },
    headingFont: 'Sora',
    bodyFont: 'Manrope',
    heroLayout: 'centered',
    defaultPages: ['index', 'portfolio', 'services', 'about', 'contact'],
    mainServices: 'Brand identity systems, Interactive 3D web design, Motion direction, Campaign launches',
    secondaryServices: 'Design systems, Packaging art direction, Creative engineering, Retainer partnerships',
    is3dFeatured: true,
    scene3dPreset: 'creative-kinetic',
    benchmarkStyle: 'Kinetic WebGL Sculpture & Editorial Grid',
    bestFor: 'Agencies, Designers, Architecture & Art Studios',
    features3d: ['Counter-rotating gyroscopic rings', 'Clearcoat torus-knot sculpture', 'Smooth reduced-motion support'],
  },
  {
    id: 'tpl-plumbers',
    name: 'Emergency Flow Plumber',
    industry: 'Plumbers',
    description: 'High-urgency header, click-to-call bar, leak & water-heater landing sections.',
    style: 'Industrial and Construction',
    previewImage: ASSETS.artisanPlumberBusy,
    palette: WB_COLOR_PALETTES[3],
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'Inter',
    heroLayout: 'conversion-form',
    defaultPages: ['index', 'services', 'service-detail', 'about', 'faq', 'contact'],
    mainServices: 'Emergency leak repair, Drain cleaning, Water heater installation, Pipe replacement',
    secondaryServices: 'Sewer camera inspection, Fixture upgrades, Backflow testing, Preventive maintenance',
  },
  {
    id: 'tpl-electricians',
    name: 'Voltage Pro Electrician',
    industry: 'Electricians',
    description: 'Safety-first layout highlighting panel upgrades, EV chargers, and lighting.',
    style: 'Industrial and Construction',
    previewImage: ASSETS.artisanElectricianBusy,
    palette: WB_COLOR_PALETTES[0],
    headingFont: 'Manrope',
    bodyFont: 'Inter',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'portfolio', 'faq', 'contact'],
    mainServices: 'Panel upgrades, EV charger installation, Troubleshooting & rewiring, Lighting design',
    secondaryServices: 'Generator hookups, Smart home wiring, Surge protection, Commercial maintenance',
  },
  {
    id: 'tpl-hvac',
    name: 'Climate Control HVAC',
    industry: 'HVAC Services',
    description: 'Seasonal tune-up banners, heat-pump quotes, and maintenance plan cards.',
    style: 'Corporate and Professional',
    previewImage: ASSETS.artisanHvacBusy,
    palette: WB_COLOR_PALETTES[0],
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'Inter',
    heroLayout: 'conversion-form',
    defaultPages: ['index', 'services', 'service-detail', 'faq', 'contact'],
    mainServices: 'AC installation & repair, Heat pump systems, Furnace maintenance, Duct cleaning',
    secondaryServices: 'Indoor air quality, Smart thermostats, Annual service plans, Emergency dispatch',
  },
  {
    id: 'tpl-roofers',
    name: 'Summit Shield Roofing',
    industry: 'Roofers',
    description: 'Inspection-focused hero with storm-damage intake and warranty showcase.',
    style: 'Industrial and Construction',
    previewImage: ASSETS.artisanCarpenterBusy,
    palette: WB_COLOR_PALETTES[2],
    headingFont: 'Oswald',
    bodyFont: 'Inter',
    heroLayout: 'fullbleed',
    defaultPages: ['index', 'services', 'portfolio', 'testimonials', 'contact'],
    mainServices: 'Roof replacement, Leak & storm repair, Roof inspections, Gutter systems',
    secondaryServices: 'Flat roofing, Skylight installation, Attic ventilation, Insurance documentation',
  },
  {
    id: 'tpl-construction',
    name: 'Foundry Build & Remodel',
    industry: 'Construction Companies',
    description: 'Architectural portfolio layout with project timeline and scope request form.',
    style: 'Industrial and Construction',
    previewImage: ASSETS.artisanCarpenterBusy,
    palette: WB_COLOR_PALETTES[2],
    headingFont: 'Sora',
    bodyFont: 'DM Sans',
    heroLayout: 'fullbleed',
    defaultPages: ['index', 'about', 'services', 'portfolio', 'process', 'contact'],
    mainServices: 'Home renovations, Kitchen & bath remodeling, Extensions, Structural builds',
    secondaryServices: 'Architectural planning, Permits & coordination, Commercial build-outs',
  },
  {
    id: 'tpl-painters',
    name: 'Crisp Coat Painters',
    industry: 'Painters',
    description: 'Color-forward gallery layout engineered for residential & commercial quotes.',
    style: 'Creative and Artistic',
    previewImage: ASSETS.artisanPainterBusy,
    palette: WB_COLOR_PALETTES[5],
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'Inter',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'portfolio', 'faq', 'contact'],
    mainServices: 'Interior painting, Exterior facade painting, Cabinet refinishing, Plaster prep',
    secondaryServices: 'Wallpaper installation, Deck staining, Color consultation, Office refreshes',
  },
  {
    id: 'tpl-cleaning',
    name: 'FreshHome Cleaning Crew',
    industry: 'Cleaning Services',
    description: 'Recurring checklist pricing cards with quick booking CTA and FAQ schema.',
    style: 'Modern and Minimalist',
    previewImage: ASSETS.heroStorefront,
    palette: WB_COLOR_PALETTES[1],
    headingFont: 'DM Sans',
    bodyFont: 'Inter',
    heroLayout: 'conversion-form',
    defaultPages: ['index', 'services', 'faq', 'testimonials', 'contact'],
    mainServices: 'Recurring home cleaning, Deep cleaning, Move-in / move-out, Office cleaning',
    secondaryServices: 'Post-construction cleanup, Window washing, Eco-friendly packages',
  },
  {
    id: 'tpl-landscaping',
    name: 'Verdant Grounds Landscaping',
    industry: 'Landscaping',
    description: 'Outdoor photography showcase with seasonal lawn care and garden design.',
    style: 'Elegant and Sophisticated',
    previewImage: ASSETS.blogStreetfront,
    palette: WB_COLOR_PALETTES[5],
    headingFont: 'Merriweather',
    bodyFont: 'Inter',
    heroLayout: 'fullbleed',
    defaultPages: ['index', 'services', 'portfolio', 'about', 'contact'],
    mainServices: 'Garden design, Lawn maintenance, Tree trimming, Patios & hardscaping',
    secondaryServices: 'Irrigation systems, Outdoor lighting, Seasonal cleanups, Mulching',
  },
  {
    id: 'tpl-mechanics',
    name: 'Precision Bay Auto Care',
    industry: 'Mechanics',
    description: 'Service catalog, diagnostic booking CTA, and direct map/phone access.',
    style: 'Industrial and Construction',
    previewImage: ASSETS.artisanMechanicBusy,
    palette: WB_COLOR_PALETTES[0],
    headingFont: 'Montserrat',
    bodyFont: 'Inter',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'about', 'faq', 'contact'],
    mainServices: 'Engine diagnostics, Brake & tire service, Oil & filter changes, AC repair',
    secondaryServices: 'Pre-purchase inspections, Suspension work, Battery replacement, Fleet care',
  },
  {
    id: 'tpl-dentists',
    name: 'ClearSmile Dental Clinic',
    industry: 'Dentists',
    description: 'Calm, reassuring healthcare layout with treatments, team, and appointment booking.',
    style: 'Medical and Healthcare',
    previewImage: ASSETS.phoneBusinessSalon,
    palette: WB_COLOR_PALETTES[4],
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'Inter',
    heroLayout: 'split',
    defaultPages: ['index', 'about', 'services', 'faq', 'contact'],
    mainServices: 'Preventive checkups, Teeth whitening, Dental implants, Orthodontics',
    secondaryServices: 'Pediatric care, Emergency dental visits, Veneers & bonding',
  },
  {
    id: 'tpl-doctors',
    name: 'Harbor Care Medical Practice',
    industry: 'Doctors & Clinics',
    description: 'Accessible clinical structure prioritizing clarity, hours, and patient intake.',
    style: 'Medical and Healthcare',
    previewImage: ASSETS.aiVoiceDesk,
    palette: WB_COLOR_PALETTES[4],
    headingFont: 'Source Serif 4',
    bodyFont: 'Inter',
    heroLayout: 'centered',
    defaultPages: ['index', 'about', 'services', 'faq', 'contact', 'privacy-policy'],
    mainServices: 'Primary consultations, Preventive screenings, Chronic care follow-up, Lab coordination',
    secondaryServices: 'Telehealth appointments, Vaccinations, Family medicine',
  },
  {
    id: 'tpl-lawyers',
    name: 'Vanguard Legal Advisory',
    industry: 'Lawyers',
    description: 'Authoritative editorial typography with practice areas and confidential intake.',
    style: 'Luxury and Premium',
    previewImage: ASSETS.websitesStudio,
    palette: WB_COLOR_PALETTES[2],
    headingFont: 'Playfair Display',
    bodyFont: 'Inter',
    heroLayout: 'centered',
    defaultPages: ['index', 'about', 'services', 'faq', 'contact', 'privacy-policy', 'terms'],
    mainServices: 'Business law, Real estate advisory, Contract drafting, Dispute resolution',
    secondaryServices: 'Family law, Estate planning, Employment counseling',
  },
  {
    id: 'tpl-restaurants',
    name: 'Table Locale Bistro',
    industry: 'Restaurants',
    description: 'Menu highlights, opening hours, reservation link, and inviting atmosphere.',
    style: 'Elegant and Sophisticated',
    previewImage: ASSETS.phoneBusinessBistro,
    palette: WB_COLOR_PALETTES[6],
    headingFont: 'Playfair Display',
    bodyFont: 'DM Sans',
    heroLayout: 'fullbleed',
    defaultPages: ['index', 'services', 'portfolio', 'about', 'contact'],
    mainServices: 'Seasonal dinner menu, Lunch specials, Private dining, Catering',
    secondaryServices: 'Takeaway ordering, Wine pairings, Weekend brunch',
  },
  {
    id: 'tpl-hotels',
    name: 'Maison Horizon Boutique Hotel',
    industry: 'Hotels',
    description: 'Hospitality showcase with room categories, local guide, and direct booking CTA.',
    style: 'Luxury and Premium',
    previewImage: ASSETS.heroAtlasBg,
    palette: WB_COLOR_PALETTES[6],
    headingFont: 'Lora',
    bodyFont: 'Inter',
    heroLayout: 'fullbleed',
    defaultPages: ['index', 'about', 'services', 'portfolio', 'faq', 'contact'],
    mainServices: 'Deluxe suites, Direct room bookings, Breakfast & lounge, Airport transfers',
    secondaryServices: 'Event hosting, Local excursions, Spa partnerships',
  },
  {
    id: 'tpl-realestate',
    name: 'Keystone Property Group',
    industry: 'Real Estate',
    description: 'Valuation request hero, featured neighborhood grid, and seller consultation CTA.',
    style: 'Luxury and Premium',
    previewImage: ASSETS.blogStreetfront,
    palette: WB_COLOR_PALETTES[0],
    headingFont: 'Playfair Display',
    bodyFont: 'Plus Jakarta Sans',
    heroLayout: 'conversion-form',
    defaultPages: ['index', 'about', 'services', 'portfolio', 'faq', 'contact'],
    mainServices: 'Property sales, Buyer representation, Free home valuations, Rental management',
    secondaryServices: 'Investment advisory, Staging consultation, Relocation support',
  },
  {
    id: 'tpl-agencies',
    name: 'Signal Studio Digital Agency',
    industry: 'Marketing Agencies',
    description: 'Modern SaaS-inspired case showcase, service retainers, and discovery call CTA.',
    style: 'Technology and SaaS',
    previewImage: ASSETS.websitesStudio,
    palette: WB_COLOR_PALETTES[7],
    headingFont: 'Sora',
    bodyFont: 'Inter',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'portfolio', 'about', 'blog', 'contact'],
    mainServices: 'Local SEO & paid search, Conversion websites, Brand strategy, Analytics reporting',
    secondaryServices: 'Content production, Email automation, Social campaigns',
  },
  {
    id: 'tpl-consulting',
    name: 'Meridian Advisory Partners',
    industry: 'Consulting',
    description: 'Executive clarity with structured engagements, methodology steps, and booking.',
    style: 'Corporate and Professional',
    previewImage: ASSETS.crmHeroOrganizer,
    palette: WB_COLOR_PALETTES[0],
    headingFont: 'Manrope',
    bodyFont: 'Inter',
    heroLayout: 'centered',
    defaultPages: ['index', 'about', 'services', 'faq', 'blog', 'contact'],
    mainServices: 'Operations strategy, Financial planning, Process automation, Leadership coaching',
    secondaryServices: 'Workshops, Market assessments, Interim advisory',
  },
  {
    id: 'tpl-beauty',
    name: 'Atelier Lumière Beauty Salon',
    industry: 'Beauty Salons',
    description: 'Refined editorial card layout highlighting cuts, treatments, and fast booking.',
    style: 'Elegant and Sophisticated',
    previewImage: ASSETS.artisanBarberBusy,
    palette: WB_COLOR_PALETTES[6],
    headingFont: 'Playfair Display',
    bodyFont: 'Inter',
    heroLayout: 'split',
    defaultPages: ['index', 'services', 'portfolio', 'about', 'contact'],
    mainServices: 'Hair styling & color, Beard & grooming, Facial treatments, Bridal packages',
    secondaryServices: 'Scalp treatments, Gift cards, Product consultations',
  },
  {
    id: 'tpl-fitness',
    name: 'IronPeak Fitness Studio',
    industry: 'Fitness Centers',
    description: 'Bold energetic hierarchy with membership tiers, coaching programs, and trial CTA.',
    style: 'Modern and Minimalist',
    previewImage: ASSETS.crmTeamSchedule,
    palette: WB_COLOR_PALETTES[1],
    headingFont: 'Oswald',
    bodyFont: 'Inter',
    heroLayout: 'fullbleed',
    defaultPages: ['index', 'services', 'about', 'faq', 'contact'],
    mainServices: 'Personal training, Small group classes, Strength programs, Nutrition guidance',
    secondaryServices: 'Open gym memberships, Mobility sessions, Corporate wellness',
  },
];

function makeId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function buildTemplateDraftProject(
  input: Omit<WebsiteProject, 'pages' | 'tagline' | 'heroBadge' | 'seoKeywords'>,
  selectedPages: Array<{ slug: string; title: string; inNav: boolean; goal: string }>
): WebsiteProject {
  const { business } = input;
  const lang = business.preferredLanguage || 'fr';
  const loc = [business.city, business.country].filter(Boolean).join(', ') || (lang === 'fr' ? 'votre ville' : lang === 'es' ? 'tu ciudad' : 'your city');
  const servicesList = (business.mainServices || '')
    .split(/[,\n]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 6);
  const secondaryList = (business.secondaryServices || '')
    .split(/[,\n]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4);

  const primaryCta =
    input.features.quotation.enabled && input.features.quotation.buttonLabel
      ? input.features.quotation.buttonLabel
      : lang === 'fr'
      ? 'Demander un devis gratuit'
      : lang === 'es'
      ? 'Solicitar presupuesto'
      : 'Request a Free Quote';

  const callCta = business.primaryPhone
    ? lang === 'fr'
      ? `Appeler · ${business.primaryPhone}`
      : lang === 'es'
      ? `Llamar · ${business.primaryPhone}`
      : `Call · ${business.primaryPhone}`
    : lang === 'fr'
    ? 'Nous contacter'
    : lang === 'es'
    ? 'Contactar'
    : 'Contact Us';

  const makeServicesItems = (list: string[]) =>
    (list.length > 0 ? list : [business.category || 'Core Service']).map((name) => ({
      id: makeId('item'),
      title: name,
      description:
        lang === 'fr'
          ? `Prestation professionnelle de ${name.toLowerCase()} réalisée avec soin à ${loc}.`
          : lang === 'es'
          ? `Servicio profesional de ${name.toLowerCase()} con atención cercana en ${loc}.`
          : `Reliable, clearly scoped ${name.toLowerCase()} delivered locally in ${loc}.`,
      meta: lang === 'fr' ? 'Sur devis' : lang === 'es' ? 'Presupuesto' : 'Quote ready',
    }));

  const heroSection: WbSection = {
    id: makeId('sec'),
    type: 'hero',
    eyebrow: `${business.category} · ${loc}`,
    heading:
      lang === 'fr'
        ? `${business.businessName} : des résultats concrets à ${loc}.`
        : lang === 'es'
        ? `${business.businessName}: servicio local de confianza en ${loc}.`
        : `${business.businessName} — Trusted ${business.category} in ${loc}.`,
    subheading:
      business.description ||
      (lang === 'fr'
        ? 'Réponse rapide, devis transparents et accompagnement pensé pour répondre précisément à vos besoins.'
        : lang === 'es'
        ? 'Respuesta rápida, presupuestos claros y atención profesional pensada para tus necesidades.'
        : 'Fast local response, transparent estimates, and service engineered to turn your project into a smooth experience.'),
    ctaLabel: primaryCta,
    ctaHref: 'contact.html',
    secondaryCtaLabel: callCta,
    items: [],
  };

  const servicesSection: WbSection = {
    id: makeId('sec'),
    type: 'services',
    eyebrow: lang === 'fr' ? 'Nos prestations' : lang === 'es' ? 'Servicios' : 'Our Services',
    heading:
      lang === 'fr'
        ? 'Des services conçus pour répondre à chaque demande.'
        : lang === 'es'
        ? 'Soluciones claras para cada necesidad.'
        : 'Clear services built around your needs.',
    subheading:
      lang === 'fr'
        ? 'Découvrez nos interventions principales et demandez votre estimation rapide.'
        : lang === 'es'
        ? 'Explora nuestros servicios principales y pide una valoración sin compromiso.'
        : 'Explore our core offerings and request a clear estimate with zero pressure.',
    ctaLabel: primaryCta,
    ctaHref: 'contact.html',
    items: makeServicesItems(servicesList),
  };

  const processSection: WbSection = {
    id: makeId('sec'),
    type: 'process',
    eyebrow: lang === 'fr' ? 'Notre méthode' : lang === 'es' ? 'Cómo trabajamos' : 'How It Works',
    heading:
      lang === 'fr'
        ? 'Trois étapes simples pour démarrer.'
        : lang === 'es'
        ? 'Tres pasos sencillos para empezar.'
        : 'Three straightforward steps.',
    subheading:
      lang === 'fr'
        ? 'Un parcours fluide du premier appel jusqu’à la réalisation finale.'
        : lang === 'es'
        ? 'Un proceso transparente desde la primera consulta hasta la entrega.'
        : 'Clear communication from initial request through finished work.',
    items:
      lang === 'fr'
        ? [
            { id: makeId('p'), title: '1. Demande rapide', description: 'Décrivez votre besoin par formulaire, téléphone ou WhatsApp.', meta: '01' },
            { id: makeId('p'), title: '2. Devis clair', description: 'Nous confirmons le périmètre, les délais et le tarif transparent.', meta: '02' },
            { id: makeId('p'), title: '3. Intervention soignée', description: 'Nos équipes réalisent le travail dans les délais convenus.', meta: '03' },
          ]
        : lang === 'es'
        ? [
            { id: makeId('p'), title: '1. Solicitud rápida', description: 'Cuéntanos qué necesitas por formulario, teléfono o WhatsApp.', meta: '01' },
            { id: makeId('p'), title: '2. Presupuesto claro', description: 'Confirmamos alcance, plazos y precio sin sorpresas.', meta: '02' },
            { id: makeId('p'), title: '3. Ejecución profesional', description: 'Completamos el trabajo con seguimiento y atención al detalle.', meta: '03' },
          ]
        : [
            { id: makeId('p'), title: '1. Quick Inquiry', description: 'Share your project via form, click-to-call, or WhatsApp.', meta: '01' },
            { id: makeId('p'), title: '2. Clear Estimate', description: 'Receive a straightforward scope, timeline, and transparent quote.', meta: '02' },
            { id: makeId('p'), title: '3. Quality Delivery', description: 'We complete the work on schedule and verify your satisfaction.', meta: '03' },
          ],
  };

  const faqSection: WbSection = {
    id: makeId('sec'),
    type: 'faq',
    eyebrow: 'FAQ',
    heading:
      lang === 'fr'
        ? 'Questions fréquentes'
        : lang === 'es'
        ? 'Preguntas frecuentes'
        : 'Frequently Asked Questions',
    subheading:
      lang === 'fr'
        ? 'Tout ce qu’il faut savoir avant de réserver.'
        : lang === 'es'
        ? 'Respuestas directas antes de solicitar presupuesto.'
        : 'Direct answers for homeowners and local buyers.',
    items:
      lang === 'fr'
        ? [
            { id: makeId('q'), title: `Intervenez-vous dans tout le secteur de ${loc} ?`, description: `Oui, ${business.businessName} couvre ${loc} et les communes voisines sur simple demande.` },
            { id: makeId('q'), title: 'Comment obtenir un devis ?', description: 'Utilisez le formulaire de contact, appelez directement ou envoyez un message WhatsApp pour une réponse rapide.' },
            { id: makeId('q'), title: 'Quels sont vos délais de réponse ?', description: 'Nous répondons généralement sous quelques heures pendant nos horaires d’ouverture.' },
          ]
        : lang === 'es'
        ? [
            { id: makeId('q'), title: `¿Trabajáis en toda la zona de ${loc}?`, description: `Sí, ${business.businessName} atiende ${loc} y alrededores.` },
            { id: makeId('q'), title: '¿Cómo solicito un presupuesto?', description: 'Usa el formulario de contacto, llama directamente o escríbenos por WhatsApp.' },
            { id: makeId('q'), title: '¿Cuándo respondéis?', description: 'Normalmente en el mismo día laborable dentro de nuestro horario.' },
          ]
        : [
            { id: makeId('q'), title: `Do you serve all of ${loc}?`, description: `Yes, ${business.businessName} serves ${loc} and surrounding neighborhoods.` },
            { id: makeId('q'), title: 'How do I request an estimate?', description: 'Submit the quote form, call us directly, or message us via WhatsApp.' },
            { id: makeId('q'), title: 'How quickly will you reply?', description: 'Our team typically responds the same business day during opening hours.' },
          ],
  };

  const contactSection: WbSection = {
    id: makeId('sec'),
    type: 'contact',
    eyebrow: lang === 'fr' ? 'Contact direct' : lang === 'es' ? 'Contacto directo' : 'Get in Touch',
    heading:
      lang === 'fr'
        ? 'Parlez-nous de votre projet.'
        : lang === 'es'
        ? 'Cuéntanos tu proyecto.'
        : 'Tell us about your project.',
    subheading:
      lang === 'fr'
        ? 'Remplissez ce court formulaire ou contactez-nous directement par téléphone.'
        : lang === 'es'
        ? 'Completa este breve formulario o llámanos directamente.'
        : 'Send a quick request below or reach our team directly by phone.',
    ctaLabel: primaryCta,
    items: [],
  };

  const ctaSection: WbSection = {
    id: makeId('sec'),
    type: 'cta',
    heading:
      lang === 'fr'
        ? 'Prêt à démarrer avec une équipe locale fiable ?'
        : lang === 'es'
        ? '¿Listo para trabajar con un equipo local de confianza?'
        : 'Ready to book with a reliable local team?',
    subheading:
      lang === 'fr'
        ? 'Demandez votre estimation gratuite dès aujourd’hui.'
        : lang === 'es'
        ? 'Solicita tu presupuesto sin compromiso hoy mismo.'
        : 'Request your free estimate today — quick response guaranteed.',
    ctaLabel: primaryCta,
    ctaHref: 'contact.html',
    secondaryCtaLabel: callCta,
    items: [],
  };

  const pages: WbPage[] = selectedPages.map((p) => {
    const sections: WbSection[] = [];
    if (p.slug === 'index') {
      sections.push(heroSection, servicesSection, processSection, faqSection, ctaSection, contactSection);
    } else if (p.slug === 'services' || p.slug === 'service-detail') {
      sections.push(servicesSection);
      if (secondaryList.length > 0) {
        sections.push({
          id: makeId('sec'),
          type: 'features',
          eyebrow: lang === 'fr' ? 'Prestations complémentaires' : lang === 'es' ? 'Servicios adicionales' : 'Additional Services',
          heading: lang === 'fr' ? 'Des options sur mesure' : lang === 'es' ? 'Opciones complementarias' : 'Additional Capabilities',
          subheading: '',
          items: makeServicesItems(secondaryList),
        });
      }
      sections.push(ctaSection);
    } else if (p.slug === 'about') {
      sections.push({
        id: makeId('sec'),
        type: 'text',
        eyebrow: lang === 'fr' ? 'À propos' : lang === 'es' ? 'Sobre nosotros' : 'About Us',
        heading: `${business.businessName} · ${loc}`,
        subheading: business.description || p.goal,
        body:
          lang === 'fr'
            ? `Dirigée par ${business.ownerName || 'notre équipe locale'}, ${business.businessName} accompagne ${business.targetAudience || 'les particuliers et professionnels'} avec un haut niveau d’exigence et de proximité.`
            : lang === 'es'
            ? `Dirigida por ${business.ownerName || 'nuestro equipo local'}, ${business.businessName} atiende a ${business.targetAudience || 'clientes locales y empresas'} con rigor y cercanía.`
            : `Led by ${business.ownerName || 'our local team'}, ${business.businessName} serves ${business.targetAudience || 'homeowners and local organizations'} with transparent pricing and consistent workmanship.`,
        items: [],
      }, processSection, ctaSection);
    } else if (p.slug === 'portfolio') {
      sections.push({
        id: makeId('sec'),
        type: 'gallery',
        eyebrow: lang === 'fr' ? 'Réalisations' : lang === 'es' ? 'Proyectos' : 'Recent Work',
        heading: lang === 'fr' ? 'Aperçu de nos interventions' : lang === 'es' ? 'Muestra de nuestros trabajos' : 'Selected Local Projects',
        subheading: lang === 'fr' ? 'Remplacez ces blocs par vos propres photos de chantiers.' : lang === 'es' ? 'Sustituye estas tarjetas por tus propias fotos reales.' : 'Replace these showcase slots with your own verified project photography.',
        items: (servicesList.length >= 3 ? servicesList.slice(0, 3) : ['Project 1', 'Project 2', 'Project 3']).map((t, i) => ({
          id: makeId('gal'),
          title: t,
          description: `${loc} · ${business.category}`,
          meta: `0${i + 1}`,
        })),
      }, ctaSection);
    } else if (p.slug === 'faq') {
      sections.push(faqSection, ctaSection);
    } else if (p.slug === 'contact') {
      sections.push(contactSection);
    } else if (p.slug === 'testimonials') {
      sections.push({
        id: makeId('sec'),
        type: 'testimonials',
        eyebrow: lang === 'fr' ? 'Avis clients' : lang === 'es' ? 'Reseñas' : 'Customer Feedback',
        heading: lang === 'fr' ? 'Espace dédié à vos avis Google vérifiés' : lang === 'es' ? 'Espacio para tus reseñas verificadas de Google' : 'Showcase Your Verified Google Reviews',
        subheading: lang === 'fr' ? 'Ajoutez ici vos véritables retours clients après mise en ligne.' : lang === 'es' ? 'Añade aquí testimonios reales de clientes verificados.' : 'Paste authentic customer testimonials from your Google Business Profile.',
        items: [
          {
            id: makeId('rev'),
            title: lang === 'fr' ? '[Nom du client vérifié]' : '[Verified Customer Name]',
            description: lang === 'fr' ? 'Insérez un véritable avis publié sur votre fiche Google Business.' : 'Insert an authentic review copied from your Google Business Profile.',
            meta: 'Google Review',
          },
        ],
      }, ctaSection);
    } else if (p.slug === 'blog') {
      sections.push({
        id: makeId('sec'),
        type: 'features',
        eyebrow: lang === 'fr' ? 'Guides & Conseils' : lang === 'es' ? 'Guías y consejos' : 'Guides & Updates',
        heading: lang === 'fr' ? 'Articles SEO locaux prêts à enrichir' : lang === 'es' ? 'Artículos SEO locales listos para ampliar' : 'Local SEO Articles Ready to Expand',
        subheading: lang === 'fr' ? 'Publiez des conseils pratiques pour renforcer votre visibilité Google et IA.' : lang === 'es' ? 'Publica consejos útiles para ganar visibilidad local.' : 'Publish helpful local guides to strengthen Google and AI search visibility.',
        items: makeServicesItems(servicesList.slice(0, 3)),
      });
    } else {
      sections.push({
        id: makeId('sec'),
        type: 'text',
        eyebrow: p.title,
        heading: p.title,
        subheading:
          lang === 'fr'
            ? 'Modèle à vérifier et compléter avec vos mentions légales avant publication.'
            : lang === 'es'
            ? 'Plantilla a revisar y completar con tus datos legales antes de publicar.'
            : 'Template requiring legal review and company registration details before launch.',
        body: `${business.businessName} · ${business.address || loc} · ${business.email || '[legal@example.com]'}`,
        items: [],
      });
    }

    return {
      id: makeId('pg'),
      slug: p.slug,
      title: p.title,
      navLabel: p.title,
      inNav: p.inNav,
      seoTitle: `${p.title} | ${business.businessName} — ${loc}`,
      metaDescription: `${business.businessName} (${business.category}) in ${loc}. ${business.description || p.goal}`.slice(0, 155),
      h1: p.slug === 'index' ? heroSection.heading : `${p.title} — ${business.businessName}`,
      targetKeyword: `${business.category} ${business.city || ''}`.trim(),
      conversionGoal: p.goal,
      sections,
    };
  });

  return {
    ...input,
    generatedBy: 'template-draft',
    tagline: heroSection.subheading,
    heroBadge: `${business.category} · ${loc}`,
    seoKeywords: [
      `${business.category} ${business.city}`.trim(),
      ...servicesList.map((s) => `${s} ${business.city}`.trim()),
    ].filter(Boolean).slice(0, 8),
    pages,
    features: {
      ...input.features,
      chatbot: {
        ...input.features.chatbot,
        welcomeMessage:
          input.features.chatbot.welcomeMessage ||
          (lang === 'fr'
            ? `Bonjour ! Comment ${business.businessName} peut-il vous aider aujourd’hui ?`
            : lang === 'es'
            ? `¡Hola! ¿Cómo puede ayudarte ${business.businessName} hoy?`
            : `Hi! How can ${business.businessName} help you today?`),
        faqItems:
          input.features.chatbot.faqItems.length > 0
            ? input.features.chatbot.faqItems
            : faqSection.items.map((i) => ({ q: i.title, a: i.description })),
      },
    },
  };
}
