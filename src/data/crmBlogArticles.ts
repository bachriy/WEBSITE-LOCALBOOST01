import { CRM_MEDIA } from './crmServicesGuideData';
import { CRM_SEO_ARTICLES, type CrmArticleImageKey } from './crmSeoArticles';
import type { BlogArticle } from './blogArticles';

const CRM_IMAGE_MAP: Record<CrmArticleImageKey, string> = {
  crmHeroOrganizer: CRM_MEDIA.crmHeroOrganizer,
  crmCustomersPipeline: CRM_MEDIA.crmCustomersPipeline,
  crmJobComplete: CRM_MEDIA.crmJobComplete,
  serviceCardScanner: CRM_MEDIA.serviceCardScanner,
  serviceAiVoiceDesk: CRM_MEDIA.serviceAiVoiceDesk,
  serviceMessagingHero: CRM_MEDIA.serviceMessagingHero,
  serviceEmailFollowup: CRM_MEDIA.serviceEmailFollowup,
  serviceReviewsHero: CRM_MEDIA.serviceReviewsHero,
  serviceReviewsSocialPost: CRM_MEDIA.serviceReviewsSocialPost,
  serviceQrStand: CRM_MEDIA.serviceQrStand,
  serviceSocialPlannerHero: CRM_MEDIA.serviceSocialPlannerHero,
  serviceSocialAccounts: CRM_MEDIA.serviceSocialAccounts,
};

export const CRM_BLOG_ARTICLES: BlogArticle[] = CRM_SEO_ARTICLES.map((item) => ({
  slug: item.slug,
  title: item.title,
  excerpt: item.excerpt,
  category: item.category,
  date: item.date,
  dateModified: item.date,
  readTime: item.readTime,
  image: CRM_IMAGE_MAP[item.imageKey],
  imageAlt: item.imageAlt,
  toc: item.toc,
  body: item.body,
}));

export const CRM_ARTICLE_SLUG_BY_SERVICE_NUM: Record<string, string> = Object.fromEntries(
  CRM_SEO_ARTICLES.map((item) => [item.serviceNum, item.slug])
);
