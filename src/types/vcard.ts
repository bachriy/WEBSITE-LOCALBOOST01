import { ASSETS } from '../data/assets';

export type VCardTemplateId =
  | 'classic'
  | 'arch'
  | 'wave'
  | 'split'
  | 'editorial'
  | 'diagonal'
  | 'banner'
  | 'floating'
  | 'minimal'
  | 'horizon'
  | 'poster'
  | 'ribbon'
  | 'hexagon'
  | 'duotone'
  | 'noir';

export type VCardFontFamily =
  | 'Plus Jakarta Sans'
  | 'Manrope'
  | 'Inter'
  | 'Georgia'
  | 'JetBrains Mono';

export type VCardSocialKey =
  | 'facebook'
  | 'instagram'
  | 'x'
  | 'youtube'
  | 'linkedin'
  | 'pinterest'
  | 'whatsapp'
  | 'tiktok';

export const VCARD_TEMPLATE_PORTRAITS: Record<VCardTemplateId, string> = {
  classic: ASSETS.vcardPortraitClassic,
  arch: ASSETS.vcardPortraitArch,
  wave: ASSETS.vcardPortraitWave,
  split: ASSETS.vcardPortraitSplit,
  editorial: ASSETS.vcardPortraitEditorial,
  diagonal: ASSETS.vcardPortraitWave,
  banner: ASSETS.vcardPortraitClassic,
  floating: ASSETS.vcardPortraitEditorial,
  minimal: ASSETS.vcardPortraitArch,
  horizon: ASSETS.vcardPortraitSplit,
  poster: ASSETS.vcardPortraitEditorial,
  ribbon: ASSETS.vcardPortraitClassic,
  hexagon: ASSETS.vcardPortraitArch,
  duotone: ASSETS.vcardPortraitWave,
  noir: ASSETS.vcardPortraitSplit,
};

export interface VCardData {
  templateId: VCardTemplateId;
  fullName: string;
  jobTitle: string;
  company: string;
  website: string;
  mobilePhone: string;
  workPhone: string;
  homePhone: string;
  fax: string;
  email: string;
  country: string;
  state: string;
  street: string;
  city: string;
  postalCode: string;
  bio: string;
  bgMode: 'solid' | 'gradient';
  primaryColor: string;
  secondaryColor: string;
  fontFamily: VCardFontFamily;
  socialLinks: Partial<Record<VCardSocialKey, string>>;
  photoDataUrl?: string | null;
  logoDataUrl?: string | null;
  showBrandBadge?: boolean;
}

export const VCARD_FONT_OPTIONS: VCardFontFamily[] = [
  'Plus Jakarta Sans',
  'Manrope',
  'Inter',
  'Georgia',
  'JetBrains Mono',
];

export interface VCardColorTheme {
  id: string;
  label: { en: string; fr: string; es: string };
  bgMode: 'solid' | 'gradient';
  primaryColor: string;
  secondaryColor: string;
}

export const VCARD_COLOR_THEMES: VCardColorTheme[] = [
  {
    id: 'navy-teal',
    label: { en: 'Navy & Teal', fr: 'Marine & Émeraude', es: 'Marino y Esmeralda' },
    bgMode: 'solid',
    primaryColor: '#14213D',
    secondaryColor: '#16B8A6',
  },
  {
    id: 'ocean',
    label: { en: 'Deep Ocean', fr: 'Océan profond', es: 'Océano profundo' },
    bgMode: 'gradient',
    primaryColor: '#0F4C81',
    secondaryColor: '#0EA5E9',
  },
  {
    id: 'forest',
    label: { en: 'Forest Mint', fr: 'Forêt & Menthe', es: 'Bosque y Menta' },
    bgMode: 'gradient',
    primaryColor: '#064E3B',
    secondaryColor: '#10B981',
  },
  {
    id: 'obsidian-gold',
    label: { en: 'Obsidian Gold', fr: 'Obsidienne & Or', es: 'Obsidiana y Oro' },
    bgMode: 'gradient',
    primaryColor: '#111827',
    secondaryColor: '#B45309',
  },
  {
    id: 'burgundy',
    label: { en: 'Velvet Wine', fr: 'Bordeaux velours', es: 'Burdeos' },
    bgMode: 'gradient',
    primaryColor: '#581C2E',
    secondaryColor: '#BE123C',
  },
  {
    id: 'indigo',
    label: { en: 'Midnight Indigo', fr: 'Indigo minuit', es: 'Índigo noche' },
    bgMode: 'gradient',
    primaryColor: '#1E1B4B',
    secondaryColor: '#4F46E5',
  },
  {
    id: 'terracotta',
    label: { en: 'Terracotta', fr: 'Terre cuite', es: 'Terracota' },
    bgMode: 'gradient',
    primaryColor: '#7C2D12',
    secondaryColor: '#C2410C',
  },
  {
    id: 'slate',
    label: { en: 'Steel Slate', fr: 'Ardoise acier', es: 'Pizarra acero' },
    bgMode: 'solid',
    primaryColor: '#1E293B',
    secondaryColor: '#475569',
  },
  {
    id: 'plum',
    label: { en: 'Royal Plum', fr: 'Prune royal', es: 'Ciruela real' },
    bgMode: 'gradient',
    primaryColor: '#3B0764',
    secondaryColor: '#7E22CE',
  },
  {
    id: 'petrol-amber',
    label: { en: 'Petrol & Amber', fr: 'Pétrole & Ambre', es: 'Petróleo y Ámbar' },
    bgMode: 'gradient',
    primaryColor: '#0C4A6E',
    secondaryColor: '#B45309',
  },
];

export const VCARD_SOCIAL_META: Array<{
  key: VCardSocialKey;
  label: string;
  placeholder: string;
  short: string;
}> = [
  { key: 'facebook', label: 'Facebook', placeholder: 'https://facebook.com/yourpage', short: 'f' },
  { key: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/yourhandle', short: 'IG' },
  { key: 'x', label: 'X (Twitter)', placeholder: 'https://x.com/yourhandle', short: 'X' },
  { key: 'youtube', label: 'YouTube', placeholder: 'https://youtube.com/@yourchannel', short: 'YT' },
  { key: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/yourprofile', short: 'in' },
  { key: 'pinterest', label: 'Pinterest', placeholder: 'https://pinterest.com/yourhandle', short: 'P' },
  { key: 'whatsapp', label: 'WhatsApp', placeholder: 'https://wa.me/15125550148', short: 'WA' },
  { key: 'tiktok', label: 'TikTok', placeholder: 'https://tiktok.com/@yourhandle', short: 'TT' },
];

export function createDefaultVCard(company = 'Northside Studio', fullName = 'Sarah Miller'): VCardData {
  return {
    templateId: 'editorial',
    fullName,
    jobTitle: 'Founder & Director',
    company,
    website: 'https://localboost.app',
    mobilePhone: '+1 (512) 555-0148',
    workPhone: '+1 (512) 555-0192',
    homePhone: '',
    fax: '',
    email: 'hello@northsidestudio.example',
    country: 'United States',
    state: 'Texas',
    street: '412 Congress Ave, Suite 300',
    city: 'Austin',
    postalCode: '78701',
    bio: 'By appointment in downtown Austin. Scan this card to save our contact details in one tap.',
    bgMode: 'solid',
    primaryColor: '#14213D',
    secondaryColor: '#16B8A6',
    fontFamily: 'Plus Jakarta Sans',
    socialLinks: {},
    photoDataUrl: null,
    logoDataUrl: null,
    showBrandBadge: true,
  };
}

function escapeVCardText(raw: string): string {
  return raw
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

export function buildVCardPayload(data: VCardData): string {
  const parts = data.fullName.trim().split(/\s+/);
  const firstName = parts[0] || '';
  const lastName = parts.slice(1).join(' ');
  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escapeVCardText(lastName)};${escapeVCardText(firstName)};;;`,
    `FN:${escapeVCardText(data.fullName.trim() || 'Contact')}`,
  ];

  if (data.company.trim()) lines.push(`ORG:${escapeVCardText(data.company.trim())}`);
  if (data.jobTitle.trim()) lines.push(`TITLE:${escapeVCardText(data.jobTitle.trim())}`);
  if (data.mobilePhone.trim()) lines.push(`TEL;TYPE=CELL:${data.mobilePhone.trim()}`);
  if (data.workPhone.trim()) lines.push(`TEL;TYPE=WORK,VOICE:${data.workPhone.trim()}`);
  if (data.homePhone.trim()) lines.push(`TEL;TYPE=HOME,VOICE:${data.homePhone.trim()}`);
  if (data.fax.trim()) lines.push(`TEL;TYPE=FAX:${data.fax.trim()}`);
  if (data.email.trim()) lines.push(`EMAIL;TYPE=INTERNET:${data.email.trim()}`);
  if (data.website.trim()) lines.push(`URL:${data.website.trim()}`);

  const hasAddress = [data.street, data.city, data.state, data.postalCode, data.country].some((v) => v.trim());
  if (hasAddress) {
    lines.push(
      `ADR;TYPE=WORK:;;${escapeVCardText(data.street.trim())};${escapeVCardText(data.city.trim())};${escapeVCardText(data.state.trim())};${escapeVCardText(data.postalCode.trim())};${escapeVCardText(data.country.trim())}`,
    );
  }

  if (data.bio.trim()) lines.push(`NOTE:${escapeVCardText(data.bio.trim())}`);
  lines.push('END:VCARD');
  return lines.join('\n');
}

export function downloadVcfFile(data: VCardData): void {
  const payload = buildVCardPayload(data);
  const blob = new Blob([payload], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const slug =
    data.fullName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'contact';
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slug}.vcf`;
  a.click();
  URL.revokeObjectURL(url);
}

export function buildPublicVCardUrl(shortCode: string): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://localboost.app';
  return `${origin}/?vcard=${encodeURIComponent(shortCode)}`;
}
