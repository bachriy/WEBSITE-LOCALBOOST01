import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  Mail,
  Moon,
  Smartphone,
  Sparkles,
  Star,
  Sun,
  Upload,
  Wand2,
} from 'lucide-react';
import type { Lang } from '../../types/site';

interface EmailSignatureStudioViewProps {
  lang: Lang;
  businessName: string;
  address: string;
  city: string;
  onAction?: (label: string, cat?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

type SignatureTemplateId = 'classic' | 'modern' | 'minimal' | 'compact' | 'review_focus' | 'editorial' | 'portrait_serif' | 'consultant' | 'centered' | 'warm_card' | 'banner_studio' | 'duo_split';
type PreviewMode = 'light' | 'dark' | 'mobile';
type GuideClient = 'gmail' | 'outlook' | 'apple';

interface SignatureFormData {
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
  reviewLink: string;
  reviewCtaLabel: string;
  bookingLink: string;
  bookingCtaLabel: string;
  linkedinUrl: string;
  instagramUrl: string;
  xUrl: string;
  facebookUrl: string;
  template: SignatureTemplateId;
}

const STORAGE_KEY = 'localboost_email_signature_v1';
const REVIEW_LINK_KEY = 'localboost_google_review_link_v1';

const ACCENT_PRESETS = [
  { label: 'Turquoise', color: '#0E7A6E' },
  { label: 'Marine', color: '#14213D' },
  { label: 'Bleu', color: '#2865A0' },
  { label: 'Indigo', color: '#4F46E5' },
  { label: 'Émeraude', color: '#059669' },
  { label: 'Terracotta', color: '#C2410C' },
  { label: 'Brique', color: '#A04D36' },
  { label: 'Rouille', color: '#A7472E' },
  { label: 'Bronze', color: '#755331' },
  { label: 'Prune', color: '#785165' },
  { label: 'Sauge', color: '#44584D' },
  { label: 'Pin', color: '#27685E' },
  { label: 'Ardoise', color: '#334155' },
];

const TEMPLATE_OPTIONS: Array<{
  id: SignatureTemplateId;
  labels: Record<Lang, string>;
  desc: Record<Lang, string>;
}> = [
  {
    id: 'classic',
    labels: { fr: 'Classique', en: 'Classic', es: 'Clásico' },
    desc: { fr: 'Photo/logo + barre verticale', en: 'Logo/photo + divider', es: 'Logo + separador' },
  },
  {
    id: 'modern',
    labels: { fr: 'Moderne', en: 'Modern', es: 'Moderno' },
    desc: { fr: 'Bandeau couleur + grille', en: 'Color bar + clean grid', es: 'Banda color + diseño' },
  },
  {
    id: 'minimal',
    labels: { fr: 'Minimaliste', en: 'Minimal', es: 'Minimalista' },
    desc: { fr: 'Typo épurée ultra-légère', en: 'Clean typography', es: 'Tipografía limpia' },
  },
  {
    id: 'compact',
    labels: { fr: 'Compact mobile', en: 'Compact', es: 'Compacto' },
    desc: { fr: 'Parfait pour réponses rapides', en: 'Great for quick replies', es: 'Ideal para móvil' },
  },
  {
    id: 'review_focus',
    labels: { fr: 'Avis Google ★', en: 'Google Review ★', es: 'Reseña Google ★' },
    desc: { fr: 'Met en avant vos avis 5★', en: 'Highlights 5★ review CTA', es: 'Destaca botón 5★' },
  },
  {
    id: 'editorial',
    labels: { fr: 'Éditorial', en: 'Editorial', es: 'Editorial' },
    desc: { fr: 'Logo large, nom XXL & filet fin', en: 'Wide logo, bold name & rule', es: 'Logo ancho, nombre XXL' },
  },
  {
    id: 'portrait_serif',
    labels: { fr: 'Portrait Serif', en: 'Portrait Serif', es: 'Retrato Serif' },
    desc: { fr: 'Typo Georgia, photo à droite & CTA', en: 'Georgia serif, right photo & CTA', es: 'Serif Georgia, foto y botón' },
  },
  {
    id: 'consultant',
    labels: { fr: 'Consultant', en: 'Consultant', es: 'Consultor' },
    desc: { fr: 'Avatar rond, barre top & icônes carrées', en: 'Round avatar, top bar & square icons', es: 'Avatar redondo e iconos cuadrados' },
  },
  {
    id: 'centered',
    labels: { fr: 'Centré', en: 'Centered', es: 'Centrado' },
    desc: { fr: 'Avatar rond centré, serif & note italique', en: 'Centered avatar, serif & italic note', es: 'Avatar centrado, serif y nota' },
  },
  {
    id: 'warm_card',
    labels: { fr: 'Grand Portrait', en: 'Large Portrait', es: 'Retrato Grande' },
    desc: { fr: 'Grande photo à gauche, mot & barre bas', en: 'Large left photo, greeting & footer bar', es: 'Foto grande, saludo y barra' },
  },
  {
    id: 'banner_studio',
    labels: { fr: 'Bandeau Studio', en: 'Studio Banner', es: 'Banner Estudio' },
    desc: { fr: 'Logo droite, bandeau 460px & grille', en: 'Right logo, 460px banner & grid', es: 'Logo derecha, banner 460px' },
  },
  {
    id: 'duo_split',
    labels: { fr: 'Duo Photo + Logo', en: 'Duo Photo + Logo', es: 'Dúo Foto + Logo' },
    desc: { fr: 'Avatar haut, logo & icônes bas droite', en: 'Top avatar, bottom-right logo & socials', es: 'Avatar arriba, logo abajo derecha' },
  },
];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHref(raw: string, allowTelOrMail = false): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (allowTelOrMail && /^(mailto:|tel:)/i.test(trimmed)) return trimmed;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(trimmed) && /\./.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return '';
}

function sanitizeImgSrc(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(trimmed)) return trimmed;
  return '';
}

function sanitizeHexColor(raw: string): string {
  return /^#[0-9a-f]{6}$/i.test(raw.trim()) ? raw.trim() : '#0E7A6E';
}

function readInitialData(businessName: string, address: string, city: string): SignatureFormData {
  let savedReviewLink = '';
  try {
    savedReviewLink = window.localStorage.getItem(REVIEW_LINK_KEY) || '';
  } catch {
    // ignore
  }
  const fallback: SignatureFormData = {
    fullName: 'Marc Laurent',
    jobTitle: 'Fondateur & Gérant',
    company: businessName || 'Mon Entreprise',
    phone: '+33 6 12 34 56 78',
    email: 'contact@monentreprise.fr',
    website: 'https://monentreprise.fr',
    address: [address, city].filter(Boolean).join(', '),
    tagline: '',
    logoOrPhotoUrl: '',
    companyLogoUrl: '',
    bannerImageUrl: '',
    accentColor: '#0E7A6E',
    reviewLink: savedReviewLink,
    reviewCtaLabel: 'Laisser un avis Google',
    bookingLink: '',
    bookingCtaLabel: 'Prendre rendez-vous',
    linkedinUrl: '',
    instagramUrl: '',
    xUrl: '',
    facebookUrl: '',
    template: 'review_focus',
  };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SignatureFormData>;
    return {
      ...fallback,
      ...parsed,
      reviewLink: parsed.reviewLink || savedReviewLink,
    };
  } catch {
    return fallback;
  }
}

function buildEmailSignatureHtml(data: SignatureFormData, darkBg = false): string {
  const accent = sanitizeHexColor(data.accentColor);
  const textMain = darkBg ? '#F8FAFC' : '#14213D';
  const textMuted = darkBg ? '#CBD5E1' : '#475569';
  const borderSubtle = darkBg ? '#334155' : '#E2E8F0';
  const cardBg = darkBg ? '#1E293B' : '#F8FAFC';

  const name = escapeHtml(data.fullName.trim() || 'Votre Nom');
  const role = escapeHtml(data.jobTitle.trim());
  const company = escapeHtml(data.company.trim());
  const phoneDisplay = escapeHtml(data.phone.trim());
  const phoneHref = data.phone.trim() ? `tel:${data.phone.replace(/[^\d+]/g, '')}` : '';
  const emailDisplay = escapeHtml(data.email.trim());
  const emailHref = data.email.trim() ? `mailto:${encodeURIComponent(data.email.trim())}` : '';
  const websiteHref = sanitizeHref(data.website);
  const websiteDisplay = escapeHtml(data.website.trim().replace(/^https?:\/\//i, '').replace(/\/$/, ''));
  const addressDisplay = escapeHtml(data.address.trim());
  const imgSrc = sanitizeImgSrc(data.logoOrPhotoUrl);
  const reviewHref = sanitizeHref(data.reviewLink);
  const reviewLabel = escapeHtml(data.reviewCtaLabel.trim() || 'Laisser un avis Google');
  const bookingHref = sanitizeHref(data.bookingLink);
  const bookingLabel = escapeHtml(data.bookingCtaLabel.trim() || 'Prendre rendez-vous');

  const socials: Array<{ label: string; short: string; href: string }> = [
    { label: 'LinkedIn', short: 'in', href: sanitizeHref(data.linkedinUrl) },
    { label: 'Instagram', short: 'IG', href: sanitizeHref(data.instagramUrl) },
    { label: 'X', short: 'X', href: sanitizeHref(data.xUrl) },
    { label: 'Facebook', short: 'f', href: sanitizeHref(data.facebookUrl) },
  ].filter((s) => Boolean(s.href));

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
    ? `<img src="${escapeHtml(imgSrc)}" alt="${company || name}" width="72" height="72" style="display:block;width:72px;height:72px;object-fit:cover;border-radius:10px;border:1px solid ${borderSubtle};" />`
    : '';

  const fontStack = `font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;`;

  if (data.template === 'editorial') {
    const editorialText = darkBg ? '#F1F5F9' : '#252B2D';
    const editorialMuted = darkBg ? '#CBD5E1' : '#64716F';
    const rawInitials = (data.company.trim() || data.fullName.trim() || 'LB')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');
    const initials = escapeHtml(rawInitials || 'LB');
    const editorialLogoHtml = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${company || name}" width="123" style="display:block;border:0;max-width:123px;max-height:54px;width:auto;height:auto;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:13px;color:${editorialMuted};" />`
      : `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="116" height="44" style="width:116px;height:44px;border:1.5px solid ${accent};border-radius:4px;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;letter-spacing:0.12em;color:${accent};text-align:center;">${initials}</td></tr></table>`;
    const editorialSocialBadges =
      socials.length > 0
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr>${socials
            .map(
              (s, idx) =>
                `<td valign="middle" style="${idx < socials.length - 1 ? 'padding-right:6px;' : ''}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" title="${s.label}" style="display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;border:1px solid ${accent};border-radius:4px;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:${accent};text-decoration:none;">${s.short}</a></td>`,
            )
            .join('')}</tr></table>`
        : '';

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="440" style="width:100%;max-width:440px;border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.4;color:${editorialText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;padding-bottom:19px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                <td valign="middle" style="border:0;vertical-align:middle;padding-right:22px;">${editorialLogoHtml}</td>
                <td valign="middle" style="border:0;vertical-align:middle;padding-left:22px;border-left:2px solid ${accent};">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    ${company ? `<tr><td valign="top" style="border:0;font-size:10px;line-height:16px;font-family:Arial,Helvetica,sans-serif;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;padding-bottom:3px;color:${accent};">${company}</td></tr>` : ''}
                    <tr><td valign="top" style="border:0;font-size:22px;line-height:27px;font-family:Arial,Helvetica,sans-serif;font-weight:700;padding-bottom:3px;color:${editorialText};">${name}</td></tr>
                    ${role ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:17px;font-family:Arial,Helvetica,sans-serif;color:${editorialMuted};">${role}</td></tr>` : ''}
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
                    ${emailDisplay && emailHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:2px;"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${editorialText};">${emailDisplay}</a></td></tr>` : ''}
                    ${phoneDisplay && phoneHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:2px;white-space:nowrap;"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${editorialText};">${phoneDisplay}</a></td></tr>` : ''}
                    ${websiteDisplay && websiteHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:${addressDisplay ? '2px' : '0'};"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a></td></tr>` : ''}
                    ${addressDisplay ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:16px;font-family:Arial,Helvetica,sans-serif;color:${editorialMuted};">${addressDisplay}</td></tr>` : ''}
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
    const rawInitials = (data.fullName.trim() || data.company.trim() || 'LB')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');
    const initials = escapeHtml(rawInitials || 'LB');
    const portraitHtml = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${name}" width="118" height="118" border="0" style="display:block;border:0;width:118px;height:118px;object-fit:cover;border-radius:4px;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:13px;color:${serifMuted};" />`
      : `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="118" height="118" bgcolor="${boxBg}" style="width:118px;height:118px;background-color:${boxBg};border:1px solid ${borderSubtle};border-radius:4px;font-family:Georgia,serif;font-size:32px;font-weight:400;letter-spacing:0.06em;color:${accent};text-align:center;">${initials}</td></tr></table>`;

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
                `<a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-family:Arial,Helvetica,sans-serif;font-size:10px;line-height:18px;font-weight:600;">${s.label}</a>`,
            )
            .join('&nbsp;&nbsp;&nbsp;')
        : '';

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="460" style="width:100%;max-width:460px;border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.4;color:${serifText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="top" style="border:0;padding-bottom:20px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
              <tr>
                <td valign="top" style="border:0;padding-right:24px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;width:100%;">
                    ${escapeHtml(data.tagline.trim()) || company ? `<tr><td valign="top" style="border:0;font-size:10px;line-height:16px;font-family:Arial,Helvetica,sans-serif;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;padding-bottom:6px;color:${accent};">${escapeHtml(data.tagline.trim()) || company}</td></tr>` : ''}
                    <tr><td valign="top" style="border:0;font-size:31px;line-height:35px;font-family:Georgia,serif;font-weight:400;padding-bottom:6px;color:${serifText};">${name}</td></tr>
                    ${role ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:8px;color:${serifMuted};">${role}</td></tr>` : ''}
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
                          ${emailDisplay && emailHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:2px;"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${serifText};">${emailDisplay}</a></td></tr>` : ''}
                          ${phoneDisplay && phoneHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:2px;white-space:nowrap;"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${serifText};">${phoneDisplay}</a></td></tr>` : ''}
                          ${websiteDisplay && websiteHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:${addressDisplay ? '2px' : '0'};"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a></td></tr>` : ''}
                          ${addressDisplay ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:16px;font-family:Arial,Helvetica,sans-serif;color:${serifMuted};">${addressDisplay}</td></tr>` : ''}
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
                <td valign="top" width="118" style="border:0;width:118px;vertical-align:top;">${portraitHtml}</td>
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
                        <a href="${escapeHtml(ctaHref)}" target="_blank" rel="noopener" style="display:block;padding:9px 18px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:14px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:3px;white-space:nowrap;">${ctaText}</a>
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
    const subHighlight = escapeHtml((data.tagline || '').trim()) || company;
    const rawInitials = (data.fullName.trim() || data.company.trim() || 'LB')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');
    const initials = escapeHtml(rawInitials || 'LB');
    const avatarCircle = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${name}" width="64" height="64" border="0" style="display:block;border:0;width:64px;height:64px;object-fit:cover;border-radius:32px;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:13px;color:${cMuted};" />`
      : `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="64" height="64" bgcolor="${accent}" style="width:64px;height:64px;background-color:${accent};border-radius:32px;font-family:Arial,Helvetica,sans-serif;font-size:20px;font-weight:700;color:#FFFFFF;text-align:center;">${initials}</td></tr></table>`;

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
                `<td valign="middle" style="${idx < socials.length - 1 ? 'padding-right:7px;' : ''}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" title="${s.label}" style="display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;background-color:${accent};border-radius:3px;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#FFFFFF;text-decoration:none;">${s.short}</a></td>`,
            )
            .join('')}</tr></table>`
        : '';

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="420" style="width:100%;max-width:420px;border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.4;color:${cText};">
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
                    <tr><td valign="top" style="border:0;font-size:26px;line-height:31px;font-family:Arial,Helvetica,sans-serif;font-weight:700;padding-bottom:3px;color:${cText};">${name}</td></tr>
                    ${role ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:17px;font-family:Arial,Helvetica,sans-serif;padding-bottom:3px;color:${cMuted};">${role}</td></tr>` : ''}
                    ${subHighlight ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:17px;font-family:Arial,Helvetica,sans-serif;font-weight:700;color:${accent};">${subHighlight}</td></tr>` : ''}
                  </table>
                </td>
                <td valign="middle" width="64" align="right" style="border:0;width:64px;vertical-align:middle;">${avatarCircle}</td>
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
                    ${emailDisplay && emailHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:2px;"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${cText};">${emailDisplay}</a></td></tr>` : ''}
                    ${websiteDisplay && websiteHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:18px;font-family:Arial,Helvetica,sans-serif;"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${cText};">${websiteDisplay}</a></td></tr>` : ''}
                  </table>
                </td>
                <td valign="top" style="border:0;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    ${phoneDisplay && phoneHref ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:${addressDisplay ? '2px' : '0'};white-space:nowrap;"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${cText};">${phoneDisplay}</a></td></tr>` : ''}
                    ${addressDisplay ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:16px;font-family:Arial,Helvetica,sans-serif;color:${cMuted};">${addressDisplay}</td></tr>` : ''}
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
                        <a href="${escapeHtml(cCtaHref)}" target="_blank" rel="noopener" style="display:block;padding:9px 18px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:14px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:3px;white-space:nowrap;">${cCtaText}</a>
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
    const subHighlight = escapeHtml((data.tagline || '').trim()) || company;
    const rawInitials = (data.fullName.trim() || data.company.trim() || 'LB')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');
    const initials = escapeHtml(rawInitials || 'LB');
    const avatarCentered = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${name}" width="76" height="76" border="0" style="display:block;margin:0 auto;border:0;width:76px;height:76px;object-fit:cover;border-radius:38px;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:13px;color:${ctMuted};" />`
      : `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;border-collapse:collapse;"><tr><td align="center" valign="middle" width="76" height="76" style="width:76px;height:76px;border:1.5px solid ${accent};border-radius:38px;font-family:Georgia,serif;font-size:24px;font-weight:400;color:${accent};text-align:center;">${initials}</td></tr></table>`;

    const roundOutlinedSocials =
      socials.length > 0
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;border-collapse:collapse;"><tr>${socials
            .map(
              (s, idx) =>
                `<td valign="middle" style="${idx < socials.length - 1 ? 'padding-right:8px;' : ''}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" title="${s.label}" style="display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;border:1px solid ${accent};border-radius:11px;font-family:Arial,Helvetica,sans-serif;font-size:9px;font-weight:700;color:${accent};text-decoration:none;">${s.short}</a></td>`,
            )
            .join('')}</tr></table>`
        : '';

    const closingNoteHtml = reviewHref
      ? `<a href="${escapeHtml(reviewHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">&#9733; ${reviewLabel}</a>`
      : bookingHref
        ? `<a href="${escapeHtml(bookingHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${bookingLabel}</a>`
        : `Au plaisir d&rsquo;&eacute;changer avec vous.`;

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="340" style="width:100%;max-width:340px;border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.4;color:${ctText};">
  <tr>
    <td valign="top" align="center" style="border:0;text-align:center;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" align="center" style="min-width:100%;width:100%;text-align:center;border-collapse:collapse;">
        <tr>
          <td valign="top" align="center" style="border:0;padding-bottom:10px;text-align:center;">${avatarCentered}</td>
        </tr>
        <tr>
          <td valign="top" align="center" style="border:0;font-size:26px;line-height:31px;font-family:Georgia,serif;font-weight:400;padding-bottom:4px;color:${ctText};text-align:center;">${name}</td>
        </tr>
        ${role ? `<tr><td valign="top" align="center" style="border:0;font-size:12px;line-height:17px;font-family:Arial,Helvetica,sans-serif;padding-bottom:4px;color:${ctMuted};text-align:center;">${role}</td></tr>` : ''}
        ${subHighlight ? `<tr><td valign="top" align="center" style="border:0;font-size:11px;line-height:17px;font-family:Arial,Helvetica,sans-serif;font-weight:700;padding-bottom:8px;color:${accent};text-align:center;">${subHighlight}</td></tr>` : ''}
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
              ${emailDisplay && emailHref ? `<tr><td valign="top" align="center" style="border:0;font-size:11px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:2px;text-align:center;"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${ctText};">${emailDisplay}</a></td></tr>` : ''}
              ${phoneDisplay && phoneHref ? `<tr><td valign="top" align="center" style="border:0;font-size:11px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:2px;white-space:nowrap;text-align:center;"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${ctText};">${phoneDisplay}</a></td></tr>` : ''}
              ${websiteDisplay && websiteHref ? `<tr><td valign="top" align="center" style="border:0;font-size:11px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:${addressDisplay ? '2px' : '0'};text-align:center;"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a></td></tr>` : ''}
              ${addressDisplay ? `<tr><td valign="top" align="center" style="border:0;font-size:11px;line-height:16px;font-family:Arial,Helvetica,sans-serif;color:${ctMuted};text-align:center;">${addressDisplay}</td></tr>` : ''}
            </table>
          </td>
        </tr>
        ${roundOutlinedSocials ? `<tr><td valign="middle" align="center" style="border:0;padding-bottom:10px;text-align:center;">${roundOutlinedSocials}</td></tr>` : ''}
        <tr>
          <td valign="top" align="center" style="border:0;font-size:12px;line-height:18px;font-family:Georgia,serif;font-style:italic;color:${ctMuted};text-align:center;">${closingNoteHtml}</td>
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
    const subHighlight = escapeHtml((data.tagline || '').trim()) || company;
    const rawInitials = (data.fullName.trim() || data.company.trim() || 'LB')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');
    const initials = escapeHtml(rawInitials || 'LB');
    const largePortraitHtml = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${name}" width="132" height="132" border="0" style="display:block;border:0;width:132px;height:132px;object-fit:cover;border-radius:8px;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:13px;color:${wcMuted};" />`
      : `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="132" height="132" bgcolor="${boxBg}" style="width:132px;height:132px;background-color:${boxBg};border:1px solid ${borderSubtle};border-radius:8px;font-family:Georgia,serif;font-size:36px;font-weight:400;letter-spacing:0.05em;color:${accent};text-align:center;">${initials}</td></tr></table>`;

    const roundFilledSocials =
      socials.length > 0
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr>${socials
            .map(
              (s, idx) =>
                `<td valign="middle" style="${idx < socials.length - 1 ? 'padding-right:8px;' : ''}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" title="${s.label}" style="display:inline-block;width:24px;height:24px;line-height:24px;text-align:center;background-color:${accent};border-radius:12px;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#FFFFFF;text-decoration:none;">${s.short}</a></td>`,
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

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="480" style="width:100%;max-width:480px;border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.4;color:${wcText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;padding-bottom:14px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                <td valign="middle" width="132" style="border:0;width:132px;vertical-align:middle;padding-right:24px;">${largePortraitHtml}</td>
                <td valign="middle" style="border:0;vertical-align:middle;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    <tr><td valign="top" style="border:0;font-size:12px;line-height:18px;font-family:Georgia,serif;font-style:italic;padding-bottom:6px;color:${wcMuted};">Au plaisir de vous rencontrer.</td></tr>
                    <tr><td valign="top" style="border:0;font-size:26px;line-height:31px;font-family:Arial,Helvetica,sans-serif;font-weight:700;padding-bottom:4px;color:${wcText};">${name}</td></tr>
                    ${role ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:17px;font-family:Arial,Helvetica,sans-serif;padding-bottom:4px;color:${wcMuted};">${role}</td></tr>` : ''}
                    ${subHighlight ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:17px;font-family:Arial,Helvetica,sans-serif;font-weight:700;padding-bottom:8px;color:${accent};">${subHighlight}</td></tr>` : ''}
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
            ? `<tr>
          <td valign="middle" style="border:0;font-size:11px;line-height:18px;font-family:Arial,Helvetica,sans-serif;color:${wcText};">${footerContacts.join('&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;')}</td>
        </tr>`
            : ''
        }
        ${addressDisplay ? `<tr><td valign="top" style="border:0;padding-top:3px;font-size:11px;line-height:16px;font-family:Arial,Helvetica,sans-serif;color:${wcMuted};">${addressDisplay}</td></tr>` : ''}
        ${buttonsHtml ? `<tr><td valign="top" style="border:0;padding-top:2px;">${buttonsHtml}</td></tr>` : ''}
      </table>
    </td>
  </tr>
</table>`;
  }

  if (data.template === 'banner_studio') {
    const bsText = darkBg ? '#F1F5F9' : '#252B2D';
    const bsMuted = darkBg ? '#CBD5E1' : '#64716F';
    const bannerSrc = sanitizeImgSrc(data.bannerImageUrl || '');
    const bannerBg = darkBg ? '#1E293B' : '#F8F4F1';
    const rawInitials = (data.company.trim() || data.fullName.trim() || 'LB')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');
    const initials = escapeHtml(rawInitials || 'LB');
    const studioLogoHtml = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${company || name}" width="92" style="display:block;border:0;max-width:96px;max-height:36px;width:auto;height:auto;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:13px;color:${bsMuted};" />`
      : `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="76" height="30" style="width:76px;height:30px;border:1.5px solid ${accent};border-radius:3px;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.1em;color:${accent};text-align:center;">${initials}</td></tr></table>`;

    const bsSquareSocials =
      socials.length > 0
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr>${socials
            .map(
              (s, idx) =>
                `<td valign="middle" style="${idx < socials.length - 1 ? 'padding-right:7px;' : ''}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" title="${s.label}" style="display:inline-block;width:24px;height:24px;line-height:24px;text-align:center;background-color:${accent};border-radius:3px;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#FFFFFF;text-decoration:none;">${s.short}</a></td>`,
            )
            .join('')}</tr></table>`
        : '';

    const bannerTargetHref = reviewHref || bookingHref || websiteHref;
    const bannerLabel = reviewHref
      ? `&#9733; ${reviewLabel}`
      : bookingHref
        ? bookingLabel
        : escapeHtml((data.tagline || '').trim()) || company || 'Votre message promotionnel';

    const bannerRowHtml = bannerSrc
      ? `${
          bannerTargetHref
            ? `<a href="${escapeHtml(bannerTargetHref)}" target="_blank" rel="noopener" style="text-decoration:none;display:block;"><img src="${escapeHtml(bannerSrc)}" alt="${company || name}" width="460" height="64" border="0" style="display:block;border:0;width:100%;max-width:460px;height:64px;object-fit:cover;border-radius:4px;" /></a>`
            : `<img src="${escapeHtml(bannerSrc)}" alt="${company || name}" width="460" height="64" border="0" style="display:block;border:0;width:100%;max-width:460px;height:64px;object-fit:cover;border-radius:4px;" />`
        }`
      : `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;"><tr><td valign="middle" align="center" height="60" bgcolor="${bannerBg}" style="height:60px;background-color:${bannerBg};border-left:4px solid ${accent};border-top:1px solid ${borderSubtle};border-right:1px solid ${borderSubtle};border-bottom:1px solid ${borderSubtle};border-radius:4px;padding:0 18px;text-align:left;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;border-collapse:collapse;"><tr><td valign="middle" style="font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;color:${bsText};">${escapeHtml((data.tagline || '').trim()) || (reviewHref ? 'Satisfait de notre accompagnement ?' : company || 'Votre signature professionnelle')}</td>${
          bannerTargetHref
            ? `<td valign="middle" align="right" style="white-space:nowrap;padding-left:12px;"><a href="${escapeHtml(bannerTargetHref)}" target="_blank" rel="noopener" style="display:inline-block;background-color:${accent};color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;text-decoration:none;padding:6px 12px;border-radius:3px;">${bannerLabel}</a></td>`
            : ''
        }</tr></table></td></tr></table>`;

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="460" style="width:100%;max-width:460px;border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.4;color:${bsText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;padding-bottom:12px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
              <tr>
                <td valign="middle" style="border:0;vertical-align:middle;padding-right:24px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    <tr><td valign="top" style="border:0;font-size:29px;line-height:33px;font-family:Arial,Helvetica,sans-serif;font-weight:700;padding-bottom:3px;color:${bsText};">${name}</td></tr>
                    ${role ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:17px;font-family:Arial,Helvetica,sans-serif;color:${bsMuted};">${role}</td></tr>` : ''}
                  </table>
                </td>
                <td valign="middle" align="right" style="border:0;vertical-align:middle;">${studioLogoHtml}</td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;padding-bottom:13px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
              <tr>
                <td valign="middle" style="border:0;font-size:11px;line-height:18px;font-family:Arial,Helvetica,sans-serif;font-weight:700;color:${accent};padding-right:20px;">${company || escapeHtml((data.tagline || '').trim())}</td>
                ${bsSquareSocials ? `<td valign="middle" align="right" style="border:0;vertical-align:middle;">${bsSquareSocials}</td>` : ''}
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td valign="top" style="border:0;padding-bottom:13px;">${bannerRowHtml}</td>
        </tr>
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                <td valign="top" style="border:0;padding-right:26px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    ${emailDisplay && emailHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:2px;"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${bsText};">${emailDisplay}</a></td></tr>` : ''}
                    ${phoneDisplay && phoneHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;font-family:Arial,Helvetica,sans-serif;white-space:nowrap;"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${bsText};">${phoneDisplay}</a></td></tr>` : ''}
                  </table>
                </td>
                <td valign="top" style="border:0;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    ${websiteDisplay && websiteHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:${addressDisplay ? '2px' : '0'};"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a></td></tr>` : ''}
                    ${addressDisplay ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:16px;font-family:Arial,Helvetica,sans-serif;color:${bsMuted};">${addressDisplay}</td></tr>` : ''}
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
    const secondaryLogoSrc = sanitizeImgSrc(data.companyLogoUrl || '');
    const rawInitials = (data.fullName.trim() || data.company.trim() || 'LB')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');
    const initials = escapeHtml(rawInitials || 'LB');
    const duoAvatarHtml = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="${name}" width="68" height="68" border="0" style="display:block;border:0;width:68px;height:68px;object-fit:cover;border-radius:34px;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:13px;color:${dsMuted};" />`
      : `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" valign="middle" width="68" height="68" bgcolor="${accent}" style="width:68px;height:68px;background-color:${accent};border-radius:34px;font-family:Arial,Helvetica,sans-serif;font-size:21px;font-weight:700;color:#FFFFFF;text-align:center;">${initials}</td></tr></table>`;

    const companyMarkHtml = secondaryLogoSrc
      ? `<img src="${escapeHtml(secondaryLogoSrc)}" alt="${company || name}" width="95" style="display:block;border:0;max-width:110px;max-height:36px;width:auto;height:auto;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:13px;color:${dsMuted};" />`
      : company
        ? `<span style="display:inline-block;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${accent};border-bottom:2px solid ${accent};padding-bottom:2px;">${company}</span>`
        : '';

    const duoRoundSocials =
      socials.length > 0
        ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr>${socials
            .map(
              (s, idx) =>
                `<td valign="middle" style="${idx < socials.length - 1 ? 'padding-right:8px;' : ''}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noopener" title="${s.label}" style="display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;background-color:${accent};border-radius:11px;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#FFFFFF;text-decoration:none;">${s.short}</a></td>`,
            )
            .join('')}</tr></table>`
        : '';

    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="440" style="width:100%;max-width:440px;border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.4;color:${dsText};">
  <tr>
    <td valign="top" style="border:0;padding:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;width:100%;">
        <tr>
          <td valign="middle" style="border:0;vertical-align:middle;padding-bottom:15px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                <td valign="middle" width="68" style="border:0;width:68px;vertical-align:middle;padding-right:18px;">${duoAvatarHtml}</td>
                <td valign="middle" style="border:0;vertical-align:middle;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    <tr><td valign="top" style="border:0;font-size:23px;line-height:28px;font-family:Arial,Helvetica,sans-serif;font-weight:700;padding-bottom:3px;color:${dsText};">${name}</td></tr>
                    ${role ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:17px;font-family:Arial,Helvetica,sans-serif;padding-bottom:3px;color:${dsMuted};">${role}</td></tr>` : ''}
                    ${company ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:17px;font-family:Arial,Helvetica,sans-serif;font-weight:700;color:${accent};">${company}</td></tr>` : ''}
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
                    ${emailDisplay && emailHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:2px;"><a href="${escapeHtml(emailHref)}" style="text-decoration:none;color:${dsText};">${emailDisplay}</a></td></tr>` : ''}
                    ${phoneDisplay && phoneHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:2px;white-space:nowrap;"><a href="${escapeHtml(phoneHref)}" style="text-decoration:none;color:${dsText};">${phoneDisplay}</a></td></tr>` : ''}
                    ${websiteDisplay && websiteHref ? `<tr><td valign="top" style="border:0;font-size:12px;line-height:18px;font-family:Arial,Helvetica,sans-serif;padding-bottom:${addressDisplay ? '2px' : '0'};"><a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" style="text-decoration:none;color:${accent};font-weight:600;">${websiteDisplay}</a></td></tr>` : ''}
                    ${addressDisplay ? `<tr><td valign="top" style="border:0;font-size:11px;line-height:16px;font-family:Arial,Helvetica,sans-serif;color:${dsMuted};">${addressDisplay}</td></tr>` : ''}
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
                : bookingHref
                  ? `<a href="${escapeHtml(bookingHref)}" target="_blank" rel="noopener" style="display:inline-block;background-color:${accent};color:#FFFFFF;font-size:12px;font-weight:700;text-decoration:none;padding:7px 14px;border-radius:6px;">${bookingLabel}</a>`
                  : ''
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

function buildPlainTextSignature(data: SignatureFormData): string {
  const lines = [
    data.fullName.trim(),
    [data.jobTitle.trim(), data.company.trim()].filter(Boolean).join(' — '),
    [data.phone.trim(), data.email.trim()].filter(Boolean).join(' | '),
    data.website.trim(),
    data.address.trim(),
    data.reviewLink.trim() ? `Avis Google : ${data.reviewLink.trim()}` : '',
    data.bookingLink.trim() ? `${data.bookingCtaLabel || 'RDV'} : ${data.bookingLink.trim()}` : '',
  ].filter(Boolean);
  return lines.join('\n');
}

function parseRawSignature(raw: string): Partial<SignatureFormData> {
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

export function EmailSignatureStudioView({
  lang,
  businessName,
  address,
  city,
  onAction,
}: EmailSignatureStudioViewProps) {
  const isFr = lang === 'fr';
  const isEs = lang === 'es';
  const tr = (fr: string, en: string, es: string) => (isFr ? fr : isEs ? es : en);

  const [data, setData] = useState<SignatureFormData>(() =>
    typeof window === 'undefined'
      ? {
          fullName: 'Marc Laurent',
          jobTitle: 'Fondateur & Gérant',
          company: businessName,
          phone: '',
          email: '',
          website: '',
          address: [address, city].filter(Boolean).join(', '),
          tagline: '',
          logoOrPhotoUrl: '',
          companyLogoUrl: '',
          bannerImageUrl: '',
          accentColor: '#0E7A6E',
          reviewLink: '',
          reviewCtaLabel: 'Laisser un avis Google',
          bookingLink: '',
          bookingCtaLabel: 'Prendre rendez-vous',
          linkedinUrl: '',
          instagramUrl: '',
          xUrl: '',
          facebookUrl: '',
          template: 'review_focus',
        }
      : readInitialData(businessName, address, city),
  );

  const [previewMode, setPreviewMode] = useState<PreviewMode>('light');
  const [guideClient, setGuideClient] = useState<GuideClient>('gmail');
  const [importOpen, setImportOpen] = useState(false);
  const [rawImport, setRawImport] = useState('');
  const [copiedRich, setCopiedRich] = useState(false);
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      if (data.reviewLink.trim()) {
        window.localStorage.setItem(REVIEW_LINK_KEY, data.reviewLink.trim());
      }
    } catch {
      // ignore storage quota errors
    }
  }, [data]);

  const exportHtml = useMemo(() => buildEmailSignatureHtml(data, false), [data]);
  const previewInnerHtml = useMemo(
    () => buildEmailSignatureHtml(data, previewMode === 'dark'),
    [data, previewMode],
  );

  const previewSrcDoc = useMemo(() => {
    const bg = previewMode === 'dark' ? '#0F172A' : '#FFFFFF';
    const text = previewMode === 'dark' ? '#94A3B8' : '#64748B';
    const rule = previewMode === 'dark' ? '#1E293B' : '#E2E8F0';
    return `<!doctype html><html><head><meta charset="utf-8"/></head><body style="margin:0;padding:20px;background:${bg};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
      <div style="font-size:12px;color:${text};margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid ${rule};">
        ${escapeHtml(tr('Merci pour votre confiance, nous restons à votre disposition.', 'Thank you for your trust, we remain at your service.', 'Gracias por su confianza, quedamos a su disposición.'))}
      </div>
      ${previewInnerHtml}
    </body></html>`;
  }, [previewInnerHtml, previewMode, isFr, isEs]);

  const updateField = <K extends keyof SignatureFormData>(key: K, value: SignatureFormData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const handleCopyRich = async () => {
    const plain = buildPlainTextSignature(data);
    try {
      if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
        const htmlBlob = new Blob([exportHtml], { type: 'text/html' });
        const textBlob = new Blob([plain], { type: 'text/plain' });
        await navigator.clipboard.write([
          new ClipboardItem({ 'text/html': htmlBlob, 'text/plain': textBlob }),
        ]);
      } else {
        await navigator.clipboard.writeText(exportHtml);
      }
    } catch {
      await navigator.clipboard?.writeText(exportHtml).catch(() => {});
    }
    setCopiedRich(true);
    onAction?.(tr('Signature e-mail copiée (Gmail / Outlook / Apple Mail)', 'Email signature copied', 'Firma de correo copiada'), 'Plateforme');
    window.setTimeout(() => setCopiedRich(false), 2200);
  };

  const handleCopyHtml = async () => {
    await navigator.clipboard?.writeText(exportHtml).catch(() => {});
    setCopiedHtml(true);
    window.setTimeout(() => setCopiedHtml(false), 1800);
  };

  const handleDownloadHtml = () => {
    const doc = `<!doctype html><html><head><meta charset="utf-8"/><title>${escapeHtml(data.company)} - Signature</title></head><body>${exportHtml}</body></html>`;
    const blob = new Blob([doc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `signature-${(data.fullName || 'localboost').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!/^image\/(png|jpeg|jpg|webp|gif)$/i.test(file.type)) {
      setUploadError(tr('Format non supporté (PNG, JPG, WebP ou GIF).', 'Unsupported format.', 'Formato no compatible.'));
      return;
    }
    if (file.size > 300 * 1024) {
      setUploadError(tr('Image trop lourde (max 300 Ko recommandé pour les e-mails).', 'Image too large (max 300 KB recommended).', 'Imagen demasiado grande (máx. 300 KB).'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('logoOrPhotoUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!/^image\/(png|jpeg|jpg|webp|gif)$/i.test(file.type)) {
      setUploadError(tr('Format non supporté (PNG, JPG, WebP ou GIF).', 'Unsupported format.', 'Formato no compatible.'));
      return;
    }
    if (file.size > 300 * 1024) {
      setUploadError(tr('Bannière trop lourde (max 300 Ko recommandé pour les e-mails).', 'Banner too large (max 300 KB recommended).', 'Banner demasiado grande (máx. 300 KB).'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('bannerImageUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCompanyLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!/^image\/(png|jpeg|jpg|webp|gif)$/i.test(file.type)) {
      setUploadError(tr('Format non supporté (PNG, JPG, WebP ou GIF).', 'Unsupported format.', 'Formato no compatible.'));
      return;
    }
    if (file.size > 300 * 1024) {
      setUploadError(tr('Logo trop lourd (max 300 Ko recommandé pour les e-mails).', 'Logo too large (max 300 KB recommended).', 'Logo demasiado grande (máx. 300 KB).'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('companyLogoUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApplyImport = () => {
    if (!rawImport.trim()) return;
    const patch = parseRawSignature(rawImport);
    setData((prev) => ({ ...prev, ...patch }));
    setImportOpen(false);
    setRawImport('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800 dark:border-teal-800/70 dark:bg-teal-950/50 dark:text-teal-300">
            <Mail className="h-3.5 w-3.5" />
            <span>{tr('100 % gratuit · Compatible Gmail, Outlook & Apple Mail', '100% Free · Gmail, Outlook & Apple Mail', '100% Gratis · Gmail, Outlook y Apple Mail')}</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {tr('Studio Signatures E-mail', 'Email Signature Studio', 'Estudio de Firmas de Correo')}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            {tr(
              'Transformez chaque e-mail envoyé en levier d’avis Google Maps : choisissez un modèle, prévisualisez en mode clair/sombre/mobile et copiez la signature en un clic.',
              'Turn every email sent into a Google review opportunity: pick a template, preview light/dark/mobile, and copy in one click.',
              'Convierte cada correo enviado en una oportunidad de reseña Google: elige un modelo y copia en un clic.',
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setImportOpen((v) => !v)}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <Wand2 className="h-4 w-4 text-teal-600" />
          <span>{tr('Importer une ancienne signature', 'Import existing signature', 'Importar firma existente')}</span>
        </button>
      </div>

      {/* Quick Text Import Panel */}
      {importOpen && (
        <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-4 dark:border-teal-800 dark:bg-teal-950/30 space-y-3">
          <p className="text-xs font-semibold text-teal-900 dark:text-teal-200">
            {tr(
              'Collez le texte d’une signature existante pour pré-remplir nom, poste, téléphone, e-mail et site web :',
              'Paste an existing signature text to auto-fill your details:',
              'Pega una firma existente para rellenar tus datos:',
            )}
          </p>
          <textarea
            rows={4}
            value={rawImport}
            onChange={(e) => setRawImport(e.target.value)}
            placeholder={'Marc Laurent\nDirecteur | Dupont Plomberie\n+33 6 12 34 56 78\nmarc@dupont-plomberie.fr\nhttps://dupont-plomberie.fr'}
            className="w-full rounded-xl border border-teal-200 bg-white p-3 text-sm text-slate-900 dark:border-teal-800 dark:bg-slate-900 dark:text-white"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setImportOpen(false)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {tr('Annuler', 'Cancel', 'Cancelar')}
            </button>
            <button
              type="button"
              onClick={handleApplyImport}
              className="rounded-lg bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
            >
              {tr('Extraire automatiquement', 'Extract details', 'Extraer datos')}
            </button>
          </div>
        </div>
      )}

      {/* Template Picker */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
        {TEMPLATE_OPTIONS.map((tpl) => {
          const active = data.template === tpl.id;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => updateField('template', tpl.id)}
              className={`rounded-xl border p-3 text-left transition ${
                active
                  ? 'border-teal-600 bg-teal-50 shadow-sm dark:border-teal-400 dark:bg-teal-950/50'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {tpl.labels[lang]}
                </span>
                {active && <Check className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400 shrink-0" />}
              </div>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{tpl.desc[lang]}</p>
            </button>
          );
        })}
      </div>

      {/* Main Split: Form + Live Sandboxed Preview */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        {/* Form */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 xl:col-span-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            {tr('Vos informations & boutons', 'Your details & buttons', 'Tus datos y botones')}
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {tr('Nom complet', 'Full name', 'Nombre')}
              </label>
              <input
                type="text"
                value={data.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {tr('Poste / fonction', 'Job title', 'Cargo')}
              </label>
              <input
                type="text"
                value={data.jobTitle}
                onChange={(e) => updateField('jobTitle', e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {tr('Entreprise', 'Company', 'Empresa')}
              </label>
              <input
                type="text"
                value={data.company}
                onChange={(e) => updateField('company', e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {tr('Téléphone', 'Phone', 'Teléfono')}
              </label>
              <input
                type="tel"
                value={data.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">E-mail</label>
              <input
                type="email"
                value={data.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {tr('Site web', 'Website', 'Sitio web')}
              </label>
              <input
                type="url"
                value={data.website}
                onChange={(e) => updateField('website', e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              {tr('Adresse', 'Address', 'Dirección')}
            </label>
            <input
              type="text"
              value={data.address}
              onChange={(e) => updateField('address', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              {tr('Accroche / statut (optionnel — remplace le titre au-dessus du nom)', 'Tagline / status (optional — shown above name)', 'Eslogan / estado (opcional)')}
            </label>
            <input
              type="text"
              value={data.tagline}
              onChange={(e) => updateField('tagline', e.target.value)}
              placeholder={tr('Ex. Disponible pour de nouveaux projets', 'e.g. Available for new projects', 'Ej. Disponible para nuevos proyectos')}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          {/* Photo / Logo */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              {tr('Photo ou logo (URL HTTPS recommandée pour Gmail)', 'Photo or logo (HTTPS URL recommended)', 'Foto o logo')}
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={data.logoOrPhotoUrl}
                onChange={(e) => updateField('logoOrPhotoUrl', e.target.value)}
                placeholder="https://votresite.com/logo.png"
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <label className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <Upload className="h-3.5 w-3.5" />
                <span>{tr('Importer', 'Upload', 'Subir')}</span>
                <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
            {uploadError && <p className="text-[11px] text-rose-600 dark:text-rose-400">{uploadError}</p>}
          </div>

          {/* Optional Company Logo (for Duo Photo + Logo) */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              {tr('Second logo entreprise (optionnel — modèle Duo Photo + Logo)', 'Secondary company logo (optional — Duo Photo + Logo)', 'Logo secundario empresa (opcional)')}
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={data.companyLogoUrl || ''}
                onChange={(e) => updateField('companyLogoUrl', e.target.value)}
                placeholder="https://votresite.com/logo-horizontal.png"
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <label className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <Upload className="h-3.5 w-3.5" />
                <span>{tr('Importer', 'Upload', 'Subir')}</span>
                <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={handleCompanyLogoUpload} className="hidden" />
              </label>
            </div>
          </div>

          {/* Optional Banner (for Bandeau Studio) */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              {tr('Bannière 460×64 (optionnelle — modèle Bandeau Studio)', 'Banner image 460×64 (optional — Studio Banner)', 'Imagen banner 460×64 (opcional)')}
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={data.bannerImageUrl || ''}
                onChange={(e) => updateField('bannerImageUrl', e.target.value)}
                placeholder="https://votresite.com/banniere.jpg"
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <label className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <Upload className="h-3.5 w-3.5" />
                <span>{tr('Importer', 'Upload', 'Subir')}</span>
                <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={handleBannerUpload} className="hidden" />
              </label>
            </div>
          </div>

          {/* Color Palette */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">
              {tr('Couleur principale', 'Brand color', 'Color de marca')}
            </label>
            <div className="flex flex-wrap items-center gap-1.5">
              {ACCENT_PRESETS.map((preset) => (
                <button
                  key={preset.color}
                  type="button"
                  onClick={() => updateField('accentColor', preset.color)}
                  className={`rounded-lg border px-2 py-1 text-[11px] font-medium transition ${
                    data.accentColor.toLowerCase() === preset.color.toLowerCase()
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                      : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
              <input
                type="color"
                value={sanitizeHexColor(data.accentColor)}
                onChange={(e) => updateField('accentColor', e.target.value)}
                aria-label="Couleur personnalisée"
                className="h-7 w-9 cursor-pointer rounded border border-slate-200 bg-white dark:border-slate-700"
              />
            </div>
          </div>

          {/* Google Review & Booking CTAs */}
          <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 dark:border-emerald-900/70 dark:bg-emerald-950/20">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 dark:text-emerald-200">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
              <span>{tr('Levier SEO local : Avis Google & RDV', 'Local SEO Boost: Google Review & Booking', 'Botones Avisos Google y Citas')}</span>
            </div>
            <input
              type="url"
              value={data.reviewLink}
              onChange={(e) => updateField('reviewLink', e.target.value)}
              placeholder="https://g.page/r/VOTRE-LIEN/review"
              className="w-full rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs text-slate-900 dark:border-emerald-800 dark:bg-slate-900 dark:text-white"
            />
            <input
              type="text"
              value={data.reviewCtaLabel}
              onChange={(e) => updateField('reviewCtaLabel', e.target.value)}
              placeholder={tr('Texte du bouton avis', 'Review button text', 'Texto del botón')}
              className="w-full rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs text-slate-900 dark:border-emerald-800 dark:bg-slate-900 dark:text-white"
            />
            <input
              type="url"
              value={data.bookingLink}
              onChange={(e) => updateField('bookingLink', e.target.value)}
              placeholder={tr('Lien devis / prise de rendez-vous (optionnel)', 'Booking / quote link (optional)', 'Enlace de cita / presupuesto')}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          {/* Socials */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <input
              type="url"
              value={data.linkedinUrl}
              onChange={(e) => updateField('linkedinUrl', e.target.value)}
              placeholder="LinkedIn URL"
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <input
              type="url"
              value={data.instagramUrl}
              onChange={(e) => updateField('instagramUrl', e.target.value)}
              placeholder="Instagram URL"
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <input
              type="url"
              value={data.xUrl}
              onChange={(e) => updateField('xUrl', e.target.value)}
              placeholder="X (Twitter) URL"
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <input
              type="url"
              value={data.facebookUrl}
              onChange={(e) => updateField('facebookUrl', e.target.value)}
              placeholder="Facebook URL"
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        {/* Live Preview + Export + Install Guide */}
        <div className="space-y-4 xl:col-span-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-teal-600" />
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  {tr('Aperçu réel', 'Live email preview', 'Vista previa real')}
                </h2>
              </div>

              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs dark:border-slate-700 dark:bg-slate-800">
                {[
                  { id: 'light' as const, label: tr('Clair', 'Light', 'Claro'), icon: Sun },
                  { id: 'dark' as const, label: tr('Sombre', 'Dark', 'Oscuro'), icon: Moon },
                  { id: 'mobile' as const, label: 'Mobile', icon: Smartphone },
                ].map((m) => {
                  const Icon = m.icon;
                  const active = previewMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPreviewMode(m.id)}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <Icon className="h-3 w-3" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-center rounded-xl border border-slate-200 bg-slate-100 p-3 dark:border-slate-700 dark:bg-slate-950">
              <iframe
                title="Aperçu signature e-mail"
                sandbox=""
                srcDoc={previewSrcDoc}
                className={`h-[260px] rounded-lg border border-slate-200 bg-white transition-all dark:border-slate-800 ${
                  previewMode === 'mobile' ? 'w-[360px] max-w-full' : 'w-full'
                }`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void handleCopyRich()}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
              >
                {copiedRich ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>
                  {copiedRich
                    ? tr('Signature copiée — collez-la !', 'Copied — paste now!', '¡Copiada!')
                    : tr('Copier pour Gmail / Outlook / Apple Mail', 'Copy for Gmail / Outlook / Apple Mail', 'Copiar para Gmail / Outlook / Apple Mail')}
                </span>
              </button>
              <button
                type="button"
                onClick={() => void handleCopyHtml()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {copiedHtml ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Code2 className="h-3.5 w-3.5" />}
                <span>{copiedHtml ? tr('HTML copié', 'HTML copied', 'HTML copiado') : tr('Copier le HTML', 'Copy HTML', 'Copiar HTML')}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadHtml}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Download className="h-3.5 w-3.5" />
                <span>.HTML</span>
              </button>
            </div>
          </div>

          {/* 3-line install guide */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {tr('Installer votre signature en 30 secondes', 'Install in 30 seconds', 'Instalar en 30 segundos')}
              </h3>
              <div className="flex gap-1.5">
                {(['gmail', 'outlook', 'apple'] as GuideClient[]).map((cl) => (
                  <button
                    key={cl}
                    type="button"
                    onClick={() => setGuideClient(cl)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                      guideClient === cl
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                        : 'border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {cl === 'gmail' ? 'Gmail' : cl === 'outlook' ? 'Outlook' : 'Apple Mail'}
                  </button>
                ))}
              </div>
            </div>

            {guideClient === 'gmail' && (
              <ol className="list-decimal space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-400">
                <li>{tr('Cliquez sur « Copier pour Gmail / Outlook / Apple Mail ».', 'Click "Copy for Gmail / Outlook / Apple Mail".', 'Pulsa Copiar.')}</li>
                <li>{tr('Dans Gmail → Paramètres → Voir tous les paramètres → Général → Signature → Créer.', 'In Gmail → Settings → See all settings → Signature → Create new.', 'En Gmail → Configuración → Firma.')}</li>
                <li>{tr('Collez (Ctrl+V / Cmd+V), choisissez-la par défaut et enregistrez en bas de page.', 'Paste (Ctrl+V / Cmd+V), set as default, and Save Changes.', 'Pega y guarda los cambios.')}</li>
              </ol>
            )}
            {guideClient === 'outlook' && (
              <ol className="list-decimal space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-400">
                <li>{tr('Cliquez sur « Copier pour Gmail / Outlook / Apple Mail ».', 'Click "Copy for Gmail / Outlook / Apple Mail".', 'Pulsa Copiar.')}</li>
                <li>{tr('Dans Outlook → Paramètres → Courrier → Composer et répondre → Signature électronique.', 'In Outlook → Settings → Mail → Compose and reply → Email signature.', 'En Outlook → Configuración → Correo → Firma.')}</li>
                <li>{tr('Collez la signature, sélectionnez-la pour les nouveaux messages et cliquez sur Enregistrer.', 'Paste the signature, select it for new emails, and Save.', 'Pega y guarda.')}</li>
              </ol>
            )}
            {guideClient === 'apple' && (
              <ol className="list-decimal space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-400">
                <li>{tr('Cliquez sur « Copier pour Gmail / Outlook / Apple Mail ».', 'Click "Copy for Gmail / Outlook / Apple Mail".', 'Pulsa Copiar.')}</li>
                <li>{tr('Sur Mac : Mail → Réglages → Signatures → + puis décochez « Toujours utiliser la police par défaut ».', 'On Mac: Mail → Settings → Signatures → + and uncheck "Always match my default message font".', 'En Mac: Mail → Ajustes → Firmas.')}</li>
                <li>{tr('Collez la signature (Cmd+V) et fermez la fenêtre (sur iPhone : Réglages → Mail → Signature).', 'Paste (Cmd+V) and close (on iPhone: Settings → Mail → Signature).', 'Pega y cierra.')}</li>
              </ol>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
