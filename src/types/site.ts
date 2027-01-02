export type Lang = 'en' | 'fr' | 'es';

export type LocalizedText = {
  en: string;
  fr: string;
  es: string;
};

export type ServiceId =
  | 'local-seo-gmb'
  | 'websites'
  | 'ai-communication'
  | 'crm'
  | 'card-scanner'
  | 'qr-codes'
  | 'vcard'
  | 'logo-studio'
  | 'email-signature';

export type LegalPageId =
  | 'privacy'
  | 'terms'
  | 'cookies'
  | 'gdpr'
  | 'refunds'
  | 'disclaimer'
  | 'contact';

export interface CheckoutSelection {
  source: 'service' | 'website-plan' | 'saas-plan' | 'addon' | 'general';
  serviceId?: ServiceId;
  planId?: string;
  billing?: 'monthly' | 'quarterly' | 'annual' | 'buyout';
  label?: string;
}

export type RouteState =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'service'; serviceId: ServiceId }
  | { page: 'features' }
  | { page: 'solutions'; solutionId?: string }
  | { page: 'pricing' }
  | { page: 'tools'; toolId?: string }
  | { page: 'blog'; articleSlug?: string }
  | { page: 'legal'; legalId: LegalPageId }
  | { page: 'checkout'; planId?: string; billing?: 'monthly' | 'quarterly' | 'annual' | 'buyout' }
  | { page: 'checkout-confirmation'; orderRef?: string }
  | { page: 'checkout-thank-you'; orderRef?: string }
  | { page: 'billing' }
  | { page: 'demo-app'; view?: 'client' | 'admin' };

export interface ServiceFeatureItem {
  title: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
  image?: string;
  imageAlt?: LocalizedText;
  group?: 'visibility' | 'reviews' | 'core';
}

export interface ServiceData {
  id: ServiceId;
  order: string;
  navLabel: LocalizedText;
  shortTitle: LocalizedText;
  kicker: LocalizedText;
  headline: LocalizedText;
  subheadline: LocalizedText;
  bannerHeadline?: LocalizedText;
  bannerSubline?: LocalizedText;
  image?: string;
  imageAlt: LocalizedText;
  metrics: Array<{ value: string; label: LocalizedText; detail?: LocalizedText }>;
  benefits: LocalizedText[];
  features: ServiceFeatureItem[];
  roadmap: Array<{ step: string; title: LocalizedText; desc: LocalizedText }>;
  faqs: Array<{ q: LocalizedText; a: LocalizedText }>;
}
