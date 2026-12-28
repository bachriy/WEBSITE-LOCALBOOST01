import type { MockupTemplateConfig } from '../types';

export const CUSTOM_MOCKUPS_STORAGE_KEY = 'lb_logo_studio_custom_mockups_v1';

/**
 * 16 built-in dynamic brand mockup categories — every mockup reacts instantly
 * to brand name, slogan, domain, selected logo, typography, and 60/30/10 colors.
 */
export const BUILT_IN_MOCKUPS: MockupTemplateConfig[] = [
  {
    id: 'mk-business-cards',
    name: 'Executive Business Cards',
    category: 'business-cards',
    description: 'Front and back matte cards with subtle elevation and contact details.',
    previewAspect: '4/3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
  {
    id: 'mk-letterheads',
    name: 'A4 Corporate Letterhead',
    category: 'letterheads',
    description: 'Formal document sheet with brand header stripe, watermark, and footer.',
    previewAspect: '4/3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
  {
    id: 'mk-office-signage',
    name: 'Office Reception Plaque',
    category: 'office-signage',
    description: 'Architectural brushed wall sign with metallic standoffs and soft shadow.',
    previewAspect: '4/3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
  {
    id: 'mk-storefront-signage',
    name: 'Storefront Fascia Sign',
    category: 'storefront-signage',
    description: 'Illuminated retail awning fascia and glass window decal.',
    previewAspect: '4/3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
  {
    id: 'mk-product-packaging',
    name: '3D Retail Packaging Box',
    category: 'product-packaging',
    description: 'Isometric carton box with side accent flap and centered brand seal.',
    previewAspect: '4/3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
  {
    id: 'mk-shopping-bags',
    name: 'Boutique Carrier Bag',
    category: 'shopping-bags',
    description: 'Matte paper shopping bag with twisted handles and corner accent.',
    previewAspect: '4/3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
  {
    id: 'mk-t-shirts',
    name: 'T-Shirt & Uniform Kit',
    category: 't-shirts',
    description: 'Apparel mockups showing front chest mark and full-back emblem.',
    previewAspect: '4/3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
  {
    id: 'mk-coffee-cups',
    name: 'Coffee Cup & Ceramic Mug',
    category: 'coffee-cups',
    description: 'Insulated takeaway cup with sleeve paired with a studio ceramic mug.',
    previewAspect: '4/3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
  {
    id: 'mk-website-homepage',
    name: 'Website Homepage UI',
    category: 'website-homepage',
    description: 'Desktop browser frame displaying live navigation, hero, and 60/30/10 theme.',
    previewAspect: '4/3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
  {
    id: 'mk-social-profiles',
    name: 'Social Media Profile Header',
    category: 'social-profiles',
    description: 'Platform profile cover, circular avatar mark, bio, and action buttons.',
    previewAspect: '4/3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
  {
    id: 'mk-social-posts',
    name: 'Social Media Post Card',
    category: 'social-posts',
    description: 'Square campaign post card styled with your brand colors and slogan.',
    previewAspect: '4/3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
  {
    id: 'mk-product-labels',
    name: 'Product Label & Bottle Seal',
    category: 'product-labels',
    description: 'Circular artisan seal paired with a wrap-around bottle label.',
    previewAspect: '4/3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
  {
    id: 'mk-envelopes',
    name: 'Branded Mailing Envelopes',
    category: 'envelopes',
    description: 'Open patterned flap and front address face with geometric corner band.',
    previewAspect: '4/3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
  {
    id: 'mk-stationery',
    name: 'Corporate Stationery Flat-Lay',
    category: 'stationery',
    description: 'Complete identity desk kit: letterhead, notebook, mug, pen, ID badge, bag & cards.',
    previewAspect: '4/3',
    exportWidth: 1800,
    exportHeight: 1350,
  },
  {
    id: 'mk-mobile-app-icons',
    name: 'Mobile App Icons',
    category: 'mobile-app-icons',
    description: 'Light, dark, and primary iOS/Android icons displayed on a clean homescreen.',
    previewAspect: '4/3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
  {
    id: 'mk-email-signatures',
    name: 'Corporate Email Signature',
    category: 'email-signatures',
    description: 'Clean HTML email footer with logo mark, vertical accent rule, and contacts.',
    previewAspect: '4/3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
];

export function loadCustomMockups(): MockupTemplateConfig[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_MOCKUPS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomMockups(list: MockupTemplateConfig[]): void {
  try {
    window.localStorage.setItem(CUSTOM_MOCKUPS_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Storage quota exceeded — ignore gracefully
  }
}
