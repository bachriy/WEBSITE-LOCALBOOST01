import { PRICING_TIERS, WEBSITE_PLANS } from './contentData';
import type { LocalizedText } from '../types/site';

export type PaymentMethodId = 'stripe_card' | 'paypal' | 'google_pay' | 'apple_pay' | 'wise_ach';
export type BillingCycleId = 'monthly' | 'quarterly' | 'annual' | 'buyout';

export interface PaymentMethodDef {
  id: PaymentMethodId;
  label: LocalizedText;
  provider: string;
  desc: LocalizedText;
  feeNote: LocalizedText;
  timing: LocalizedText;
  currencies: string;
}

export interface CheckoutPlanOption {
  id: string;
  group: 'bundle' | 'saas' | 'website';
  name: LocalizedText;
  tagline: LocalizedText;
  monthly: number;
  quarterly?: number;
  annual?: number;
  buyout?: number;
  supportsLocations: boolean;
  highlights: LocalizedText[];
}

export interface BillingProfile {
  fullName: string;
  email: string;
  company: string;
  address: string;
  city: string;
  stateOrRegion: string;
  postalCode: string;
  country: string;
  taxId: string;
}

export interface PreviewOrderRecord {
  orderRef: string;
  planId: string;
  planName: string;
  billingCycle: BillingCycleId;
  locations: number;
  paymentMethod: PaymentMethodId;
  unitPrice: number;
  discountPct: number;
  promoCode: string;
  promoDiscountAmount: number;
  subtotal: number;
  totalDue: number;
  currency: 'USD';
  status: 'pending_confirmation' | 'confirmed_preview';
  createdAt: string;
  billing: BillingProfile;
}

export interface PreviewInvoiceRecord {
  invoiceNumber: string;
  orderRef: string;
  issuedAt: string;
  planName: string;
  billingCycle: BillingCycleId;
  paymentMethod: PaymentMethodId;
  amount: number;
  currency: 'USD';
  status: 'preview_issued';
  customerName: string;
  customerCompany: string;
  customerEmail: string;
}

export const US_LLC_ENTITY = {
  legalName: 'LocalBoost LLC',
  jurisdiction: {
    en: 'United States LLC (Formation in progress)',
    fr: 'Société américaine LLC (immatriculation en cours)',
    es: 'Sociedad estadounidense LLC (en constitución)',
  },
  supportEmail: 'billing@localboost.example',
  currency: 'USD',
  descriptor: 'LOCALBOOST LLC',
};

export const PAYMENT_METHODS: PaymentMethodDef[] = [
  {
    id: 'stripe_card',
    label: {
      en: 'Credit or Debit Card (Stripe)',
      fr: 'Carte bancaire (Stripe)',
      es: 'Tarjeta de crédito o débito (Stripe)',
    },
    provider: 'Stripe',
    desc: {
      en: 'Visa, Mastercard, American Express & Discover via hosted Stripe Checkout.',
      fr: 'Visa, Mastercard, American Express & Discover via la page hébergée Stripe.',
      es: 'Visa, Mastercard, American Express y Discover mediante Stripe Checkout.',
    },
    feeNote: { en: 'No surcharge', fr: 'Sans frais additionnels', es: 'Sin recargo' },
    timing: { en: 'Instant activation', fr: 'Activation immédiate', es: 'Activación instantánea' },
    currencies: 'USD · EUR · GBP',
  },
  {
    id: 'paypal',
    label: {
      en: 'PayPal Business',
      fr: 'PayPal Business',
      es: 'PayPal Business',
    },
    provider: 'PayPal',
    desc: {
      en: 'Pay safely with your PayPal balance or linked card / bank account.',
      fr: 'Réglez avec votre solde PayPal ou votre carte / compte bancaire lié.',
      es: 'Paga con tu saldo de PayPal o tu tarjeta / cuenta bancaria vinculada.',
    },
    feeNote: { en: 'Buyer protection', fr: 'Protection acheteur', es: 'Protección al comprador' },
    timing: { en: 'Instant activation', fr: 'Activation immédiate', es: 'Activación instantánea' },
    currencies: 'USD · EUR · multi-currency',
  },
  {
    id: 'google_pay',
    label: {
      en: 'Google Pay',
      fr: 'Google Pay',
      es: 'Google Pay',
    },
    provider: 'Stripe · Google Pay',
    desc: {
      en: 'Express one-tap checkout on Chrome, Android, and supported browsers.',
      fr: 'Paiement express en un geste sur Chrome, Android et navigateurs compatibles.',
      es: 'Pago rápido en un toque en Chrome, Android y navegadores compatibles.',
    },
    feeNote: { en: 'Tokenized card', fr: 'Carte tokenisée', es: 'Tarjeta tokenizada' },
    timing: { en: 'Instant activation', fr: 'Activation immédiate', es: 'Activación instantánea' },
    currencies: 'USD · EUR',
  },
  {
    id: 'apple_pay',
    label: {
      en: 'Apple Pay',
      fr: 'Apple Pay',
      es: 'Apple Pay',
    },
    provider: 'Stripe · Apple Pay',
    desc: {
      en: 'Fast biometric checkout on Safari, iPhone, iPad, and Mac.',
      fr: 'Paiement biométrique rapide sur Safari, iPhone, iPad et Mac.',
      es: 'Pago biométrico rápido en Safari, iPhone, iPad y Mac.',
    },
    feeNote: { en: 'Touch / Face ID', fr: 'Touch / Face ID', es: 'Touch / Face ID' },
    timing: { en: 'Instant activation', fr: 'Activation immédiate', es: 'Activación instantánea' },
    currencies: 'USD · EUR',
  },
  {
    id: 'wise_ach',
    label: {
      en: 'Wise Business / US ACH Transfer',
      fr: 'Wise Business / Virement ACH & SEPA',
      es: 'Wise Business / Transferencia ACH',
    },
    provider: 'Wise',
    desc: {
      en: 'Low-fee bank transfer via US routing/ACH, SEPA, or Wise multi-currency account.',
      fr: 'Virement bancaire à frais réduits via ACH américain, SEPA ou compte multi-devises Wise.',
      es: 'Transferencia bancaria económica vía ACH estadounidense, SEPA o Wise.',
    },
    feeNote: { en: 'Best for annual & multi-site', fr: 'Idéal annuel & multi-sites', es: 'Ideal para anual y multi-sitio' },
    timing: { en: '1–2 business days', fr: '1 à 2 jours ouvrés', es: '1–2 días hábiles' },
    currencies: 'USD · EUR · GBP',
  },
];

export function getCheckoutPlans(): CheckoutPlanOption[] {
  const systemPro = PRICING_TIERS.find((p) => p.id === 'system-pro');
  const growth = PRICING_TIERS.find((p) => p.id === 'growth');
  const pro = PRICING_TIERS.find((p) => p.id === 'pro');

  const saasPlans: CheckoutPlanOption[] = [];

  if (systemPro) {
    saasPlans.push({
      id: 'system-pro',
      group: 'bundle',
      name: systemPro.name,
      tagline: systemPro.audience,
      monthly: 297,
      quarterly: 747, // 249 / mo * 3
      annual: 2844, // 237 / mo * 12
      supportsLocations: true,
      highlights: systemPro.features.slice(0, 4).map((f) => ({ en: f.en, fr: f.fr, es: f.es })),
    });
  }

  if (growth) {
    saasPlans.push({
      id: 'growth',
      group: 'saas',
      name: growth.name,
      tagline: growth.audience,
      monthly: growth.monthly,
      quarterly: growth.quarterly,
      annual: growth.annual,
      supportsLocations: true,
      highlights: growth.features.slice(0, 4).map((f) => ({ en: f.en, fr: f.fr, es: f.es })),
    });
  }

  if (pro) {
    saasPlans.push({
      id: 'pro',
      group: 'saas',
      name: {
        en: 'CRM & AI Tools — PRO',
        fr: 'CRM & Outils IA — PRO',
        es: 'CRM y Herramientas IA — PRO',
      },
      tagline: pro.audience,
      monthly: 149,
      quarterly: 378, // 126 / mo * 3
      annual: 1428, // 119 / mo * 12
      supportsLocations: true,
      highlights: pro.features.slice(0, 4).map((f) => ({ en: f.en, fr: f.fr, es: f.es })),
    });
  }

  const websitePlans: CheckoutPlanOption[] = WEBSITE_PLANS.map((wp) => ({
    id: wp.id,
    group: 'website',
    name: {
      en: `Website — ${wp.name.en}`,
      fr: `Site Web — ${wp.name.fr}`,
      es: `Web — ${wp.name.es}`,
    },
    tagline: wp.tagline,
    monthly: wp.monthly,
    buyout: wp.buyout,
    supportsLocations: false,
    highlights: wp.features.slice(0, 4),
  }));

  return [...saasPlans, ...websitePlans];
}

export function getCycleTotal(plan: CheckoutPlanOption, cycle: BillingCycleId): number {
  if (cycle === 'quarterly' && plan.quarterly) return plan.quarterly;
  if (cycle === 'annual' && plan.annual) return plan.annual;
  if (cycle === 'buyout' && plan.buyout) return plan.buyout;
  return plan.monthly;
}

export function getLocationDiscountPct(locations: number): number {
  if (locations >= 11) return 35;
  if (locations >= 6) return 28;
  if (locations >= 2) return 15;
  return 0;
}

const PROMO_CODES: Record<string, number> = {
  LAUNCH10: 10,
  LOCAL15: 15,
};

export function resolvePromoDiscountPct(rawCode: string): number {
  const code = rawCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  return PROMO_CODES[code] || 0;
}

export function createOrderRef(): string {
  const year = new Date().getFullYear();
  const num = String(Math.floor(100000 + Math.random() * 900000));
  return `LB-${year}-${num}`;
}

export function createInvoiceNumber(orderRef: string): string {
  return orderRef.replace(/^LB-/, 'INV-');
}

const DRAFT_ORDER_KEY = 'localboost_preview_order_draft_v1';
const INVOICES_KEY = 'localboost_preview_invoices_v1';
const BILLING_PROFILE_KEY = 'localboost_preview_billing_profile_v1';

export const DEFAULT_BILLING_PROFILE: BillingProfile = {
  fullName: '',
  email: '',
  company: '',
  address: '',
  city: '',
  stateOrRegion: '',
  postalCode: '',
  country: 'United States',
  taxId: '',
};

export function saveDraftOrder(order: PreviewOrderRecord): void {
  try {
    window.localStorage.setItem(DRAFT_ORDER_KEY, JSON.stringify(order));
  } catch {
    // ignore storage errors
  }
}

export function loadDraftOrder(): PreviewOrderRecord | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_ORDER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PreviewOrderRecord;
    if (!parsed || typeof parsed.orderRef !== 'string') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveBillingProfile(profile: BillingProfile): void {
  try {
    window.localStorage.setItem(BILLING_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage errors
  }
}

export function loadBillingProfile(): BillingProfile {
  try {
    const raw = window.localStorage.getItem(BILLING_PROFILE_KEY);
    if (!raw) return DEFAULT_BILLING_PROFILE;
    const parsed = JSON.parse(raw) as Partial<BillingProfile>;
    return {
      ...DEFAULT_BILLING_PROFILE,
      fullName: typeof parsed.fullName === 'string' ? parsed.fullName.slice(0, 120) : '',
      email: typeof parsed.email === 'string' ? parsed.email.slice(0, 160) : '',
      company: typeof parsed.company === 'string' ? parsed.company.slice(0, 140) : '',
      address: typeof parsed.address === 'string' ? parsed.address.slice(0, 180) : '',
      city: typeof parsed.city === 'string' ? parsed.city.slice(0, 100) : '',
      stateOrRegion: typeof parsed.stateOrRegion === 'string' ? parsed.stateOrRegion.slice(0, 100) : '',
      postalCode: typeof parsed.postalCode === 'string' ? parsed.postalCode.slice(0, 24) : '',
      country: typeof parsed.country === 'string' ? parsed.country.slice(0, 80) : 'United States',
      taxId: typeof parsed.taxId === 'string' ? parsed.taxId.slice(0, 60) : '',
    };
  } catch {
    return DEFAULT_BILLING_PROFILE;
  }
}

export function saveInvoiceRecord(invoice: PreviewInvoiceRecord): void {
  try {
    const existing = loadInvoiceRecords();
    const deduped = [invoice, ...existing.filter((i) => i.orderRef !== invoice.orderRef)].slice(0, 25);
    window.localStorage.setItem(INVOICES_KEY, JSON.stringify(deduped));
  } catch {
    // ignore storage errors
  }
}

export function loadInvoiceRecords(): PreviewInvoiceRecord[] {
  try {
    const raw = window.localStorage.getItem(INVOICES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as PreviewInvoiceRecord[]) : [];
  } catch {
    return [];
  }
}

export const SAMPLE_PREVIEW_ORDER: PreviewOrderRecord = {
  orderRef: 'LB-2027-SAMPLE',
  planId: 'system-pro',
  planName: 'System Pro — Tout-en-un',
  billingCycle: 'annual',
  locations: 1,
  paymentMethod: 'stripe_card',
  unitPrice: 2844,
  discountPct: 0,
  promoCode: 'LAUNCH10',
  promoDiscountAmount: 284.4,
  subtotal: 2844,
  totalDue: 2559.6,
  currency: 'USD',
  status: 'pending_confirmation',
  createdAt: '2027-01-02T10:00:00.000Z',
  billing: {
    fullName: 'Camille Laurent',
    email: 'camille@atelierlumen.example',
    company: 'Atelier Lumen LLC',
    address: '1209 Orange Street',
    city: 'Wilmington',
    stateOrRegion: 'DE',
    postalCode: '19801',
    country: 'United States',
    taxId: 'US-EX-SAMPLE',
  },
};

export const SAMPLE_PREVIEW_INVOICES: PreviewInvoiceRecord[] = [
  {
    invoiceNumber: 'INV-2027-SAMPLE01',
    orderRef: 'LB-2027-SAMPLE01',
    issuedAt: '2027-01-02T10:00:00.000Z',
    planName: 'System Pro — Tout-en-un',
    billingCycle: 'annual',
    paymentMethod: 'stripe_card',
    amount: 2559.6,
    currency: 'USD',
    status: 'preview_issued',
    customerName: 'Camille Laurent',
    customerCompany: 'Atelier Lumen LLC',
    customerEmail: 'camille@atelierlumen.example',
  },
  {
    invoiceNumber: 'INV-2026-SAMPLE02',
    orderRef: 'LB-2026-SAMPLE02',
    issuedAt: '2026-12-01T10:00:00.000Z',
    planName: 'CRM & Outils IA — PRO',
    billingCycle: 'monthly',
    paymentMethod: 'paypal',
    amount: 149,
    currency: 'USD',
    status: 'preview_issued',
    customerName: 'Camille Laurent',
    customerCompany: 'Atelier Lumen LLC',
    customerEmail: 'camille@atelierlumen.example',
  },
  {
    invoiceNumber: 'INV-2026-SAMPLE03',
    orderRef: 'LB-2026-SAMPLE03',
    issuedAt: '2026-11-15T10:00:00.000Z',
    planName: 'Site Web — PRO SEO',
    billingCycle: 'monthly',
    paymentMethod: 'wise_ach',
    amount: 189,
    currency: 'USD',
    status: 'preview_issued',
    customerName: 'Camille Laurent',
    customerCompany: 'Atelier Lumen LLC',
    customerEmail: 'camille@atelierlumen.example',
  },
];

export function formatUsd(amount: number, lang: 'en' | 'fr' | 'es'): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount * 100) / 100) : 0;
  return lang === 'fr'
    ? `${safe.toLocaleString('fr-FR', { minimumFractionDigits: safe % 1 === 0 ? 0 : 2 })} $`
    : `$${safe.toLocaleString('en-US', { minimumFractionDigits: safe % 1 === 0 ? 0 : 2 })}`;
}
