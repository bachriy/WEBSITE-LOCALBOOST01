export type WbLanguage = 'fr' | 'en' | 'es' | 'de' | 'it' | 'pt' | 'nl' | 'ar';

export type WbSiteStatus = 'draft' | 'generated' | 'ready' | 'archived';

export type WbDesignStyle =
  | 'Modern and Minimalist'
  | 'Luxury and Premium'
  | 'Corporate and Professional'
  | 'Creative and Artistic'
  | 'Elegant and Sophisticated'
  | 'Industrial and Construction'
  | 'Medical and Healthcare'
  | 'Technology and SaaS'
  | 'Local Business'
  | 'E-commerce'
  | 'Custom AI-generated style';

export type WbSectionType =
  | 'hero'
  | 'services'
  | 'features'
  | 'process'
  | 'gallery'
  | 'testimonials'
  | 'faq'
  | 'cta'
  | 'contact'
  | 'text'
  | 'pricing';

export type WbExportFormat =
  | 'static-zip'
  | 'wordpress-zip'
  | 'elementor-zip'
  | 'source-zip'
  | 'single-html'
  | 'assets-zip';

export interface WbAsset {
  id: string;
  name: string;
  kind: 'logo' | 'photo' | 'video' | 'document' | 'reference';
  mimeType: string;
  dataUrl?: string; // Kept in-memory / localStorage / export only — never written to Firestore docs
  url?: string;
  sizeBytes?: number;
}

export interface WbBusinessInfo {
  businessName: string;
  domain: string;
  category: string;
  description: string;
  mainServices: string;
  secondaryServices: string;
  email: string;
  primaryPhone: string;
  additionalPhones: string;
  whatsapp: string;
  address: string;
  city: string;
  country: string;
  coordinates: string;
  openingHours: string;
  socialFacebook: string;
  socialInstagram: string;
  socialLinkedin: string;
  socialYoutube: string;
  socialTiktok: string;
  ownerName: string;
  preferredLanguage: WbLanguage;
  additionalLanguages: string;
  targetAudience: string;
  objectives: string;
}

export interface WbColorPalette {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

export interface WbDesignIdentity {
  palette: WbColorPalette;
  headingFont: string;
  bodyFont: string;
  headingWeight: string;
  bodySize: '15px' | '16px' | '17px';
  spacing: 'compact' | 'balanced' | 'spacious';
  style: WbDesignStyle;
  headerStyle: 'classic' | 'centered' | 'minimal';
  navStyle: 'inline' | 'sticky-blur' | 'split-cta';
  heroLayout: 'split' | 'centered' | 'fullbleed' | 'conversion-form';
  footerStyle: 'columns' | 'minimal' | 'dark-cta';
  buttonStyle: 'rounded' | 'sharp' | 'outline';
  cardStyle: 'bordered' | 'elevated' | 'soft';
  imageStyle: 'rounded' | 'sharp' | 'framed';
  animations: 'none' | 'subtle' | 'dynamic';
}

export interface WbReferenceAnalysis {
  designDirection: string;
  suggestedStyle: string;
  palette: Omit<WbColorPalette, 'name'>;
  headingFont: string;
  bodyFont: string;
  layoutStructure: string;
  headerStructure: string;
  menuDesign: string;
  heroLayout: string;
  servicesPresentation: string;
  sectionRhythm: string;
  pageOrganization: string;
  imageryStyle: string;
  animationStyle: string;
  buttonStyle: string;
  suggestedNavStyle?: WbDesignIdentity['navStyle'];
  suggestedHeroLayout?: WbDesignIdentity['heroLayout'];
  suggestedButtonStyle?: WbDesignIdentity['buttonStyle'];
  suggestedAnimations?: WbDesignIdentity['animations'];
  suggestedHeaderStyle?: WbDesignIdentity['headerStyle'];
  suggestedCardStyle?: WbDesignIdentity['cardStyle'];
  elementsToKeep: string[];
  elementsToAvoid: string[];
  note?: string;
}

export interface WbReferences {
  referenceUrls: string[];
  reproduceNotes: string;
  avoidNotes: string;
  analysis: WbReferenceAnalysis | null;
}

export interface WbSectionItem {
  id: string;
  title: string;
  description: string;
  meta?: string;
  imageUrl?: string;
}

export interface WbSection {
  id: string;
  type: WbSectionType;
  eyebrow?: string;
  heading: string;
  subheading: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  imageUrl?: string;
  items: WbSectionItem[];
}

export interface WbPage {
  id: string;
  slug: string;
  title: string;
  navLabel: string;
  inNav: boolean;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  targetKeyword: string;
  conversionGoal: string;
  sections: WbSection[];
}

export interface WbFeaturesConfig {
  experience3d: {
    enabled: boolean;
    mode: 'css-tilt' | 'canvas-mesh';
    reducedMotionSafe: boolean;
  };
  membership: {
    enabled: boolean;
    allowSignup: boolean;
    portalLabel: string;
  };
  chatbot: {
    enabled: boolean;
    welcomeMessage: string;
    leadQualification: boolean;
    appointmentRedirect: string;
    handoffPhone: boolean;
    handoffWhatsApp: boolean;
    faqItems: Array<{ q: string; a: string }>;
  };
  whatsapp: {
    enabled: boolean;
    number: string;
    greeting: string;
    position: 'bottom-right' | 'bottom-left';
  };
  contact: {
    enabled: boolean;
    showMapLink: boolean;
    clickToCall: boolean;
    confirmationMessage: string;
    spamHoneypot: boolean;
  };
  crm: {
    enabled: boolean;
    provider: 'localboost-crm' | 'webhook' | 'hubspot' | 'pipedrive' | 'none';
    webhookUrl: string;
    leadSource: string;
    defaultStatus: string;
  };
  quotation: {
    enabled: boolean;
    mode: 'none' | 'embed' | 'external-link' | 'webhook';
    embedOrUrl: string;
    allowAttachments: boolean;
    buttonLabel: string;
  };
}

export interface WbCustomCode {
  htmlHead: string;
  css: string;
  js: string;
}

export interface WbExportRecord {
  id: string;
  format: WbExportFormat;
  fileName: string;
  createdAt: string;
}

export interface WebsiteProject {
  id: string;
  ownerId: string;
  status: WbSiteStatus;
  templateId: string;
  templateName: string;
  createdAt: string;
  updatedAt: string;
  generatedBy?: 'gemini-helium' | 'template-draft';
  tagline: string;
  heroBadge: string;
  seoKeywords: string[];
  business: WbBusinessInfo;
  design: WbDesignIdentity;
  references: WbReferences;
  pages: WbPage[];
  features: WbFeaturesConfig;
  customCode: WbCustomCode;
  exports: WbExportRecord[];
  // Transient client-only media (persisted in localStorage when small, never pushed as base64 into Firestore)
  logoDataUrl?: string;
  galleryAssets?: WbAsset[];
}

export type Wb3dPreset =
  | 'masterplan'
  | 'saas-glass'
  | 'luxury-product'
  | 'automotive-studio'
  | 'hospitality'
  | 'creative-kinetic';

export type StructurePreviewId =
  | 'kinetik-01'
  | 'folio-02'
  | 'voltride-03'
  | 'clearsmile-04'
  | 'solenne-05'
  | 'craftline-06'
  | 'chene-07'
  | 'lame-08'
  | 'clarte-09'
  | 'patte-10'
  | 'moreau-11'
  | 'serenite-12'
  | 'celeste-13';

export interface WbTemplateItem {
  id: string;
  name: string;
  industry: string;
  description: string;
  style: WbDesignStyle;
  previewImage: string;
  palette: WbColorPalette;
  headingFont: string;
  bodyFont: string;
  heroLayout: WbDesignIdentity['heroLayout'];
  defaultPages: string[];
  mainServices: string;
  secondaryServices: string;
  isCustom?: boolean;
  customProjectJson?: string;
  is3dFeatured?: boolean;
  scene3dPreset?: Wb3dPreset;
  flagshipPreviewId?: 'threadlab' | 'autopilot' | 'editorial';
  structurePreviewId?: StructurePreviewId;
  modelCode?: string;
  activityMode?: 'preserved' | 'adapted';
  benchmarkStyle?: string;
  bestFor?: string;
  features3d?: string[];
}
