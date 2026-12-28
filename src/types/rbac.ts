export type UserRole = 'admin' | 'staff' | 'client';

export type AccountStatus = 'active' | 'pending' | 'suspended';

export type PlanTierId = 'free' | 'growth' | 'pro' | 'websites' | 'custom';

/**
 * Granular permissions assigned by an Administrator to supervised team members (staff).
 */
export type StaffPermissionId =
  | 'manage_clients'
  | 'manage_entitlements'
  | 'manage_local_seo'
  | 'manage_reviews'
  | 'manage_posts'
  | 'manage_websites'
  | 'manage_crm'
  | 'manage_voice_ai'
  | 'view_reports'
  | 'view_security_logs';

export const ALL_STAFF_PERMISSIONS: readonly StaffPermissionId[] = [
  'manage_clients',
  'manage_entitlements',
  'manage_local_seo',
  'manage_reviews',
  'manage_posts',
  'manage_websites',
  'manage_crm',
  'manage_voice_ai',
  'view_reports',
  'view_security_logs',
] as const;

/**
 * Service entitlement identifiers mirroring every service and pricing offer
 * presented on the LocalBoost marketing website.
 */
export type EntitlementServiceId =
  | 'local_seo_audit_116'
  | 'local_seo_geogrid_49'
  | 'local_seo_reviews_300'
  | 'local_seo_reactivation_300'
  | 'local_seo_posts_photos'
  | 'local_seo_ai_visibility'
  | 'local_seo_competitors'
  | 'local_seo_gmb_protection'
  | 'local_seo_citations_120'
  | 'local_seo_reports'
  | 'local_seo_missed_call_sms'
  | 'websites_studio'
  | 'schema_review_widgets'
  | 'ai_voice_studio'
  | 'crm_field_suite'
  | 'card_scanner'
  | 'vcard_creator'
  | 'qr_codes_dynamic'
  | 'logo_studio'
  | 'free_seo_tools';

export const ALL_SERVICE_IDS: readonly EntitlementServiceId[] = [
  'local_seo_audit_116',
  'local_seo_geogrid_49',
  'local_seo_reviews_300',
  'local_seo_reactivation_300',
  'local_seo_posts_photos',
  'local_seo_ai_visibility',
  'local_seo_competitors',
  'local_seo_gmb_protection',
  'local_seo_citations_120',
  'local_seo_reports',
  'local_seo_missed_call_sms',
  'websites_studio',
  'schema_review_widgets',
  'ai_voice_studio',
  'crm_field_suite',
  'card_scanner',
  'vcard_creator',
  'qr_codes_dynamic',
  'logo_studio',
  'free_seo_tools',
] as const;

export interface SecurityEvent {
  id: string;
  at: string;
  type:
    | 'login_success'
    | 'login_failed'
    | 'account_locked'
    | 'admin_bootstrapped'
    | 'team_created'
    | 'team_updated'
    | 'client_created'
    | 'entitlements_updated'
    | 'user_deleted'
    | 'access_denied'
    | 'probe_blocked';
  actorEmail?: string;
  targetEmail?: string;
  ip: string;
  detail: string;
}

export interface ManagedUserSummary {
  uid: string;
  email: string;
  displayName: string;
  companyName?: string;
  city?: string;
  role: UserRole;
  status: AccountStatus;
  planId: PlanTierId;
  credits: number;
  permissions: StaffPermissionId[];
  enabledServices: EntitlementServiceId[];
  createdAt: string;
  lastLoginAt?: string;
  lockedUntil?: string | null;
}

export interface LocalSeoClientState {
  businessName: string;
  city: string;
  primaryKeyword: string;
  auditChecks: Record<string, 'ok' | 'fix' | 'warn'>;
  reviewRequestsSent: number;
  reviewRequestsQuota: number;
  reactivationSent: number;
  reactivationQuota: number;
  weeklyPostsPublished: number;
  weeklyPostsGoal: number;
  weeklyPhotosPublished: number;
  weeklyPhotosGoal: number;
  autoReplyEnabled: boolean;
  protectionEnabled: boolean;
  whatsappAlertNumber: string;
  protectionAlerts: Array<{
    id: string;
    field: string;
    message: string;
    at: string;
    resolved: boolean;
  }>;
  citationsActive: number;
  citationsTarget: 20 | 45 | 120;
  directoryItems: Array<{
    id: string;
    name: string;
    phase: 20 | 45 | 120;
    status: 'verified' | 'pending' | 'mismatch';
    napOk: boolean;
  }>;
  aiCitations: Array<{
    engine: string;
    status: string;
    cited: boolean;
    pct: number;
  }>;
  scheduledPosts: Array<{
    id: string;
    day: number;
    title: string;
    type: 'Update' | 'Offer' | 'Event' | 'Photo' | 'Video';
  }>;
  updatedAt: string;
}
