import type { SignatureTemplateId } from './SignatureTemplateThumb';

export type SignatureFontId =
  | 'arial'
  | 'helvetica'
  | 'verdana'
  | 'tahoma'
  | 'trebuchet'
  | 'georgia'
  | 'times'
  | 'courier'
  | 'instrument_serif'
  | 'playfair_display'
  | 'dancing_script';

export type SignatureLayerKey =
  | 'avatar'
  | 'companyLogo'
  | 'tagline'
  | 'address'
  | 'socials'
  | 'banner'
  | 'reviewCta'
  | 'bookingCta';

export interface SignatureFormData {
  fullName: string;
  jobTitle: string;
  company: string;
  phone: string;
  email: string;
  website: string;
  address: string;
  tagline: string;
  logoOrPhotoUrl: string;
  companyLogoUrl: string;
  bannerImageUrl: string;
  accentColor: string;
  fontFamily: SignatureFontId;
  fontSize?: number;
  fontBold?: boolean;
  fontItalic?: boolean;
  fontUnderline?: boolean;
  reviewLink: string;
  reviewCtaLabel: string;
  bookingLink: string;
  bookingCtaLabel: string;
  linkedinUrl: string;
  instagramUrl: string;
  xUrl: string;
  facebookUrl: string;
  template: SignatureTemplateId;
  templateVariant?: string;
  hiddenLayers: Partial<Record<SignatureLayerKey, boolean>>;
}

export const EMAIL_FONT_OPTIONS: Array<{
  id: SignatureFontId;
  label: string;
  previewCss: string;
  emailStack: string;
}> = [
  {
    id: 'arial',
    label: 'Arial',
    previewCss: 'Arial, Helvetica, sans-serif',
    emailStack: 'Arial,Helvetica,sans-serif',
  },
  {
    id: 'helvetica',
    label: 'Helvetica',
    previewCss: 'Helvetica, Arial, sans-serif',
    emailStack: 'Helvetica,Arial,sans-serif',
  },
  {
    id: 'verdana',
    label: 'Verdana',
    previewCss: 'Verdana, Geneva, sans-serif',
    emailStack: 'Verdana,Geneva,Arial,sans-serif',
  },
  {
    id: 'tahoma',
    label: 'Tahoma',
    previewCss: 'Tahoma, Geneva, sans-serif',
    emailStack: 'Tahoma,Geneva,Arial,sans-serif',
  },
  {
    id: 'trebuchet',
    label: 'Trebuchet MS',
    previewCss: '"Trebuchet MS", Helvetica, sans-serif',
    emailStack: "'Trebuchet MS',Helvetica,Arial,sans-serif",
  },
  {
    id: 'georgia',
    label: 'Georgia',
    previewCss: 'Georgia, "Times New Roman", serif',
    emailStack: "Georgia,'Times New Roman',serif",
  },
  {
    id: 'times',
    label: 'Times New Roman',
    previewCss: '"Times New Roman", Times, serif',
    emailStack: "'Times New Roman',Times,Georgia,serif",
  },
  {
    id: 'courier',
    label: 'Courier New',
    previewCss: '"Courier New", Courier, monospace',
    emailStack: "'Courier New',Courier,monospace",
  },
  {
    id: 'instrument_serif',
    label: 'Instrument Serif',
    previewCss: '"Instrument Serif", Georgia, "Times New Roman", serif',
    emailStack: "'Instrument Serif',Georgia,'Times New Roman',serif",
  },
  {
    id: 'playfair_display',
    label: 'Playfair Display',
    previewCss: '"Playfair Display", Georgia, "Times New Roman", serif',
    emailStack: "'Playfair Display',Georgia,'Times New Roman',serif",
  },
  {
    id: 'dancing_script',
    label: 'Dancing Script',
    previewCss: '"Dancing Script", "Brush Script MT", Georgia, cursive',
    emailStack: "'Dancing Script','Brush Script MT','Apple Chancery',Georgia,cursive",
  },
];

export const ACCENT_PRESETS = [
  { label: 'Pin', color: '#0E7A6E' },
  { label: 'Bleu', color: '#2865A0' },
  { label: 'Brique', color: '#A04D36' },
  { label: 'Prune', color: '#785165' },
  { label: 'Indigo', color: '#6D28D9' },
  { label: 'Sauge', color: '#4B6B28' },
  { label: 'Ardoise', color: '#28303D' },
  { label: 'Bronze', color: '#755331' },
];

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHref(raw: string, allowTelOrMail = false): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (allowTelOrMail && /^(mailto:|tel:)/i.test(trimmed)) return trimmed;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(trimmed) && /\./.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return '';
}

export function sanitizeImgSrc(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^\/(assets|src\/assets)\/[a-z0-9/_.-]+\.(png|jpe?g|webp|gif|svg)$/i.test(trimmed)) return trimmed;
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(trimmed)) return trimmed;
  return '';
}

export function sanitizeHexColor(raw: string): string {
  return /^#[0-9a-f]{6}$/i.test(raw.trim()) ? raw.trim() : '#0E7A6E';
}

export function resolveFontStack(fontId?: SignatureFontId): string {
  const found = EMAIL_FONT_OPTIONS.find((f) => f.id === fontId);
  return found ? found.emailStack : EMAIL_FONT_OPTIONS[0].emailStack;
}

function applyTypographyStyles(rawHtml: string, data: SignatureFormData): string {
  const baseSize = Math.min(20, Math.max(11, Math.round(data.fontSize || 14)));
  const scale = baseSize / 14;
  const wantBold = Boolean(data.fontBold);
  const wantItalic = Boolean(data.fontItalic);
  const wantUnderline = Boolean(data.fontUnderline);

  if (scale === 1 && !wantBold && !wantItalic && !wantUnderline) {
    return rawHtml;
  }

  return rawHtml.replace(/style="([^"]*)"/gi, (_full, styleStr: string) => {
    // Skip zero-size layout spacers
    if (/font-size:\s*0(?:px)?(?:\s*;|$)/i.test(styleStr)) {
      return `style="${styleStr}"`;
    }

    let next = styleStr.replace(/;+\s*$/, '');
    const hasFixedHeight = /(?:^|;)\s*height\s*:/i.test(next);

    if (scale !== 1) {
      next = next.replace(/font-size:\s*(\d+(?:\.\d+)?)px/gi, (match, numStr: string) => {
        const n = parseFloat(numStr);
        if (n <= 0) return match;
        return `font-size:${Math.max(9, Math.round(n * scale))}px`;
      });
      if (!hasFixedHeight) {
        next = next.replace(/line-height:\s*(\d+(?:\.\d+)?)px/gi, (match, numStr: string) => {
          const n = parseFloat(numStr);
          if (n <= 0) return match;
          return `line-height:${Math.max(12, Math.round(n * scale))}px`;
        });
      }
    }

    if (wantBold) {
      if (/font-weight\s*:/i.test(next)) {
        next = next.replace(/font-weight\s*:\s*[^;]+/gi, 'font-weight:700');
      } else {
        next += ';font-weight:700';
      }
    }
    if (wantItalic) {
      if (/font-style\s*:/i.test(next)) {
        next = next.replace(/font-style\s*:\s*[^;]+/gi, 'font-style:italic');
      } else {
        next += ';font-style:italic';
      }
    }
    if (wantUnderline && !hasFixedHeight) {
      if (/text-decoration\s*:/i.test(next)) {
        next = next.replace(/text-decoration\s*:\s*[^;]+/gi, 'text-decoration:underline');
      } else {
        next += ';text-decoration:underline';
      }
    }

    return `style="${next};"`;
  });
}

export function buildEmailSignatureHtml(data: SignatureFormData, darkBg = false): string {
  return applyTypographyStyles(buildEmailSignatureHtmlInner(data, darkBg), data);
}

function buildEmailSignatureHtmlInner(data: SignatureFormData, darkBg = false): string {
  const hidden = data.hiddenLayers || {};
  const isVisible = (k: SignatureLayerKey) => !hidden[k];

  const accent = sanitizeHexColor(data.accentColor);
  const selectedFont = resolveFontStack(data.fontFamily);
  const fontStack = `font-family:${selectedFont};`;

  const textMain = darkBg ? '#F8FAFC' : '#14213D';
  const textMuted = darkBg ? '#CBD5E1' : '#475569';
  const borderSubtle = darkBg ? '#334155' : '#E2E8F0';
  const cardBg = darkBg ? '#1E293B' : '#F8FAFC';

  const name = escapeHtml(data.fullName.trim() || 'Votre Nom');
  const role = escapeHtml(data.jobTitle.trim());
  const company = escapeHtml(data.company.trim());
  const tagline = isVisible('tagline') ? escapeHtml((data.tagline || '').trim()) : '';
  const phoneDisplay = escapeHtml(data.phone.trim());
  const phoneHref = data.phone.trim() ? `tel:${data.phone.replace(/[^\d+]/g, '')}` : '';
  const emailDisplay = escapeHtml(data.email.trim());
  const emailHref = data.email.trim() ? `mailto:${encodeURIComponent(data.email.trim())}` : '';
  const websiteHref = sanitizeHref(data.website);
  const websiteDisplay = escapeHtml(data.website.trim().replace(/^https?:\/\//i, '').replace(/\/$/, ''));
  const addressDisplay = isVisible('address') ? escapeHtml(data.address.trim()) : '';
  const imgSrc = isVisible('avatar') ? sanitizeImgSrc(data.logoOrPhotoUrl) : '';
  const reviewHref = isVisible('reviewCta') ? sanitizeHref(data.reviewLink) : '';
  const reviewLabel = escapeHtml(data.reviewCtaLabel.trim() || 'Laisser un avis Google');
  const bookingHref = isVisible('bookingCta') ? sanitizeHref(data.bookingLink) : '';
  const bookingLabel = escapeHtml(data.bookingCtaLabel.trim() || 'Prendre rendez-vous');

  const socials: Array<{ label: string; short: string; href: string }> = isVisible('socials')
    ? [
        { label: 'LinkedIn', short: 'in', href: sanitizeHref(data.linkedinUrl) },
        { label: 'Instagram', short: 'IG', href: sanitizeHref(data.instagramUrl) },
        { label: 'X', short: 'X', href: sanitizeHref(data.xUrl) },
        { label: 'Facebook', short: 'f', href: sanitizeHref(data.facebookUrl) },
      ].filter((s) => Boolean(s.href))
    : [];

  const contactParts: string[] = [];
  if (phoneDisplay && phoneHref) {
    contactParts.push(`<a href="${escapeHtml(phoneHref)}" style="color:${textMuted};text-decoration:none;">${phoneDisplay}</a>`);
  }
  if (emailDisplay && emailHref) {
    contactParts.push(`<a href="${escapeHtml(emailHref)}" style="color:${textMuted};text-decoration:none;">${emailDisplay}</a>`);
  }
  if (websiteDisplay && websiteHref) {
    contactParts.push(`<a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="color:${accent};text-decoration:none;font-weight:600;">${websiteDisplay}</a>`);
  }

  const socialHtml =
    socials.length > 0
      ? `<div style="margin-top:6px;font-size:12px;">${socials
          .map(
            (s) =>
              `<a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" style="color:${accent};text-decoration:none;font-weight:600;margin-right:10px;">${s.label}</a>`,
          )
          .join('')}</div>`
      : '';

  const buttonsHtml =
    reviewHref || bookingHref
      ? `<table cellpadding="0" cellspacing="0" border="0" style="margin-top:10px;border-collapse:collapse;"><tr>${
          reviewHref
            ? `<td style="padding-right:8px;padding-bottom:4px;"><a href="${escapeHtml(reviewHref)}" target="_blank" rel="noopener" style="display:inline-block;background-color:${accent};color:#FFFFFF;font-size:12px;font-weight:700;text-decoration:none;padding:7px 14px;border-radius:6px;">&#9733; ${reviewLabel}</a></td>`
            : ''
        }${
          bookingHref
            ? `<td style="padding-bottom:4px;"><a href="${escapeHtml(bookingHref)}" target="_blank" rel="noopener" style="display:inline-block;border:1px solid ${accent};color:${accent};font-size:12px;font-weight:700;text-decoration:none;padding:6px 13px;border-radius:6px;">${bookingLabel}</a></td>`
            : ''
        }</tr></table>`
      : '';

  const avatarHtml = imgSrc
    ? `<img src="${escapeHtml(imgSrc)}" alt="${company || name}" width="72" height="72" style="display:block;width:72px;height:72px;object-fit:cover;object-position:center top;border-radius:10px;border:1px solid ${borderSubtle};background-color:#FFFFFF;" />`
    : '';

  const rawInitials = (data.fullName.trim() || data.company.trim() || 'LB')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');
  const initials = escapeHtml(rawInitials || 'LB');

  const companyInitialsRaw = (data.company.trim() || data.fullName.trim() || 'LB')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');
  const companyInitials = escapeHtml(companyInitialsRaw || 'LB');

  if (data.template === 'editorial') {
    const editorialText = darkBg ? '#F1F5F9' : '#252B2D';
    const editorialMuted = darkBg ? '#CBD5E1' : '#64716F';
    const editorialLogoHtml = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${company || name}" width="118" style="display:block;border:0;max-width:123px;max-height:54px;width:auto;height:auto;border-radius:6px;background-color:#FFFFFF;padding:${darkBg ? '4px 8px' : '0'};${fontStack}font-size:11px;line-height:13px;color:${editorialMuted};" />`
      : isVisible('avatar')
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="116" height="44" style="width:116px;height:44px;border:1.5px solid ${accent};border-radius:4px;${fontStack}font-size:14px;font-weight:700;letter-spacing:0.12em;color:${accent};text-align:center;">${companyInitials}</td></tr></table>`
        : '';
    const editorialSocialBadges =
      socials.length > 0
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr>${socials
            .map(
              (s, idx) =>
                `<td valign="middle" style="${idx < socials.length - 1 ? 'padding-right:6px;' : ''}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" title="${s.label}" style="display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;border:1px solid ${accent};border-radius:4px;${fontStack}font-size:10px;font-weight:700;color:${accent};text-decoration:none;">${s.short}</a></td>`,
            )
            .join('')}</tr></table>`
        : '';

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="440" style="width:100%;max-width:440px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${editorialText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;padding-bottom:19px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                ${editorialLogoHtml ? `<td valign="middle" style="border:0;vertical-align:middle;padding-right:22px;">${editorialLogoHtml}</td>` : ''}
                <td valign="middle" style="border:0;vertical-align:middle;${editorialLogoHtml ? `padding-left:22px;border-left:2px solid ${accent};` : ''}">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    ${tagline || company ? `<tr><td valign="top" style="border:0;font-size:10px;line-height:16px;${fontStack}font-weight:700;letter-spacing:0.04em;text-transform:uppercase;padding-bottom:3px;color:${accent};">${tagline || company}</td></tr>` : ''}
                    <tr><td valign="top" style="border:0;font-size:22px;line-height:27px;${fontStack}font-weight:700;padding-bottom:3px;color:${editorialText};">${name}</td></tr>
                    ${role ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:17px;${fontStack}color:${editorialMuted};">${role}</td></tr>` : ''}
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td valign="bottom" style="border:0;vertical-align:bottom;padding-bottom:16px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
              <tr>
                <td valign="bottom" style="border:0;vertical-align:bottom;padding-right:20px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    ${emailDisplay && emailHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;${fontStack}padding-bottom:2px;"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${editorialText};">${emailDisplay}</a></td></tr>` : ''}
                    ${phoneDisplay && phoneHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;${fontStack}padding-bottom:2px;white-space:nowrap;"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${editorialText};">${phoneDisplay}</a></td></tr>` : ''}
                    ${websiteDisplay && websiteHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;${fontStack}padding-bottom:${addressDisplay ? '2px' : '0'};"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a></td></tr>` : ''}
                    ${addressDisplay ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:16px;${fontStack}color:${editorialMuted};">${addressDisplay}</td></tr>` : ''}
                  </table>
                </td>
                ${editorialSocialBadges ? `<td valign="middle" align="right" style="border:0;vertical-align:middle;">${editorialSocialBadges}</td>` : ''}
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td valign="top" style="border:0;border-top:1px solid ${accent};font-size:0;line-height:0;padding-top:${buttonsHtml ? '10px' : '0'};">&nbsp;</td>
        </tr>
        ${buttonsHtml ? `<tr><td valign="top" style="border:0;padding:0;">${buttonsHtml}</td></tr>` : ''}
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'portrait_serif') {
    const serifText = darkBg ? '#F1F5F9' : '#252B2D';
    const serifMuted = darkBg ? '#CBD5E1' : '#64716F';
    const boxBg = darkBg ? '#1E293B' : '#F4F1EE';
    const displayNameFont = data.fontFamily === 'arial' || data.fontFamily === 'verdana' ? 'Georgia,serif' : selectedFont;
    const portraitHtml = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${name}" width="118" height="118" border="0" style="display:block;border:0;width:118px;height:118px;object-fit:cover;object-position:center top;border-radius:4px;${fontStack}font-size:11px;line-height:13px;color:${serifMuted};" />`
      : isVisible('avatar')
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="118" height="118" bgcolor="${boxBg}" style="width:118px;height:118px;background-color:${boxBg};border:1px solid ${borderSubtle};border-radius:4px;font-family:${displayNameFont};font-size:32px;font-weight:400;letter-spacing:0.06em;color:${accent};text-align:center;">${initials}</td></tr></table>`
        : '';

    const ctaHref = reviewHref || bookingHref || websiteHref;
    const ctaText = reviewHref
      ? `&#9733; ${reviewLabel}`
      : bookingHref
        ? bookingLabel
        : 'Voir mon site';

    const portraitSocials =
      socials.length > 0
        ? socials
            .map(
              (s) =>
                `<a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};${fontStack}font-size:10px;line-height:18px;font-weight:600;">${s.label}</a>`,
            )
            .join('&nbsp;&nbsp;&nbsp;')
        : '';

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="460" style="width:100%;max-width:460px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${serifText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="top" style="border:0;padding-bottom:20px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
              <tr>
                <td valign="top" style="border:0;padding-right:24px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;width:100%;">
                    ${tagline || company ? `<tr><td valign="top" style="border:0;font-size:10px;line-height:16px;${fontStack}font-weight:700;letter-spacing:0.05em;text-transform:uppercase;padding-bottom:6px;color:${accent};">${tagline || company}</td></tr>` : ''}
                    <tr><td valign="top" style="border:0;font-size:31px;line-height:35px;font-family:${displayNameFont};font-weight:400;padding-bottom:6px;color:${serifText};">${name}</td></tr>
                    ${role ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;${fontStack}padding-bottom:8px;color:${serifMuted};">${role}</td></tr>` : ''}
                    <tr>
                      <td valign="top" width="42" style="border:0;padding-bottom:9px;">
                        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="42" style="width:42px;border-collapse:collapse;">
                          <tr><td width="42" style="border:0;width:42px;border-top:3px solid ${accent};font-size:0;line-height:0;">&nbsp;</td></tr>
                        </table>
                      </td>
                    </tr>
                    <tr>
                      <td valign="top" style="border:0;">
                        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                          ${emailDisplay && emailHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:18px;${fontStack}padding-bottom:2px;"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${serifText};">${emailDisplay}</a></td></tr>` : ''}
                          ${phoneDisplay && phoneHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:18px;${fontStack}padding-bottom:2px;white-space:nowrap;"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${serifText};">${phoneDisplay}</a></td></tr>` : ''}
                          ${websiteDisplay && websiteHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:18px;${fontStack}padding-bottom:${addressDisplay ? '2px' : '0'};"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a></td></tr>` : ''}
                          ${addressDisplay ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:16px;${fontStack}color:${serifMuted};">${addressDisplay}</td></tr>` : ''}
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
                ${portraitHtml ? `<td valign="top" width="118" style="border:0;width:118px;vertical-align:top;">${portraitHtml}</td>` : ''}
              </tr>
            </table>
          </td>
        </tr>
        ${
          ctaHref || portraitSocials
            ? `<tr>
          <td valign="middle" style="border:0;vertical-align:middle;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                ${
                  ctaHref
                    ? `<td valign="middle" style="border:0;vertical-align:middle;padding-right:${portraitSocials ? '22px' : '0'};">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;">
                    <tr>
                      <td align="center" valign="middle" height="34" bgcolor="${accent}" style="border:0;min-width:154px;height:34px;background-color:${accent};border-radius:3px;text-align:center;vertical-align:middle;">
                        <a href="${escapeHtml(ctaHref)}" target="_blank" rel="noopener" style="display:block;padding:9px 18px;${fontStack}font-size:12px;line-height:14px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:3px;white-space:nowrap;">${ctaText}</a>
                      </td>
                    </tr>
                  </table>
                </td>`
                    : ''
                }
                ${portraitSocials ? `<td valign="middle" style="border:0;vertical-align:middle;line-height:18px;">${portraitSocials}</td>` : ''}
              </tr>
            </table>
          </td>
        </tr>`
            : ''
        }
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'consultant') {
    const cText = darkBg ? '#F1F5F9' : '#252B2D';
    const cMuted = darkBg ? '#CBD5E1' : '#64716F';
    const subHighlight = tagline || company;
    const avatarCircle = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${name}" width="64" height="64" border="0" style="display:block;border:0;width:64px;height:64px;object-fit:cover;object-position:center top;border-radius:32px;${fontStack}font-size:11px;line-height:13px;color:${cMuted};" />`
      : isVisible('avatar')
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="64" height="64" bgcolor="${accent}" style="width:64px;height:64px;background-color:${accent};border-radius:32px;${fontStack}font-size:20px;font-weight:700;color:#FFFFFF;text-align:center;">${initials}</td></tr></table>`
        : '';

    const cCtaHref = reviewHref || bookingHref || emailHref || websiteHref;
    const cCtaText = reviewHref
      ? `&#9733; ${reviewLabel}`
      : bookingHref
        ? bookingLabel
        : 'Parlons-en';

    const filledSquareSocials =
      socials.length > 0
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr>${socials
            .map(
              (s, idx) =>
                `<td valign="middle" style="${idx < socials.length - 1 ? 'padding-right:7px;' : ''}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" title="${s.label}" style="display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;background-color:${accent};border-radius:3px;${fontStack}font-size:10px;font-weight:700;color:#FFFFFF;text-decoration:none;">${s.short}</a></td>`,
            )
            .join('')}</tr></table>`
        : '';

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="420" style="width:100%;max-width:420px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${cText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="top" width="42" style="border:0;padding-bottom:14px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="42" style="width:42px;border-collapse:collapse;">
              <tr><td width="42" style="border:0;width:42px;border-top:4px solid ${accent};font-size:0;line-height:0;">&nbsp;</td></tr>
            </table>
          </td>
        </tr>
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;padding-bottom:14px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
              <tr>
                <td valign="middle" style="border:0;vertical-align:middle;padding-right:20px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    <tr><td valign="top" style="border:0;font-size:26px;line-height:31px;${fontStack}font-weight:700;padding-bottom:3px;color:${cText};">${name}</td></tr>
                    ${role ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:17px;${fontStack}padding-bottom:3px;color:${cMuted};">${role}</td></tr>` : ''}
                    ${subHighlight ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:17px;${fontStack}font-weight:700;color:${accent};">${subHighlight}</td></tr>` : ''}
                  </table>
                </td>
                ${avatarCircle ? `<td valign="middle" width="64" align="right" style="border:0;width:64px;vertical-align:middle;">${avatarCircle}</td>` : ''}
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;padding-bottom:15px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                <td valign="top" style="border:0;padding-right:22px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    ${emailDisplay && emailHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:18px;${fontStack}padding-bottom:2px;"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${cText};">${emailDisplay}</a></td></tr>` : ''}
                    ${websiteDisplay && websiteHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:18px;${fontStack}"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${cText};">${websiteDisplay}</a></td></tr>` : ''}
                  </table>
                </td>
                <td valign="top" style="border:0;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    ${phoneDisplay && phoneHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:18px;${fontStack}padding-bottom:${addressDisplay ? '2px' : '0'};white-space:nowrap;"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${cText};">${phoneDisplay}</a></td></tr>` : ''}
                    ${addressDisplay ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:16px;${fontStack}color:${cMuted};">${addressDisplay}</td></tr>` : ''}
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        ${
          cCtaHref || filledSquareSocials
            ? `<tr>
          <td valign="middle" style="border:0;vertical-align:middle;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                ${
                  cCtaHref
                    ? `<td valign="middle" style="border:0;vertical-align:middle;padding-right:${filledSquareSocials ? '22px' : '0'};">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;">
                    <tr>
                      <td align="center" valign="middle" height="34" bgcolor="${accent}" style="border:0;min-width:120px;height:34px;background-color:${accent};border-radius:3px;text-align:center;vertical-align:middle;">
                        <a href="${escapeHtml(cCtaHref)}" target="_blank" rel="noopener" style="display:block;padding:9px 18px;${fontStack}font-size:12px;line-height:14px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:3px;white-space:nowrap;">${cCtaText}</a>
                      </td>
                    </tr>
                  </table>
                </td>`
                    : ''
                }
                ${filledSquareSocials ? `<td valign="middle" style="border:0;vertical-align:middle;">${filledSquareSocials}</td>` : ''}
              </tr>
            </table>
          </td>
        </tr>`
            : ''
        }
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'centered') {
    const ctText = darkBg ? '#F1F5F9' : '#252B2D';
    const ctMuted = darkBg ? '#CBD5E1' : '#64716F';
    const subHighlight = tagline || company;
    const displayFont = data.fontFamily === 'arial' || data.fontFamily === 'verdana' ? 'Georgia,serif' : selectedFont;
    const avatarCentered = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${name}" width="76" height="76" border="0" style="display:block;margin:0 auto;border:0;width:76px;height:76px;object-fit:cover;object-position:center top;border-radius:38px;${fontStack}font-size:11px;line-height:13px;color:${ctMuted};" />`
      : isVisible('avatar')
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;border-collapse:collapse;"><tr><td align="center" valign="middle" width="76" height="76" style="width:76px;height:76px;border:1.5px solid ${accent};border-radius:38px;font-family:${displayFont};font-size:24px;font-weight:400;color:${accent};text-align:center;">${initials}</td></tr></table>`
        : '';

    const roundOutlinedSocials =
      socials.length > 0
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;border-collapse:collapse;"><tr>${socials
            .map(
              (s, idx) =>
                `<td valign="middle" style="${idx < socials.length - 1 ? 'padding-right:8px;' : ''}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" title="${s.label}" style="display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;border:1px solid ${accent};border-radius:11px;${fontStack}font-size:9px;font-weight:700;color:${accent};text-decoration:none;">${s.short}</a></td>`,
            )
            .join('')}</tr></table>`
        : '';

    const closingNoteHtml = reviewHref
      ? `<a href="${escapeHtml(reviewHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">&#9733; ${reviewLabel}</a>`
      : bookingHref
        ? `<a href="${escapeHtml(bookingHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${bookingLabel}</a>`
        : `Au plaisir d&rsquo;&eacute;changer avec vous.`;

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="340" style="width:100%;max-width:340px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${ctText};">
  <tr>
    <td valign="top" align="center" style="border:0;text-align:center;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" align="center" style="min-width:100%;width:100%;text-align:center;border-collapse:collapse;">
        ${avatarCentered ? `<tr><td valign="top" align="center" style="border:0;padding-bottom:10px;text-align:center;">${avatarCentered}</td></tr>` : ''}
        <tr><td valign="top" align="center" style="border:0;font-size:26px;line-height:31px;font-family:${displayFont};font-weight:400;padding-bottom:4px;color:${ctText};text-align:center;">${name}</td></tr>
        ${role ? `<tr><td valign="top" align="center" style="border:0;font-size:12px;line-height:17px;${fontStack}padding-bottom:4px;color:${ctMuted};text-align:center;">${role}</td></tr>` : ''}
        ${subHighlight ? `<tr><td valign="top" align="center" style="border:0;font-size:11px;line-height:17px;${fontStack}font-weight:700;padding-bottom:8px;color:${accent};text-align:center;">${subHighlight}</td></tr>` : ''}
        <tr>
          <td valign="top" align="center" style="border:0;padding-bottom:10px;text-align:center;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="32" align="center" style="width:32px;margin:0 auto;border-collapse:collapse;">
              <tr><td width="32" style="border:0;width:32px;border-top:2px solid ${accent};font-size:0;line-height:0;">&nbsp;</td></tr>
            </table>
          </td>
        </tr>
        <tr>
          <td valign="top" align="center" style="border:0;padding-bottom:10px;text-align:center;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;border-collapse:collapse;">
              ${emailDisplay && emailHref ? `<tr><td valign="top" align="center" style="border:0;font-size:11px;line-height:18px;${fontStack}padding-bottom:2px;text-align:center;"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${ctText};">${emailDisplay}</a></td></tr>` : ''}
              ${phoneDisplay && phoneHref ? `<tr><td valign="top" align="center" style="border:0;font-size:11px;line-height:18px;${fontStack}padding-bottom:2px;white-space:nowrap;text-align:center;"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${ctText};">${phoneDisplay}</a></td></tr>` : ''}
              ${websiteDisplay && websiteHref ? `<tr><td valign="top" align="center" style="border:0;font-size:11px;line-height:18px;${fontStack}padding-bottom:${addressDisplay ? '2px' : '0'};text-align:center;"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a></td></tr>` : ''}
              ${addressDisplay ? `<tr><td valign="top" align="center" style="border:0;font-size:11px;line-height:16px;${fontStack}color:${ctMuted};text-align:center;">${addressDisplay}</td></tr>` : ''}
            </table>
          </td>
        </tr>
        ${roundOutlinedSocials ? `<tr><td valign="middle" align="center" style="border:0;padding-bottom:10px;text-align:center;">${roundOutlinedSocials}</td></tr>` : ''}
        <tr>
          <td valign="top" align="center" style="border:0;font-size:12px;line-height:18px;font-family:${displayFont};font-style:italic;color:${ctMuted};text-align:center;">${closingNoteHtml}</td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'warm_card') {
    const wcText = darkBg ? '#F1F5F9' : '#252B2D';
    const wcMuted = darkBg ? '#CBD5E1' : '#64716F';
    const boxBg = darkBg ? '#1E293B' : '#F4EFEA';
    const subHighlight = tagline || company;
    const largePortraitHtml = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${name}" width="132" height="132" border="0" style="display:block;border:0;width:132px;height:132px;object-fit:cover;object-position:center top;border-radius:8px;${fontStack}font-size:11px;line-height:13px;color:${wcMuted};" />`
      : isVisible('avatar')
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="132" height="132" bgcolor="${boxBg}" style="width:132px;height:132px;background-color:${boxBg};border:1px solid ${borderSubtle};border-radius:8px;font-family:Georgia,serif;font-size:36px;font-weight:400;letter-spacing:0.05em;color:${accent};text-align:center;">${initials}</td></tr></table>`
        : '';

    const roundFilledSocials =
      socials.length > 0
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr>${socials
            .map(
              (s, idx) =>
                `<td valign="middle" style="${idx < socials.length - 1 ? 'padding-right:8px;' : ''}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" title="${s.label}" style="display:inline-block;width:24px;height:24px;line-height:24px;text-align:center;background-color:${accent};border-radius:12px;${fontStack}font-size:10px;font-weight:700;color:#FFFFFF;text-decoration:none;">${s.short}</a></td>`,
            )
            .join('')}</tr></table>`
        : '';

    const footerContacts: string[] = [];
    if (emailDisplay && emailHref) {
      footerContacts.push(`<a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${wcText};">${emailDisplay}</a>`);
    }
    if (websiteDisplay && websiteHref) {
      footerContacts.push(`<a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${wcText};">${websiteDisplay}</a>`);
    }
    if (phoneDisplay && phoneHref) {
      footerContacts.push(`<a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${wcText};white-space:nowrap;">${phoneDisplay}</a>`);
    }

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="480" style="width:100%;max-width:480px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${wcText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;padding-bottom:14px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                ${largePortraitHtml ? `<td valign="middle" width="132" style="border:0;width:132px;vertical-align:middle;padding-right:24px;">${largePortraitHtml}</td>` : ''}
                <td valign="middle" style="border:0;vertical-align:middle;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    <tr><td valign="top" style="border:0;font-size:12px;line-height:18px;font-family:Georgia,serif;font-style:italic;padding-bottom:6px;color:${wcMuted};">Au plaisir de vous rencontrer.</td></tr>
                    <tr><td valign="top" style="border:0;font-size:26px;line-height:31px;${fontStack}font-weight:700;padding-bottom:4px;color:${wcText};">${name}</td></tr>
                    ${role ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:17px;${fontStack}padding-bottom:4px;color:${wcMuted};">${role}</td></tr>` : ''}
                    ${subHighlight ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:17px;${fontStack}font-weight:700;padding-bottom:8px;color:${accent};">${subHighlight}</td></tr>` : ''}
                    ${roundFilledSocials ? `<tr><td valign="middle" style="border:0;vertical-align:middle;">${roundFilledSocials}</td></tr>` : ''}
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td valign="top" style="border:0;border-top:1px solid ${accent};font-size:0;line-height:0;padding-bottom:12px;">&nbsp;</td>
        </tr>
        ${
          footerContacts.length
            ? `<tr><td valign="middle" style="border:0;font-size:11px;line-height:18px;${fontStack}color:${wcText};">${footerContacts.join('&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;')}</td></tr>`
            : ''
        }
        ${addressDisplay ? `<tr><td valign="top" style="border:0;padding-top:3px;font-size:11px;line-height:16px;${fontStack}color:${wcMuted};">${addressDisplay}</td></tr>` : ''}
        ${buttonsHtml ? `<tr><td valign="top" style="border:0;padding-top:2px;">${buttonsHtml}</td></tr>` : ''}
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'banner_studio') {
    const bsText = darkBg ? '#F1F5F9' : '#252B2D';
    const bsMuted = darkBg ? '#CBD5E1' : '#64716F';
    const bannerSrc = isVisible('banner') ? sanitizeImgSrc(data.bannerImageUrl || '') : '';
    const bannerBg = darkBg ? '#1E293B' : '#F8F4F1';
    const studioLogoHtml = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${company || name}" width="84" style="display:block;border:0;max-width:96px;max-height:38px;width:auto;height:auto;border-radius:4px;background-color:#FFFFFF;padding:${darkBg ? '3px 6px' : '0'};${fontStack}font-size:11px;line-height:13px;color:${bsMuted};" />`
      : isVisible('avatar')
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="76" height="30" style="width:76px;height:30px;border:1.5px solid ${accent};border-radius:3px;${fontStack}font-size:11px;font-weight:700;letter-spacing:0.1em;color:${accent};text-align:center;">${companyInitials}</td></tr></table>`
        : '';

    const bsSquareSocials =
      socials.length > 0
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr>${socials
            .map(
              (s, idx) =>
                `<td valign="middle" style="${idx < socials.length - 1 ? 'padding-right:7px;' : ''}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" title="${s.label}" style="display:inline-block;width:24px;height:24px;line-height:24px;text-align:center;background-color:${accent};border-radius:3px;${fontStack}font-size:10px;font-weight:700;color:#FFFFFF;text-decoration:none;">${s.short}</a></td>`,
            )
            .join('')}</tr></table>`
        : '';

    const bannerTargetHref = reviewHref || bookingHref || websiteHref;
    const bannerLabel = reviewHref
      ? `&#9733; ${reviewLabel}`
      : bookingHref
        ? bookingLabel
        : tagline || company || 'En savoir plus';

    const bannerRowHtml = !isVisible('banner')
      ? ''
      : bannerSrc
        ? bannerTargetHref
          ? `<a href="${escapeHtml(bannerTargetHref)}" target="_blank" rel="noopener" style="text-decoration:none;display:block;"><img src="${escapeHtml(bannerSrc)}" alt="${company || name}" width="460" height="64" border="0" style="display:block;border:0;width:100%;max-width:460px;height:64px;object-fit:cover;object-position:center center;border-radius:6px;" /></a>`
          : `<img src="${escapeHtml(bannerSrc)}" alt="${company || name}" width="460" height="64" border="0" style="display:block;border:0;width:100%;max-width:460px;height:64px;object-fit:cover;object-position:center center;border-radius:6px;" />`
        : `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;"><tr><td valign="middle" height="60" bgcolor="${bannerBg}" style="height:60px;background-color:${bannerBg};border-left:4px solid ${accent};border-top:1px solid ${borderSubtle};border-right:1px solid ${borderSubtle};border-bottom:1px solid ${borderSubtle};border-radius:4px;padding:0 18px;text-align:left;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;border-collapse:collapse;"><tr><td valign="middle" style="${fontStack}font-size:12px;font-weight:700;color:${bsText};">${tagline || (reviewHref ? 'Satisfait de notre service ?' : company || 'Votre signature professionnelle')}</td>${
            bannerTargetHref
              ? `<td valign="middle" align="right" style="white-space:nowrap;padding-left:12px;"><a href="${escapeHtml(bannerTargetHref)}" target="_blank" rel="noopener" style="display:inline-block;background-color:${accent};color:#FFFFFF;${fontStack}font-size:11px;font-weight:700;text-decoration:none;padding:6px 12px;border-radius:3px;">${bannerLabel}</a></td>`
              : ''
          }</tr></table></td></tr></table>`;

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="460" style="width:100%;max-width:460px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${bsText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;padding-bottom:12px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
              <tr>
                <td valign="middle" style="border:0;vertical-align:middle;padding-right:24px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    <tr><td valign="top" style="border:0;font-size:29px;line-height:33px;${fontStack}font-weight:700;padding-bottom:3px;color:${bsText};">${name}</td></tr>
                    ${role ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:17px;${fontStack}color:${bsMuted};">${role}</td></tr>` : ''}
                  </table>
                </td>
                ${studioLogoHtml ? `<td valign="middle" align="right" style="border:0;vertical-align:middle;">${studioLogoHtml}</td>` : ''}
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;padding-bottom:13px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
              <tr>
                <td valign="middle" style="border:0;font-size:11px;line-height:18px;${fontStack}font-weight:700;color:${accent};padding-right:20px;">${company || tagline}</td>
                ${bsSquareSocials ? `<td valign="middle" align="right" style="border:0;vertical-align:middle;">${bsSquareSocials}</td>` : ''}
              </tr>
            </table>
          </td>
        </tr>
        ${bannerRowHtml ? `<tr><td valign="top" style="border:0;padding-bottom:13px;">${bannerRowHtml}</td></tr>` : ''}
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                <td valign="top" style="border:0;padding-right:26px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    ${emailDisplay && emailHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;${fontStack}padding-bottom:2px;"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${bsText};">${emailDisplay}</a></td></tr>` : ''}
                    ${phoneDisplay && phoneHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;${fontStack}white-space:nowrap;"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${bsText};">${phoneDisplay}</a></td></tr>` : ''}
                  </table>
                </td>
                <td valign="top" style="border:0;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    ${websiteDisplay && websiteHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;${fontStack}padding-bottom:${addressDisplay ? '2px' : '0'};"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a></td></tr>` : ''}
                    ${addressDisplay ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:16px;${fontStack}color:${bsMuted};">${addressDisplay}</td></tr>` : ''}
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'duo_split') {
    const dsText = darkBg ? '#F1F5F9' : '#252B2D';
    const dsMuted = darkBg ? '#CBD5E1' : '#64716F';
    const secondaryLogoSrc = isVisible('companyLogo') ? sanitizeImgSrc(data.companyLogoUrl || '') : '';
    const duoAvatarHtml = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${name}" width="68" height="68" border="0" style="display:block;border:0;width:68px;height:68px;object-fit:cover;object-position:center top;border-radius:34px;${fontStack}font-size:11px;line-height:13px;color:${dsMuted};" />`
      : isVisible('avatar')
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="68" height="68" bgcolor="${accent}" style="width:68px;height:68px;background-color:${accent};border-radius:34px;${fontStack}font-size:21px;font-weight:700;color:#FFFFFF;text-align:center;">${initials}</td></tr></table>`
        : '';

    const companyMarkHtml = !isVisible('companyLogo')
      ? ''
      : secondaryLogoSrc
        ? `<img src="${escapeHtml(secondaryLogoSrc)}" alt="${company || name}" width="78" style="display:block;border:0;max-width:92px;max-height:38px;width:auto;height:auto;border-radius:4px;background-color:#FFFFFF;padding:${darkBg ? '3px 6px' : '0'};${fontStack}font-size:11px;line-height:13px;color:${dsMuted};" />`
        : '';

    const duoRoundSocials =
      socials.length > 0
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr>${socials
            .map(
              (s, idx) =>
                `<td valign="middle" style="${idx < socials.length - 1 ? 'padding-right:8px;' : ''}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" title="${s.label}" style="display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;background-color:${accent};border-radius:11px;${fontStack}font-size:10px;font-weight:700;color:#FFFFFF;text-decoration:none;">${s.short}</a></td>`,
            )
            .join('')}</tr></table>`
        : '';

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="440" style="width:100%;max-width:440px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${dsText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;padding-bottom:15px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                ${duoAvatarHtml ? `<td valign="middle" width="68" style="border:0;width:68px;vertical-align:middle;padding-right:18px;">${duoAvatarHtml}</td>` : ''}
                <td valign="middle" style="border:0;vertical-align:middle;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    <tr><td valign="top" style="border:0;font-size:23px;line-height:28px;${fontStack}font-weight:700;padding-bottom:3px;color:${dsText};">${name}</td></tr>
                    ${role ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:17px;${fontStack}padding-bottom:3px;color:${dsMuted};">${role}</td></tr>` : ''}
                    ${tagline || company ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:17px;${fontStack}font-weight:700;color:${accent};">${tagline || company}</td></tr>` : ''}
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td valign="top" style="border:0;border-top:1px solid ${accent};font-size:0;line-height:0;padding-bottom:15px;">&nbsp;</td>
        </tr>
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
              <tr>
                <td valign="middle" style="border:0;vertical-align:middle;padding-right:24px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    ${emailDisplay && emailHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;${fontStack}padding-bottom:2px;"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${dsText};">${emailDisplay}</a></td></tr>` : ''}
                    ${phoneDisplay && phoneHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;${fontStack}padding-bottom:2px;white-space:nowrap;"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${dsText};">${phoneDisplay}</a></td></tr>` : ''}
                    ${websiteDisplay && websiteHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;${fontStack}padding-bottom:${addressDisplay ? '2px' : '0'};"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a></td></tr>` : ''}
                    ${addressDisplay ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:16px;${fontStack}color:${dsMuted};">${addressDisplay}</td></tr>` : ''}
                  </table>
                </td>
                ${
                  companyMarkHtml || duoRoundSocials
                    ? `<td valign="middle" align="right" style="border:0;vertical-align:middle;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    ${companyMarkHtml ? `<tr><td valign="top" align="right" style="border:0;padding-bottom:${duoRoundSocials ? '11px' : '0'};">${companyMarkHtml}</td></tr>` : ''}
                    ${duoRoundSocials ? `<tr><td valign="middle" align="right" style="border:0;">${duoRoundSocials}</td></tr>` : ''}
                  </table>
                </td>`
                    : ''
                }
              </tr>
            </table>
          </td>
        </tr>
        ${buttonsHtml ? `<tr><td valign="top" style="border:0;padding-top:4px;">${buttonsHtml}</td></tr>` : ''}
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'minimal') {
    return `<table cellpadding="0" cellspacing="0" border="0" style="${fontStack}color:${textMain};border-collapse:collapse;max-width:520px;">
  <tr>
    <td style="padding:4px 0;">
      <div style="font-size:15px;font-weight:800;color:${textMain};letter-spacing:-0.01em;">${name}</div>
      ${role || company ? `<div style="font-size:12px;color:${textMuted};margin-top:2px;">${[role, company].filter(Boolean).join(' &middot; ')}</div>` : ''}
      ${tagline ? `<div style="font-size:11px;font-weight:700;color:${accent};margin-top:3px;">${tagline}</div>` : ''}
      ${contactParts.length ? `<div style="font-size:12px;color:${textMuted};margin-top:6px;">${contactParts.join(' &nbsp;|&nbsp; ')}</div>` : ''}
      ${addressDisplay ? `<div style="font-size:11px;color:${textMuted};margin-top:3px;">${addressDisplay}</div>` : ''}
      ${socialHtml}
      ${buttonsHtml}
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'compact') {
    return `<table cellpadding="0" cellspacing="0" border="0" style="${fontStack}color:${textMain};border-collapse:collapse;max-width:440px;">
  <tr>
    <td style="border-top:2px solid ${accent};padding-top:8px;">
      <span style="font-size:14px;font-weight:800;color:${textMain};">${name}</span>${
        company ? ` <span style="font-size:12px;color:${accent};font-weight:700;">&mdash; ${company}</span>` : ''
      }
      ${role ? `<div style="font-size:11px;color:${textMuted};margin-top:1px;">${role}</div>` : ''}
      <div style="font-size:12px;color:${textMuted};margin-top:5px;">${contactParts.join(' &bull; ')}</div>
      ${reviewHref ? `<div style="margin-top:7px;"><a href="${escapeHtml(reviewHref)}" target="_blank" rel="noopener" style="color:${accent};font-size:12px;font-weight:700;text-decoration:none;">&#9733; ${reviewLabel} &rarr;</a></div>` : ''}
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'modern') {
    return `<table cellpadding="0" cellspacing="0" border="0" style="${fontStack}color:${textMain};border-collapse:collapse;max-width:540px;">
  <tr>
    <td style="border-left:4px solid ${accent};padding:2px 0 2px 14px;">
      <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
        <tr>
          ${avatarHtml ? `<td valign="top" style="padding-right:14px;">${avatarHtml}</td>` : ''}
          <td valign="top">
            <div style="font-size:16px;font-weight:800;color:${textMain};line-height:1.2;">${name}</div>
            ${role || company ? `<div style="font-size:12px;font-weight:600;color:${accent};margin-top:2px;">${[role, company].filter(Boolean).join(' &middot; ')}</div>` : ''}
            ${phoneDisplay && phoneHref ? `<div style="font-size:12px;color:${textMuted};margin-top:7px;"><strong>T.</strong> <a href="${escapeHtml(phoneHref)}" style="color:${textMuted};text-decoration:none;">${phoneDisplay}</a></div>` : ''}
            ${emailDisplay && emailHref ? `<div style="font-size:12px;color:${textMuted};margin-top:2px;"><strong>E.</strong> <a href="${escapeHtml(emailHref)}" style="color:${textMuted};text-decoration:none;">${emailDisplay}</a></div>` : ''}
            ${websiteDisplay && websiteHref ? `<div style="font-size:12px;color:${textMuted};margin-top:2px;"><strong>W.</strong> <a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="color:${accent};text-decoration:none;font-weight:600;">${websiteDisplay}</a></div>` : ''}
            ${addressDisplay ? `<div style="font-size:11px;color:${textMuted};margin-top:3px;">${addressDisplay}</div>` : ''}
            ${socialHtml}
          </td>
        </tr>
      </table>
      ${buttonsHtml}
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'review_focus') {
    return `<table cellpadding="0" cellspacing="0" border="0" style="${fontStack}color:${textMain};border-collapse:collapse;max-width:540px;">
  <tr>
    <td style="padding-bottom:10px;">
      <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
        <tr>
          ${avatarHtml ? `<td valign="middle" style="padding-right:14px;">${avatarHtml}</td>` : ''}
          <td valign="middle">
            <div style="font-size:16px;font-weight:800;color:${textMain};">${name}</div>
            ${role || company ? `<div style="font-size:12px;color:${textMuted};margin-top:2px;">${[role, company].filter(Boolean).join(' &middot; ')}</div>` : ''}
            ${contactParts.length ? `<div style="font-size:12px;color:${textMuted};margin-top:5px;">${contactParts.join(' &nbsp;|&nbsp; ')}</div>` : ''}
            ${addressDisplay ? `<div style="font-size:11px;color:${textMuted};margin-top:2px;">${addressDisplay}</div>` : ''}
            ${socialHtml}
          </td>
        </tr>
      </table>
    </td>
  </tr>
  ${
    reviewHref || bookingHref
      ? `<tr>
    <td style="background-color:${cardBg};border:1px solid ${borderSubtle};border-radius:8px;padding:10px 14px;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
        <tr>
          <td valign="middle" style="font-size:12px;color:${textMain};padding-right:12px;">
            <span style="color:#F59E0B;font-size:13px;">&#9733;&#9733;&#9733;&#9733;&#9733;</span><br/>
            <span style="font-weight:600;">Satisfait de notre service ?</span>
          </td>
          <td valign="middle" align="right" style="white-space:nowrap;">
            ${
              reviewHref
                ? `<a href="${escapeHtml(reviewHref)}" target="_blank" rel="noopener" style="display:inline-block;background-color:${accent};color:#FFFFFF;font-size:12px;font-weight:700;text-decoration:none;padding:7px 14px;border-radius:6px;">${reviewLabel}</a>`
                : `<a href="${escapeHtml(bookingHref)}" target="_blank" rel="noopener" style="display:inline-block;background-color:${accent};color:#FFFFFF;font-size:12px;font-weight:700;text-decoration:none;padding:7px 14px;border-radius:6px;">${bookingLabel}</a>`
            }
          </td>
        </tr>
      </table>
    </td>
  </tr>`
      : ''
  }
</table>`;
  }

  if (data.template === 'inline_badge') {
    const ibText = darkBg ? '#F1F5F9' : '#252B2D';
    const ibMuted = darkBg ? '#CBD5E1' : '#64716F';
    const ibAvatar = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${name}" width="42" height="42" border="0" style="display:block;border:0;width:42px;height:42px;object-fit:cover;object-position:center top;border-radius:7px;${fontStack}font-size:11px;line-height:13px;color:${ibMuted};" />`
      : isVisible('avatar')
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="42" height="42" bgcolor="${accent}" style="width:42px;height:42px;background-color:${accent};border-radius:7px;${fontStack}font-size:14px;font-weight:700;color:#FFFFFF;text-align:center;">${initials}</td></tr></table>`
        : '';

    const row1Items: string[] = [];
    if (emailDisplay && emailHref) {
      row1Items.push(`<a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${ibText};${fontStack}font-size:11px;line-height:18px;">${emailDisplay}</a>`);
    }
    if (websiteDisplay && websiteHref) {
      row1Items.push(`<a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;${fontStack}font-size:11px;line-height:18px;">${websiteDisplay}</a>`);
    }

    const row2Items: string[] = [];
    if (phoneDisplay && phoneHref) {
      row2Items.push(`<a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${ibText};white-space:nowrap;${fontStack}font-size:11px;line-height:18px;">${phoneDisplay}</a>`);
    }
    socials.forEach((s) => {
      row2Items.push(`<a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;${fontStack}font-size:11px;line-height:18px;">${s.label}</a>`);
    });

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="410" style="width:100%;max-width:410px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${ibText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;padding-bottom:9px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                ${ibAvatar ? `<td valign="middle" width="42" style="border:0;width:42px;vertical-align:middle;padding-right:12px;">${ibAvatar}</td>` : ''}
                <td valign="middle" style="border:0;vertical-align:middle;">
                  <div style="font-size:17px;line-height:21px;${fontStack}font-weight:700;color:${ibText};padding-bottom:2px;">${name}</div>
                  ${
                    role || company || tagline
                      ? `<div style="font-size:11px;line-height:16px;${fontStack}color:${ibMuted};">${[
                          role ? `<span>${role}</span>` : '',
                          company || tagline ? `<span style="font-weight:700;color:${accent};">${tagline || company}</span>` : '',
                        ]
                          .filter(Boolean)
                          .join('&nbsp;&nbsp;&middot;&nbsp;&nbsp;')}</div>`
                      : ''
                  }
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td valign="top" style="border:0;border-top:1px solid ${accent};font-size:0;line-height:0;padding-bottom:9px;">&nbsp;</td>
        </tr>
        ${row1Items.length ? `<tr><td valign="middle" style="border:0;font-size:11px;line-height:18px;${fontStack}padding-bottom:4px;">${row1Items.join('&nbsp;&nbsp;&nbsp;&nbsp;')}</td></tr>` : ''}
        ${row2Items.length ? `<tr><td valign="middle" style="border:0;font-size:11px;line-height:18px;${fontStack}">${row2Items.join('&nbsp;&nbsp;&nbsp;')}</td></tr>` : ''}
        ${addressDisplay ? `<tr><td valign="top" style="border:0;padding-top:4px;font-size:11px;line-height:16px;${fontStack}color:${ibMuted};">${addressDisplay}</td></tr>` : ''}
        ${buttonsHtml ? `<tr><td valign="top" style="border:0;padding-top:2px;">${buttonsHtml}</td></tr>` : ''}
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'split_cta') {
    const scText = darkBg ? '#F1F5F9' : '#252B2D';
    const scMuted = darkBg ? '#CBD5E1' : '#64716F';
    const scRule = darkBg ? '#334155' : '#DFE2E5';
    const scAvatar = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${name}" width="56" height="56" border="0" style="display:block;border:0;width:56px;height:56px;object-fit:cover;object-position:center top;border-radius:28px;${fontStack}font-size:11px;line-height:13px;color:${scMuted};" />`
      : isVisible('avatar')
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="56" height="56" bgcolor="${accent}" style="width:56px;height:56px;background-color:${accent};border-radius:28px;${fontStack}font-size:18px;font-weight:700;color:#FFFFFF;text-align:center;">${initials}</td></tr></table>`
        : '';

    const ctaHref = bookingHref || reviewHref || emailHref || websiteHref;
    const ctaText = bookingHref
      ? bookingLabel
      : reviewHref
        ? `&#9733; ${reviewLabel}`
        : 'Réserver un appel';
    const promoHeading = tagline || 'Commençons par 30 minutes';
    const promoSub = reviewHref
      ? 'Votre avis compte pour notre équipe locale.'
      : 'Présentez votre besoin, sans engagement.';

    const scSocialText =
      socials.length > 0
        ? socials
            .map(
              (s) =>
                `<a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;${fontStack}font-size:11px;line-height:17px;">${s.label}</a>`,
            )
            .join('&nbsp;&nbsp;&middot;&nbsp;&nbsp;')
        : '';

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="480" style="width:100%;max-width:480px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${scText};">
  <tr>
    <td valign="middle" style="border:0;vertical-align:middle;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="middle" width="268" style="border:0;width:268px;vertical-align:middle;padding-right:22px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                <td valign="middle" style="border:0;padding-bottom:13px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    <tr>
                      ${scAvatar ? `<td valign="middle" width="56" style="border:0;width:56px;vertical-align:middle;padding-right:14px;">${scAvatar}</td>` : ''}
                      <td valign="middle" style="border:0;vertical-align:middle;">
                        <div style="font-size:19px;line-height:24px;${fontStack}font-weight:700;color:${scText};padding-bottom:2px;">${name}</div>
                        ${role ? `<div style="font-size:11px;line-height:16px;${fontStack}color:${scMuted};padding-bottom:2px;">${role}</div>` : ''}
                        ${company ? `<div style="font-size:11px;line-height:16px;${fontStack}font-weight:700;color:${accent};">${company}</div>` : ''}
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td valign="top" style="border:0;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    ${emailDisplay && emailHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:17px;${fontStack}padding-bottom:1px;"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${scText};">${emailDisplay}</a></td></tr>` : ''}
                    ${phoneDisplay && phoneHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:17px;${fontStack}padding-bottom:1px;white-space:nowrap;"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${scText};">${phoneDisplay}</a></td></tr>` : ''}
                    ${websiteDisplay && websiteHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:17px;${fontStack}padding-bottom:1px;"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${scText};">${websiteDisplay}</a></td></tr>` : ''}
                    ${addressDisplay ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:16px;${fontStack}color:${scMuted};padding-bottom:1px;">${addressDisplay}</td></tr>` : ''}
                    ${scSocialText ? `<tr><td valign="top" style="border:0;padding-top:2px;">${scSocialText}</td></tr>` : ''}
                  </table>
                </td>
              </tr>
            </table>
          </td>
          <td valign="middle" style="border:0;vertical-align:middle;padding-left:22px;border-left:1px solid ${scRule};">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr><td valign="top" style="border:0;font-size:13px;line-height:18px;${fontStack}font-weight:700;color:${scText};padding-bottom:3px;">${promoHeading}</td></tr>
              <tr><td valign="top" style="border:0;font-size:11px;line-height:16px;${fontStack}color:${scMuted};padding-bottom:10px;">${promoSub}</td></tr>
              ${
                ctaHref
                  ? `<tr>
                <td valign="top" style="border:0;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;">
                    <tr>
                      <td align="center" valign="middle" height="34" bgcolor="${accent}" style="border:0;min-width:146px;height:34px;background-color:${accent};border-radius:18px;text-align:center;vertical-align:middle;">
                        <a href="${escapeHtml(ctaHref)}" target="_blank" rel="noopener" style="display:block;padding:9px 18px;${fontStack}font-size:12px;line-height:14px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:18px;white-space:nowrap;">${ctaText}</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>`
                  : ''
              }
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'agency_banner') {
    const abText = darkBg ? '#F1F5F9' : '#252B2D';
    const abMuted = darkBg ? '#CBD5E1' : '#64716F';
    const bannerSrc = isVisible('banner') ? sanitizeImgSrc(data.bannerImageUrl || '') : '';
    const abAvatar = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${name}" width="52" height="52" border="0" style="display:block;border:0;width:52px;height:52px;object-fit:cover;object-position:center top;border-radius:26px;${fontStack}font-size:11px;line-height:13px;color:${abMuted};" />`
      : isVisible('avatar')
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="52" height="52" bgcolor="${accent}" style="width:52px;height:52px;background-color:${accent};border-radius:26px;${fontStack}font-size:17px;font-weight:700;color:#FFFFFF;text-align:center;">${initials}</td></tr></table>`
        : '';

    const abSquareSocials =
      socials.length > 0
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr>${socials
            .map(
              (s, idx) =>
                `<td valign="middle" style="${idx < socials.length - 1 ? 'padding-right:7px;' : ''}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" title="${s.label}" style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background-color:${accent};border-radius:3px;${fontStack}font-size:9px;font-weight:700;color:#FFFFFF;text-decoration:none;">${s.short}</a></td>`,
            )
            .join('')}</tr></table>`
        : '';

    const inlineContacts: string[] = [];
    if (emailDisplay && emailHref) {
      inlineContacts.push(`<a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${abText};">${emailDisplay}</a>`);
    }
    if (phoneDisplay && phoneHref) {
      inlineContacts.push(`<a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${abText};white-space:nowrap;">${phoneDisplay}</a>`);
    }
    if (websiteDisplay && websiteHref) {
      inlineContacts.push(`<a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a>`);
    }
    if (addressDisplay) {
      inlineContacts.push(`<span style="color:${abMuted};">${addressDisplay}</span>`);
    }

    const bannerTargetHref = reviewHref || bookingHref || websiteHref;
    const bannerBlock = !isVisible('banner')
      ? ''
      : bannerSrc
        ? bannerTargetHref
          ? `<a href="${escapeHtml(bannerTargetHref)}" target="_blank" rel="noopener" style="text-decoration:none;display:block;"><img src="${escapeHtml(bannerSrc)}" alt="${company || name}" width="480" height="108" border="0" style="display:block;border:0;width:100%;max-width:480px;height:108px;object-fit:cover;object-position:center center;border-radius:6px;" /></a>`
          : `<img src="${escapeHtml(bannerSrc)}" alt="${company || name}" width="480" height="108" border="0" style="display:block;border:0;width:100%;max-width:480px;height:108px;object-fit:cover;object-position:center center;border-radius:6px;" />`
        : '';

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="480" style="width:100%;max-width:480px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${abText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="middle" style="border:0;padding-bottom:13px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                ${abAvatar ? `<td valign="middle" width="52" style="border:0;width:52px;vertical-align:middle;padding-right:14px;">${abAvatar}</td>` : ''}
                <td valign="middle" style="border:0;vertical-align:middle;">
                  <div style="font-size:18px;line-height:23px;${fontStack}font-weight:700;color:${abText};padding-bottom:2px;">${name}</div>
                  ${
                    role || company || tagline
                      ? `<div style="font-size:11px;line-height:16px;${fontStack}color:${abMuted};">${[
                          role ? `<span>${role}</span>` : '',
                          company ? `<span style="font-weight:700;color:${accent};">${company}</span>` : '',
                          tagline ? `<span>${tagline}</span>` : '',
                        ]
                          .filter(Boolean)
                          .join('&nbsp;&nbsp;&middot;&nbsp;&nbsp;')}</div>`
                      : ''
                  }
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td valign="middle" style="border:0;padding-bottom:13px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
              <tr>
                <td valign="middle" style="border:0;font-size:11px;line-height:16px;${fontStack}padding-right:16px;">${inlineContacts.join('&nbsp;&nbsp;&nbsp;')}</td>
                ${abSquareSocials ? `<td valign="middle" align="right" style="border:0;vertical-align:middle;">${abSquareSocials}</td>` : ''}
              </tr>
            </table>
          </td>
        </tr>
        ${bannerBlock ? `<tr><td valign="top" style="border:0;">${bannerBlock}</td></tr>` : ''}
        ${buttonsHtml ? `<tr><td valign="top" style="border:0;padding-top:4px;">${buttonsHtml}</td></tr>` : ''}
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'vertical_portrait') {
    const vpText = darkBg ? '#F1F5F9' : '#252B2D';
    const vpMuted = darkBg ? '#CBD5E1' : '#64716F';
    const boxBg = darkBg ? '#1E293B' : '#F4EFEA';
    const secondaryLogoSrc = isVisible('companyLogo') ? sanitizeImgSrc(data.companyLogoUrl || '') : '';

    const tallPortrait = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${name}" width="96" height="120" border="0" style="display:block;border:0;width:96px;height:120px;object-fit:cover;object-position:center top;border-radius:6px;${fontStack}font-size:11px;line-height:13px;color:${vpMuted};" />`
      : isVisible('avatar')
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="96" height="120" bgcolor="${boxBg}" style="width:96px;height:120px;background-color:${boxBg};border:1px solid ${borderSubtle};border-radius:6px;${fontStack}font-size:28px;font-weight:700;color:${accent};text-align:center;">${initials}</td></tr></table>`
        : '';

    const vpLogo = secondaryLogoSrc
      ? `<img src="${escapeHtml(secondaryLogoSrc)}" alt="${company || name}" width="92" style="display:block;border:0;max-width:118px;max-height:34px;width:auto;height:auto;border-radius:4px;background-color:#FFFFFF;padding:${darkBg ? '3px 6px' : '0'};${fontStack}font-size:11px;line-height:13px;color:${vpMuted};" />`
      : '';

    const vpCtaHref = bookingHref || reviewHref || websiteHref;
    const vpCtaLabel = bookingHref
      ? bookingLabel
      : reviewHref
        ? `&#9733; ${reviewLabel}`
        : 'Découvrir';

    const vpRoundSocials =
      socials.length > 0
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr>${socials
            .map(
              (s, idx) =>
                `<td valign="middle" style="${idx < socials.length - 1 ? 'padding-right:7px;' : ''}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" title="${s.label}" style="display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;background-color:${accent};border-radius:11px;${fontStack}font-size:10px;font-weight:700;color:#FFFFFF;text-decoration:none;">${s.short}</a></td>`,
            )
            .join('')}</tr></table>`
        : '';

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="480" style="width:100%;max-width:480px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${vpText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="top" style="border:0;padding-bottom:16px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
              <tr>
                ${tallPortrait ? `<td valign="top" width="96" style="border:0;width:96px;padding-right:20px;vertical-align:top;">${tallPortrait}</td>` : ''}
                <td valign="top" style="border:0;vertical-align:top;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    <tr><td valign="top" style="border:0;font-size:24px;line-height:29px;${fontStack}font-weight:700;color:${vpText};padding-bottom:2px;">${name}</td></tr>
                    ${role ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:17px;${fontStack}color:${vpMuted};padding-bottom:2px;">${role}</td></tr>` : ''}
                    ${company ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:17px;${fontStack}font-weight:700;color:${accent};padding-bottom:2px;">${company}</td></tr>` : ''}
                    ${tagline ? `<tr><td valign="top" style="border:0;font-size:10px;line-height:15px;${fontStack}color:${vpMuted};padding-bottom:2px;">${tagline}</td></tr>` : ''}
                    <tr>
                      <td valign="top" width="32" style="border:0;padding:7px 0 8px;">
                        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="32" style="width:32px;border-collapse:collapse;">
                          <tr><td width="32" style="border:0;width:32px;border-top:2px solid ${accent};font-size:0;line-height:0;">&nbsp;</td></tr>
                        </table>
                      </td>
                    </tr>
                    ${emailDisplay && emailHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;${fontStack}padding-bottom:2px;"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${vpText};">${emailDisplay}</a></td></tr>` : ''}
                    ${phoneDisplay && phoneHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;${fontStack}padding-bottom:2px;white-space:nowrap;"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${vpText};">${phoneDisplay}</a></td></tr>` : ''}
                    ${websiteDisplay && websiteHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;${fontStack}padding-bottom:${addressDisplay ? '2px' : '0'};"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a></td></tr>` : ''}
                    ${addressDisplay ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:16px;${fontStack}color:${vpMuted};">${addressDisplay}</td></tr>` : ''}
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        ${
          vpLogo || vpCtaHref || vpRoundSocials
            ? `<tr>
          <td valign="middle" style="border:0;vertical-align:middle;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                ${vpLogo ? `<td valign="middle" style="border:0;vertical-align:middle;padding-right:20px;">${vpLogo}</td>` : ''}
                ${
                  vpCtaHref
                    ? `<td valign="middle" style="border:0;vertical-align:middle;padding-right:${vpRoundSocials ? '20px' : '0'};">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;">
                    <tr>
                      <td align="center" valign="middle" height="34" bgcolor="${accent}" style="border:0;min-width:124px;height:34px;background-color:${accent};border-radius:3px;text-align:center;vertical-align:middle;">
                        <a href="${escapeHtml(vpCtaHref)}" target="_blank" rel="noopener" style="display:block;padding:9px 18px;${fontStack}font-size:12px;line-height:14px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:3px;white-space:nowrap;">${vpCtaLabel}</a>
                      </td>
                    </tr>
                  </table>
                </td>`
                    : ''
                }
                ${vpRoundSocials ? `<td valign="middle" style="border:0;vertical-align:middle;">${vpRoundSocials}</td>` : ''}
              </tr>
            </table>
          </td>
        </tr>`
            : ''
        }
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'seal') {
    const slText = darkBg ? '#F1F5F9' : '#1E2428';
    const slMuted = darkBg ? '#CBD5E1' : '#5E686F';
    const variant = data.templateVariant || 'simple';
    const isCustomEditorialFont =
      data.fontFamily === 'instrument_serif' ||
      data.fontFamily === 'playfair_display' ||
      data.fontFamily === 'dancing_script';
    const serifStack = isCustomEditorialFont ? selectedFont : "'Instrument Serif',Georgia,'Times New Roman',serif";
    const outerBg = variant === 'double' ? (darkBg ? '#0F172A' : '#FFFFFF') : accent;
    const outerBorder = variant === 'double' ? `3px solid ${accent}` : 'none';
    const innerBorder = variant === 'double' ? `1px solid ${accent}` : variant === 'simple' ? '1.5px solid rgba(255,255,255,0.85)' : 'none';
    const textClr = variant === 'double' ? accent : '#FFFFFF';
    const outerPad = variant === 'disk' ? '0' : '6px';

    const sealBadge = `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;">
      <tr>
        <td align="center" valign="middle" width="78" height="78" bgcolor="${outerBg}" style="width:78px;height:78px;background-color:${outerBg};border:${outerBorder};border-radius:39px;padding:${outerPad};text-align:center;vertical-align:middle;box-sizing:border-box;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" height="100%" style="border-collapse:separate;width:100%;height:100%;">
            <tr>
              <td align="center" valign="middle" style="border:${innerBorder};border-radius:34px;font-family:${serifStack};font-size:28px;line-height:28px;font-weight:400;letter-spacing:0.04em;color:${textClr};text-align:center;vertical-align:middle;">${initials}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>`;

    const inlineRow1: string[] = [];
    if (emailDisplay && emailHref) {
      inlineRow1.push(`<a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${slText};">${emailDisplay}</a>`);
    }
    if (phoneDisplay && phoneHref) {
      inlineRow1.push(`<a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${slText};white-space:nowrap;">${phoneDisplay}</a>`);
    }

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="460" style="width:100%;max-width:460px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${slText};">
  <tr>
    <td valign="middle" style="border:0;vertical-align:middle;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
        <tr>
          <td valign="middle" width="78" style="border:0;width:78px;vertical-align:middle;padding-right:22px;">${sealBadge}</td>
          <td valign="middle" style="border:0;vertical-align:middle;">
            <div style="font-family:${serifStack};font-size:26px;line-height:30px;font-weight:400;color:${slText};padding-bottom:2px;">${name}</div>
            ${role || company ? `<div style="font-size:12px;line-height:17px;${fontStack}color:${slMuted};padding-bottom:7px;">${[role, company].filter(Boolean).join(' &middot; ')}</div>` : ''}
            ${inlineRow1.length ? `<div style="font-size:11px;line-height:17px;${fontStack}color:${slText};padding-bottom:2px;">${inlineRow1.join('&nbsp;&nbsp;&nbsp;')}</div>` : ''}
            ${websiteDisplay && websiteHref ? `<div style="font-size:11px;line-height:17px;${fontStack}"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a></div>` : ''}
            ${addressDisplay ? `<div style="font-size:11px;line-height:16px;${fontStack}color:${slMuted};padding-top:2px;">${addressDisplay}</div>` : ''}
            ${socialHtml}
            ${buttonsHtml}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'portrait_arch') {
    const paText = darkBg ? '#F1F5F9' : '#1E2428';
    const paMuted = darkBg ? '#CBD5E1' : '#5E686F';
    const variant = data.templateVariant || 'arch';
    const isCustomEditorialFont =
      data.fontFamily === 'instrument_serif' ||
      data.fontFamily === 'playfair_display' ||
      data.fontFamily === 'dancing_script';
    const serifStack = isCustomEditorialFont ? selectedFont : "'Instrument Serif',Georgia,'Times New Roman',serif";
    const archBg = darkBg ? `${accent}33` : `${accent}24`;
    const isArch = variant !== 'classic';

    const portraitFrame = imgSrc
      ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
          <tr>
            <td align="center" valign="bottom" width="88" height="96" bgcolor="${isArch ? archBg : 'transparent'}" style="width:88px;height:96px;background-color:${isArch ? archBg : 'transparent'};border-radius:${isArch ? '44px 44px 6px 6px' : '8px'};border:${darkBg ? '1px solid rgba(255,255,255,0.22)' : 'none'};overflow:hidden;vertical-align:bottom;">
              <img src="${escapeHtml(imgSrc)}" alt="${name}" width="84" height="92" border="0" style="display:block;margin:0 auto;border:0;width:84px;height:92px;object-fit:cover;object-position:center top;border-radius:${isArch ? '42px 42px 4px 4px' : '8px'};" />
            </td>
          </tr>
        </table>`
      : isVisible('avatar')
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="84" height="92" bgcolor="${accent}" style="width:84px;height:92px;background-color:${accent};border-radius:${isArch ? '42px 42px 6px 6px' : '8px'};font-family:${serifStack};font-size:28px;color:#FFFFFF;text-align:center;">${initials}</td></tr></table>`
        : '';

    const bottomLinks: string[] = [];
    if (websiteDisplay && websiteHref) {
      bottomLinks.push(`<a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a>`);
    }
    socials.forEach((s) => {
      bottomLinks.push(`<a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${s.label}</a>`);
    });

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="460" style="width:100%;max-width:460px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${paText};">
  <tr>
    <td valign="middle" style="border:0;vertical-align:middle;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
        <tr>
          ${portraitFrame ? `<td valign="bottom" width="88" style="border:0;width:88px;vertical-align:bottom;padding-right:22px;">${portraitFrame}</td>` : ''}
          <td valign="middle" style="border:0;vertical-align:middle;">
            <div style="font-family:${serifStack};font-size:28px;line-height:31px;font-weight:400;color:${paText};padding-bottom:2px;">${name}</div>
            ${role || company ? `<div style="font-size:12px;line-height:17px;${fontStack}color:${paMuted};padding-bottom:7px;">${[role, company].filter(Boolean).join(' &middot; ')}</div>` : ''}
            ${emailDisplay && emailHref ? `<div style="font-size:11px;line-height:17px;${fontStack}"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${paText};">${emailDisplay}</a></div>` : ''}
            ${phoneDisplay && phoneHref ? `<div style="font-size:11px;line-height:17px;${fontStack}"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${paText};white-space:nowrap;">${phoneDisplay}</a></div>` : ''}
            ${addressDisplay ? `<div style="font-size:11px;line-height:16px;${fontStack}color:${paMuted};">${addressDisplay}</div>` : ''}
            ${bottomLinks.length ? `<div style="font-size:11px;line-height:17px;${fontStack}padding-top:3px;">${bottomLinks.join('&nbsp;&nbsp;&nbsp;')}</div>` : ''}
            ${buttonsHtml}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'horizon') {
    const hzText = darkBg ? '#F1F5F9' : '#1E2428';
    const hzMuted = darkBg ? '#CBD5E1' : '#5E686F';
    const variant = data.templateVariant || 'sun';
    const shapeRadius =
      variant === 'square' ? '12px 12px 0 0' : variant === 'disk' ? '40px 40px 40px 40px' : '42px 42px 0 0';
    const badgeHeight = variant === 'disk' ? 76 : 74;

    const hzAvatar = imgSrc
      ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
          <tr>
            <td align="center" valign="bottom" width="80" height="${badgeHeight}" bgcolor="${accent}" style="width:80px;height:${badgeHeight}px;background-color:${accent};border-radius:${shapeRadius};padding:4px 4px 0 4px;vertical-align:bottom;overflow:hidden;">
              <img src="${escapeHtml(imgSrc)}" alt="${name}" width="72" height="${badgeHeight - 4}" border="0" style="display:block;margin:0 auto;border:0;width:72px;height:${badgeHeight - 4}px;object-fit:cover;object-position:center top;border-radius:${variant === 'disk' ? '36px' : variant === 'square' ? '8px 8px 0 0' : '38px 38px 0 0'};" />
            </td>
          </tr>
        </table>`
      : isVisible('avatar')
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="78" height="${badgeHeight}" bgcolor="${accent}" style="width:78px;height:${badgeHeight}px;background-color:${accent};border-radius:${shapeRadius};${fontStack}font-size:24px;font-weight:700;color:#FFFFFF;text-align:center;">${initials}</td></tr></table>`
        : '';

    const hzRoundSocials =
      socials.length > 0
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr>${socials
            .map(
              (s, idx) =>
                `<td valign="middle" style="${idx < socials.length - 1 ? 'padding-right:7px;' : ''}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" title="${s.label}" style="display:inline-block;width:21px;height:21px;line-height:21px;text-align:center;background-color:${accent};border-radius:11px;${fontStack}font-size:9px;font-weight:700;color:#FFFFFF;text-decoration:none;">${s.short}</a></td>`,
            )
            .join('')}</tr></table>`
        : '';

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="460" style="width:100%;max-width:460px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${hzText};">
  <tr>
    <td valign="bottom" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="bottom" style="border:0;vertical-align:bottom;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                ${hzAvatar ? `<td valign="bottom" width="80" style="border:0;width:80px;vertical-align:bottom;padding-right:18px;">${hzAvatar}</td>` : ''}
                <td valign="bottom" style="border:0;vertical-align:bottom;padding-bottom:10px;">
                  <div style="font-size:21px;line-height:25px;${fontStack}font-weight:700;color:${hzText};padding-bottom:2px;">${name}</div>
                  ${role || company ? `<div style="font-size:12px;line-height:17px;${fontStack}color:${hzMuted};">${[role, company ? `<span style="font-weight:600;color:${hzText};">${company}</span>` : ''].filter(Boolean).join(' &middot; ')}</div>` : ''}
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td valign="top" style="border:0;border-top:2px solid ${accent};font-size:0;line-height:0;padding-bottom:11px;">&nbsp;</td>
        </tr>
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                <td valign="top" style="border:0;padding-right:24px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    ${emailDisplay && emailHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:17px;${fontStack}padding-bottom:1px;"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${hzText};">${emailDisplay}</a></td></tr>` : ''}
                    ${phoneDisplay && phoneHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:17px;${fontStack}padding-bottom:1px;white-space:nowrap;"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${hzText};">${phoneDisplay}</a></td></tr>` : ''}
                    ${websiteDisplay && websiteHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:17px;${fontStack}"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a></td></tr>` : ''}
                    ${addressDisplay ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:16px;${fontStack}color:${hzMuted};padding-top:1px;">${addressDisplay}</td></tr>` : ''}
                  </table>
                </td>
                ${hzRoundSocials ? `<td valign="top" style="border:0;padding-top:2px;">${hzRoundSocials}</td>` : ''}
              </tr>
            </table>
          </td>
        </tr>
        ${buttonsHtml ? `<tr><td valign="top" style="border:0;padding-top:4px;">${buttonsHtml}</td></tr>` : ''}
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'brand_mark') {
    const bmText = darkBg ? '#F1F5F9' : '#1E2428';
    const bmMuted = darkBg ? '#CBD5E1' : '#5E686F';
    const variant = data.templateVariant || 'arch';
    const isCustomEditorialFont =
      data.fontFamily === 'instrument_serif' ||
      data.fontFamily === 'playfair_display' ||
      data.fontFamily === 'dancing_script';
    const serifStack = isCustomEditorialFont
      ? selectedFont
      : "'Playfair Display','Instrument Serif',Georgia,'Times New Roman',serif";
    const companyText = escapeHtml(data.company.trim() || data.fullName.trim() || 'LocalBoost');
    const firstLetter = escapeHtml((data.company.trim() || data.fullName.trim() || 'L').charAt(0).toUpperCase());
    const radius = variant === 'round' ? '28px' : variant === 'square' ? '10px' : '28px 28px 6px 6px';
    const subLine = tagline || addressDisplay || role;

    const bmLinks: string[] = [];
    if (websiteDisplay && websiteHref) {
      bmLinks.push(`<a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a>`);
    }
    socials.forEach((s) => {
      bmLinks.push(`<a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${s.label}</a>`);
    });

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="460" style="width:100%;max-width:460px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${bmText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="middle" style="border:0;padding-bottom:14px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                <td align="center" valign="middle" width="54" height="54" bgcolor="${accent}" style="width:54px;height:54px;background-color:${accent};border-radius:${radius};font-family:${serifStack};font-size:30px;line-height:30px;font-weight:700;color:#FFFFFF;text-align:center;vertical-align:middle;">${firstLetter}</td>
                <td valign="middle" style="border:0;padding-left:16px;vertical-align:middle;">
                  <div style="font-family:${serifStack};font-size:21px;line-height:24px;font-weight:700;color:${accent};letter-spacing:-0.01em;">${companyText}</div>
                  <div style="width:28px;height:1px;background-color:${accent};margin:5px 0;"></div>
                  ${subLine ? `<div style="font-size:9px;line-height:13px;${fontStack}letter-spacing:0.14em;text-transform:uppercase;color:${bmMuted};">${subLine}</div>` : ''}
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td valign="top" style="border:0;border-top:1px solid ${borderSubtle};font-size:0;line-height:0;padding-bottom:12px;">&nbsp;</td>
        </tr>
        <tr>
          <td valign="top" style="border:0;">
            <div style="font-family:${serifStack};font-size:18px;line-height:22px;font-weight:600;color:${bmText};padding-bottom:1px;">${name}</div>
            ${role ? `<div style="font-size:12px;line-height:17px;${fontStack}color:${bmMuted};padding-bottom:6px;">${role}</div>` : ''}
            <div style="font-size:11px;line-height:17px;${fontStack}color:${bmText};">
              ${[
                emailDisplay && emailHref ? `<a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${bmText};">${emailDisplay}</a>` : '',
                phoneDisplay && phoneHref ? `<a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${bmText};white-space:nowrap;">${phoneDisplay}</a>` : '',
              ]
                .filter(Boolean)
                .join('&nbsp;&nbsp;&nbsp;')}
            </div>
            ${bmLinks.length ? `<div style="font-size:11px;line-height:17px;${fontStack}padding-top:2px;">${bmLinks.join('&nbsp;&nbsp;&nbsp;')}</div>` : ''}
            ${buttonsHtml}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'masthead') {
    const mhText = darkBg ? '#F1F5F9' : '#1E2428';
    const mhMuted = darkBg ? '#CBD5E1' : '#5E686F';
    const variant = data.templateVariant || 'editorial';

    const isCustomEditorialFont =
      data.fontFamily === 'instrument_serif' ||
      data.fontFamily === 'playfair_display' ||
      data.fontFamily === 'dancing_script';
    let displayStyle = `font-family:'Instrument Serif',Georgia,'Times New Roman',serif;font-size:44px;line-height:48px;font-weight:400;letter-spacing:-0.01em;`;
    if (variant === 'italic') {
      displayStyle = `font-family:'Instrument Serif',Georgia,'Times New Roman',serif;font-size:46px;line-height:50px;font-style:italic;font-weight:400;`;
    } else if (variant === 'display') {
      displayStyle = `font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-size:38px;line-height:44px;font-weight:700;letter-spacing:-0.02em;`;
    } else if (variant === 'signature') {
      displayStyle = `font-family:'Dancing Script','Brush Script MT','Apple Chancery',Georgia,cursive;font-size:48px;line-height:54px;font-weight:600;`;
    }
    if (isCustomEditorialFont) {
      displayStyle = displayStyle.replace(/font-family:[^;]+;/i, `font-family:${selectedFont};`);
    }

    const mhLinks: string[] = [];
    if (websiteDisplay && websiteHref) {
      mhLinks.push(`<a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a>`);
    }
    socials.forEach((s) => {
      mhLinks.push(`<a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${s.label}</a>`);
    });

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="460" style="width:100%;max-width:460px;border-collapse:collapse;${fontStack}font-size:14px;line-height:1.4;color:${mhText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="top" style="border:0;border-top:2px solid ${accent};font-size:0;line-height:0;padding-bottom:14px;">&nbsp;</td>
        </tr>
        <tr>
          <td valign="top" style="border:0;${displayStyle}color:${accent};padding-bottom:14px;">${name}</td>
        </tr>
        <tr>
          <td valign="top" style="border:0;border-top:1px solid ${borderSubtle};font-size:0;line-height:0;padding-bottom:10px;">&nbsp;</td>
        </tr>
        <tr>
          <td valign="middle" style="border:0;padding-bottom:8px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
              <tr>
                <td valign="middle" style="border:0;font-size:12px;line-height:17px;${fontStack}font-weight:600;color:${mhText};">${role || tagline}</td>
                <td valign="middle" align="right" style="border:0;font-size:12px;line-height:17px;${fontStack}color:${mhMuted};text-align:right;">${[company, addressDisplay].filter(Boolean).join(', ')}</td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td valign="top" style="border:0;font-size:11px;line-height:17px;${fontStack}color:${mhText};">
            ${[
              emailDisplay && emailHref ? `<a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${mhText};">${emailDisplay}</a>` : '',
              phoneDisplay && phoneHref ? `<a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${mhText};white-space:nowrap;">${phoneDisplay}</a>` : '',
            ]
              .filter(Boolean)
              .join('&nbsp;&nbsp;&nbsp;')}
          </td>
        </tr>
        ${mhLinks.length ? `<tr><td valign="top" style="border:0;padding-top:2px;font-size:11px;line-height:17px;${fontStack}">${mhLinks.join('&nbsp;&nbsp;&nbsp;')}</td></tr>` : ''}
        ${buttonsHtml ? `<tr><td valign="top" style="border:0;padding-top:4px;">${buttonsHtml}</td></tr>` : ''}
      </table>
    </td>
  </tr>
</table>`;
  }

  // Default: classic
  return `<table cellpadding="0" cellspacing="0" border="0" style="${fontStack}color:${textMain};border-collapse:collapse;max-width:540px;">
  <tr>
    ${
      avatarHtml
        ? `<td valign="top" style="padding-right:14px;border-right:2px solid ${accent};">${avatarHtml}</td><td valign="top" style="padding-left:14px;">`
        : `<td valign="top" style="border-left:2px solid ${accent};padding-left:14px;">`
    }
      <div style="font-size:16px;font-weight:800;color:${textMain};line-height:1.2;">${name}</div>
      ${role ? `<div style="font-size:12px;color:${textMuted};margin-top:2px;">${role}</div>` : ''}
      ${company ? `<div style="font-size:12px;font-weight:700;color:${accent};margin-top:1px;">${company}</div>` : ''}
      ${contactParts.length ? `<div style="font-size:12px;color:${textMuted};margin-top:8px;">${contactParts.join(' &nbsp;&middot;&nbsp; ')}</div>` : ''}
      ${addressDisplay ? `<div style="font-size:11px;color:${textMuted};margin-top:3px;">${addressDisplay}</div>` : ''}
      ${socialHtml}
      ${buttonsHtml}
    </td>
  </tr>
</table>`;
}

export function buildPlainTextSignature(data: SignatureFormData): string {
  const hidden = data.hiddenLayers || {};
  const lines = [
    data.fullName.trim(),
    [data.jobTitle.trim(), data.company.trim()].filter(Boolean).join(' — '),
    !hidden.tagline ? (data.tagline || '').trim() : '',
    [data.phone.trim(), data.email.trim()].filter(Boolean).join(' | '),
    data.website.trim(),
    !hidden.address ? data.address.trim() : '',
    !hidden.reviewCta && data.reviewLink.trim() ? `Avis Google : ${data.reviewLink.trim()}` : '',
    !hidden.bookingCta && data.bookingLink.trim() ? `${data.bookingCtaLabel || 'RDV'} : ${data.bookingLink.trim()}` : '',
  ].filter(Boolean);
  return lines.join('\n');
}

export function parseRawSignature(raw: string): Partial<SignatureFormData> {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const emailMatch = raw.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const phoneMatch = raw.match(/(?:\+?\d[\d\s().-]{7,}\d)/);
  const urlMatch = raw.match(/https?:\/\/[^\s,;|]+|(?:www\.)[a-z0-9.-]+\.[a-z]{2,}[^\s,;|]*/i);
  const patch: Partial<SignatureFormData> = {};
  if (lines[0] && !/@/.test(lines[0])) patch.fullName = lines[0].slice(0, 80);
  if (lines[1] && !/@/.test(lines[1]) && !/\d{6,}/.test(lines[1])) {
    const parts = lines[1].split(/[|•—–-]/).map((p) => p.trim()).filter(Boolean);
    if (parts[0]) patch.jobTitle = parts[0].slice(0, 80);
    if (parts[1]) patch.company = parts[1].slice(0, 80);
  }
  if (emailMatch?.[0]) patch.email = emailMatch[0];
  if (phoneMatch?.[0]) patch.phone = phoneMatch[0].trim();
  if (urlMatch?.[0]) patch.website = /^https?:\/\//i.test(urlMatch[0]) ? urlMatch[0] : `https://${urlMatch[0]}`;
  return patch;
}
