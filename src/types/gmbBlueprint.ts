export interface GmbBlueprintCompetitorInput {
  name: string;
  primaryCategory: string;
  rating: string;
  reviewsCount: string;
  notes?: string;
}

export interface GmbBlueprintServiceItem {
  name: string;
  description: string;
  priceHint?: string;
}

export interface GmbBlueprintQaItem {
  question: string;
  answer: string;
}

export interface GmbBlueprintPhotoItem {
  category: string;
  recommendedCount: string;
  guidance: string;
}

export interface GmbBlueprintPostItem {
  type: 'update' | 'offer' | 'event';
  title: string;
  body: string;
  ctaLabel: string;
}

export interface GmbBlueprintCompetitorGap {
  competitorName: string;
  strength: string;
  opportunityToBeat: string;
}

export interface GmbBlueprintFactorAction {
  section: string;
  factor: string;
  priority: 'critical' | 'high' | 'medium';
  action: string;
}

export interface GmbBlueprintResult {
  id: string;
  businessName: string;
  city: string;
  primaryKeyword: string;
  serviceMode: 'physical' | 'service_area' | 'hybrid';
  optimizedTitle: string;
  titleComplianceNote: string;
  primaryCategory: string;
  primaryCategoryReason: string;
  secondaryCategories: string[];
  description: string;
  attributes: string[];
  hoursRecommendation: string;
  serviceAreas: string[];
  priorityKeywords: string[];
  services: GmbBlueprintServiceItem[];
  qaItems: GmbBlueprintQaItem[];
  photoPlan: GmbBlueprintPhotoItem[];
  launchPosts: GmbBlueprintPostItem[];
  competitorGaps: GmbBlueprintCompetitorGap[];
  factorActions: GmbBlueprintFactorAction[];
  verificationChecklist: string[];
  generatedAt: string;
  estimatedReadinessScore: number;
  source: 'gemini_live';
}
