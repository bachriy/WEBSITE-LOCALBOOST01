export type KeywordDataSource = 'gemini_strategy' | 'google_ads' | 'search_console' | 'dataforseo';

export interface KeywordProviderStatus {
  geminiConfigured: boolean;
  dataForSeoConfigured: boolean;
  googleAdsConfigured: boolean;
  searchConsoleConfigured: boolean;
  activeSource: KeywordDataSource;
}

export interface LocalKeywordOpportunity {
  keyword: string;
  intent: 'urgent' | 'transactional' | 'local_comparison' | 'informational';
  intentScore: number;
  commercialValue: 'very_high' | 'high' | 'medium';
  difficulty: 'low' | 'medium' | 'high';
  priorityTier: 'primary' | 'quick_win' | 'secondary' | 'long_tail';
  recommendedPrimaryCategory: string;
  whereToUse: string[];
  rationale: string;
  // Live metric slots — strictly null until a real SEO/Ads API is connected
  monthlyVolume: number | null;
  cpcEstimate: number | null;
  competitionIndex: number | null;
  searchConsoleClicks: number | null;
  searchConsoleImpressions: number | null;
  searchConsoleAvgPosition: number | null;
  metricSource: KeywordDataSource;
}

export interface LocalKeywordCluster {
  name: string;
  intent: string;
  keywords: string[];
  recommendedAction: string;
}

export interface AvoidKeywordItem {
  keyword: string;
  reason: string;
}

export interface LocalKeywordAnalysisResult {
  id: string;
  businessName: string;
  city: string;
  niche: string;
  currentKeyword: string;
  recommendedPrimaryKeyword: string;
  recommendedPrimaryCategory: string;
  primaryRationale: string;
  secondaryCategories: string[];
  opportunities: LocalKeywordOpportunity[];
  clusters: LocalKeywordCluster[];
  avoidKeywords: AvoidKeywordItem[];
  providerStatus: KeywordProviderStatus;
  generatedAt: string;
}
