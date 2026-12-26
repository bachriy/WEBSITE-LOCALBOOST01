import type { BlogArticle } from './contentData';
import { BLOG_ARTICLES_PART_1 } from './blogArticlesPart1';
import { BLOG_ARTICLES_PART_2 } from './blogArticlesPart2';
import { BLOG_ARTICLES_CRM } from './blogArticlesCrm';
import { BLOG_ARTICLES_GROWTH } from './blogArticlesGrowth';

export const BLOG_ARTICLES: BlogArticle[] = [
  ...BLOG_ARTICLES_GROWTH,
  ...BLOG_ARTICLES_CRM,
  ...BLOG_ARTICLES_PART_1,
  ...BLOG_ARTICLES_PART_2,
];

export type { BlogArticle };
