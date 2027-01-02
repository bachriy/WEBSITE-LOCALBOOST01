import avatarMan from '../../assets/images/sig_avatar_man_1798887975452.jpg';
import avatarWoman from '../../assets/images/sig_avatar_woman_1798887975698.jpg';
import avatarAdvisor from '../../assets/images/sig_avatar_advisor_1798887977567.jpg';
import logoStudio from '../../assets/images/sig_logo_studio_1798887976651.jpg';
import logoMaison from '../../assets/images/sig_logo_maison_1798887978795.jpg';
import bannerPromo from '../../assets/images/sig_banner_promo_1798887976279.jpg';
import type { SignatureTemplateId } from './SignatureTemplateThumb';

export interface DemoAssetItem {
  id: string;
  label: string;
  src: string;
}

export const DEMO_PORTRAITS: DemoAssetItem[] = [
  { id: 'man', label: 'Portrait 1', src: avatarMan },
  { id: 'woman', label: 'Portrait 2', src: avatarWoman },
  { id: 'advisor', label: 'Portrait 3', src: avatarAdvisor },
];

export const DEMO_LOGOS: DemoAssetItem[] = [
  { id: 'studio', label: 'Logo Studio', src: logoStudio },
  { id: 'maison', label: 'Logo Maison', src: logoMaison },
];

export const DEMO_BANNERS: DemoAssetItem[] = [
  { id: 'promo', label: 'Bandeau vagues', src: bannerPromo },
];

export const TEMPLATE_SAMPLE_VISUALS: Record<
  SignatureTemplateId,
  { avatar?: string; companyLogo?: string; banner?: string }
> = {
  duo_split: { avatar: avatarMan, companyLogo: logoStudio },
  portrait_serif: { avatar: avatarWoman },
  editorial: { avatar: logoMaison },
  consultant: { avatar: avatarAdvisor },
  warm_card: { avatar: avatarMan },
  banner_studio: { avatar: logoStudio, banner: bannerPromo },
  centered: { avatar: avatarWoman },
  review_focus: { avatar: avatarAdvisor },
  classic: { avatar: avatarMan },
  modern: { avatar: avatarWoman },
  minimal: {},
  compact: {},
  inline_badge: { avatar: avatarWoman },
  split_cta: { avatar: avatarAdvisor },
  agency_banner: { avatar: avatarWoman, banner: bannerPromo },
  vertical_portrait: { avatar: avatarMan, companyLogo: logoMaison },
  seal: {},
  portrait_arch: { avatar: avatarWoman },
  horizon: { avatar: avatarAdvisor },
  brand_mark: {},
  masthead: {},
};

/**
 * Ensures relative Vite asset URLs resolve cleanly inside sandboxed srcDoc iframes
 * and copied HTML signatures.
 */
export function resolveAssetUrlForIframe(url?: string): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';
  if (/^(https?:\/\/|data:image\/)/i.test(trimmed)) return trimmed;
  if (typeof window !== 'undefined' && trimmed.startsWith('/')) {
    try {
      return new URL(trimmed, window.location.origin).href;
    } catch {
      return trimmed;
    }
  }
  return trimmed;
}
