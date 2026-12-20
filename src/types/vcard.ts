import { ASSETS } from '../data/assets';

export type VCardTemplateId = 'classic' | 'arch' | 'wave' | 'split' | 'editorial';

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
