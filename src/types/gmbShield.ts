export type ShieldFieldKey =
  | 'name'
  | 'phone'
  | 'address'
  | 'website'
  | 'primaryCategory'
  | 'secondaryCategories'
  | 'hours'
  | 'openStatus'
  | 'description';

export type ShieldSeverity = 'critical' | 'high' | 'medium';

export type ShieldOpenStatus = 'open' | 'temporarily_closed' | 'permanently_closed';

export type ShieldChannel = 'in_app' | 'email' | 'whatsapp';

export interface ShieldBaseline {
  name: string;
  phone: string;
  address: string;
  website: string;
  primaryCategory: string;
  secondaryCategories: string;
  hours: string;
  openStatus: ShieldOpenStatus;
  description: string;
  lockedAt: string;
}

export interface ShieldAlertItem {
  id: string;
  field: ShieldFieldKey;
  fieldLabel: string;
  severity: ShieldSeverity;
  oldValue: string;
  newValue: string;
  source: 'manual_check' | 'simulation' | 'gbp_api';
  status: 'open' | 'restored' | 'approved';
  detectedAt: string;
  resolvedAt?: string;
  channelsNotified: ShieldChannel[];
}

export interface ShieldChannelSettings {
  inAppEnabled: boolean;
  emailEnabled: boolean;
  emailRecipient: string;
  whatsappEnabled: boolean;
  whatsappNumber: string;
  checkFrequency: 'hourly' | 'daily' | 'manual';
}

export interface ShieldProviderStatus {
  gbpApiConfigured: boolean;
  brevoConfigured: boolean;
  whatsappConfigured: boolean;
}

export interface ShieldDeliveryResult {
  inApp: 'sent' | 'disabled';
  email: 'sent' | 'not_configured' | 'disabled' | 'invalid_recipient' | 'error';
  whatsapp: 'sent' | 'not_configured' | 'disabled' | 'invalid_recipient' | 'error';
  details: string[];
}

export interface ShieldStoredState {
  baseline: ShieldBaseline;
  currentSnapshot: ShieldBaseline;
  alerts: ShieldAlertItem[];
  settings: ShieldChannelSettings;
  lastCheckedAt: string | null;
}
