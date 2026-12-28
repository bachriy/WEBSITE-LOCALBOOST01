export type ProspectScenario = 'local_seo' | 'no_website';

export type ContactRequirement =
  | 'email_or_phone'
  | 'phone_required'
  | 'mobile_required'
  | 'email_required'
  | 'email_and_phone';

export type RankFilterMode = 'outside_top_3' | 'outside_top_10' | 'outside_top_20' | 'all';

export type WebsiteFilterMode =
  | 'all'
  | 'no_website'
  | 'no_own_domain'
  | 'has_website';

export type WebsitePresence =
  | 'none'
  | 'social_only'
  | 'directory_only'
  | 'free_subdomain'
  | 'own_domain';

export type AuditFactorCategoryId =
  | 'gbp_profile'
  | 'reviews'
  | 'photos_videos'
  | 'google_posts'
  | 'google_panel'
  | 'website_domain';

export type AuditFactorStatus = 'failed' | 'improve' | 'ok' | 'fixed';

export type AuditFactorDifficulty = 'easy' | 'medium' | 'hard';

export interface ProspectAuditFactor {
  id: string;
  code: number; // e.g. 22, 48, 81, 96, 113, 148
  title: string;
  category: AuditFactorCategoryId;
  /** Mapped group ID inside the LocalBoost 116-factor audit for full compatibility */
  localBoostAuditKey: string;
  status: AuditFactorStatus;
  currentValue: string;
  targetValue: string;
  prospectScore: number; // 0-100
  competitorScore: number; // 0-100
  weight: number; // e.g. 134, 106, 92, 84
  difficulty: AuditFactorDifficulty;
  quickWin: boolean;
  actionSummary: string;
}

export interface ProspectAuditCategoryScore {
  id: AuditFactorCategoryId;
  label: string;
  factorCount: number;
  score: number;
  competitorScore: number;
  deltaVsCompetitor: number;
  lastAuditedLabel: string;
}

export interface ProspectCompetitorSnapshot {
  name: string;
  category: string;
  avgRank: number;
  reviewsCount: number;
  rating: number;
  photosCount: number;
  posts30d: number;
  healthScore: number;
  gridPoints25: number[];
  top3Pct: number;
  top10Pct: number;
}

export type ProspectAuditState = 'ready' | 'auditing' | 'failed';

export type ProspectPitchStatus = 'new' | 'contacted' | 'replied' | 'signed' | 'archived';

export interface ProspectRecord {
  id: string;
  batchId: string;
  scenario: ProspectScenario;
  name: string;
  category: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
  phone?: string;
  isMobile?: boolean;
  email?: string;
  websiteUrl?: string;
  websitePresence: WebsitePresence;
  hasOwnWebsite: boolean;
  rating: number;
  reviewsCount: number;
  photosCount: number;
  posts30d: number;
  avgRank: number;
  outsideTopPoints: number; // out of 25
  primaryKeyword: string;
  gridPoints25: number[];
  top3Pct: number;
  top10Pct: number;
  healthScore: number;
  competitorHealthScore: number;
  competitor: ProspectCompetitorSnapshot;
  auditStatus: ProspectAuditState;
  sourceTag: 'google_places_live' | 'demo_preview' | 'manual';
  reservedUntil: string;
  foundAt: string;
  auditFactors: ProspectAuditFactor[];
  pitchStatus: ProspectPitchStatus;
  notes: string;
  placeId?: string;
  mapsUri?: string;
}

export interface ProspectCriteria {
  scenario: ProspectScenario;
  targetCount: number;
  contactRequirement: ContactRequirement;
  country: string;
  locations: string[];
  categories: string[]; // empty = best converting preset
  minRating: number;
  minReviews: number;
  maxReviews: number | null;
  rankFilter: RankFilterMode;
  websiteFilter: WebsiteFilterMode;
}

export interface ProspectActivityItem {
  id: string;
  category: string;
  businessName?: string;
  statusText: string;
  kind: 'scanning' | 'verified' | 'rejected' | 'auditing' | 'delivered' | 'failed';
  elapsedSec: number;
  gridProgress?: string; // e.g. "12/25"
  reason?: string;
  lat?: number;
  lng?: number;
  at: string;
}

export interface ProspectBatch {
  id: string;
  name: string;
  createdAt: string;
  archived: boolean;
  criteria: ProspectCriteria;
  status: 'running' | 'completed';
  source: 'google_places_live' | 'demo_preview' | 'manual';
  examinedCount: number;
  qualifyingCount: number;
  auditingCount: number;
  deliveredCount: number;
  rejectedCount: number;
  failedAuditCount: number;
  activities: ProspectActivityItem[];
  centerLat: number;
  centerLng: number;
  notice?: string;
}

export interface ProspectingStatePayload {
  agencyName: string;
  batches: ProspectBatch[];
  prospects: ProspectRecord[];
  updatedAt: string;
}

export interface AssistantThreadMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  factorId?: string;
  factorTitle?: string;
  latencyMs?: number;
  source?: 'gemini' | 'localboost_engine';
  at: string;
}

export interface AssistantThread {
  id: string;
  title: string;
  prospectId: string;
  prospectName: string;
  factorId?: string;
  messages: AssistantThreadMessage[];
  updatedAt: string;
}
