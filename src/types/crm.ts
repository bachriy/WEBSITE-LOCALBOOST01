export type CrmSection =
  | 'dashboard'
  | 'customers'
  | 'leads'
  | 'calendar'
  | 'jobs'
  | 'dispatch'
  | 'team'
  | 'estimates'
  | 'invoices'
  | 'portal'
  | 'comms'
  | 'ai-reception'
  | 'reviews'
  | 'marketing'
  | 'automations'
  | 'insights'
  | 'reports'
  | 'settings';

export type CustomerStatus = 'active' | 'lead' | 'inactive';

export type LeadStatus =
  | 'New'
  | 'Contacted'
  | 'Qualified'
  | 'Estimate Sent'
  | 'Negotiation'
  | 'Won'
  | 'Lost';

export const LEAD_STATUSES: LeadStatus[] = [
  'New',
  'Contacted',
  'Qualified',
  'Estimate Sent',
  'Negotiation',
  'Won',
  'Lost',
];

export type JobStatus =
  | 'New'
  | 'Scheduled'
  | 'Dispatched'
  | 'In Progress'
  | 'Completed'
  | 'Cancelled';

export const JOB_STATUSES: JobStatus[] = [
  'New',
  'Scheduled',
  'Dispatched',
  'In Progress',
  'Completed',
  'Cancelled',
];

export type TeamRole =
  | 'Account Owner'
  | 'Administrator'
  | 'Manager'
  | 'Dispatcher'
  | 'Technician'
  | 'Sales Representative';

export const TEAM_ROLES: TeamRole[] = [
  'Account Owner',
  'Administrator',
  'Manager',
  'Dispatcher',
  'Technician',
  'Sales Representative',
];

export type EstimateStatus = 'Draft' | 'Sent' | 'Approved' | 'Declined';
export const ESTIMATE_STATUSES: EstimateStatus[] = ['Draft', 'Sent', 'Approved', 'Declined'];

export type InvoiceStatus = 'Draft' | 'Sent' | 'Paid' | 'Overdue';
export const INVOICE_STATUSES: InvoiceStatus[] = ['Draft', 'Sent', 'Paid', 'Overdue'];

export type CurrencyCode = 'USD' | 'CAD' | 'EUR';

export interface CrmCustomer {
  id: string;
  ownerId: string;
  name: string;
  phone: string;
  email: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  lat?: number;
  lng?: number;
  mapsUrl?: string;
  website?: string;
  facebook?: string;
  instagram?: string;
  whatsapp?: string;
  status: CustomerStatus;
  source: string;
  tags: string[];
  notes: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmLead {
  id: string;
  ownerId: string;
  name: string;
  phone: string;
  email: string;
  source: string;
  serviceNeeded: string;
  estimatedValue: number;
  status: LeadStatus;
  assigneeName: string;
  followUpDate: string;
  notes: string;
  convertedCustomerId?: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmJob {
  id: string;
  ownerId: string;
  customerId: string;
  customerName: string;
  title: string;
  description: string;
  address: string;
  technicianName: string;
  scheduledDate: string;
  scheduledTime: string;
  durationMins: number;
  status: JobStatus;
  laborCost: number;
  materialsCost: number;
  notes: string;
  signedBy: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmTeamMember {
  id: string;
  ownerId: string;
  name: string;
  role: TeamRole;
  phone: string;
  email: string;
  specialty: string;
  status: 'active' | 'off';
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmEstimate {
  id: string;
  ownerId: string;
  customerId: string;
  customerName: string;
  number: string;
  title: string;
  lineSummary: string;
  subtotal: number;
  discount: number;
  taxRate: number;
  total: number;
  status: EstimateStatus;
  notes: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmInvoice {
  id: string;
  ownerId: string;
  customerId: string;
  customerName: string;
  number: string;
  title: string;
  lineSummary: string;
  subtotal: number;
  discount: number;
  taxRate: number;
  total: number;
  amountPaid: number;
  status: InvoiceStatus;
  dueDate: string;
  notes: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmSettings {
  ownerId: string;
  companyName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  timezone: string;
  currency: CurrencyCode;
  taxRate: number;
  enabledModules: string[];
  updatedAtIso: string;
}

export type CommChannel = 'Call' | 'SMS' | 'Email' | 'Missed Call';
export const COMM_CHANNELS: CommChannel[] = ['Call', 'SMS', 'Email', 'Missed Call'];
export type CommDirection = 'Inbound' | 'Outbound';
export type CommStatus = 'Logged' | 'Draft' | 'Follow-up';

export interface CrmCommLog {
  id: string;
  ownerId: string;
  customerId: string;
  customerName: string;
  channel: CommChannel;
  direction: CommDirection;
  summary: string;
  status: CommStatus;
  createdAtIso: string;
  updatedAtIso: string;
}

export type ReviewChannel = 'SMS' | 'Email' | 'QR';
export const REVIEW_CHANNELS: ReviewChannel[] = ['SMS', 'Email', 'QR'];
export type ReviewStatus = 'Requested' | 'Clicked' | 'Received';
export const REVIEW_STATUSES: ReviewStatus[] = ['Requested', 'Clicked', 'Received'];

export interface CrmReviewRequest {
  id: string;
  ownerId: string;
  customerId: string;
  customerName: string;
  channel: ReviewChannel;
  status: ReviewStatus;
  rating: number;
  notes: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export type CampaignChannel = 'Google Post' | 'Facebook' | 'Instagram' | 'SMS Promo' | 'Email';
export const CAMPAIGN_CHANNELS: CampaignChannel[] = ['Google Post', 'Facebook', 'Instagram', 'SMS Promo', 'Email'];
export type CampaignStatus = 'Draft' | 'Scheduled' | 'Published';
export const CAMPAIGN_STATUSES: CampaignStatus[] = ['Draft', 'Scheduled', 'Published'];

export interface CrmCampaign {
  id: string;
  ownerId: string;
  title: string;
  channel: CampaignChannel;
  scheduledDate: string;
  status: CampaignStatus;
  caption: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CrmConfig {
  ownerId: string;
  automations: string[];
  receptionistEnabled: boolean;
  receptionistGreeting: string;
  receptionistHours: string;
  receptionistForwardPhone: string;
  receptionistFaq: string;
  googleReviewUrl: string;
  updatedAtIso: string;
}

export const AUTOMATION_RULES: Array<{
  id: string;
  title: string;
  trigger: string;
  action: string;
  requires: string;
}> = [
  {
    id: 'missed-call-sms',
    title: 'Missed-Call Instant Text-Back',
    trigger: 'When an incoming US call goes unanswered',
    action: 'Prepare / send friendly SMS offering callback or booking link',
    requires: 'Twilio SMS API',
  },
  {
    id: 'appt-reminder-24h',
    title: '24-Hour Appointment Reminder',
    trigger: '24 hours before a Scheduled job',
    action: 'Send SMS/email confirmation with arrival window',
    requires: 'Twilio / Email API',
  },
  {
    id: 'estimate-followup-3d',
    title: 'Open Estimate Follow-Up (72h)',
    trigger: 'Estimate stays in Sent status for 3 days',
    action: 'Flag follow-up task and draft polite nudge message',
    requires: 'Active in CRM Insights',
  },
  {
    id: 'post-job-review',
    title: 'Post-Job Google Review Request',
    trigger: 'When a job status flips to Completed',
    action: 'Queue Google Review SMS/QR request in Reviews tab',
    requires: 'Active template + optional Twilio',
  },
  {
    id: 'overdue-invoice-nudge',
    title: 'Overdue Invoice Reminder',
    trigger: 'Invoice due date passes with unpaid balance',
    action: 'Surface in Smart Assistant and draft payment reminder',
    requires: 'Active in CRM Insights',
  },
  {
    id: 'seasonal-reactivation',
    title: 'Seasonal Maintenance Reactivation',
    trigger: '6 months after HVAC / Plumbing / Roof completion',
    action: 'Create seasonal tune-up campaign target list',
    requires: 'Marketing module',
  },
];

export interface CrmEntitlements {
  ownerId: string;
  suiteEnabled: boolean;
  enabledSuiteModules: string[];
  updatedAtIso: string;
}

export const SECTION_1_CORE_IDS: CrmSection[] = [
  'customers',
  'comms',
  'ai-reception',
  'reviews',
  'marketing',
];

export const SECTION_2_SUITE_MODULES: Array<{ id: CrmSection; label: string; desc: string }> = [
  { id: 'dashboard', label: 'Dashboard', desc: 'KPIs, revenue trend & team workload' },
  { id: 'leads', label: 'Leads Pipeline', desc: '7-stage Kanban sales pipeline' },
  { id: 'calendar', label: 'Calendar', desc: 'Day / Week / Month scheduling' },
  { id: 'jobs', label: 'Job Management', desc: 'Work orders, costs & sign-off' },
  { id: 'dispatch', label: 'Dispatch & Routes', desc: 'Crew board & Google Maps routes' },
  { id: 'team', label: 'Team & RBAC', desc: 'Staff directory & 6-role matrix' },
  { id: 'estimates', label: 'Estimates', desc: 'Quotes with tax/discount & conversion' },
  { id: 'invoices', label: 'Invoices', desc: 'Billing, balances & PDF print' },
  { id: 'portal', label: 'Customer Portal', desc: 'Client appointments & billing view' },
  { id: 'automations', label: 'Automations', desc: 'Jobber/HCP-style workflow rules' },
  { id: 'insights', label: 'Smart Assistant', desc: 'Live KPI action checklist' },
  { id: 'reports', label: 'Reports', desc: 'Analytics charts & CSV export' },
];

export const DEFAULT_ENABLED_MODULES = [
  'customers',
  'comms',
  'ai-reception',
  'reviews',
  'marketing',
  'dashboard',
  'leads',
  'calendar',
  'jobs',
  'dispatch',
  'team',
  'estimates',
  'invoices',
  'portal',
  'automations',
  'insights',
  'reports',
];

export const CRM_LIMITS = {
  name: 120,
  phone: 40,
  email: 160,
  street: 200,
  city: 80,
  state: 40,
  postalCode: 24,
  source: 60,
  notes: 1000,
  title: 160,
  description: 1000,
  address: 240,
  lineSummary: 600,
  number: 32,
  specialty: 80,
  assigneeName: 80,
  signedBy: 100,
  shortNotes: 600,
  summary: 600,
  caption: 800,
  maxTags: 8,
  maxModules: 20,
  socialUrl: 300,
  mapsUrl: 400,
};

export const ROLE_PERMISSIONS_MATRIX: Array<{
  role: TeamRole;
  customers: string;
  leads: string;
  schedule: string;
  jobs: string;
  billing: string;
  settings: string;
}> = [
  { role: 'Account Owner', customers: 'Full', leads: 'Full', schedule: 'Full', jobs: 'Full', billing: 'Full', settings: 'Full' },
  { role: 'Administrator', customers: 'Full', leads: 'Full', schedule: 'Full', jobs: 'Full', billing: 'Full', settings: 'Full' },
  { role: 'Manager', customers: 'Edit', leads: 'Full', schedule: 'Full', jobs: 'Full', billing: 'View / Send', settings: 'View' },
  { role: 'Dispatcher', customers: 'Edit', leads: 'View', schedule: 'Full', jobs: 'Assign', billing: 'None', settings: 'None' },
  { role: 'Technician', customers: 'Assigned', leads: 'None', schedule: 'Own Jobs', jobs: 'Update Status', billing: 'None', settings: 'None' },
  { role: 'Sales Representative', customers: 'Create / Edit', leads: 'Full', schedule: 'Book', jobs: 'View', billing: 'Estimates', settings: 'None' },
];

export function formatMoney(amount: number, currency: CurrencyCode = 'USD'): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(safe);
}

export function formatUsDate(dateStr?: string): string {
  if (!dateStr) return '—';
  const parts = dateStr.split('T')[0].split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[1]}/${parts[2]}/${parts[0]}`;
}

export function calcDocumentTotal(subtotal: number, discount: number, taxRate: number): number {
  const sub = Math.max(0, Number.isFinite(subtotal) ? subtotal : 0);
  const disc = Math.max(0, Math.min(sub, Number.isFinite(discount) ? discount : 0));
  const tax = Math.max(0, Math.min(50, Number.isFinite(taxRate) ? taxRate : 0));
  return Math.round((sub - disc) * (1 + tax / 100) * 100) / 100;
}

export function sanitizeSafeHttpUrl(raw: string | undefined, maxLen = 300): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  if (/^(javascript|data|vbscript|file):/i.test(trimmed)) return '';
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const u = new URL(withScheme);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
    return u.toString().slice(0, maxLen);
  } catch {
    return '';
  }
}

export function buildGoogleMapsUrl(
  customer: Pick<CrmCustomer, 'street' | 'city' | 'state' | 'postalCode' | 'lat' | 'lng' | 'mapsUrl'>,
): string {
  const safeMaps = sanitizeSafeHttpUrl(customer.mapsUrl, CRM_LIMITS.mapsUrl);
  if (safeMaps) return safeMaps;
  if (typeof customer.lat === 'number' && typeof customer.lng === 'number' && Number.isFinite(customer.lat) && Number.isFinite(customer.lng)) {
    return `https://www.google.com/maps/search/?api=1&query=${customer.lat},${customer.lng}`;
  }
  const addr = [customer.street, customer.city, customer.state, customer.postalCode].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr || 'Austin, TX')}`;
}

export function buildGoogleMapsDirectionsUrl(
  customer: Pick<CrmCustomer, 'street' | 'city' | 'state' | 'postalCode' | 'lat' | 'lng'>,
): string {
  if (typeof customer.lat === 'number' && typeof customer.lng === 'number' && Number.isFinite(customer.lat) && Number.isFinite(customer.lng)) {
    return `https://www.google.com/maps/dir/?api=1&destination=${customer.lat},${customer.lng}`;
  }
  const addr = [customer.street, customer.city, customer.state, customer.postalCode].filter(Boolean).join(', ');
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addr || 'Austin, TX')}`;
}

export function todayIsoDate(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function createDefaultSettings(ownerId = 'demo-tenant'): CrmSettings {
  return {
    ownerId,
    companyName: 'Northside Home Services',
    phone: '+1 (512) 555-0148',
    email: 'dispatch@northsidehome.example',
    address: '412 Congress Ave, Suite 300',
    city: 'Austin',
    state: 'TX',
    postalCode: '78701',
    timezone: 'America/Chicago',
    currency: 'USD',
    taxRate: 8.25,
    enabledModules: [...DEFAULT_ENABLED_MODULES],
    updatedAtIso: new Date().toISOString(),
  };
}

export function createDefaultConfig(ownerId = 'demo-tenant'): CrmConfig {
  return {
    ownerId,
    automations: ['missed-call-sms', 'estimate-followup-3d', 'post-job-review', 'overdue-invoice-nudge'],
    receptionistEnabled: true,
    receptionistGreeting:
      'Thank you for calling Northside Home Services in Austin, TX. How can we help with your HVAC, plumbing, or home repair today?',
    receptionistHours: 'Mon–Sat · 7:30 AM – 6:30 PM CST (Emergency dispatch 24/7)',
    receptionistForwardPhone: '+1 (512) 555-0148',
    receptionistFaq:
      'Service call fee: $89 (waived with repair). Coverage: Austin, Round Rock, Cedar Park, South Congress. Licensed & insured in Texas.',
    googleReviewUrl: 'https://g.page/r/example-review-link/review',
    updatedAtIso: new Date().toISOString(),
  };
}

export function buildDemoSeedData(ownerId = 'demo-tenant'): {
  customers: CrmCustomer[];
  leads: CrmLead[];
  jobs: CrmJob[];
  team: CrmTeamMember[];
  estimates: CrmEstimate[];
  invoices: CrmInvoice[];
  comms: CrmCommLog[];
  reviews: CrmReviewRequest[];
  campaigns: CrmCampaign[];
} {
  const now = new Date().toISOString();
  const customers: CrmCustomer[] = [
    {
      id: 'cust-sarah-miller',
      ownerId,
      name: 'Sarah Miller',
      phone: '+1 (512) 555-0182',
      email: 'sarah.miller@example.com',
      street: '1408 S Congress Ave',
      city: 'Austin',
      state: 'TX',
      postalCode: '78704',
      lat: 30.2491,
      lng: -97.7495,
      status: 'active',
      source: 'Google Maps',
      tags: ['HVAC', 'Priority'],
      notes: 'Annual AC maintenance plan. Gate code #4421.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'cust-david-brooks',
      ownerId,
      name: 'David Brooks',
      phone: '+1 (512) 555-0134',
      email: 'david.brooks@example.com',
      street: '3204 Bee Cave Rd',
      city: 'Austin',
      state: 'TX',
      postalCode: '78746',
      lat: 30.2738,
      lng: -97.7989,
      status: 'active',
      source: 'Missed-Call SMS',
      tags: ['Plumbing', 'Repeat'],
      notes: 'Tankless water heater installed last spring.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'cust-sofia-navarro',
      ownerId,
      name: 'Sofia Navarro',
      phone: '+1 (214) 555-0167',
      email: 'sofia.navarro@example.com',
      street: '4512 McKinney Ave',
      city: 'Dallas',
      state: 'TX',
      postalCode: '75205',
      lat: 32.8152,
      lng: -96.7945,
      status: 'active',
      source: 'QR Stand',
      tags: ['Cleaning', 'Bi-weekly'],
      notes: 'Prefers Tuesday morning arrivals between 9–11 AM.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'cust-michael-reed',
      ownerId,
      name: 'Michael Reed',
      phone: '+1 (312) 555-0193',
      email: 'michael.reed@example.com',
      street: '218 W Superior St',
      city: 'Chicago',
      state: 'IL',
      postalCode: '60654',
      status: 'active',
      source: 'Website Form',
      tags: ['Roofing', 'Commercial'],
      notes: 'Two-story property. Call 15 mins prior to arrival.',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const team: CrmTeamMember[] = [
    {
      id: 'tm-owner',
      ownerId,
      name: 'Jordan Hayes',
      role: 'Account Owner',
      phone: '+1 (512) 555-0101',
      email: 'jordan@northsidehome.example',
      specialty: 'Operations',
      status: 'active',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'tm-carlos',
      ownerId,
      name: 'Carlos Ramirez',
      role: 'Technician',
      phone: '+1 (512) 555-0114',
      email: 'carlos@northsidehome.example',
      specialty: 'HVAC & Electrical',
      status: 'active',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'tm-hannah',
      ownerId,
      name: 'Hannah Brooks',
      role: 'Dispatcher',
      phone: '+1 (512) 555-0128',
      email: 'hannah@northsidehome.example',
      specialty: 'Scheduling & Calls',
      status: 'active',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'tm-tyler',
      ownerId,
      name: 'Tyler Grant',
      role: 'Technician',
      phone: '+1 (512) 555-0139',
      email: 'tyler@northsidehome.example',
      specialty: 'Plumbing & Water',
      status: 'active',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const leads: CrmLead[] = [
    {
      id: 'lead-rachel',
      ownerId,
      name: 'Rachel Foster',
      phone: '+1 (512) 555-0177',
      email: 'rachel.f@example.com',
      source: 'Google Maps',
      serviceNeeded: 'Central AC Replacement',
      estimatedValue: 4850,
      status: 'Estimate Sent',
      assigneeName: 'Jordan Hayes',
      followUpDate: todayIsoDate(1),
      notes: 'Requested financing comparison on 3-ton unit.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'lead-kevin',
      ownerId,
      name: 'Kevin Patel',
      phone: '+1 (512) 555-0161',
      email: 'kevin.patel@example.com',
      source: 'Phone Call',
      serviceNeeded: 'EV Charger Panel Upgrade',
      estimatedValue: 1650,
      status: 'New',
      assigneeName: 'Hannah Brooks',
      followUpDate: todayIsoDate(0),
      notes: 'Captured mid-call. Wants Saturday quote visit.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'lead-emily',
      ownerId,
      name: 'Emily Parker',
      phone: '+1 (512) 555-0144',
      email: 'emily.p@example.com',
      source: 'Missed-Call SMS',
      serviceNeeded: 'Emergency Leak Detection',
      estimatedValue: 420,
      status: 'Qualified',
      assigneeName: 'Tyler Grant',
      followUpDate: todayIsoDate(0),
      notes: 'Replied to automated SMS within 2 minutes.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'lead-ben',
      ownerId,
      name: 'Ben Morales',
      phone: '+1 (214) 555-0190',
      email: 'ben.m@example.com',
      source: 'Website Form',
      serviceNeeded: 'Full Home Deep Cleaning',
      estimatedValue: 380,
      status: 'Contacted',
      assigneeName: 'Hannah Brooks',
      followUpDate: todayIsoDate(2),
      notes: 'Move-out clean scheduled after closing.',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const jobs: CrmJob[] = [
    {
      id: 'job-101',
      ownerId,
      customerId: 'cust-sarah-miller',
      customerName: 'Sarah Miller',
      title: 'HVAC Seasonal Tune-Up',
      description: 'Inspect condenser coil, refrigerant levels, filter swap, thermostat calibration.',
      address: '1408 S Congress Ave, Austin, TX 78704',
      technicianName: 'Carlos Ramirez',
      scheduledDate: todayIsoDate(0),
      scheduledTime: '09:30',
      durationMins: 90,
      status: 'In Progress',
      laborCost: 145,
      materialsCost: 42,
      notes: 'Customer home all morning.',
      signedBy: '',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'job-102',
      ownerId,
      customerId: 'cust-david-brooks',
      customerName: 'David Brooks',
      title: 'Water Heater Valve Repair',
      description: 'Replace pressure relief valve and flush tank.',
      address: '3204 Bee Cave Rd, Austin, TX 78746',
      technicianName: 'Tyler Grant',
      scheduledDate: todayIsoDate(1),
      scheduledTime: '13:00',
      durationMins: 120,
      status: 'Scheduled',
      laborCost: 220,
      materialsCost: 95,
      notes: 'Bring 3/4" brass valve kit.',
      signedBy: '',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'job-103',
      ownerId,
      customerId: 'cust-sofia-navarro',
      customerName: 'Sofia Navarro',
      title: 'Bi-Weekly Home Cleaning',
      description: 'Kitchen, 3 baths, floors, baseboard dusting.',
      address: '4512 McKinney Ave, Dallas, TX 75205',
      technicianName: 'Hannah Brooks',
      scheduledDate: todayIsoDate(2),
      scheduledTime: '10:00',
      durationMins: 150,
      status: 'Dispatched',
      laborCost: 185,
      materialsCost: 25,
      notes: 'Eco-friendly detergent requested.',
      signedBy: '',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'job-104',
      ownerId,
      customerId: 'cust-michael-reed',
      customerName: 'Michael Reed',
      title: 'Roof Flashing Inspection',
      description: 'Check skylight seals, gutters, and ridge vents after storm.',
      address: '218 W Superior St, Chicago, IL 60654',
      technicianName: 'Carlos Ramirez',
      scheduledDate: todayIsoDate(-3),
      scheduledTime: '14:30',
      durationMins: 90,
      status: 'Completed',
      laborCost: 260,
      materialsCost: 65,
      notes: 'Photos logged; minor sealant patch applied.',
      signedBy: 'Michael Reed',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const estimates: CrmEstimate[] = [
    {
      id: 'est-1001',
      ownerId,
      customerId: 'cust-sarah-miller',
      customerName: 'Sarah Miller',
      number: 'EST-1001',
      title: 'Smart Thermostat & Duct Sealing',
      lineSummary: 'Ecobee Pro thermostat ($290) + Ductwork sealing labor ($480)',
      subtotal: 770,
      discount: 40,
      taxRate: 8.25,
      total: calcDocumentTotal(770, 40, 8.25),
      status: 'Sent',
      notes: 'Valid for 30 days. Includes 2-year workmanship warranty.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'est-1002',
      ownerId,
      customerId: 'cust-david-brooks',
      customerName: 'David Brooks',
      number: 'EST-1002',
      title: 'Whole-Home Water Filtration',
      lineSummary: 'Carbon filter system ($1,150) + Copper piping install ($640)',
      subtotal: 1790,
      discount: 0,
      taxRate: 8.25,
      total: calcDocumentTotal(1790, 0, 8.25),
      status: 'Approved',
      notes: 'Ready to convert to scheduled job or invoice.',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const invoices: CrmInvoice[] = [
    {
      id: 'inv-2001',
      ownerId,
      customerId: 'cust-michael-reed',
      customerName: 'Michael Reed',
      number: 'INV-2001',
      title: 'Roof Flashing Inspection & Seal',
      lineSummary: 'Diagnostic inspection ($260) + Flashing sealant materials ($65)',
      subtotal: 325,
      discount: 0,
      taxRate: 8.25,
      total: calcDocumentTotal(325, 0, 8.25),
      amountPaid: calcDocumentTotal(325, 0, 8.25),
      status: 'Paid',
      dueDate: todayIsoDate(-1),
      notes: 'Paid via card at completion.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'inv-2002',
      ownerId,
      customerId: 'cust-sarah-miller',
      customerName: 'Sarah Miller',
      number: 'INV-2002',
      title: 'Spring HVAC Service Plan',
      lineSummary: 'Priority service membership + seasonal coil tune-up',
      subtotal: 490,
      discount: 25,
      taxRate: 8.25,
      total: calcDocumentTotal(490, 25, 8.25),
      amountPaid: 0,
      status: 'Sent',
      dueDate: todayIsoDate(10),
      notes: 'Net 10 terms.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'inv-2003',
      ownerId,
      customerId: 'cust-sofia-navarro',
      customerName: 'Sofia Navarro',
      number: 'INV-2003',
      title: 'Monthly Cleaning Package',
      lineSummary: '2× standard home cleaning visits',
      subtotal: 420,
      discount: 0,
      taxRate: 8.25,
      total: calcDocumentTotal(420, 0, 8.25),
      amountPaid: 0,
      status: 'Overdue',
      dueDate: todayIsoDate(-5),
      notes: 'Reminder pending.',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const comms: CrmCommLog[] = [
    {
      id: 'comm-1',
      ownerId,
      customerId: 'cust-sarah-miller',
      customerName: 'Sarah Miller',
      channel: 'Call',
      direction: 'Inbound',
      summary: 'Confirmed morning arrival window for seasonal HVAC tune-up; gate code #4421.',
      status: 'Logged',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'comm-2',
      ownerId,
      customerId: 'cust-david-brooks',
      customerName: 'David Brooks',
      channel: 'Missed Call',
      direction: 'Inbound',
      summary: 'Missed call at 4:12 PM. Drafted text-back asking about water heater valve leak.',
      status: 'Follow-up',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'comm-3',
      ownerId,
      customerId: 'cust-sofia-navarro',
      customerName: 'Sofia Navarro',
      channel: 'SMS',
      direction: 'Outbound',
      summary: 'Sent bi-weekly cleaning confirmation reminder for Dallas property.',
      status: 'Logged',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const reviews: CrmReviewRequest[] = [
    {
      id: 'rev-1',
      ownerId,
      customerId: 'cust-michael-reed',
      customerName: 'Michael Reed',
      channel: 'SMS',
      status: 'Received',
      rating: 5,
      notes: 'Fast roof flashing seal after the storm. Tech sent photos right away!',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'rev-2',
      ownerId,
      customerId: 'cust-sarah-miller',
      customerName: 'Sarah Miller',
      channel: 'QR',
      status: 'Requested',
      rating: 0,
      notes: 'Shared review QR on completed tune-up summary.',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  const campaigns: CrmCampaign[] = [
    {
      id: 'camp-1',
      ownerId,
      title: 'Spring AC Tune-Up Special ($89)',
      channel: 'Google Post',
      scheduledDate: todayIsoDate(3),
      status: 'Scheduled',
      caption: 'Beat the Texas heat! Book your 21-point HVAC seasonal check in Austin before Friday and save $40 on annual care.',
      createdAtIso: now,
      updatedAtIso: now,
    },
    {
      id: 'camp-2',
      ownerId,
      title: 'Before & After Roof Flashing Seal',
      channel: 'Instagram',
      scheduledDate: todayIsoDate(5),
      status: 'Draft',
      caption: 'Quick skylight & flashing inspection caught a leak before the weekend rain. Need a roof check? Call our US dispatch line.',
      createdAtIso: now,
      updatedAtIso: now,
    },
  ];

  return { customers, leads, jobs, team, estimates, invoices, comms, reviews, campaigns };
}
