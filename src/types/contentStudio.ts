export type ContentStudioMode = 'article' | 'gbp_post' | 'social_pack';

export type ContentTone = 'professional' | 'friendly' | 'urgent' | 'expert';

export interface ContentArticleSection {
  heading: string;
  body: string;
}

export interface ContentFaqItem {
  question: string;
  answer: string;
}

export interface GeneratedLocalArticle {
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  estimatedReadMinutes: number;
  targetKeywords: string[];
  sections: ContentArticleSection[];
  faq: ContentFaqItem[];
  cta: string;
  imagePromptSuggestion: string;
}

export interface GeneratedGbpPost {
  title: string;
  postType: 'update' | 'offer' | 'event';
  body: string;
  ctaLabel: string;
  hashtags: string[];
  imagePromptSuggestion: string;
}

export interface GeneratedSocialPost {
  platform: 'facebook' | 'instagram' | 'linkedin';
  headline: string;
  caption: string;
  hashtags: string[];
  bestTimeHint: string;
}

export interface ContentStudioResult {
  id: string;
  mode: ContentStudioMode;
  businessName: string;
  city: string;
  topic: string;
  keyword: string;
  tone: ContentTone;
  createdAt: string;
  article?: GeneratedLocalArticle;
  gbpPosts?: GeneratedGbpPost[];
  socialPosts?: GeneratedSocialPost[];
  visualHeadline: string;
  visualSubtitle: string;
  visualBadge: string;
}
