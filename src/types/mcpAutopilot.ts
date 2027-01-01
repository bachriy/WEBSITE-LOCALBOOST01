export type McpPermissionMode = 'read_only' | 'action_write';

export type McpToolCategory = 'measure' | 'profile' | 'publish' | 'reviews' | 'reporting';

export type McpToolName =
  | 'get_account_overview'
  | 'audit_profile_116'
  | 'compare_top_competitors'
  | 'scan_geogrid_25'
  | 'check_ai_visibility'
  | 'update_primary_category'
  | 'update_secondary_categories'
  | 'update_services_catalog'
  | 'update_profile_basics'
  | 'reply_to_reviews'
  | 'publish_post_or_photo'
  | 'generate_daily_recap'
  | 'send_client_email_report'
  | 'generate_gmb_profile_blueprint'
  | 'analyze_local_keywords'
  | 'check_profile_changes';

export interface McpToolDefinition {
  name: McpToolName;
  label: string;
  description: string;
  category: McpToolCategory;
  access: 'read' | 'write';
  impactRank?: string;
  alwaysRequiresConfirmation?: boolean;
}

export interface McpCompetitorSnapshot {
  name: string;
  primaryCategory: string;
  avgRank: number;
  rating: number;
  reviewsCount: number;
  photosCount: number;
  posts30d: number;
  servicesCount: number;
}

export interface McpTrackedKeyword {
  keyword: string;
  rank7dAgo: number;
  currentRank: number;
  top3Pct: number;
}

export interface McpPendingReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
  suggestedReply: string;
  replied: boolean;
  publishedReply?: string;
}

export interface McpScheduledPost {
  id: string;
  type: 'post' | 'photo';
  title: string;
  body: string;
  scheduledFor: string;
  status: 'scheduled' | 'published';
}

export interface McpManagedProfile {
  id: string;
  name: string;
  neighborhood: string;
  cityState: string;
  primaryCategory: string;
  recommendedPrimaryCategory: string;
  secondaryCategories: string[];
  recommendedSecondaryCategories: string[];
  services: string[];
  recommendedServices: string[];
  description: string;
  hoursSummary: string;
  attributes: string[];
  avgRank: number;
  previousAvgRank7d: number;
  rankTrend7d: number[];
  healthScore: number;
  rating: number;
  reviewsCount: number;
  photosCount: number;
  posts30d: number;
  aiVisibilityScore: number;
  trackedKeywords: McpTrackedKeyword[];
  competitors: McpCompetitorSnapshot[];
  reviews: McpPendingReview[];
  posts: McpScheduledPost[];
  lastCategoryFixAt?: string;
  source: 'preview' | 'gbp_live';
}

export interface McpPendingAction {
  id: string;
  toolName: McpToolName;
  toolLabel: string;
  profileId: string;
  profileName: string;
  summary: string;
  payload: Record<string, unknown>;
  requestedBy: 'assistant_ui' | 'external_mcp';
  createdAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface McpActivityLogEntry {
  id: string;
  toolName: McpToolName;
  toolLabel: string;
  profileName: string;
  mode: 'read' | 'write' | 'blocked' | 'queued';
  summary: string;
  delta?: string;
  actor: string;
  at: string;
}

export interface McpDailyRecap {
  generatedAt: string;
  profileId: string;
  profileName: string;
  headline: string;
  rankChanges: Array<{ label: string; before: string; after: string; direction: 'up' | 'down' | 'flat' }>;
  reasons: string[];
  competitorMoves: string[];
  completedActions: string[];
  nextPriorities: string[];
  emailSubject: string;
  emailBody: string;
}

export interface McpConnectorConfig {
  enabled: boolean;
  permissionMode: McpPermissionMode;
  requireConfirmation: boolean; // ON by default; separate toggle for autopilot without confirmation
  activeProfileId: string;
  enabledTools: McpToolName[];
  brevoRecipientEmail: string;
  brevoSenderName: string;
  dailyRecapHour: string; // e.g. "08:00"
  dailyRecapEnabled: boolean;
  tokenPrefix: string | null;
  tokenCreatedAt: string | null;
  lastTestAt: string | null;
  lastTestOk: boolean | null;
  lastSyncAt: string | null;
}

export interface McpAutopilotState {
  config: McpConnectorConfig;
  profiles: McpManagedProfile[];
  pendingActions: McpPendingAction[];
  activityLog: McpActivityLogEntry[];
  latestRecap: McpDailyRecap | null;
}
