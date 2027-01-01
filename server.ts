import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import {
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  getPageSeo,
  injectSeoIntoHtml,
  pathToRoute,
} from './src/seo/seoConfig.ts';
import type { Lang } from './src/types/site.ts';
import type {
  AccountStatus,
  EntitlementServiceId,
  LocalSeoClientState,
  PlanTierId,
  SecurityEvent,
  StaffPermissionId,
  UserRole,
} from './src/types/rbac.ts';
import { ALL_SERVICE_IDS, ALL_STAFF_PERMISSIONS } from './src/types/rbac.ts';
import { DEFAULT_LOCAL_SEO_STATE, PLAN_DEFAULT_SERVICES } from './src/data/serviceCatalog.ts';
import type {
  McpAutopilotState,
  McpDailyRecap,
  McpManagedProfile,
  McpPendingAction,
  McpPermissionMode,
  McpToolName,
} from './src/types/mcpAutopilot.ts';
import {
  ALL_MCP_TOOL_NAMES,
  MCP_TOOLS_CATALOG,
  createInitialMcpState,
} from './src/data/mcpAutopilotCatalog.ts';
import type { GmbBlueprintCompetitorInput, GmbBlueprintResult } from './src/types/gmbBlueprint.ts';
import type {
  KeywordProviderStatus,
  LocalKeywordAnalysisResult,
  LocalKeywordOpportunity,
} from './src/types/localKeywords.ts';

const PORT = Number(process.env.PORT) || 3000;
const ALLOWED_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_BASE64_CHARS = 7 * 1024 * 1024; // ~5 MB decoded image max

// Dedicated v1beta client for Gemini 3.8 TTS (per SDK speech & audio guidelines).
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

interface VoiceProfile {
  geminiVoice: 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr';
  language: string;
  style: string;
}

const VOICE_PROFILES: Record<string, VoiceProfile> = {
  claire: {
    geminiVoice: 'Kore',
    language: 'fr-FR',
    style: 'Warm, refined, empathetic French receptionist speaking naturally with gentle cadence and crisp diction.',
  },
  lucas: {
    geminiVoice: 'Charon',
    language: 'fr-FR',
    style: 'Calm, confident, polished French assistant speaking smoothly and reassuringly.',
  },
  amandine: {
    geminiVoice: 'Zephyr',
    language: 'fr-CA',
    style: 'Bright, smiling, friendly French-Canadian receptionist speaking clearly and naturally.',
  },
  jessica: {
    geminiVoice: 'Kore',
    language: 'en-US',
    style: 'Friendly, conversational, polished American receptionist with warm natural phrasing.',
  },
  christopher: {
    geminiVoice: 'Fenrir',
    language: 'en-US',
    style: 'Approachable, trustworthy, grounded American coordinator speaking warmly.',
  },
  phil: {
    geminiVoice: 'Puck',
    language: 'en-GB',
    style: 'Articulate, courteous, composed British receptionist speaking with gentle warmth.',
  },
  sofia: {
    geminiVoice: 'Zephyr',
    language: 'es-ES',
    style: 'Warm, upbeat, natural Spanish receptionist speaking smoothly and courteously.',
  },
  carlos: {
    geminiVoice: 'Charon',
    language: 'es-US',
    style: 'Clear, calm, trustworthy Spanish receptionist speaking naturally and professionally.',
  },
};

const LANG_BCP47: Record<string, string> = {
  fr: 'fr-FR',
  en: 'en-US',
  es: 'es-ES',
};

const ttsCache = new Map<string, string>();
const MAX_TTS_CACHE = 60;
const TTS_RATE_MAX = 40;
const ttsRateBuckets = new Map<string, number[]>();

// Lightweight in-memory rate limit per IP to prevent abuse (15 scans / 10 min).
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;
const MAX_TRACKED_IPS = 2000;
const rateBuckets = new Map<string, number[]>();

// Intrusion protection: global API burst cap, CAPTCHA cap, temporary cooldowns, and HMAC secret.
const GLOBAL_API_MAX = 120;
const CAPTCHA_MAX = 25;
const AUDIT_MAX = 20;
const AUTH_MAX = 30;
const BAN_DURATION_MS = 10 * 60 * 1000;
const globalApiBuckets = new Map<string, number[]>();
const captchaBuckets = new Map<string, number[]>();
const auditBuckets = new Map<string, number[]>();
const authBuckets = new Map<string, number[]>();
const bannedIps = new Map<string, number>();
const usedCaptchaNonces = new Map<string, number>();
const CAPTCHA_SECRET = process.env.CAPTCHA_SECRET?.trim() || crypto.randomBytes(32).toString('hex');
const SESSION_SECRET = process.env.SESSION_SECRET?.trim() || CAPTCHA_SECRET;
const SESSION_COOKIE_NAME = 'lb_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const USERS_DATA_DIR = path.resolve(process.cwd(), 'data');
const USERS_DATA_FILE = path.join(USERS_DATA_DIR, 'localboost-users.json');
const SECURITY_LOG_FILE = path.join(USERS_DATA_DIR, 'localboost-security.json');
const LOCAL_SEO_FILE = path.join(USERS_DATA_DIR, 'localboost-local-seo.json');
const PROSPECTING_FILE = path.join(USERS_DATA_DIR, 'localboost-prospecting.json');
const MAX_FAILED_LOGINS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000;
const MAX_SECURITY_EVENTS = 250;
const VALID_ROLES = new Set<UserRole>(['admin', 'staff', 'client']);
const VALID_STATUSES = new Set<AccountStatus>(['active', 'pending', 'suspended']);
const VALID_PLANS = new Set<PlanTierId>(['free', 'growth', 'pro', 'websites', 'custom']);
const VALID_PERMISSIONS = new Set<StaffPermissionId>(ALL_STAFF_PERMISSIONS);
const VALID_SERVICES = new Set<EntitlementServiceId>(ALL_SERVICE_IDS);

const PRIMARY_ADMIN_GOOGLE_EMAIL = (process.env.ADMIN_GOOGLE_EMAIL?.trim() || 'bachriy31@gmail.com').toLowerCase();
const GOOGLE_ONLY_ACCESS = process.env.ALLOW_PUBLIC_SIGNUP !== 'true';
const EXPECTED_GOOGLE_CLIENT_ID = (() => {
  try {
    const cfgPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    if (!fs.existsSync(cfgPath)) return '';
    const parsed = JSON.parse(fs.readFileSync(cfgPath, 'utf8')) as { oAuthClientId?: string };
    return typeof parsed.oAuthClientId === 'string' ? parsed.oAuthClientId.trim() : '';
  } catch {
    return '';
  }
})();

interface StoredAccount {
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
  salt: string;
  passwordHash: string;
  authProvider?: 'google' | 'password';
  createdAt: string;
  lastLoginAt?: string;
  failedLogins?: number;
  lockedUntil?: string | null;
}

function normalizeAccount(raw: Partial<StoredAccount> & Pick<StoredAccount, 'uid' | 'email' | 'salt' | 'passwordHash'>): StoredAccount {
  const role: UserRole = raw.role && VALID_ROLES.has(raw.role) ? raw.role : 'client';
  const status: AccountStatus = raw.status && VALID_STATUSES.has(raw.status) ? raw.status : 'active';
  const planId: PlanTierId = raw.planId && VALID_PLANS.has(raw.planId) ? raw.planId : role === 'client' ? 'free' : 'pro';
  const permissions = Array.isArray(raw.permissions)
    ? Array.from(new Set(raw.permissions.filter((p): p is StaffPermissionId => VALID_PERMISSIONS.has(p as StaffPermissionId))))
    : role === 'admin'
    ? [...ALL_STAFF_PERMISSIONS]
    : [];
  const enabledServices = Array.isArray(raw.enabledServices)
    ? Array.from(new Set(raw.enabledServices.filter((s): s is EntitlementServiceId => VALID_SERVICES.has(s as EntitlementServiceId))))
    : role === 'client'
    ? [...PLAN_DEFAULT_SERVICES[planId]]
    : [...ALL_SERVICE_IDS];
  return {
    uid: raw.uid,
    email: raw.email.toLowerCase(),
    displayName: raw.displayName || raw.email.split('@')[0] || 'LocalBoost User',
    companyName: raw.companyName || raw.displayName || '',
    city: raw.city || '',
    role,
    status,
    planId,
    credits: typeof raw.credits === 'number' && Number.isFinite(raw.credits) ? raw.credits : 60,
    permissions,
    enabledServices,
    salt: raw.salt,
    passwordHash: raw.passwordHash,
    authProvider: raw.authProvider === 'google' || raw.authProvider === 'password' ? raw.authProvider : 'password',
    createdAt: raw.createdAt || new Date().toISOString(),
    lastLoginAt: raw.lastLoginAt,
    failedLogins: typeof raw.failedLogins === 'number' ? raw.failedLogins : 0,
    lockedUntil: raw.lockedUntil || null,
  };
}

function readAccounts(): StoredAccount[] {
  try {
    if (!fs.existsSync(USERS_DATA_FILE)) return [];
    const raw = fs.readFileSync(USERS_DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? (parsed as Array<Partial<StoredAccount> & Pick<StoredAccount, 'uid' | 'email' | 'salt' | 'passwordHash'>>).map(normalizeAccount)
      : [];
  } catch {
    return [];
  }
}

function writeAccounts(accounts: StoredAccount[]) {
  try {
    fs.mkdirSync(USERS_DATA_DIR, { recursive: true });
    fs.writeFileSync(USERS_DATA_FILE, JSON.stringify(accounts, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to persist local accounts:', err instanceof Error ? err.message : String(err));
  }
}

function readSecurityEvents(): SecurityEvent[] {
  try {
    if (!fs.existsSync(SECURITY_LOG_FILE)) return [];
    const raw = fs.readFileSync(SECURITY_LOG_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SecurityEvent[]) : [];
  } catch {
    return [];
  }
}

function logSecurityEvent(
  event: Omit<SecurityEvent, 'id' | 'at'>,
) {
  const entry: SecurityEvent = {
    id: `sec_${crypto.randomBytes(6).toString('hex')}`,
    at: new Date().toISOString(),
    ...event,
  };
  const next = [entry, ...readSecurityEvents()].slice(0, MAX_SECURITY_EVENTS);
  try {
    fs.mkdirSync(USERS_DATA_DIR, { recursive: true });
    fs.writeFileSync(SECURITY_LOG_FILE, JSON.stringify(next, null, 2), 'utf8');
  } catch {
    // non-fatal
  }
}

function readLocalSeoStore(): Record<string, LocalSeoClientState> {
  try {
    if (!fs.existsSync(LOCAL_SEO_FILE)) return {};
    const raw = fs.readFileSync(LOCAL_SEO_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, LocalSeoClientState>) : {};
  } catch {
    return {};
  }
}

function writeLocalSeoStore(store: Record<string, LocalSeoClientState>) {
  try {
    fs.mkdirSync(USERS_DATA_DIR, { recursive: true });
    fs.writeFileSync(LOCAL_SEO_FILE, JSON.stringify(store, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to persist Local SEO state:', err instanceof Error ? err.message : String(err));
  }
}

function hasEnvAdmin(): boolean {
  return Boolean(process.env.ADMIN_EMAIL?.trim() && process.env.ADMIN_PASSWORD?.trim());
}

function ensureEnvAdminSeeded() {
  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const envPassword = process.env.ADMIN_PASSWORD?.trim();
  if (!envEmail || !envPassword) return;
  const accounts = readAccounts();
  const existingIdx = accounts.findIndex((a) => a.email === envEmail);
  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPassword(envPassword, salt);
  if (existingIdx >= 0) {
    accounts[existingIdx] = {
      ...accounts[existingIdx],
      role: 'admin',
      status: 'active',
      permissions: [...ALL_STAFF_PERMISSIONS],
      enabledServices: [...ALL_SERVICE_IDS],
      salt,
      passwordHash,
      failedLogins: 0,
      lockedUntil: null,
    };
  } else {
    accounts.push(
      normalizeAccount({
        uid: `lb_admin_${crypto.randomBytes(8).toString('hex')}`,
        email: envEmail,
        displayName: 'LocalBoost Admin',
        companyName: 'LocalBoost HQ',
        role: 'admin',
        status: 'active',
        planId: 'pro',
        credits: 5000,
        permissions: [...ALL_STAFF_PERMISSIONS],
        enabledServices: [...ALL_SERVICE_IDS],
        salt,
        passwordHash,
        createdAt: new Date().toISOString(),
      }),
    );
  }
  writeAccounts(accounts);
}

function hasPermission(acc: StoredAccount | null, perm: StaffPermissionId): boolean {
  if (!acc || acc.status !== 'active') return false;
  if (acc.role === 'admin') return true;
  if (acc.role === 'staff') return acc.permissions.includes(perm);
  return false;
}

function hasAnyLocalSeoService(acc: StoredAccount): boolean {
  if (acc.role === 'admin') return true;
  if (acc.role === 'staff') {
    return (
      acc.permissions.includes('manage_local_seo') ||
      acc.permissions.includes('manage_reviews') ||
      acc.permissions.includes('manage_posts') ||
      acc.permissions.includes('view_reports')
    );
  }
  return acc.enabledServices.some((s) => s.startsWith('local_seo_') || s === 'schema_review_widgets');
}

function isStrongPassword(password: string): boolean {
  return (
    password.length >= 8 &&
    password.length <= 128 &&
    /[a-z]/.test(password) &&
    /[A-Z]/.test(password) &&
    /\d/.test(password) &&
    /[!@#$%&+\-?]/.test(password)
  );
}

function sanitizePermissions(raw: unknown): StaffPermissionId[] {
  if (!Array.isArray(raw)) return [];
  return Array.from(
    new Set(
      raw.filter((item): item is StaffPermissionId => typeof item === 'string' && VALID_PERMISSIONS.has(item as StaffPermissionId)),
    ),
  );
}

function sanitizeServices(raw: unknown): EntitlementServiceId[] {
  if (!Array.isArray(raw)) return [];
  return Array.from(
    new Set(
      raw.filter((item): item is EntitlementServiceId => typeof item === 'string' && VALID_SERVICES.has(item as EntitlementServiceId)),
    ),
  );
}

function hashPassword(password: string, saltHex: string): string {
  return crypto.scryptSync(password, Buffer.from(saltHex, 'hex'), 64).toString('hex');
}

function signSession(payloadB64: string): string {
  return crypto.createHmac('sha256', SESSION_SECRET).update(payloadB64).digest('base64url');
}

function createSessionToken(uid: string): string {
  const payloadB64 = Buffer.from(
    JSON.stringify({ uid, exp: Date.now() + SESSION_TTL_MS })
  ).toString('base64url');
  return `${payloadB64}.${signSession(payloadB64)}`;
}

function parseSessionToken(token: string | undefined): { uid: string } | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  const expected = signSession(payloadB64);
  if (!safeEqualStr(sig, expected)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      uid?: unknown;
      exp?: unknown;
    };
    if (typeof parsed.uid !== 'string' || typeof parsed.exp !== 'number') return null;
    if (Date.now() > parsed.exp) return null;
    return { uid: parsed.uid };
  } catch {
    return null;
  }
}

function extractCookie(req: Request, name: string): string | undefined {
  const header = req.headers.cookie;
  if (!header) return undefined;
  for (const part of header.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return decodeURIComponent(rest.join('='));
  }
  return undefined;
}

function getAuthenticatedAccount(req: Request): StoredAccount | null {
  const authHeader = req.headers.authorization;
  const bearer = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : undefined;
  const cookieToken = extractCookie(req, SESSION_COOKIE_NAME);
  const session = parseSessionToken(bearer || cookieToken);
  if (!session) return null;
  const accounts = readAccounts();
  const found = accounts.find((a) => a.uid === session.uid) || null;
  if (!found || found.status === 'suspended') return null;
  return found;
}

function setSessionCookie(req: Request, res: Response, token: string) {
  const isSecure = req.secure || req.headers['x-forwarded-proto'] === 'https';
  const sameSite = isSecure ? 'None; Secure; Partitioned' : 'Lax';
  const maxAgeSec = Math.floor(SESSION_TTL_MS / 1000);
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; Max-Age=${maxAgeSec}; SameSite=${sameSite}`
  );
}

function clearSessionCookie(req: Request, res: Response) {
  const isSecure = req.secure || req.headers['x-forwarded-proto'] === 'https';
  const sameSite = isSecure ? 'None; Secure; Partitioned' : 'Lax';
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; Max-Age=0; SameSite=${sameSite}`
  );
}

function verifyCaptchaProofToken(proof: string, clientIp: string): boolean {
  const parts = proof.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, providedSig] = parts;
  if (!safeEqualStr(providedSig, signPayload(payloadB64))) return false;
  try {
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      ip?: string;
      e?: number;
    };
    const expectedIpHash = crypto.createHash('sha256').update(clientIp).digest('base64url').slice(0, 16);
    return Boolean(payload.ip && payload.e && Date.now() <= payload.e && safeEqualStr(payload.ip, expectedIpHash));
  } catch {
    return false;
  }
}

function publicAccount(a: StoredAccount) {
  return {
    uid: a.uid,
    email: a.email,
    displayName: a.displayName,
    companyName: a.companyName || a.displayName,
    city: a.city || '',
    role: a.role,
    status: a.status,
    planId: a.planId,
    credits: a.credits,
    permissions: a.role === 'admin' ? [...ALL_STAFF_PERMISSIONS] : a.permissions,
    enabledServices: a.role === 'admin' ? [...ALL_SERVICE_IDS] : a.enabledServices,
    emailVerified: true,
    photoURL: null,
    createdAt: a.createdAt,
    lastLoginAt: a.lastLoginAt,
    lockedUntil: a.lockedUntil || null,
  };
}
const CAPTCHA_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const PROBE_PATH_RE =
  /(\/\.(env|git|aws|ssh|htaccess)|\/(wp-admin|wp-login|phpmyadmin|xmlrpc\.php|server-status|actuator)\b|\.\.(\/|%2f|%5c)|\0|\.(sql|bak|ini|swp)$)/i;

function boundedSet<K, V>(map: Map<K, V>, key: K, value: V, maxSize = MAX_TRACKED_IPS) {
  if (map.size >= maxSize && !map.has(key)) {
    const oldest = map.keys().next().value;
    if (oldest !== undefined) map.delete(oldest);
  }
  map.set(key, value);
}

function checkBucket(map: Map<string, number[]>, ip: string, maxReq: number, windowMs = RATE_WINDOW_MS): boolean {
  const now = Date.now();
  const prev = map.get(ip) || [];
  const recent = prev.filter((ts) => now - ts < windowMs);
  if (recent.length >= maxReq) {
    boundedSet(map, ip, recent);
    return true;
  }
  recent.push(now);
  boundedSet(map, ip, recent);
  return false;
}

function isBannedIp(ip: string): boolean {
  const until = bannedIps.get(ip);
  if (!until) return false;
  if (Date.now() > until) {
    bannedIps.delete(ip);
    return false;
  }
  return true;
}

function banIpTemporarily(ip: string) {
  boundedSet(bannedIps, ip, Date.now() + BAN_DURATION_MS);
}

function pruneNonces() {
  const now = Date.now();
  for (const [nonce, exp] of usedCaptchaNonces) {
    if (now > exp) usedCaptchaNonces.delete(nonce);
  }
}

function signPayload(payloadB64: string): string {
  return crypto.createHmac('sha256', CAPTCHA_SECRET).update(payloadB64).digest('base64url');
}

function safeEqualStr(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function buildCaptchaSvg(code: string): string {
  const width = 148;
  const height = 44;
  const lines = Array.from({ length: 4 }, (_, i) => {
    const y1 = 6 + crypto.randomInt(0, height - 12);
    const y2 = 6 + crypto.randomInt(0, height - 12);
    const stroke = i % 2 === 0 ? '#0E7A6E' : '#64748B';
    return `<path d="M0 ${y1} Q ${width / 2} ${crypto.randomInt(2, height - 2)} ${width} ${y2}" fill="none" stroke="${stroke}" stroke-opacity="0.35" stroke-width="1.4"/>`;
  }).join('');
  const dots = Array.from({ length: 20 }, () => {
    const cx = crypto.randomInt(4, width - 4);
    const cy = crypto.randomInt(4, height - 4);
    return `<circle cx="${cx}" cy="${cy}" r="1.1" fill="#0B1426" fill-opacity="0.22"/>`;
  }).join('');
  const chars = code
    .split('')
    .map((ch, i) => {
      const x = 18 + i * 26;
      const y = 28 + crypto.randomInt(-4, 5);
      const rot = crypto.randomInt(-18, 19);
      const fill = i % 2 === 0 ? '#0B1426' : '#0E7A6E';
      return `<text x="${x}" y="${y}" fill="${fill}" font-family="monospace" font-size="22" font-weight="800" transform="rotate(${rot} ${x} ${y})">${ch}</text>`;
    })
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="#EEF2F6"/>${lines}${dots}${chars}</svg>`;
}

function isTtsRateLimited(ip: string): boolean {
  return checkBucket(ttsRateBuckets, ip, TTS_RATE_MAX);
}

function isRateLimited(ip: string): boolean {
  return checkBucket(rateBuckets, ip, RATE_MAX_REQUESTS);
}

function cleanField(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function cleanSafeUrl(value: unknown, maxLen: number): string {
  const raw = cleanField(value, maxLen);
  if (!raw || /^(javascript|data|vbscript|file):/i.test(raw)) return '';
  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
    return parsed.toString().slice(0, maxLen);
  } catch {
    return '';
  }
}

function cleanWhatsApp(value: unknown): string {
  const raw = cleanField(value, 300);
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw) || /(wa\.me|whatsapp\.com)/i.test(raw)) {
    return cleanSafeUrl(raw, 300);
  }
  const digits = raw.replace(/\D+/g, '');
  if (digits.length >= 7 && digits.length <= 16) {
    return `https://wa.me/${digits}`;
  }
  return '';
}

function cleanSocialUrl(value: unknown, platform: 'facebook' | 'instagram'): string {
  const raw = cleanField(value, 300);
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw) || raw.includes('.')) {
    return cleanSafeUrl(raw, 300);
  }
  const handle = raw.replace(/^@+/, '').replace(/[^a-zA-Z0-9._-]/g, '');
  if (!handle) return '';
  return platform === 'instagram'
    ? `https://instagram.com/${handle}`.slice(0, 300)
    : `https://facebook.com/${handle}`.slice(0, 300);
}

function cleanCoord(value: unknown, min: number, max: number): string {
  if (typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max) {
    return String(Number(value.toFixed(6)));
  }
  if (typeof value === 'string' && value.trim()) {
    const num = Number(value.trim());
    if (Number.isFinite(num) && num >= min && num <= max) {
      return String(Number(num.toFixed(6)));
    }
  }
  return '';
}

const wbRateBuckets = new Map<string, number[]>();
const WB_RATE_MAX = 20;

function isWbRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = wbRateBuckets.get(ip) || [];
  const recent = prev.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= WB_RATE_MAX) {
    wbRateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  wbRateBuckets.set(ip, recent);
  return false;
}

function cleanHex(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return /^#[0-9a-fA-F]{6}$/.test(trimmed) ? trimmed : fallback;
}

function cleanStringArray(value: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    .map((item) => item.trim().slice(0, maxLen))
    .slice(0, maxItems);
}

function getWebsiteAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function startServer() {
  ensureEnvAdminSeeded();
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use((req, res, next) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(self), payment=()');
    res.setHeader('X-DNS-Prefetch-Control', 'off');
    res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
    if (process.env.NODE_ENV === 'production' && (req.secure || req.headers['x-forwarded-proto'] === 'https')) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }

    // Block obvious automated scanner / traversal probes
    const rawUrl = req.originalUrl || req.url || '';
    if (PROBE_PATH_RE.test(rawUrl)) {
      banIpTemporarily(clientIp);
      logSecurityEvent({ type: 'probe_blocked', ip: clientIp, detail: `Blocked probe path: ${rawUrl.slice(0, 80)}` });
      res.status(403).end('Forbidden');
      return;
    }

    // Protect API surface with temporary bans, global rate limits, and same-origin mutation checks
    if (req.path.startsWith('/api/')) {
      if (isBannedIp(clientIp)) {
        res.setHeader('Retry-After', String(Math.ceil(BAN_DURATION_MS / 1000)));
        res.status(429).json({ error: 'Too many requests. Access temporarily paused.' });
        return;
      }
      if (checkBucket(globalApiBuckets, clientIp, GLOBAL_API_MAX)) {
        banIpTemporarily(clientIp);
        res.status(429).json({ error: 'Rate limit exceeded. Please try again later.' });
        return;
      }
      if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
        const origin = req.headers.origin;
        const hostHeader = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().split(',')[0].trim();
        if (origin && hostHeader) {
          try {
            const originHost = new URL(origin).host;
            const isLocal = /^localhost(:\d+)?$|^127\.0\.0\.1(:\d+)?$/.test(originHost);
            if (originHost !== hostHeader && !isLocal) {
              res.status(403).json({ error: 'Cross-origin request blocked.' });
              return;
            }
          } catch {
            res.status(403).json({ error: 'Invalid Origin header.' });
            return;
          }
        }
      }
    }

    next();
  });
  app.use(express.json({ limit: '16mb' }));

  // Built-in HMAC-signed single-use SVG CAPTCHA (zero external API keys needed)
  app.get('/api/captcha/challenge', (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (checkBucket(captchaBuckets, clientIp, CAPTCHA_MAX)) {
      res.status(429).json({ error: 'Too many CAPTCHA requests. Please wait a moment.' });
      return;
    }

    let code = '';
    for (let i = 0; i < 5; i += 1) {
      code += CAPTCHA_ALPHABET[crypto.randomInt(0, CAPTCHA_ALPHABET.length)];
    }
    const nonce = crypto.randomBytes(12).toString('base64url');
    const exp = Date.now() + 3 * 60 * 1000;
    const answerHash = crypto.createHmac('sha256', CAPTCHA_SECRET).update(`${nonce}:${code}`).digest('base64url');
    const payloadB64 = Buffer.from(JSON.stringify({ n: nonce, h: answerHash, e: exp })).toString('base64url');
    const sig = signPayload(payloadB64);

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      token: `${payloadB64}.${sig}`,
      svg: buildCaptchaSvg(code),
    });
  });

  app.post('/api/captcha/verify', (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (checkBucket(captchaBuckets, clientIp, CAPTCHA_MAX)) {
      res.status(429).json({ ok: false, error: 'Too many verification attempts.' });
      return;
    }

    const token = cleanField(req.body?.token, 512);
    const answer = cleanField(req.body?.answer, 12).toUpperCase();
    const parts = token.split('.');
    if (parts.length !== 2 || answer.length < 4) {
      res.status(400).json({ ok: false, error: 'Invalid CAPTCHA payload.' });
      return;
    }

    const [payloadB64, providedSig] = parts;
    const expectedSig = signPayload(payloadB64);
    if (!safeEqualStr(providedSig, expectedSig)) {
      res.status(400).json({ ok: false, error: 'Invalid CAPTCHA signature.' });
      return;
    }

    let payload: { n?: string; h?: string; e?: number };
    try {
      payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
        n?: string;
        h?: string;
        e?: number;
      };
    } catch {
      res.status(400).json({ ok: false, error: 'Malformed CAPTCHA token.' });
      return;
    }

    pruneNonces();
    if (!payload.n || !payload.h || !payload.e || Date.now() > payload.e || usedCaptchaNonces.has(payload.n)) {
      res.status(400).json({ ok: false, error: 'CAPTCHA expired or already used.' });
      return;
    }

    const expectedAnswerHash = crypto
      .createHmac('sha256', CAPTCHA_SECRET)
      .update(`${payload.n}:${answer}`)
      .digest('base64url');
    if (!safeEqualStr(payload.h, expectedAnswerHash)) {
      res.status(400).json({ ok: false, error: 'Incorrect CAPTCHA code.' });
      return;
    }

    boundedSet(usedCaptchaNonces, payload.n, payload.e);
    const proofPayload = Buffer.from(
      JSON.stringify({
        ip: crypto.createHash('sha256').update(clientIp).digest('base64url').slice(0, 16),
        e: Date.now() + 5 * 60 * 1000,
      })
    ).toString('base64url');
    res.setHeader('Cache-Control', 'no-store');
    res.json({ ok: true, proof: `${proofPayload}.${signPayload(proofPayload)}` });
  });

  // Protected diagnostic authorization: verifies CAPTCHA proof + IP binding + per-IP rate limit
  app.post('/api/audit/authorize', (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (checkBucket(auditBuckets, clientIp, AUDIT_MAX)) {
      res.status(429).json({ ok: false, error: 'Too many diagnostic requests. Please wait a few minutes.' });
      return;
    }

    const proof = cleanField(req.body?.proof, 512);
    const query = cleanField(req.body?.query, 120);
    if (!query) {
      res.status(400).json({ ok: false, error: 'Please enter a business or project name.' });
      return;
    }

    const parts = proof.split('.');
    if (parts.length !== 2) {
      res.status(403).json({ ok: false, error: 'Human verification required.' });
      return;
    }

    const [payloadB64, providedSig] = parts;
    const expectedSig = signPayload(payloadB64);
    if (!safeEqualStr(providedSig, expectedSig)) {
      res.status(403).json({ ok: false, error: 'Invalid verification proof.' });
      return;
    }

    let payload: { ip?: string; e?: number };
    try {
      payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
        ip?: string;
        e?: number;
      };
    } catch {
      res.status(403).json({ ok: false, error: 'Malformed verification proof.' });
      return;
    }

    const expectedIpHash = crypto.createHash('sha256').update(clientIp).digest('base64url').slice(0, 16);
    if (!payload.ip || !payload.e || Date.now() > payload.e || !safeEqualStr(payload.ip, expectedIpHash)) {
      res.status(403).json({ ok: false, error: 'Verification expired. Please complete CAPTCHA again.' });
      return;
    }

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      query,
      expiresAt: payload.e,
    });
  });

  // ── Built-in Hardened Auth, Google Allowlist, RBAC & Per-Client Entitlements ──
  app.get('/api/admin/bootstrap-status', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const accounts = readAccounts();
    const hasAdmin = accounts.some((a) => a.role === 'admin') || hasEnvAdmin() || Boolean(PRIMARY_ADMIN_GOOGLE_EMAIL);
    res.json({
      needsAdminSetup: !hasAdmin,
      googleOnlyAccess: GOOGLE_ONLY_ACCESS,
    });
  });

  // Server-verified Google Sign-In strictly restricted to PRIMARY_ADMIN_GOOGLE_EMAIL and admin-authorized accounts
  app.post('/api/auth/google', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (checkBucket(authBuckets, clientIp, AUTH_MAX)) {
      res.status(429).json({ ok: false, code: 'auth/too-many-requests', error: 'Too many attempts.' });
      return;
    }

    const accessToken = typeof req.body?.accessToken === 'string' ? req.body.accessToken.trim() : '';
    if (!accessToken || accessToken.length < 20 || accessToken.length > 4096) {
      res.status(400).json({ ok: false, code: 'auth/missing-token', error: 'Google token is required.' });
      return;
    }

    try {
      // 1. Validate token audience & expiration via Google tokeninfo
      const tokenInfoRes = await fetch(
        `https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(accessToken)}`,
        { signal: AbortSignal.timeout(8000) },
      );
      if (!tokenInfoRes.ok) {
        logSecurityEvent({ type: 'login_failed', ip: clientIp, detail: 'Invalid Google access token rejected.' });
        res.status(401).json({ ok: false, code: 'auth/invalid-credential', error: 'Invalid Google sign-in token.' });
        return;
      }
      const tokenInfo = (await tokenInfoRes.json()) as {
        aud?: string;
        azp?: string;
        email?: string;
        email_verified?: string | boolean;
        exp?: string;
      };
      if (
        EXPECTED_GOOGLE_CLIENT_ID &&
        tokenInfo.aud !== EXPECTED_GOOGLE_CLIENT_ID &&
        tokenInfo.azp !== EXPECTED_GOOGLE_CLIENT_ID
      ) {
        logSecurityEvent({ type: 'access_denied', ip: clientIp, detail: 'Google token audience mismatch rejected.' });
        res.status(403).json({ ok: false, code: 'auth/invalid-credential', error: 'Google token audience mismatch.' });
        return;
      }

      // 2. Retrieve verified profile from Google UserInfo endpoint
      const profileRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${accessToken}` },
        signal: AbortSignal.timeout(8000),
      });
      if (!profileRes.ok) {
        res.status(401).json({ ok: false, code: 'auth/invalid-credential', error: 'Unable to verify Google account.' });
        return;
      }
      const profile = (await profileRes.json()) as {
        sub?: string;
        email?: string;
        email_verified?: boolean;
        name?: string;
        picture?: string;
      };
      const email = typeof profile.email === 'string' ? profile.email.trim().toLowerCase() : '';
      const emailVerified = profile.email_verified === true || tokenInfo.email_verified === 'true' || tokenInfo.email_verified === true;
      if (!email || !emailVerified) {
        logSecurityEvent({ type: 'access_denied', targetEmail: email || 'unknown', ip: clientIp, detail: 'Unverified Google email rejected.' });
        res.status(403).json({ ok: false, code: 'auth/not-authorized', error: 'A verified Google email address is required.' });
        return;
      }

      const displayName = cleanField(profile.name, 80) || email.split('@')[0] || 'LocalBoost User';
      const accounts = readAccounts();
      const idx = accounts.findIndex((a) => a.email === email);
      const now = new Date().toISOString();

      let account: StoredAccount;
      if (email === PRIMARY_ADMIN_GOOGLE_EMAIL) {
        if (idx === -1) {
          const salt = crypto.randomBytes(16).toString('hex');
          account = normalizeAccount({
            uid: `lb_admin_${crypto.randomBytes(10).toString('hex')}`,
            email,
            displayName,
            companyName: 'LocalBoost HQ',
            role: 'admin',
            status: 'active',
            planId: 'pro',
            credits: 5000,
            permissions: [...ALL_STAFF_PERMISSIONS],
            enabledServices: [...ALL_SERVICE_IDS],
            salt,
            passwordHash: hashPassword(crypto.randomBytes(32).toString('hex'), salt),
            authProvider: 'google',
            createdAt: now,
            lastLoginAt: now,
          });
          accounts.push(account);
        } else {
          accounts[idx].role = 'admin';
          accounts[idx].status = 'active';
          accounts[idx].permissions = [...ALL_STAFF_PERMISSIONS];
          accounts[idx].enabledServices = [...ALL_SERVICE_IDS];
          accounts[idx].authProvider = 'google';
          accounts[idx].displayName = accounts[idx].displayName || displayName;
          accounts[idx].lastLoginAt = now;
          accounts[idx].failedLogins = 0;
          accounts[idx].lockedUntil = null;
          account = accounts[idx];
        }
        writeAccounts(accounts);
      } else {
        // Strictly restrict access to accounts explicitly authorized by the Administrator
        if (idx === -1) {
          logSecurityEvent({
            type: 'access_denied',
            targetEmail: email,
            ip: clientIp,
            detail: 'Blocked unauthorized Google account (not on admin allowlist).',
          });
          res.status(403).json({
            ok: false,
            code: 'auth/not-authorized',
            error: 'Access is currently reserved for the administrator and authorized Google accounts.',
          });
          return;
        }
        if (accounts[idx].status === 'suspended') {
          logSecurityEvent({
            type: 'access_denied',
            targetEmail: email,
            ip: clientIp,
            detail: 'Suspended account attempted Google sign-in.',
          });
          res.status(403).json({
            ok: false,
            code: 'auth/account-suspended',
            error: 'This account is suspended. Please contact your administrator.',
          });
          return;
        }
        accounts[idx].authProvider = 'google';
        accounts[idx].displayName = accounts[idx].displayName || displayName;
        accounts[idx].lastLoginAt = now;
        accounts[idx].failedLogins = 0;
        accounts[idx].lockedUntil = null;
        account = accounts[idx];
        writeAccounts(accounts);
      }

      logSecurityEvent({
        type: 'login_success',
        actorEmail: account.email,
        ip: clientIp,
        detail: `Google sign-in verified (${account.role}).`,
      });

      const token = createSessionToken(account.uid);
      setSessionCookie(req, res, token);
      res.setHeader('Cache-Control', 'no-store');
      res.json({
        ok: true,
        token,
        user: {
          ...publicAccount(account),
          photoURL: typeof profile.picture === 'string' && profile.picture.startsWith('https://') ? profile.picture : null,
        },
      });
    } catch (err) {
      console.error('Google auth verification error:', err instanceof Error ? err.message : String(err));
      res.status(502).json({ ok: false, code: 'auth/network-error', error: 'Unable to verify Google account right now.' });
    }
  });

  app.post('/api/admin/bootstrap', (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (GOOGLE_ONLY_ACCESS) {
      res.status(403).json({ ok: false, code: 'auth/google-only', error: 'Administrator access is configured via Google Sign-In.' });
      return;
    }
    if (checkBucket(authBuckets, clientIp, 10)) {
      res.status(429).json({ ok: false, code: 'auth/too-many-requests', error: 'Too many attempts.' });
      return;
    }
    const accounts = readAccounts();
    if (accounts.some((a) => a.role === 'admin') || hasEnvAdmin()) {
      logSecurityEvent({ type: 'access_denied', ip: clientIp, detail: 'Rejected admin bootstrap: already configured.' });
      res.status(409).json({ ok: false, code: 'auth/already-configured', error: 'Administrator account already configured.' });
      return;
    }
    const email = cleanField(req.body?.email, 160).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const displayName = cleanField(req.body?.displayName, 80) || 'LocalBoost Admin';
    const captchaProof = cleanField(req.body?.captchaProof, 512);

    if (!verifyCaptchaProofToken(captchaProof, clientIp)) {
      res.status(403).json({ ok: false, code: 'auth/captcha-required', error: 'Human verification required.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ ok: false, code: 'auth/invalid-email', error: 'Invalid email address.' });
      return;
    }
    if (!isStrongPassword(password)) {
      res.status(400).json({ ok: false, code: 'auth/weak-password', error: 'Password does not meet security rules.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const adminAccount = normalizeAccount({
      uid: `lb_admin_${crypto.randomBytes(10).toString('hex')}`,
      email,
      displayName,
      companyName: 'LocalBoost HQ',
      role: 'admin',
      status: 'active',
      planId: 'pro',
      credits: 5000,
      permissions: [...ALL_STAFF_PERMISSIONS],
      enabledServices: [...ALL_SERVICE_IDS],
      salt,
      passwordHash: hashPassword(password, salt),
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
    });
    accounts.push(adminAccount);
    writeAccounts(accounts);
    logSecurityEvent({
      type: 'admin_bootstrapped',
      actorEmail: adminAccount.email,
      ip: clientIp,
      detail: 'Initial administrator account claimed and locked.',
    });

    const token = createSessionToken(adminAccount.uid);
    setSessionCookie(req, res, token);
    res.setHeader('Cache-Control', 'no-store');
    res.status(201).json({ ok: true, token, user: publicAccount(adminAccount) });
  });

  app.get('/api/auth/me', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const acc = getAuthenticatedAccount(req);
    res.json({ user: acc ? publicAccount(acc) : null });
  });

  app.post('/api/auth/signup', (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (GOOGLE_ONLY_ACCESS) {
      logSecurityEvent({ type: 'access_denied', ip: clientIp, detail: 'Blocked public signup while Google-only access is active.' });
      res.status(403).json({ ok: false, code: 'auth/google-only', error: 'Public registration is closed. Use an authorized Google account.' });
      return;
    }
    if (checkBucket(authBuckets, clientIp, AUTH_MAX)) {
      res.status(429).json({ ok: false, code: 'auth/too-many-requests', error: 'Too many attempts.' });
      return;
    }

    const email = cleanField(req.body?.email, 160).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const rawName = cleanField(req.body?.displayName, 80);
    const rawPlan = cleanField(req.body?.planId, 24) as PlanTierId;
    const planId: PlanTierId = VALID_PLANS.has(rawPlan) && rawPlan !== 'custom' ? rawPlan : 'free';
    const captchaProof = cleanField(req.body?.captchaProof, 512);

    if (!verifyCaptchaProofToken(captchaProof, clientIp)) {
      res.status(403).json({ ok: false, code: 'auth/captcha-required', error: 'Human verification required.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ ok: false, code: 'auth/invalid-email', error: 'Invalid email address.' });
      return;
    }
    if (!isStrongPassword(password)) {
      res.status(400).json({ ok: false, code: 'auth/weak-password', error: 'Password does not meet security rules.' });
      return;
    }

    const accounts = readAccounts();
    if (accounts.some((a) => a.email === email)) {
      res.status(409).json({ ok: false, code: 'auth/email-already-in-use', error: 'Email already registered.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const account = normalizeAccount({
      uid: `lb_${crypto.randomBytes(12).toString('hex')}`,
      email,
      displayName: rawName || email.split('@')[0] || 'LocalBoost Client',
      companyName: rawName || email.split('@')[0] || 'Local Business',
      role: 'client',
      status: 'active',
      planId,
      credits: planId === 'growth' ? 2000 : planId === 'pro' ? 3000 : 60,
      permissions: [],
      enabledServices: [...PLAN_DEFAULT_SERVICES[planId]],
      salt,
      passwordHash: hashPassword(password, salt),
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
    });
    accounts.push(account);
    writeAccounts(accounts);
    logSecurityEvent({
      type: 'client_created',
      actorEmail: account.email,
      targetEmail: account.email,
      ip: clientIp,
      detail: `Client self-signup on ${planId} plan.`,
    });

    const token = createSessionToken(account.uid);
    setSessionCookie(req, res, token);
    res.setHeader('Cache-Control', 'no-store');
    res.status(201).json({ ok: true, token, user: publicAccount(account) });
  });

  app.post('/api/auth/login', (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (GOOGLE_ONLY_ACCESS) {
      logSecurityEvent({ type: 'access_denied', ip: clientIp, detail: 'Blocked password login while Google-only access is active.' });
      res.status(403).json({ ok: false, code: 'auth/google-only', error: 'Access is currently reserved for authorized Google accounts.' });
      return;
    }
    if (checkBucket(authBuckets, clientIp, AUTH_MAX)) {
      res.status(429).json({ ok: false, code: 'auth/too-many-requests', error: 'Too many attempts.' });
      return;
    }

    const email = cleanField(req.body?.email, 160).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const captchaProof = cleanField(req.body?.captchaProof, 512);

    if (!verifyCaptchaProofToken(captchaProof, clientIp)) {
      res.status(403).json({ ok: false, code: 'auth/captcha-required', error: 'Human verification required.' });
      return;
    }

    const accounts = readAccounts();
    const idx = accounts.findIndex((a) => a.email === email);
    if (idx === -1) {
      hashPassword(password || 'placeholder', '00'.repeat(16));
      logSecurityEvent({
        type: 'login_failed',
        targetEmail: email || 'unknown',
        ip: clientIp,
        detail: 'Sign-in attempt for unknown account.',
      });
      res.status(401).json({ ok: false, code: 'auth/invalid-credential', error: 'Incorrect email or password.' });
      return;
    }

    const account = accounts[idx];
    if (account.status === 'suspended') {
      logSecurityEvent({
        type: 'access_denied',
        targetEmail: account.email,
        ip: clientIp,
        detail: 'Suspended account attempted sign-in.',
      });
      res.status(403).json({ ok: false, code: 'auth/account-suspended', error: 'Account suspended. Contact administrator.' });
      return;
    }

    if (account.lockedUntil && Date.now() < new Date(account.lockedUntil).getTime()) {
      logSecurityEvent({
        type: 'account_locked',
        targetEmail: account.email,
        ip: clientIp,
        detail: 'Blocked login attempt during active brute-force lockout.',
      });
      res.status(423).json({ ok: false, code: 'auth/account-locked', error: 'Account temporarily locked due to repeated failed attempts.' });
      return;
    }

    const candidateHash = hashPassword(password, account.salt);
    if (!safeEqualStr(candidateHash, account.passwordHash)) {
      const nextFails = (account.failedLogins || 0) + 1;
      const shouldLock = nextFails >= MAX_FAILED_LOGINS;
      accounts[idx] = {
        ...account,
        failedLogins: shouldLock ? 0 : nextFails,
        lockedUntil: shouldLock ? new Date(Date.now() + LOCKOUT_DURATION_MS).toISOString() : null,
      };
      writeAccounts(accounts);
      logSecurityEvent({
        type: shouldLock ? 'account_locked' : 'login_failed',
        targetEmail: account.email,
        ip: clientIp,
        detail: shouldLock
          ? 'Locked for 15 minutes after 5 failed password attempts.'
          : `Failed password attempt (${nextFails}/${MAX_FAILED_LOGINS}).`,
      });
      res.status(shouldLock ? 423 : 401).json({
        ok: false,
        code: shouldLock ? 'auth/account-locked' : 'auth/invalid-credential',
        error: shouldLock ? 'Account temporarily locked due to repeated failed attempts.' : 'Incorrect email or password.',
      });
      return;
    }

    accounts[idx] = {
      ...account,
      failedLogins: 0,
      lockedUntil: null,
      lastLoginAt: new Date().toISOString(),
    };
    writeAccounts(accounts);
    logSecurityEvent({
      type: 'login_success',
      actorEmail: account.email,
      ip: clientIp,
      detail: `Signed in as ${account.role}.`,
    });

    const token = createSessionToken(account.uid);
    setSessionCookie(req, res, token);
    res.setHeader('Cache-Control', 'no-store');
    res.json({ ok: true, token, user: publicAccount(accounts[idx]) });
  });

  app.post('/api/auth/logout', (req: Request, res: Response) => {
    clearSessionCookie(req, res);
    res.json({ ok: true });
  });

  app.post('/api/auth/reset-password', (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (checkBucket(authBuckets, clientIp, AUTH_MAX)) {
      res.status(429).json({ ok: false, code: 'auth/too-many-requests', error: 'Too many attempts.' });
      return;
    }
    const email = cleanField(req.body?.email, 160).toLowerCase();
    const captchaProof = cleanField(req.body?.captchaProof, 512);
    if (!verifyCaptchaProofToken(captchaProof, clientIp)) {
      res.status(403).json({ ok: false, code: 'auth/captcha-required', error: 'Human verification required.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ ok: false, code: 'auth/invalid-email', error: 'Invalid email address.' });
      return;
    }
    res.json({ ok: true });
  });

  app.patch('/api/auth/profile', (req: Request, res: Response) => {
    const current = getAuthenticatedAccount(req);
    if (!current) {
      res.status(401).json({ ok: false, error: 'Authentication required.' });
      return;
    }
    const accounts = readAccounts();
    const idx = accounts.findIndex((a) => a.uid === current.uid);
    if (idx === -1) {
      res.status(404).json({ ok: false, error: 'Account not found.' });
      return;
    }
    if (typeof req.body?.displayName === 'string') {
      const cleanName = cleanField(req.body.displayName, 80);
      if (cleanName) accounts[idx].displayName = cleanName;
    }
    if (typeof req.body?.credits === 'number' && Number.isFinite(req.body.credits)) {
      const requested = Math.round(req.body.credits);
      const maxDelta = current.role === 'admin' ? 100000 : 200;
      const clamped = Math.max(0, Math.min(10000, Math.min(current.credits + maxDelta, requested)));
      accounts[idx].credits = clamped;
    }
    writeAccounts(accounts);
    res.json({ ok: true, user: publicAccount(accounts[idx]) });
  });

  // ── Admin & Supervised Team RBAC Management Endpoints ──
  app.get('/api/admin/users', (req: Request, res: Response) => {
    const current = getAuthenticatedAccount(req);
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!current || !(hasPermission(current, 'manage_clients') || hasPermission(current, 'manage_entitlements') || hasPermission(current, 'view_reports'))) {
      logSecurityEvent({
        type: 'access_denied',
        actorEmail: current?.email,
        ip: clientIp,
        detail: 'Unauthorized read attempt on /api/admin/users.',
      });
      res.status(current ? 403 : 401).json({ ok: false, error: 'Forbidden.' });
      return;
    }
    const accounts = readAccounts();
    const visible = current.role === 'admin' ? accounts : accounts.filter((a) => a.role === 'client');
    res.setHeader('Cache-Control', 'no-store');
    res.json({ ok: true, users: visible.map(publicAccount) });
  });

  app.post('/api/admin/team', (req: Request, res: Response) => {
    const current = getAuthenticatedAccount(req);
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!current || current.role !== 'admin') {
      logSecurityEvent({
        type: 'access_denied',
        actorEmail: current?.email,
        ip: clientIp,
        detail: 'Non-admin attempted to create supervised team member.',
      });
      res.status(current ? 403 : 401).json({ ok: false, error: 'Administrator access required.' });
      return;
    }
    const email = cleanField(req.body?.email, 160).toLowerCase();
    const displayName = cleanField(req.body?.displayName, 80);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const permissions = sanitizePermissions(req.body?.permissions);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !displayName) {
      res.status(400).json({ ok: false, error: 'Valid name and Google email are required.' });
      return;
    }
    if (password && !isStrongPassword(password)) {
      res.status(400).json({ ok: false, error: 'Password must be 8+ chars with upper, lower, digit, and special character.' });
      return;
    }
    const accounts = readAccounts();
    if (accounts.some((a) => a.email === email)) {
      res.status(409).json({ ok: false, error: 'An account with this email already exists.' });
      return;
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const staffAccount = normalizeAccount({
      uid: `lb_staff_${crypto.randomBytes(10).toString('hex')}`,
      email,
      displayName,
      companyName: 'LocalBoost Team',
      role: 'staff',
      status: 'active',
      planId: 'pro',
      credits: 2000,
      permissions,
      enabledServices: [...ALL_SERVICE_IDS],
      salt,
      passwordHash: hashPassword(password || crypto.randomBytes(32).toString('hex'), salt),
      authProvider: password ? 'password' : 'google',
      createdAt: new Date().toISOString(),
    });
    accounts.push(staffAccount);
    writeAccounts(accounts);
    logSecurityEvent({
      type: 'team_created',
      actorEmail: current.email,
      targetEmail: staffAccount.email,
      ip: clientIp,
      detail: `Created supervised team user with ${permissions.length} permission(s).`,
    });
    res.status(201).json({ ok: true, user: publicAccount(staffAccount) });
  });

  app.patch('/api/admin/team/:uid', (req: Request, res: Response) => {
    const current = getAuthenticatedAccount(req);
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!current || current.role !== 'admin') {
      res.status(current ? 403 : 401).json({ ok: false, error: 'Administrator access required.' });
      return;
    }
    const uid = cleanField(req.params.uid, 80);
    const accounts = readAccounts();
    const idx = accounts.findIndex((a) => a.uid === uid && a.role === 'staff');
    if (idx === -1) {
      res.status(404).json({ ok: false, error: 'Team member not found.' });
      return;
    }
    if (req.body?.permissions !== undefined) {
      accounts[idx].permissions = sanitizePermissions(req.body.permissions);
    }
    if (typeof req.body?.status === 'string' && VALID_STATUSES.has(req.body.status as AccountStatus)) {
      accounts[idx].status = req.body.status as AccountStatus;
    }
    if (typeof req.body?.displayName === 'string') {
      const cleanName = cleanField(req.body.displayName, 80);
      if (cleanName) accounts[idx].displayName = cleanName;
    }
    if (req.body?.unlock === true) {
      accounts[idx].failedLogins = 0;
      accounts[idx].lockedUntil = null;
    }
    writeAccounts(accounts);
    logSecurityEvent({
      type: 'team_updated',
      actorEmail: current.email,
      targetEmail: accounts[idx].email,
      ip: clientIp,
      detail: `Updated permissions (${accounts[idx].permissions.length}) / status (${accounts[idx].status}).`,
    });
    res.json({ ok: true, user: publicAccount(accounts[idx]) });
  });

  app.post('/api/admin/clients', (req: Request, res: Response) => {
    const current = getAuthenticatedAccount(req);
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!current || !hasPermission(current, 'manage_clients')) {
      logSecurityEvent({
        type: 'access_denied',
        actorEmail: current?.email,
        ip: clientIp,
        detail: 'Unauthorized attempt to create client account.',
      });
      res.status(current ? 403 : 401).json({ ok: false, error: 'Permission manage_clients required.' });
      return;
    }
    const email = cleanField(req.body?.email, 160).toLowerCase();
    const displayName = cleanField(req.body?.displayName, 80);
    const companyName = cleanField(req.body?.companyName, 120) || displayName;
    const city = cleanField(req.body?.city, 80);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const rawPlan = cleanField(req.body?.planId, 24) as PlanTierId;
    const planId: PlanTierId = VALID_PLANS.has(rawPlan) ? rawPlan : 'growth';
    const rawServices = req.body?.enabledServices !== undefined
      ? sanitizeServices(req.body.enabledServices)
      : [...PLAN_DEFAULT_SERVICES[planId]];

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !displayName) {
      res.status(400).json({ ok: false, error: 'Valid contact name and Google email are required.' });
      return;
    }
    if (password && !isStrongPassword(password)) {
      res.status(400).json({ ok: false, error: 'Password must be 8+ chars with upper, lower, digit, and special character.' });
      return;
    }
    const accounts = readAccounts();
    if (accounts.some((a) => a.email === email)) {
      res.status(409).json({ ok: false, error: 'An account with this email already exists.' });
      return;
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const clientAccount = normalizeAccount({
      uid: `lb_cli_${crypto.randomBytes(10).toString('hex')}`,
      email,
      displayName,
      companyName,
      city,
      role: 'client',
      status: 'active',
      planId,
      credits: planId === 'growth' ? 2000 : planId === 'pro' ? 3000 : 100,
      permissions: [],
      enabledServices: rawServices,
      salt,
      passwordHash: hashPassword(password || crypto.randomBytes(32).toString('hex'), salt),
      authProvider: password ? 'password' : 'google',
      createdAt: new Date().toISOString(),
    });
    accounts.push(clientAccount);
    writeAccounts(accounts);

    // Initialize client Local SEO state
    const seoStore = readLocalSeoStore();
    seoStore[clientAccount.uid] = {
      ...DEFAULT_LOCAL_SEO_STATE,
      businessName: companyName,
      city: city || 'Local Area',
      updatedAt: new Date().toISOString(),
    };
    writeLocalSeoStore(seoStore);

    logSecurityEvent({
      type: 'client_created',
      actorEmail: current.email,
      targetEmail: clientAccount.email,
      ip: clientIp,
      detail: `Created client (${planId}) with ${rawServices.length} authorized service(s).`,
    });
    res.status(201).json({ ok: true, user: publicAccount(clientAccount) });
  });

  app.patch('/api/admin/clients/:uid/entitlements', (req: Request, res: Response) => {
    const current = getAuthenticatedAccount(req);
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!current || !hasPermission(current, 'manage_entitlements')) {
      logSecurityEvent({
        type: 'access_denied',
        actorEmail: current?.email,
        ip: clientIp,
        detail: 'Unauthorized attempt to modify client entitlements.',
      });
      res.status(current ? 403 : 401).json({ ok: false, error: 'Permission manage_entitlements required.' });
      return;
    }
    const uid = cleanField(req.params.uid, 80);
    const accounts = readAccounts();
    const idx = accounts.findIndex((a) => a.uid === uid && a.role === 'client');
    if (idx === -1) {
      res.status(404).json({ ok: false, error: 'Client account not found.' });
      return;
    }
    if (typeof req.body?.planId === 'string' && VALID_PLANS.has(req.body.planId as PlanTierId)) {
      accounts[idx].planId = req.body.planId as PlanTierId;
    }
    if (req.body?.enabledServices !== undefined) {
      accounts[idx].enabledServices = sanitizeServices(req.body.enabledServices);
    }
    if (typeof req.body?.status === 'string' && VALID_STATUSES.has(req.body.status as AccountStatus)) {
      accounts[idx].status = req.body.status as AccountStatus;
    }
    if (typeof req.body?.companyName === 'string') {
      const cleanComp = cleanField(req.body.companyName, 120);
      if (cleanComp) accounts[idx].companyName = cleanComp;
    }
    if (typeof req.body?.city === 'string') {
      accounts[idx].city = cleanField(req.body.city, 80);
    }
    if (req.body?.unlock === true) {
      accounts[idx].failedLogins = 0;
      accounts[idx].lockedUntil = null;
    }
    writeAccounts(accounts);
    logSecurityEvent({
      type: 'entitlements_updated',
      actorEmail: current.email,
      targetEmail: accounts[idx].email,
      ip: clientIp,
      detail: `Set plan=${accounts[idx].planId}, status=${accounts[idx].status}, services=${accounts[idx].enabledServices.length}.`,
    });
    res.json({ ok: true, user: publicAccount(accounts[idx]) });
  });

  app.delete('/api/admin/users/:uid', (req: Request, res: Response) => {
    const current = getAuthenticatedAccount(req);
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!current || current.role !== 'admin') {
      res.status(current ? 403 : 401).json({ ok: false, error: 'Administrator access required.' });
      return;
    }
    const uid = cleanField(req.params.uid, 80);
    if (uid === current.uid) {
      res.status(400).json({ ok: false, error: 'Cannot delete the active administrator account.' });
      return;
    }
    const accounts = readAccounts();
    const target = accounts.find((a) => a.uid === uid);
    if (!target) {
      res.status(404).json({ ok: false, error: 'Account not found.' });
      return;
    }
    writeAccounts(accounts.filter((a) => a.uid !== uid));
    logSecurityEvent({
      type: 'user_deleted',
      actorEmail: current.email,
      targetEmail: target.email,
      ip: clientIp,
      detail: `Removed ${target.role} account.`,
    });
    res.json({ ok: true });
  });

  app.get('/api/admin/security-events', (req: Request, res: Response) => {
    const current = getAuthenticatedAccount(req);
    if (!current || !hasPermission(current, 'view_security_logs')) {
      res.status(current ? 403 : 401).json({ ok: false, error: 'Permission view_security_logs required.' });
      return;
    }
    res.setHeader('Cache-Control', 'no-store');
    res.json({ ok: true, events: readSecurityEvents().slice(0, 100) });
  });

  // ── Client & Authorized Local SEO Workspace State Endpoints ──
  app.get('/api/client/workspace', (req: Request, res: Response) => {
    const current = getAuthenticatedAccount(req);
    if (!current) {
      res.status(401).json({ ok: false, error: 'Authentication required.' });
      return;
    }
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      user: publicAccount(current),
    });
  });

  app.get('/api/client/local-seo', (req: Request, res: Response) => {
    const current = getAuthenticatedAccount(req);
    if (!current) {
      res.status(401).json({ ok: false, error: 'Authentication required.' });
      return;
    }
    const requestedUid = cleanField(req.query.uid, 80);
    let targetUid = current.uid;
    if (requestedUid && requestedUid !== current.uid) {
      if (!(current.role === 'admin' || hasPermission(current, 'manage_local_seo') || hasPermission(current, 'manage_reviews') || hasPermission(current, 'manage_posts') || hasPermission(current, 'manage_clients'))) {
        res.status(403).json({ ok: false, error: 'Forbidden.' });
        return;
      }
      targetUid = requestedUid;
    } else if (!hasAnyLocalSeoService(current)) {
      res.status(403).json({ ok: false, error: 'Local SEO service is not enabled for this account.' });
      return;
    }

    const store = readLocalSeoStore();
    const accounts = readAccounts();
    const owner = accounts.find((a) => a.uid === targetUid);
    const existing = store[targetUid];
    const state: LocalSeoClientState = existing || {
      ...DEFAULT_LOCAL_SEO_STATE,
      businessName: owner?.companyName || owner?.displayName || DEFAULT_LOCAL_SEO_STATE.businessName,
      city: owner?.city || DEFAULT_LOCAL_SEO_STATE.city,
      updatedAt: new Date().toISOString(),
    };
    res.setHeader('Cache-Control', 'no-store');
    res.json({ ok: true, state });
  });

  app.put('/api/client/local-seo', (req: Request, res: Response) => {
    const current = getAuthenticatedAccount(req);
    if (!current) {
      res.status(401).json({ ok: false, error: 'Authentication required.' });
      return;
    }
    const requestedUid = cleanField(req.body?.uid, 80);
    let targetUid = current.uid;
    if (requestedUid && requestedUid !== current.uid) {
      if (!(current.role === 'admin' || hasPermission(current, 'manage_local_seo') || hasPermission(current, 'manage_reviews') || hasPermission(current, 'manage_posts'))) {
        res.status(403).json({ ok: false, error: 'Forbidden.' });
        return;
      }
      targetUid = requestedUid;
    } else if (!hasAnyLocalSeoService(current)) {
      res.status(403).json({ ok: false, error: 'Local SEO service is not enabled for this account.' });
      return;
    }

    const incoming = req.body?.state as Partial<LocalSeoClientState> | undefined;
    if (!incoming || typeof incoming !== 'object') {
      res.status(400).json({ ok: false, error: 'Missing Local SEO state payload.' });
      return;
    }
    const store = readLocalSeoStore();
    const prev = store[targetUid] || { ...DEFAULT_LOCAL_SEO_STATE };
    const merged: LocalSeoClientState = {
      businessName: cleanField(incoming.businessName, 120) || prev.businessName,
      city: cleanField(incoming.city, 80) || prev.city,
      primaryKeyword: cleanField(incoming.primaryKeyword, 80) || prev.primaryKeyword,
      auditChecks: incoming.auditChecks && typeof incoming.auditChecks === 'object'
        ? Object.fromEntries(
            Object.entries(incoming.auditChecks)
              .slice(0, 40)
              .filter(([, v]) => v === 'ok' || v === 'fix' || v === 'warn')
              .map(([k, v]) => [cleanField(k, 40), v as 'ok' | 'fix' | 'warn']),
          )
        : prev.auditChecks,
      reviewRequestsSent: typeof incoming.reviewRequestsSent === 'number' && Number.isFinite(incoming.reviewRequestsSent)
        ? Math.max(0, Math.min(300, Math.round(incoming.reviewRequestsSent)))
        : prev.reviewRequestsSent,
      reviewRequestsQuota: 300,
      reactivationSent: typeof incoming.reactivationSent === 'number' && Number.isFinite(incoming.reactivationSent)
        ? Math.max(0, Math.min(300, Math.round(incoming.reactivationSent)))
        : prev.reactivationSent,
      reactivationQuota: 300,
      weeklyPostsPublished: typeof incoming.weeklyPostsPublished === 'number' && Number.isFinite(incoming.weeklyPostsPublished)
        ? Math.max(0, Math.min(10, Math.round(incoming.weeklyPostsPublished)))
        : prev.weeklyPostsPublished,
      weeklyPostsGoal: 3,
      weeklyPhotosPublished: typeof incoming.weeklyPhotosPublished === 'number' && Number.isFinite(incoming.weeklyPhotosPublished)
        ? Math.max(0, Math.min(10, Math.round(incoming.weeklyPhotosPublished)))
        : prev.weeklyPhotosPublished,
      weeklyPhotosGoal: 3,
      autoReplyEnabled: typeof incoming.autoReplyEnabled === 'boolean' ? incoming.autoReplyEnabled : prev.autoReplyEnabled,
      protectionEnabled: typeof incoming.protectionEnabled === 'boolean' ? incoming.protectionEnabled : prev.protectionEnabled,
      whatsappAlertNumber: cleanField(incoming.whatsappAlertNumber, 32),
      protectionAlerts: Array.isArray(incoming.protectionAlerts)
        ? incoming.protectionAlerts.slice(0, 30).map((a) => ({
            id: cleanField(a?.id, 40) || `alt_${Date.now()}`,
            field: cleanField(a?.field, 60),
            message: cleanField(a?.message, 240),
            at: cleanField(a?.at, 40),
            resolved: Boolean(a?.resolved),
          }))
        : prev.protectionAlerts,
      citationsActive: typeof incoming.citationsActive === 'number' && Number.isFinite(incoming.citationsActive)
        ? Math.max(0, Math.min(120, Math.round(incoming.citationsActive)))
        : prev.citationsActive,
      citationsTarget: incoming.citationsTarget === 20 || incoming.citationsTarget === 45 || incoming.citationsTarget === 120
        ? incoming.citationsTarget
        : prev.citationsTarget,
      directoryItems: Array.isArray(incoming.directoryItems)
        ? incoming.directoryItems.slice(0, 40).map((d) => ({
            id: cleanField(d?.id, 40),
            name: cleanField(d?.name, 80),
            phase: d?.phase === 20 || d?.phase === 45 || d?.phase === 120 ? d.phase : 20,
            status: d?.status === 'verified' || d?.status === 'pending' || d?.status === 'mismatch' ? d.status : 'pending',
            napOk: Boolean(d?.napOk),
          }))
        : prev.directoryItems,
      aiCitations: Array.isArray(incoming.aiCitations)
        ? incoming.aiCitations.slice(0, 8).map((c) => ({
            engine: cleanField(c?.engine, 40),
            status: cleanField(c?.status, 40),
            cited: Boolean(c?.cited),
            pct: typeof c?.pct === 'number' ? Math.max(0, Math.min(100, Math.round(c.pct))) : 0,
          }))
        : prev.aiCitations,
      scheduledPosts: Array.isArray(incoming.scheduledPosts)
        ? incoming.scheduledPosts.slice(0, 60).map((p) => ({
            id: cleanField(p?.id, 40) || `post_${Date.now()}`,
            day: typeof p?.day === 'number' ? Math.max(1, Math.min(31, Math.round(p.day))) : 1,
            title: cleanField(p?.title, 120),
            type: p?.type === 'Offer' || p?.type === 'Event' || p?.type === 'Photo' || p?.type === 'Video' ? p.type : 'Update',
          }))
        : prev.scheduledPosts,
      updatedAt: new Date().toISOString(),
    };
    store[targetUid] = merged;
    writeLocalSeoStore(store);
    res.json({ ok: true, state: merged });
  });

  // ── Service 01 (App-Only): Prospection des clients ─────────────────────────
  const PROSPECT_NON_OWN_HOSTS = [
    'facebook.com', 'fb.com', 'instagram.com', 'tiktok.com', 'linkedin.com',
    'twitter.com', 'x.com', 'youtube.com', 'linktr.ee', 'wa.me', 'whatsapp.com',
    'pagesjaunes.fr', 'yelp.', 'tripadvisor.', 'planity.com', 'doctolib.fr',
    'treatwell.', 'google.com', 'goo.gl', 'thefork.', 'lafourchette.',
    'ubereats.', 'deliveroo.', 'foursquare.com', 'societe.com', 'kompass.com',
    'wixsite.com', 'sites.google.com', 'wordpress.com', 'blogspot.', 'weebly.com',
    'jimdosite.com', 'jimdo.com', 'sitew.com', 'e-monsite.com', 'business.site',
    'webflow.io', 'vercel.app', 'netlify.app', 'github.io', 'myshopify.com',
    'canva.site', 'notion.site',
  ];

  const classifyProspectWebsite = (rawUrl?: string | null): { presence: 'none' | 'social_only' | 'directory_only' | 'free_subdomain' | 'own_domain'; hasOwn: boolean } => {
    const clean = (rawUrl || '').trim().toLowerCase();
    if (!clean) return { presence: 'none', hasOwn: false };
    let host = clean;
    try {
      host = new URL(clean.startsWith('http') ? clean : `https://${clean}`).hostname.toLowerCase();
    } catch {
      host = clean.replace(/^https?:\/\//, '').split('/')[0] || '';
    }
    if (/facebook|fb\.com|instagram|tiktok|linkedin|twitter|x\.com|youtube|linktr\.ee|wa\.me|whatsapp/.test(host)) {
      return { presence: 'social_only', hasOwn: false };
    }
    if (/wixsite|sites\.google|wordpress\.com|blogspot|weebly|jimdo|sitew|e-monsite|business\.site|webflow\.io|vercel\.app|netlify\.app|github\.io|myshopify|canva\.site|notion\.site/.test(host)) {
      return { presence: 'free_subdomain', hasOwn: false };
    }
    if (/pagesjaunes|yelp|tripadvisor|planity|doctolib|treatwell|google\.|goo\.gl|thefork|lafourchette|ubereats|deliveroo|foursquare|societe\.com|kompass/.test(host) || PROSPECT_NON_OWN_HOSTS.some((d) => host.includes(d))) {
      return { presence: 'directory_only', hasOwn: false };
    }
    return host.includes('.') ? { presence: 'own_domain', hasOwn: true } : { presence: 'none', hasOwn: false };
  };

  const canAccessProspecting = (acc: StoredAccount | null): boolean =>
    Boolean(acc && acc.status === 'active' && (acc.role === 'admin' || hasPermission(acc, 'manage_local_seo')));

  const readProspectingState = () => {
    try {
      if (!fs.existsSync(PROSPECTING_FILE)) return null;
      const parsed = JSON.parse(fs.readFileSync(PROSPECTING_FILE, 'utf8'));
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      return null;
    }
  };

  const writeProspectingState = (payload: Record<string, unknown>) => {
    fs.mkdirSync(USERS_DATA_DIR, { recursive: true });
    const tmp = `${PROSPECTING_FILE}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(payload, null, 2), 'utf8');
    fs.renameSync(tmp, PROSPECTING_FILE);
  };

  app.get('/api/prospecting/state', (req: Request, res: Response) => {
    const current = getAuthenticatedAccount(req);
    if (!current) {
      res.status(401).json({ ok: false, error: 'Authentication required.' });
      return;
    }
    if (!canAccessProspecting(current)) {
      res.status(403).json({ ok: false, error: 'Prospecting access requires Local SEO permission.' });
      return;
    }
    const mapsKeyAvailable = Boolean((process.env.GOOGLE_MAPS_API_KEY || process.env.VITE_GOOGLE_MAPS_API_KEY || '').trim());
    const geminiAvailable = Boolean((process.env.GEMINI_API_KEY || '').trim());
    res.json({ ok: true, state: readProspectingState(), mapsKeyAvailable, geminiAvailable });
  });

  app.put('/api/prospecting/state', (req: Request, res: Response) => {
    const current = getAuthenticatedAccount(req);
    if (!current) {
      res.status(401).json({ ok: false, error: 'Authentication required.' });
      return;
    }
    if (!canAccessProspecting(current)) {
      res.status(403).json({ ok: false, error: 'Prospecting access requires Local SEO permission.' });
      return;
    }
    const body = req.body?.state;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid state payload.' });
      return;
    }
    const serialized = JSON.stringify(body);
    if (serialized.length > 5_000_000) {
      res.status(413).json({ ok: false, error: 'Prospecting state too large.' });
      return;
    }
    const saved = {
      agencyName: cleanField((body as { agencyName?: unknown }).agencyName, 100) || 'LocalBoost',
      batches: Array.isArray((body as { batches?: unknown[] }).batches) ? (body as { batches: unknown[] }).batches.slice(0, 60) : [],
      prospects: Array.isArray((body as { prospects?: unknown[] }).prospects) ? (body as { prospects: unknown[] }).prospects.slice(0, 500) : [],
      updatedAt: new Date().toISOString(),
    };
    writeProspectingState(saved);
    res.json({ ok: true, state: saved });
  });

  // In-memory TTL cache for public OpenStreetMap geocoding & nearby business lookups
  const geoCache = new Map<string, { expiresAt: number; payload: unknown }>();
  const GEO_CACHE_TTL_MS = 30 * 60 * 1000;
  function readGeoCache<T>(key: string): T | null {
    const entry = geoCache.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      geoCache.delete(key);
      return null;
    }
    return entry.payload as T;
  }
  function writeGeoCache(key: string, payload: unknown): void {
    if (geoCache.size >= 250) {
      const oldestKey = geoCache.keys().next().value;
      if (oldestKey) geoCache.delete(oldestKey);
    }
    geoCache.set(key, { expiresAt: Date.now() + GEO_CACHE_TTL_MS, payload });
  }

  app.get('/api/geocode', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Too many geocoding requests.' });
      return;
    }
    const q = cleanField(typeof req.query.q === 'string' ? req.query.q : '', 180);
    if (q.length < 2) {
      res.status(400).json({ ok: false, error: 'Missing query parameter q.' });
      return;
    }
    const cacheKey = `geo:${q.toLowerCase()}`;
    const cached = readGeoCache<{ lat: number; lng: number; displayName: string }>(cacheKey);
    if (cached) {
      res.json({ ok: true, cached: true, ...cached });
      return;
    }
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&addressdetails=1&q=${encodeURIComponent(q)}`;
      const upstream = await fetch(url, {
        headers: { 'User-Agent': 'LocalBoost-App/1.0 (https://localboost.app)' },
        signal: AbortSignal.timeout(6000),
      });
      if (!upstream.ok) {
        res.status(502).json({ ok: false, error: 'Geocoding upstream error.' });
        return;
      }
      const rows = (await upstream.json()) as Array<{ lat?: string; lon?: string; display_name?: string }>;
      const first = rows[0];
      if (!first || !first.lat || !first.lon) {
        res.status(404).json({ ok: false, error: 'Location not found.' });
        return;
      }
      const lat = Number(first.lat);
      const lng = Number(first.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        res.status(502).json({ ok: false, error: 'Invalid coordinates returned.' });
        return;
      }
      const payload = { lat, lng, displayName: cleanField(first.display_name || q, 220) };
      writeGeoCache(cacheKey, payload);
      res.json({ ok: true, ...payload });
    } catch {
      res.status(504).json({ ok: false, error: 'Geocoding lookup timed out.' });
    }
  });

  function keywordToOsmSelectors(rawKeyword: string): string[] {
    const k = rawKeyword.toLowerCase();
    if (/barb|coiff|hair|salon|cheveu/.test(k)) {
      return ['["shop"="hairdresser"]', '["amenity"="barber"]', '["shop"="beauty"]'];
    }
    if (/dentist|dentaire|dental/.test(k)) {
      return ['["amenity"="dentist"]', '["healthcare"="dentist"]'];
    }
    if (/caf[eé]|coffee|boulanger|bakery/.test(k)) {
      return ['["amenity"="cafe"]', '["shop"="bakery"]', '["shop"="coffee"]'];
    }
    if (/restaurant|pizza|bistro|brasserie|burger/.test(k)) {
      return ['["amenity"="restaurant"]', '["amenity"="fast_food"]'];
    }
    if (/plomb|plumb|chauffag|hvac|electri|serrur|locksmith|artisan/.test(k)) {
      return ['["craft"="plumber"]', '["craft"="electrician"]', '["craft"="locksmith"]', '["craft"]'];
    }
    if (/nettoy|tapis|vitre|clean|m[eé]nag|pressing|laundr|carpet/.test(k)) {
      return ['["shop"="dry_cleaning"]', '["shop"="laundry"]', '["craft"="cleaning"]', '["office"="company"]'];
    }
    if (/immo|real estate|agence/.test(k)) {
      return ['["office"="estate_agent"]', '["office"="company"]'];
    }
    if (/auto|garage|carrosser|mechanic|voiture/.test(k)) {
      return ['["shop"="car_repair"]', '["shop"="car"]', '["craft"="car_painter"]'];
    }
    if (/avocat|lawyer|notair|comptab|account/.test(k)) {
      return ['["office"="lawyer"]', '["office"="accountant"]', '["office"="notary"]'];
    }
    if (/pharmaci|optic|m[eé]decin|clinic|doctor|kin[eé]/.test(k)) {
      return ['["amenity"="pharmacy"]', '["amenity"="clinic"]', '["amenity"="doctors"]', '["shop"="optician"]'];
    }
    if (/hotel|h[oô]tel/.test(k)) {
      return ['["tourism"="hotel"]', '["tourism"="guest_house"]'];
    }
    return ['["shop"]', '["office"]', '["craft"]'];
  }

  app.get('/api/nearby-places', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Too many nearby place requests.' });
      return;
    }
    const lat = Number(req.query.lat);
    const lng = Number(req.query.lng);
    const radius = Math.max(500, Math.min(12000, Math.round(Number(req.query.radius) || 3500)));
    const keyword = cleanField(typeof req.query.keyword === 'string' ? req.query.keyword : '', 100);
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      res.status(400).json({ ok: false, error: 'Invalid lat/lng parameters.' });
      return;
    }
    const selectors = keywordToOsmSelectors(keyword);
    const cacheKey = `osm:${lat.toFixed(3)}:${lng.toFixed(3)}:${radius}:${selectors.join(',')}`;
    const cached = readGeoCache<{ places: Array<{ id: string; name: string; category: string; address: string; lat: number; lng: number; website?: string; phone?: string }> }>(cacheKey);
    if (cached) {
      res.json({ ok: true, source: 'openstreetmap_live', cached: true, ...cached });
      return;
    }

    const queryParts = selectors
      .slice(0, 4)
      .map((sel) => `nwr${sel}["name"](around:${radius},${lat.toFixed(5)},${lng.toFixed(5)});`)
      .join('');
    const overpassQuery = `[out:json][timeout:6];(${queryParts});out center 24;`;
    try {
      const upstream = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        headers: {
          'User-Agent': 'LocalBoost-App/1.0 (https://localboost.app)',
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `data=${encodeURIComponent(overpassQuery)}`,
        signal: AbortSignal.timeout(7000),
      });
      if (!upstream.ok) {
        res.status(502).json({ ok: false, error: 'Overpass upstream error.' });
        return;
      }
      const data = (await upstream.json()) as {
        elements?: Array<{
          id: number;
          type: string;
          lat?: number;
          lon?: number;
          center?: { lat: number; lon: number };
          tags?: Record<string, string>;
        }>;
      };
      const seen = new Set<string>();
      const places: Array<{
        id: string;
        name: string;
        category: string;
        address: string;
        lat: number;
        lng: number;
        website?: string;
        phone?: string;
      }> = [];
      for (const el of data.elements || []) {
        const tags = el.tags || {};
        const name = cleanField(tags.name || '', 90);
        const pLat = el.lat ?? el.center?.lat;
        const pLng = el.lon ?? el.center?.lon;
        if (!name || typeof pLat !== 'number' || typeof pLng !== 'number') continue;
        const norm = name.toLowerCase();
        if (seen.has(norm)) continue;
        seen.add(norm);
        const street = [tags['addr:housenumber'], tags['addr:street']].filter(Boolean).join(' ');
        const city = tags['addr:city'] || '';
        const address = [street, city].filter(Boolean).join(', ');
        const categoryRaw = tags.shop || tags.amenity || tags.craft || tags.office || tags.tourism || 'local_business';
        const category = categoryRaw.replace(/_/g, ' ');
        places.push({
          id: `osm-${el.type}-${el.id}`,
          name,
          category,
          address,
          lat: pLat,
          lng: pLng,
          website: tags.website || tags['contact:website'] || undefined,
          phone: tags.phone || tags['contact:phone'] || undefined,
        });
        if (places.length >= 16) break;
      }
      const payload = { places };
      writeGeoCache(cacheKey, payload);
      res.json({ ok: true, source: 'openstreetmap_live', ...payload });
    } catch {
      res.status(504).json({ ok: false, error: 'Nearby business lookup timed out.' });
    }
  });

  app.post('/api/prospecting/discover', async (req: Request, res: Response) => {
    const current = getAuthenticatedAccount(req);
    if (!current) {
      res.status(401).json({ ok: false, error: 'Authentication required.' });
      return;
    }
    if (!canAccessProspecting(current)) {
      res.status(403).json({ ok: false, error: 'Prospecting access requires Local SEO permission.' });
      return;
    }
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Too many discovery requests. Please wait a moment.' });
      return;
    }

    const criteria = (req.body?.criteria || {}) as {
      scenario?: string;
      targetCount?: number;
      locations?: string[];
      categories?: string[];
      minRating?: number;
      minReviews?: number;
      maxReviews?: number | null;
      websiteFilter?: string;
      contactRequirement?: string;
    };

    const targetCount = Math.max(1, Math.min(50, Math.round(Number(criteria.targetCount) || 10)));
    const locations = Array.isArray(criteria.locations) && criteria.locations.length > 0
      ? criteria.locations.slice(0, 4).map((l) => cleanField(l, 120)).filter(Boolean)
      : ['Austin, TX · South Congress, USA'];
    const categories = Array.isArray(criteria.categories) && criteria.categories.length > 0
      ? criteria.categories.slice(0, 6).map((c) => cleanField(c, 80)).filter(Boolean)
      : ['Plombier', 'Agence immobilière', 'Restaurant'];
    const minRating = typeof criteria.minRating === 'number' ? Math.max(0, Math.min(5, criteria.minRating)) : 3.8;
    const minReviews = typeof criteria.minReviews === 'number' ? Math.max(0, Math.min(5000, Math.round(criteria.minReviews))) : 10;
    const maxReviews = typeof criteria.maxReviews === 'number' && Number.isFinite(criteria.maxReviews) ? Math.round(criteria.maxReviews) : null;
    const websiteFilter = typeof criteria.websiteFilter === 'string' ? criteria.websiteFilter : (criteria.scenario === 'no_website' ? 'no_own_domain' : 'all');

    const mapsApiKey = (process.env.GOOGLE_MAPS_API_KEY || process.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();
    if (!mapsApiKey) {
      res.json({
        ok: true,
        source: 'demo_preview',
        candidates: [],
        rejected: [],
        note: 'Clé Google Maps Platform absente côté serveur : mode aperçu interactif utilisé.',
      });
      return;
    }

    // Live Google Places API (New) Text Search (server-side proxy avoids CORS & protects API key)
    try {
      const seenPlaceIds = new Set<string>();
      const candidates: Array<{
        placeId: string;
        name: string;
        category: string;
        address: string;
        city: string;
        lat: number;
        lng: number;
        phone?: string;
        websiteUrl?: string;
        websitePresence: 'none' | 'social_only' | 'directory_only' | 'free_subdomain' | 'own_domain';
        hasOwnWebsite: boolean;
        rating: number;
        reviewsCount: number;
        photosCount: number;
        mapsUri?: string;
      }> = [];
      const rejected: Array<{ name: string; category: string; reason: string; lat?: number; lng?: number }> = [];

      outer: for (const loc of locations) {
        for (const cat of categories) {
          const textQuery = `${cat} ${loc}`;
          const gRes = await fetch('https://places.googleapis.com/v1/places:searchText', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-Goog-Api-Key': mapsApiKey,
              'X-Goog-FieldMask':
                'places.id,places.displayName,places.formattedAddress,places.location,places.nationalPhoneNumber,places.internationalPhoneNumber,places.websiteUri,places.rating,places.userRatingCount,places.googleMapsUri,places.primaryTypeDisplayName,places.photos',
            },
            body: JSON.stringify({
              textQuery,
              languageCode: 'fr',
              pageSize: 20,
            }),
            signal: AbortSignal.timeout(10000),
          });
          if (!gRes.ok) {
            if (gRes.status === 429) {
              res.status(429).json({ ok: false, error: 'Google Places API quota reached.' });
              return;
            }
            continue;
          }
          const payload = (await gRes.json()) as {
            places?: Array<{
              id?: string;
              displayName?: { text?: string };
              formattedAddress?: string;
              location?: { latitude?: number; longitude?: number };
              nationalPhoneNumber?: string;
              internationalPhoneNumber?: string;
              websiteUri?: string;
              rating?: number;
              userRatingCount?: number;
              googleMapsUri?: string;
              primaryTypeDisplayName?: { text?: string };
              photos?: unknown[];
            }>;
          };

          for (const p of payload.places || []) {
            if (!p.id || seenPlaceIds.has(p.id)) continue;
            seenPlaceIds.add(p.id);

            const name = p.displayName?.text || 'Établissement';
            const rating = typeof p.rating === 'number' ? p.rating : 0;
            const reviewsCount = typeof p.userRatingCount === 'number' ? p.userRatingCount : 0;
            const phone = p.internationalPhoneNumber || p.nationalPhoneNumber || '';
            const webClass = classifyProspectWebsite(p.websiteUri);
            const lat = p.location?.latitude;
            const lng = p.location?.longitude;
            if (typeof lat !== 'number' || typeof lng !== 'number') continue;

            if (rating < minRating) {
              rejected.push({ name, category: cat, reason: `Note ${rating.toFixed(1)} < ${minRating.toFixed(1)}`, lat, lng });
              continue;
            }
            if (reviewsCount < minReviews) {
              rejected.push({ name, category: cat, reason: `${reviewsCount} avis < ${minReviews}`, lat, lng });
              continue;
            }
            if (maxReviews !== null && reviewsCount > maxReviews) {
              rejected.push({ name, category: cat, reason: `${reviewsCount} avis > ${maxReviews}`, lat, lng });
              continue;
            }
            if ((criteria.contactRequirement === 'phone_required' || criteria.contactRequirement === 'mobile_required' || criteria.contactRequirement === 'email_and_phone') && !phone) {
              rejected.push({ name, category: cat, reason: 'Téléphone absent', lat, lng });
              continue;
            }
            if (websiteFilter === 'no_website' && p.websiteUri) {
              rejected.push({ name, category: cat, reason: 'Site web déjà présent', lat, lng });
              continue;
            }
            if (websiteFilter === 'no_own_domain' && webClass.hasOwn) {
              rejected.push({ name, category: cat, reason: 'Possède déjà un domaine propre', lat, lng });
              continue;
            }
            if (websiteFilter === 'has_website' && !webClass.hasOwn) {
              rejected.push({ name, category: cat, reason: 'Aucun domaine propre', lat, lng });
              continue;
            }

            candidates.push({
              placeId: p.id,
              name,
              category: p.primaryTypeDisplayName?.text || cat,
              address: p.formattedAddress || loc,
              city: loc,
              lat,
              lng,
              phone: phone || undefined,
              websiteUrl: p.websiteUri || undefined,
              websitePresence: webClass.presence,
              hasOwnWebsite: webClass.hasOwn,
              rating,
              reviewsCount,
              photosCount: Array.isArray(p.photos) ? p.photos.length : 0,
              mapsUri: p.googleMapsUri,
            });
            if (candidates.length >= targetCount) break outer;
          }
        }
      }

      res.json({
        ok: true,
        source: 'google_places_live',
        candidates,
        rejected: rejected.slice(0, 30),
        note: `${candidates.length} fiches réelles qualifiées via Google Places API (New).`,
      });
    } catch (err) {
      console.error('Prospecting discovery failed:', err);
      res.json({
        ok: true,
        source: 'demo_preview',
        candidates: [],
        rejected: [],
        note: 'API Google Places temporairement indisponible : mode aperçu utilisé.',
      });
    }
  });

  app.post('/api/prospecting/assistant', async (req: Request, res: Response) => {
    const current = getAuthenticatedAccount(req);
    if (!current) {
      res.status(401).json({ ok: false, error: 'Authentication required.' });
      return;
    }
    if (!canAccessProspecting(current)) {
      res.status(403).json({ ok: false, error: 'Prospecting access requires Local SEO permission.' });
      return;
    }
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Too many assistant requests.' });
      return;
    }

    const startedAt = Date.now();
    const prompt = cleanField(req.body?.prompt, 1200);
    const prospectName = cleanField(req.body?.prospectName, 120) || 'Établissement';
    const category = cleanField(req.body?.category, 80) || 'Commerce local';
    const city = cleanField(req.body?.city, 120) || 'USA';
    const hasOwnWebsite = Boolean(req.body?.hasOwnWebsite);
    const websiteLabel = cleanField(req.body?.websiteLabel, 80) || (hasOwnWebsite ? 'Domaine propre' : 'Aucun site web propre');
    const competitorName = cleanField(req.body?.competitorName, 120) || 'Concurrent principal';
    const factorTitle = cleanField(req.body?.factorTitle, 140);
    const factorCurrent = cleanField(req.body?.factorCurrent, 140);
    const factorTarget = cleanField(req.body?.factorTarget, 140);
    const factorWeight = Number(req.body?.factorWeight) || 0;

    if (!prompt) {
      res.status(400).json({ ok: false, error: 'Prompt is required.' });
      return;
    }

    const fallbackReply = (() => {
      if (factorTitle) {
        return [
          `Voici ce que l'audit LocalBoost a mesuré pour **${prospectName}** (${city}) sur le facteur **${factorTitle}** :`,
          `• **Situation actuelle :** ${factorCurrent || 'Non optimisé'} ❌`,
          `• **Cible concurrent (${competitorName}) :** ${factorTarget || 'Optimisé'} ✅`,
          `• **Impact SEO estimé :** poids **${factorWeight || 80}** (${factorWeight >= 100 ? 'fort impact' : 'gain rapide'}).`,
          '',
          '**Ce qu’il faut faire concrètement :**',
          hasOwnWebsite
            ? `1. Corriger immédiatement « ${factorTitle} » sur la fiche Google Business Profile et la page d’accueil.\n2. Comparer le résultat avec ${competitorName} après 14 jours de suivi sur la grille 25 points.\n3. Proposer l’accompagnement LocalBoost SEO Local & Avis à **100 €/mois** (3 ou 6 mois).`
            : `1. **Priorité absolue :** ${prospectName} n’a pas de site web propre (${websiteLabel}).\n2. Proposer un site vitrine LocalBoost **WEB SITES (SEO/GEO/AEO)** avec carte Google intégrée, FAQ JSON-LD et clic-appel.\n3. Coupler le site à l’optimisation Google Maps pour dépasser **${competitorName}**.`,
        ].join('\n');
      }
      return [
        `Plan d'action rapide pour **${prospectName}** (${category} · ${city}) :`,
        hasOwnWebsite
          ? `• Positionnement à améliorer face à **${competitorName}** : mise à jour des services, photos hebdomadaires, Google Posts (3/sem.) et campagne d’avis 5★.`
          : `• **Angle commercial fort — Sans site web propre (${websiteLabel}) :** créer un site local rapide relié à la fiche Google Business + optimisation SEO Local.`,
        `• **Argument d’appel :** « Vous laissez des appels et devis à ${competitorName}. Voici l’audit comparatif en 2 minutes — mise en place dès 100 €/mois (SEO) ou 139 €/mois (WEB SITES). »`,
      ].join('\n');
    })();

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.json({
        ok: true,
        source: 'localboost_engine',
        latencyMs: Date.now() - startedAt,
        reply: fallbackReply,
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction:
          'Tu es l’assistant SEO local de LocalBoost. Réponds en français, de manière claire, structurée, orientée action et prospection commerciale (concis, concret, directement exploitable au téléphone ou par e-mail). Ne mentionne jamais de concurrent logiciel externe. Ne prétends jamais avoir modifié directement une fiche Google distante.',
        input: [
          {
            type: 'text',
            text: `Prospect : ${prospectName} (${category}, ${city})
Site web : ${hasOwnWebsite ? 'Domaine propre' : websiteLabel}
Concurrent comparé : ${competitorName}
${factorTitle ? `Facteur d'audit sélectionné : ${factorTitle} (Actuel: ${factorCurrent} / Cible: ${factorTarget} / Poids: ${factorWeight})` : ''}
Demande utilisateur : ${prompt}`,
          },
        ],
        generation_config: { thinking_level: 'low' },
      });
      const reply = interaction.output_text?.trim() || fallbackReply;
      res.json({
        ok: true,
        source: 'gemini',
        latencyMs: Date.now() - startedAt,
        reply,
      });
    } catch (err) {
      console.error('Prospecting assistant error:', err);
      res.json({
        ok: true,
        source: 'localboost_engine',
        latencyMs: Date.now() - startedAt,
        reply: fallbackReply,
      });
    }
  });

  // ── MCP & AI AUTOPILOT (02 - Connexion MCP & Autopilote IA) ────────────────
  const MCP_STATE_FILE = path.join(USERS_DATA_DIR, 'localboost-mcp-autopilot.json');

  interface StoredMcpFile {
    state: McpAutopilotState;
    tokenHash: string | null;
  }

  function loadMcpStore(): StoredMcpFile {
    try {
      if (fs.existsSync(MCP_STATE_FILE)) {
        const raw = fs.readFileSync(MCP_STATE_FILE, 'utf8');
        const parsed = JSON.parse(raw) as Partial<StoredMcpFile>;
        if (parsed && parsed.state && Array.isArray(parsed.state.profiles) && parsed.state.config) {
          return {
            state: parsed.state,
            tokenHash: typeof parsed.tokenHash === 'string' ? parsed.tokenHash : null,
          };
        }
      }
    } catch (err) {
      console.error('Failed to read MCP store:', err);
    }
    return { state: createInitialMcpState(), tokenHash: null };
  }

  function saveMcpStore(store: StoredMcpFile): void {
    fs.mkdirSync(USERS_DATA_DIR, { recursive: true });
    const tmp = `${MCP_STATE_FILE}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(store, null, 2), 'utf8');
    fs.renameSync(tmp, MCP_STATE_FILE);
  }

  function hashMcpToken(rawToken: string): string {
    return crypto.createHash('sha256').update(rawToken).digest('hex');
  }

  function verifyMcpBearer(req: Request, store: StoredMcpFile): boolean {
    if (!store.tokenHash) return false;
    const header = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) return false;
    const provided = header.slice(7).trim();
    if (!provided || !provided.startsWith('lb_mcp_')) return false;
    const providedHash = Buffer.from(hashMcpToken(provided), 'hex');
    const storedHash = Buffer.from(store.tokenHash, 'hex');
    if (providedHash.length !== storedHash.length) return false;
    return crypto.timingSafeEqual(providedHash, storedHash);
  }

  function buildMcpDailyRecap(profile: McpManagedProfile, state: McpAutopilotState): McpDailyRecap {
    const comp = profile.competitors[0];
    const rankDelta = Number((profile.previousAvgRank7d - profile.avgRank).toFixed(1));
    const pendingReviews = profile.reviews.filter((r) => !r.replied).length;
    const recentWrites = state.activityLog
      .filter((l) => l.mode === 'write' && l.profileName === profile.name)
      .slice(0, 4)
      .map((l) => l.summary);

    const catAligned = profile.primaryCategory === profile.recommendedPrimaryCategory;
    const headline = catAligned
      ? `${profile.name} progresse (${profile.avgRank.toFixed(1)} moy. vs ${profile.previousAvgRank7d.toFixed(1)} il y a 7j)`
      : `Priorité n°1 sur ${profile.name} : aligner la catégorie principale pour rejoindre le Top 3`;

    const emailSubject = `[LocalBoost] Rapport quotidien · ${profile.name} (${profile.cityState})`;
    const emailBody = [
      `Bonjour,`,
      ``,
      `Voici votre récapitulatif quotidien SEO Local pour ${profile.name} (${profile.neighborhood}, ${profile.cityState}) :`,
      `- Position moyenne locale : #${profile.avgRank.toFixed(1)} (il y a 7 jours : #${profile.previousAvgRank7d.toFixed(1)})`,
      `- Score santé fiche : ${profile.healthScore}/100`,
      `- Avis : ${profile.rating.toFixed(1)}★ (${profile.reviewsCount} avis · ${pendingReviews} en attente de réponse)`,
      `- Catégorie principale : ${profile.primaryCategory}${catAligned ? ' (alignée)' : ` (recommandée : ${profile.recommendedPrimaryCategory})`}`,
      comp ? `- Concurrent #1 (${comp.name}) : #${comp.avgRank.toFixed(1)} moy. · ${comp.reviewsCount} avis · ${comp.posts30d} posts/30j` : '',
      ``,
      recentWrites.length > 0 ? `Actions réalisées :\n${recentWrites.map((w) => `• ${w}`).join('\n')}` : `Actions réalisées : veille & analyse quotidienne uniquement.`,
      ``,
      `Prochaine étape recommandée : ${catAligned ? 'maintenir la cadence posts/photos et réponses aux avis.' : `passer la catégorie principale vers « ${profile.recommendedPrimaryCategory} » et compléter les services.`}`,
    ].filter(Boolean).join('\n');

    return {
      generatedAt: new Date().toISOString(),
      profileId: profile.id,
      profileName: profile.name,
      headline,
      rankChanges: [
        {
          label: 'Position moyenne 25 pts',
          before: `#${profile.previousAvgRank7d.toFixed(1)}`,
          after: `#${profile.avgRank.toFixed(1)}`,
          direction: rankDelta > 0 ? 'up' : rankDelta < 0 ? 'down' : 'flat',
        },
        ...profile.trackedKeywords.slice(0, 3).map((kw) => ({
          label: kw.keyword,
          before: `#${kw.rank7dAgo.toFixed(1)}`,
          after: `#${kw.currentRank.toFixed(1)}`,
          direction: (kw.rank7dAgo > kw.currentRank ? 'up' : kw.rank7dAgo < kw.currentRank ? 'down' : 'flat') as 'up' | 'down' | 'flat',
        })),
      ],
      reasons: [
        catAligned
          ? `Catégorie principale déjà alignée sur « ${profile.primaryCategory} » — meilleur signal de pertinence.`
          : `Catégorie principale actuelle « ${profile.primaryCategory} » différente des 3 leaders (« ${profile.recommendedPrimaryCategory} »).`,
        `${profile.services.length} services structurés contre ${comp ? comp.servicesCount : 12} chez le leader local.`,
        `${pendingReviews} avis client${pendingReviews > 1 ? 's' : ''} encore sans réponse et ${profile.posts30d} post(s) sur les 30 derniers jours.`,
      ],
      competitorMoves: profile.competitors.map(
        (c) => `${c.name} (#${c.avgRank.toFixed(1)}) · ${c.reviewsCount} avis (${c.rating.toFixed(1)}★) · ${c.posts30d} posts/30j · catégorie « ${c.primaryCategory} ».`,
      ),
      completedActions: recentWrites.length > 0 ? recentWrites : ['Audit lecture seule et scan 25 points mis à jour.'],
      nextPriorities: [
        catAligned ? 'Maintenir 3 Google Posts / semaine avec photos géolocalisées.' : `Passer la catégorie principale en « ${profile.recommendedPrimaryCategory} ».`,
        profile.secondaryCategories.length < profile.recommendedSecondaryCategories.length
          ? 'Nettoyer et aligner les catégories secondaires sur le Top 3.'
          : 'Conserver la cohérence des catégories secondaires.',
        pendingReviews > 0 ? `Répondre aux ${pendingReviews} avis en attente.` : 'Collecter de nouveaux avis clients locaux.',
      ],
      emailSubject,
      emailBody,
    };
  }

  function requireAuthenticatedAccount(req: Request, res: Response): { account: StoredAccount } | null {
    const account = getAuthenticatedAccount(req);
    if (!account) {
      res.status(401).json({ ok: false, error: 'Authentication required.' });
      return null;
    }
    return { account };
  }

  function appendMcpLog(
    store: StoredMcpFile,
    entry: Omit<McpAutopilotState['activityLog'][number], 'id' | 'at'>,
  ) {
    store.state.activityLog = [
      {
        ...entry,
        id: `mcp-log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        at: new Date().toISOString(),
      },
      ...store.state.activityLog,
    ].slice(0, 60);
    store.state.config.lastSyncAt = new Date().toISOString();
  }

  async function applyMcpToolAction(
    store: StoredMcpFile,
    profile: McpManagedProfile,
    toolName: McpToolName,
    payload: Record<string, unknown>,
    actor: string,
  ): Promise<{ ok: boolean; summary: string; delta?: string; data?: unknown }> {
    const def = MCP_TOOLS_CATALOG.find((t) => t.name === toolName);
    const toolLabel = def?.label || toolName;

    if (toolName === 'get_account_overview') {
      const overview = {
        activeProfile: `${profile.name} (${profile.neighborhood}, ${profile.cityState})`,
        permissionMode: store.state.config.permissionMode,
        requireConfirmation: store.state.config.requireConfirmation,
        enabledToolsCount: store.state.config.enabledTools.length,
        profilesCount: store.state.profiles.length,
        modeNote: 'Lecture seule réussie — aucune donnée modifiée.',
      };
      appendMcpLog(store, { toolName, toolLabel, profileName: profile.name, mode: 'read', summary: `Vérification accès OK · ${store.state.profiles.length} fiches US disponibles.`, actor });
      return { ok: true, summary: overview.modeNote, data: overview };
    }

    if (toolName === 'audit_profile_116') {
      const aligned = profile.primaryCategory === profile.recommendedPrimaryCategory;
      const summary = aligned
        ? `Score ${profile.healthScore}/100 · Catégorie principale conforme (${profile.primaryCategory}). Concentrez-vous sur les posts et avis.`
        : `Score ${profile.healthScore}/100 · Facteur #1 détecté : remplacer « ${profile.primaryCategory} » par « ${profile.recommendedPrimaryCategory} ».`;
      appendMcpLog(store, { toolName, toolLabel, profileName: profile.name, mode: 'read', summary, delta: `${profile.healthScore}/100`, actor });
      return { ok: true, summary, data: { healthScore: profile.healthScore, primaryCategoryAligned: aligned, recommendedPrimaryCategory: profile.recommendedPrimaryCategory } };
    }

    if (toolName === 'compare_top_competitors') {
      const top = profile.competitors[0];
      const summary = `Comparaison terminée vs ${profile.competitors.length} leaders (${profile.cityState}) : écart actuel #${profile.avgRank.toFixed(1)} vs #${top?.avgRank.toFixed(1) ?? '1.5'}. Plan prioritaire : catégorie principale → secondaires → services.`;
      appendMcpLog(store, { toolName, toolLabel, profileName: profile.name, mode: 'read', summary, delta: `vs #${top?.avgRank.toFixed(1) ?? '1.5'}`, actor });
      return { ok: true, summary, data: { competitors: profile.competitors } };
    }

    if (toolName === 'scan_geogrid_25') {
      const summary = `Scan grille 25 points actualisé (${profile.neighborhood}, ${profile.cityState}) · position moyenne #${profile.avgRank.toFixed(1)} (vs #${profile.previousAvgRank7d.toFixed(1)} il y a 7j).`;
      appendMcpLog(store, { toolName, toolLabel, profileName: profile.name, mode: 'read', summary, delta: `#${profile.avgRank.toFixed(1)}`, actor });
      return { ok: true, summary, data: { avgRank: profile.avgRank, rankTrend7d: profile.rankTrend7d, trackedKeywords: profile.trackedKeywords } };
    }

    if (toolName === 'check_ai_visibility') {
      const summary = `Visibilité IA mesurée à ${profile.aiVisibilityScore}/100 pour ${profile.name}.`;
      appendMcpLog(store, { toolName, toolLabel, profileName: profile.name, mode: 'read', summary, delta: `${profile.aiVisibilityScore}/100`, actor });
      return { ok: true, summary, data: { aiVisibilityScore: profile.aiVisibilityScore } };
    }

    if (toolName === 'generate_daily_recap') {
      const recap = buildMcpDailyRecap(profile, store.state);
      store.state.latestRecap = recap;
      appendMcpLog(store, { toolName, toolLabel, profileName: profile.name, mode: 'read', summary: `Rapport quotidien généré : ${recap.headline}`, actor });
      return { ok: true, summary: recap.headline, data: recap };
    }

    if (toolName === 'generate_gmb_profile_blueprint') {
      const businessName = cleanField(payload.businessName, 120) || profile.name;
      const city = cleanField(payload.city, 120) || profile.cityState;
      const primaryKeyword = cleanField(payload.primaryKeyword, 120) || profile.trackedKeywords[0]?.keyword || profile.primaryCategory;
      const serviceMode = payload.serviceMode === 'service_area' || payload.serviceMode === 'hybrid' ? payload.serviceMode : 'physical';
      const competitors: GmbBlueprintCompetitorInput[] = profile.competitors.slice(0, 3).map((c) => ({
        name: c.name,
        primaryCategory: c.primaryCategory,
        rating: String(c.rating),
        reviewsCount: String(c.reviewsCount),
        notes: `${c.servicesCount} services · ${c.photosCount} photos · ${c.posts30d} posts/30j`,
      }));
      const generated = await buildGmbBlueprintWithGemini({
        businessName,
        city,
        address: profile.neighborhood ? `${profile.neighborhood}, ${city}` : city,
        phone: '',
        website: '',
        primaryKeyword,
        serviceMode,
        serviceAreas: city,
        uniqueStrengths: profile.services.slice(0, 6).join(', '),
        lang: 'fr',
        competitors,
      });
      if (!generated.ok) {
        appendMcpLog(store, { toolName, toolLabel, profileName: businessName, mode: 'blocked', summary: generated.error, actor });
        return { ok: false, summary: generated.error };
      }
      const bp = generated.blueprint;
      const summary = `Dossier GMB complet créé pour « ${bp.businessName} » (catégorie : ${bp.primaryCategory}, ${bp.secondaryCategories.length} secondaires, ${bp.services.length} services, description ${bp.description.length}/750 car.).`;
      appendMcpLog(store, { toolName, toolLabel, profileName: bp.businessName, mode: 'read', summary, delta: `${bp.estimatedReadinessScore}/100`, actor });
      return { ok: true, summary, delta: `${bp.estimatedReadinessScore}/100`, data: bp };
    }

    if (toolName === 'analyze_local_keywords') {
      const businessName = cleanField(payload.businessName, 120) || profile.name;
      const city = cleanField(payload.city, 120) || profile.cityState;
      const niche = cleanField(payload.niche, 120) || profile.primaryCategory;
      const currentKeyword = cleanField(payload.currentKeyword, 120) || profile.trackedKeywords[0]?.keyword || profile.primaryCategory;
      const generated = await buildLocalKeywordsWithGemini({
        businessName,
        city,
        niche,
        currentKeyword,
        competitorContext: profile.competitors.slice(0, 3).map((c) => `${c.name} (${c.primaryCategory})`).join(', '),
        lang: 'fr',
      });
      if (!generated.ok) {
        appendMcpLog(store, { toolName, toolLabel, profileName: businessName, mode: 'blocked', summary: generated.error, actor });
        return { ok: false, summary: generated.error };
      }
      const analysis = generated.analysis;
      const summary = `Mot-clé n°1 recommandé : « ${analysis.recommendedPrimaryKeyword} » (catégorie : ${analysis.recommendedPrimaryCategory}, ${analysis.opportunities.length} opportunités analysées).`;
      appendMcpLog(store, { toolName, toolLabel, profileName: businessName, mode: 'read', summary, delta: `${analysis.opportunities.length} mots-clés`, actor });
      return { ok: true, summary, delta: `${analysis.opportunities.length} mots-clés`, data: analysis };
    }

    if (toolName === 'check_profile_changes') {
      const gbpConnected = Boolean((process.env.GBP_OAUTH_ACCESS_TOKEN || '').trim());
      const brevoConnected = Boolean((process.env.BREVO_API_KEY || '').trim() && (process.env.BREVO_SENDER_EMAIL || '').trim());
      const whatsappConnected = Boolean((process.env.WHATSAPP_API_TOKEN || '').trim() && (process.env.WHATSAPP_PHONE_NUMBER_ID || '').trim());
      const summary = gbpConnected
        ? `Contrôle Bouclier GMB actif sur « ${profile.name} ». Connecteurs d’alerte — In-app : OK · E-mail Brevo : ${brevoConnected ? 'connecté' : 'à connecter'} · WhatsApp : ${whatsappConnected ? 'connecté' : 'à connecter'}.`
        : `Bouclier GMB prêt pour « ${profile.name} » (connectez l’API officielle Google Business Profile pour la surveillance 24/7 en direct). Alertes — In-app : OK · E-mail Brevo : ${brevoConnected ? 'connecté' : 'à connecter'} · WhatsApp : ${whatsappConnected ? 'connecté' : 'à connecter'}.`;
      appendMcpLog(store, { toolName, toolLabel, profileName: profile.name, mode: 'read', summary, delta: gbpConnected ? 'Veille live' : 'Prêt', actor });
      return {
        ok: true,
        summary,
        delta: gbpConnected ? 'Veille live' : 'Prêt',
        data: { gbpConnected, brevoConnected, whatsappConnected, profileName: profile.name },
      };
    }

    if (toolName === 'update_primary_category') {
      const prev = profile.primaryCategory;
      const next = cleanField(payload.category, 80) || profile.recommendedPrimaryCategory;
      profile.primaryCategory = next;
      profile.lastCategoryFixAt = new Date().toISOString();
      if (prev !== next) {
        const before = profile.avgRank;
        profile.previousAvgRank7d = before;
        const targetRank = Number(Math.max(1.4, Math.min(profile.competitors[0]?.avgRank ?? 1.8, before * 0.25 + 1.0)).toFixed(1));
        const step = (before - targetRank) / 6;
        profile.rankTrend7d = Array.from({ length: 7 }, (_, idx) => Number(Math.max(1.2, before - step * idx).toFixed(1)));
        profile.avgRank = targetRank;
        profile.healthScore = Math.min(96, profile.healthScore + 22);
        profile.aiVisibilityScore = Math.min(95, profile.aiVisibilityScore + 18);
        profile.trackedKeywords = profile.trackedKeywords.map((kw) => ({
          ...kw,
          rank7dAgo: kw.currentRank,
          currentRank: Number(Math.max(1, kw.currentRank * 0.35).toFixed(1)),
          top3Pct: Math.min(92, kw.top3Pct + 48),
        }));
      }
      const delta = prev !== next ? `#${profile.previousAvgRank7d.toFixed(1)} → #${profile.avgRank.toFixed(1)} (projection aperçu)` : 'Déjà alignée';
      const summary = `Catégorie principale mise à jour : « ${prev} » → « ${next} ».`;
      appendMcpLog(store, { toolName, toolLabel, profileName: profile.name, mode: 'write', summary, delta, actor });
      return { ok: true, summary, delta };
    }

    if (toolName === 'update_secondary_categories') {
      const next = Array.isArray(payload.categories)
        ? payload.categories.slice(0, 6).map((c) => cleanField(c, 80)).filter(Boolean)
        : profile.recommendedSecondaryCategories;
      profile.secondaryCategories = next;
      profile.healthScore = Math.min(97, profile.healthScore + 7);
      const summary = `Catégories secondaires nettoyées et alignées (${next.join(', ')}).`;
      appendMcpLog(store, { toolName, toolLabel, profileName: profile.name, mode: 'write', summary, delta: `${next.length} catégories`, actor });
      return { ok: true, summary };
    }

    if (toolName === 'update_services_catalog') {
      const merged = Array.from(new Set([...profile.services, ...profile.recommendedServices])).slice(0, 18);
      profile.services = merged;
      profile.healthScore = Math.min(98, profile.healthScore + 6);
      const summary = `Catalogue des services enrichi (${merged.length} services structurés).`;
      appendMcpLog(store, { toolName, toolLabel, profileName: profile.name, mode: 'write', summary, delta: `${merged.length} services`, actor });
      return { ok: true, summary };
    }

    if (toolName === 'update_profile_basics') {
      if (typeof payload.description === 'string' && payload.description.trim()) {
        profile.description = cleanField(payload.description, 750);
      } else if (!profile.description.includes(profile.cityState)) {
        profile.description = `${profile.description} Zone : ${profile.neighborhood}, ${profile.cityState}.`.slice(0, 750);
      }
      if (typeof payload.hoursSummary === 'string' && payload.hoursSummary.trim()) {
        profile.hoursSummary = cleanField(payload.hoursSummary, 160);
      }
      profile.healthScore = Math.min(98, profile.healthScore + 4);
      const summary = `Description, horaires et attributs optimisés pour ${profile.neighborhood}, ${profile.cityState}.`;
      appendMcpLog(store, { toolName, toolLabel, profileName: profile.name, mode: 'write', summary, actor });
      return { ok: true, summary };
    }

    if (toolName === 'reply_to_reviews') {
      let repliedCount = 0;
      profile.reviews = profile.reviews.map((rev) => {
        if (rev.replied) return rev;
        repliedCount += 1;
        return {
          ...rev,
          replied: true,
          publishedReply: rev.suggestedReply,
        };
      });
      if (repliedCount > 0) profile.healthScore = Math.min(99, profile.healthScore + repliedCount * 2);
      const summary = repliedCount > 0
        ? `${repliedCount} réponse(s) personnalisée(s) publiée(s) sur les avis clients (aperçu).`
        : 'Aucun nouvel avis en attente de réponse.';
      appendMcpLog(store, { toolName, toolLabel, profileName: profile.name, mode: 'write', summary, delta: repliedCount > 0 ? `+${repliedCount} avis` : undefined, actor });
      return { ok: true, summary };
    }

    if (toolName === 'publish_post_or_photo') {
      const kind: 'photo' | 'post' = payload.type === 'photo' ? 'photo' : 'post';
      const title = cleanField(payload.title, 120) || (kind === 'photo' ? `Photo récente — ${profile.neighborhood}, ${profile.cityState}` : `Nouvelle réalisation · ${profile.neighborhood}, ${profile.cityState}`);
      const body = cleanField(payload.body, 500) || `Intervention récente à ${profile.cityState}. Appelez-nous pour un devis gratuit et rapide.`;
      profile.posts = [
        {
          id: `post-${Date.now()}`,
          type: kind,
          title,
          body,
          scheduledFor: new Date().toISOString(),
          status: 'published' as const,
        },
        ...profile.posts,
      ].slice(0, 20);
      profile.posts30d += 1;
      profile.photosCount += kind === 'photo' ? 1 : 0;
      profile.healthScore = Math.min(99, profile.healthScore + 3);
      const summary = `${kind === 'photo' ? 'Photo' : 'Google Post'} publié : « ${title} ».`;
      appendMcpLog(store, { toolName, toolLabel, profileName: profile.name, mode: 'write', summary, delta: `${profile.posts30d} posts/30j`, actor });
      return { ok: true, summary };
    }

    if (toolName === 'send_client_email_report') {
      const recap = buildMcpDailyRecap(profile, store.state);
      store.state.latestRecap = recap;
      const recipient = cleanField(payload.recipient || store.state.config.brevoRecipientEmail, 160);
      if (!recipient || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
        return { ok: false, summary: 'Renseignez une adresse e-mail client valide dans la section Brevo / Rapport quotidien.' };
      }
      const brevoKey = (process.env.BREVO_API_KEY || '').trim();
      const brevoSender = (process.env.BREVO_SENDER_EMAIL || '').trim();
      if (brevoKey && brevoSender) {
        try {
          const mailRes = await fetch('https://api.brevo.com/v3/smtp/email', {
            method: 'POST',
            headers: {
              'api-key': brevoKey,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              sender: { name: store.state.config.brevoSenderName || 'LocalBoost', email: brevoSender },
              to: [{ email: recipient }],
              subject: recap.emailSubject,
              textContent: recap.emailBody,
            }),
          });
          if (mailRes.ok) {
            const summary = `Rapport quotidien envoyé à ${recipient} via Brevo.`;
            appendMcpLog(store, { toolName, toolLabel, profileName: profile.name, mode: 'write', summary, actor });
            return { ok: true, summary, data: { delivered: true, provider: 'brevo' } };
          }
        } catch (err) {
          console.error('Brevo email error:', err);
        }
      }
      const summary = `Rapport quotidien prêt et enregistré pour ${recipient} (connectez BREVO_API_KEY + BREVO_SENDER_EMAIL pour l'envoi automatique).`;
      appendMcpLog(store, { toolName, toolLabel, profileName: profile.name, mode: 'write', summary, actor });
      return { ok: true, summary, data: { delivered: false, provider: 'preview', recap } };
    }

    return { ok: false, summary: 'Outil MCP inconnu.' };
  }

  app.get('/api/mcp/state', (req: Request, res: Response) => {
    const auth = requireAuthenticatedAccount(req, res);
    if (!auth) return;
    if (!canAccessProspecting(auth.account)) {
      res.status(403).json({ ok: false, error: 'Accès réservé à l’administrateur et à l’équipe SEO local.' });
      return;
    }
    const store = loadMcpStore();
    res.json({
      ok: true,
      state: store.state,
      brevoConfigured: Boolean((process.env.BREVO_API_KEY || '').trim() && (process.env.BREVO_SENDER_EMAIL || '').trim()),
      gbpLiveConfigured: Boolean((process.env.GBP_OAUTH_ACCESS_TOKEN || '').trim()),
    });
  });

  app.put('/api/mcp/config', (req: Request, res: Response) => {
    const auth = requireAuthenticatedAccount(req, res);
    if (!auth) return;
    if (!canAccessProspecting(auth.account)) {
      res.status(403).json({ ok: false, error: 'Accès refusé.' });
      return;
    }
    const store = loadMcpStore();
    const b = (req.body || {}) as Record<string, unknown>;
    if (typeof b.enabled === 'boolean') store.state.config.enabled = b.enabled;
    if (b.permissionMode === 'read_only' || b.permissionMode === 'action_write') {
      store.state.config.permissionMode = b.permissionMode as McpPermissionMode;
    }
    if (typeof b.requireConfirmation === 'boolean') {
      store.state.config.requireConfirmation = b.requireConfirmation;
    }
    if (typeof b.activeProfileId === 'string' && store.state.profiles.some((p) => p.id === b.activeProfileId)) {
      store.state.config.activeProfileId = b.activeProfileId;
    }
    if (Array.isArray(b.enabledTools)) {
      const allowed = new Set<string>(ALL_MCP_TOOL_NAMES);
      store.state.config.enabledTools = b.enabledTools.filter(
        (t): t is McpToolName => typeof t === 'string' && allowed.has(t),
      );
    }
    if (typeof b.brevoRecipientEmail === 'string') {
      const trimmed = b.brevoRecipientEmail.trim().slice(0, 160);
      store.state.config.brevoRecipientEmail = !trimmed || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) ? trimmed : store.state.config.brevoRecipientEmail;
    }
    if (typeof b.brevoSenderName === 'string') {
      store.state.config.brevoSenderName = cleanField(b.brevoSenderName, 80) || 'LocalBoost Autopilote';
    }
    if (typeof b.dailyRecapHour === 'string' && /^\d{2}:\d{2}$/.test(b.dailyRecapHour)) {
      store.state.config.dailyRecapHour = b.dailyRecapHour;
    }
    if (typeof b.dailyRecapEnabled === 'boolean') {
      store.state.config.dailyRecapEnabled = b.dailyRecapEnabled;
    }
    saveMcpStore(store);
    res.json({ ok: true, state: store.state });
  });

  app.post('/api/mcp/token/rotate', (req: Request, res: Response) => {
    const auth = requireAuthenticatedAccount(req, res);
    if (!auth) return;
    if (!canAccessProspecting(auth.account)) {
      res.status(403).json({ ok: false, error: 'Accès refusé.' });
      return;
    }
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Trop de requêtes.' });
      return;
    }
    const store = loadMcpStore();
    const rawToken = `lb_mcp_${crypto.randomBytes(24).toString('hex')}`;
    store.tokenHash = hashMcpToken(rawToken);
    store.state.config.tokenPrefix = `${rawToken.slice(0, 13)}…${rawToken.slice(-4)}`;
    store.state.config.tokenCreatedAt = new Date().toISOString();
    appendMcpLog(store, {
      toolName: 'get_account_overview',
      toolLabel: 'Clé connecteur MCP',
      profileName: 'Système',
      mode: 'read',
      summary: `Nouveau jeton connecteur généré (${store.state.config.tokenPrefix}).`,
      actor: auth.account.email,
    });
    saveMcpStore(store);
    res.json({ ok: true, token: rawToken, state: store.state });
  });

  app.delete('/api/mcp/token', (req: Request, res: Response) => {
    const auth = requireAuthenticatedAccount(req, res);
    if (!auth) return;
    if (!canAccessProspecting(auth.account)) {
      res.status(403).json({ ok: false, error: 'Accès refusé.' });
      return;
    }
    const store = loadMcpStore();
    store.tokenHash = null;
    store.state.config.tokenPrefix = null;
    store.state.config.tokenCreatedAt = null;
    saveMcpStore(store);
    res.json({ ok: true, state: store.state });
  });

  app.post('/api/mcp/test-readonly', async (req: Request, res: Response) => {
    const auth = requireAuthenticatedAccount(req, res);
    if (!auth) return;
    if (!canAccessProspecting(auth.account)) {
      res.status(403).json({ ok: false, error: 'Accès refusé.' });
      return;
    }
    const store = loadMcpStore();
    const profile =
      store.state.profiles.find((p) => p.id === store.state.config.activeProfileId) ||
      store.state.profiles[0];
    const result = await applyMcpToolAction(store, profile, 'get_account_overview', {}, auth.account.email);
    store.state.config.lastTestAt = new Date().toISOString();
    store.state.config.lastTestOk = result.ok;
    saveMcpStore(store);
    res.json({ ok: true, result, state: store.state });
  });

  app.post('/api/mcp/action/run', async (req: Request, res: Response) => {
    const auth = requireAuthenticatedAccount(req, res);
    if (!auth) return;
    if (!canAccessProspecting(auth.account)) {
      res.status(403).json({ ok: false, error: 'Accès refusé.' });
      return;
    }
    const store = loadMcpStore();
    const body = (req.body || {}) as {
      toolName?: unknown;
      profileId?: unknown;
      payload?: Record<string, unknown>;
      requestedBy?: 'assistant_ui' | 'external_mcp';
    };
    const toolName = typeof body.toolName === 'string' ? (body.toolName as McpToolName) : null;
    const def = toolName ? MCP_TOOLS_CATALOG.find((t) => t.name === toolName) : null;
    if (!toolName || !def) {
      res.status(400).json({ ok: false, error: 'Outil MCP invalide.' });
      return;
    }
    if (!store.state.config.enabledTools.includes(toolName)) {
      res.status(403).json({ ok: false, error: `L’outil « ${def.label} » est désactivé.` });
      return;
    }
    const profile =
      store.state.profiles.find((p) => p.id === (typeof body.profileId === 'string' ? body.profileId : store.state.config.activeProfileId)) ||
      store.state.profiles[0];
    const payload = body.payload && typeof body.payload === 'object' ? body.payload : {};

    if (def.access === 'write' && store.state.config.permissionMode === 'read_only') {
      appendMcpLog(store, {
        toolName,
        toolLabel: def.label,
        profileName: profile.name,
        mode: 'blocked',
        summary: `Bloqué : le connecteur est en mode Lecture seule. Passez en mode Action & modification pour exécuter « ${def.label} ».`,
        actor: auth.account.email,
      });
      saveMcpStore(store);
      res.status(403).json({
        ok: false,
        blocked: true,
        error: 'Mode Lecture seule actif : aucune modification autorisée.',
        state: store.state,
      });
      return;
    }

    if (def.access === 'write' && (store.state.config.requireConfirmation || def.alwaysRequiresConfirmation)) {
      const pending: McpPendingAction = {
        id: `pa-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        toolName,
        toolLabel: def.label,
        profileId: profile.id,
        profileName: profile.name,
        summary: def.description,
        payload,
        requestedBy: body.requestedBy === 'external_mcp' ? 'external_mcp' : 'assistant_ui',
        createdAt: new Date().toISOString(),
        status: 'pending',
      };
      store.state.pendingActions = [pending, ...store.state.pendingActions].slice(0, 40);
      appendMcpLog(store, {
        toolName,
        toolLabel: def.label,
        profileName: profile.name,
        mode: 'queued',
        summary: `En attente de confirmation humaine avant exécution : ${def.label}.`,
        actor: auth.account.email,
      });
      saveMcpStore(store);
      res.json({ ok: true, queued: true, pending, state: store.state });
      return;
    }

    const result = await applyMcpToolAction(store, profile, toolName, payload, auth.account.email);
    saveMcpStore(store);
    res.json({ ok: result.ok, result, state: store.state });
  });

  app.post('/api/mcp/pending/:id/approve', async (req: Request, res: Response) => {
    const auth = requireAuthenticatedAccount(req, res);
    if (!auth) return;
    if (!canAccessProspecting(auth.account)) {
      res.status(403).json({ ok: false, error: 'Accès refusé.' });
      return;
    }
    const store = loadMcpStore();
    const pending = store.state.pendingActions.find((a) => a.id === req.params.id && a.status === 'pending');
    if (!pending) {
      res.status(404).json({ ok: false, error: 'Action introuvable.' });
      return;
    }
    const profile = store.state.profiles.find((p) => p.id === pending.profileId) || store.state.profiles[0];
    const result = await applyMcpToolAction(store, profile, pending.toolName, pending.payload, `${auth.account.email} (approuvé)`);
    pending.status = result.ok ? 'approved' : 'pending';
    saveMcpStore(store);
    res.json({ ok: result.ok, result, state: store.state });
  });

  app.post('/api/mcp/pending/:id/reject', (req: Request, res: Response) => {
    const auth = requireAuthenticatedAccount(req, res);
    if (!auth) return;
    if (!canAccessProspecting(auth.account)) {
      res.status(403).json({ ok: false, error: 'Accès refusé.' });
      return;
    }
    const store = loadMcpStore();
    const pending = store.state.pendingActions.find((a) => a.id === req.params.id && a.status === 'pending');
    if (!pending) {
      res.status(404).json({ ok: false, error: 'Action introuvable.' });
      return;
    }
    pending.status = 'rejected';
    appendMcpLog(store, {
      toolName: pending.toolName,
      toolLabel: pending.toolLabel,
      profileName: pending.profileName,
      mode: 'blocked',
      summary: `Action refusée par l’administrateur : ${pending.toolLabel}.`,
      actor: auth.account.email,
    });
    saveMcpStore(store);
    res.json({ ok: true, state: store.state });
  });

  // ── LocalBoost Chat AI Agent (Gemini Interactions API + MCP Tool Gating) ───
  const CHAT_AI_FUNCTION_TOOLS = [
    {
      type: 'function' as const,
      name: 'get_account_overview',
      description:
        'Phase de test sans aucune modification : lit la fiche active, le mode de sécurité (lecture seule / action), les outils autorisés et le nombre de fiches connectées.',
      parameters: { type: 'object', properties: {} },
    },
    {
      type: 'function' as const,
      name: 'audit_profile_116',
      description:
        'Analyse la santé de la fiche Google Business Profile sur les 82 facteurs SEO locaux et identifie la priorité n°1 (catégorie principale).',
      parameters: { type: 'object', properties: {} },
    },
    {
      type: 'function' as const,
      name: 'compare_top_competitors',
      description:
        'Compare la fiche active aux 3 principaux concurrents locaux (catégories, services, avis, photos, posts) pour établir un plan d’action Top 3.',
      parameters: { type: 'object', properties: {} },
    },
    {
      type: 'function' as const,
      name: 'scan_geogrid_25',
      description:
        'Consulte le scan de position sur une grille 25 points et l’historique sur 7 jours.',
      parameters: { type: 'object', properties: {} },
    },
    {
      type: 'function' as const,
      name: 'check_ai_visibility',
      description: 'Mesure le score de visibilité de la fiche dans les moteurs IA locaux.',
      parameters: { type: 'object', properties: {} },
    },
    {
      type: 'function' as const,
      name: 'generate_daily_recap',
      description:
        'Génère le rapport quotidien : variations de positions, explications probables, mouvements des concurrents et actions réalisées.',
      parameters: { type: 'object', properties: {} },
    },
    {
      type: 'function' as const,
      name: 'update_primary_category',
      description:
        'ACTION (facteur n°1) : modifie la catégorie principale Google Business Profile pour l’aligner sur le métier qui convertit le mieux.',
      parameters: {
        type: 'object',
        properties: {
          category: {
            type: 'string',
            description: 'Nouvelle catégorie principale recommandée (laisser vide pour utiliser la recommandation de l’audit).',
          },
        },
      },
    },
    {
      type: 'function' as const,
      name: 'update_secondary_categories',
      description:
        'ACTION : nettoie les catégories secondaires inutiles et aligne sur celles du Top 3 local.',
      parameters: {
        type: 'object',
        properties: {
          categories: {
            type: 'array',
            items: { type: 'string' },
            description: 'Liste des catégories secondaires cibles (optionnel).',
          },
        },
      },
    },
    {
      type: 'function' as const,
      name: 'update_services_catalog',
      description: 'ACTION : enrichit le catalogue des services structurés avec les mots-clés locaux.',
      parameters: { type: 'object', properties: {} },
    },
    {
      type: 'function' as const,
      name: 'update_profile_basics',
      description: 'ACTION : met à jour la description optimisée, les horaires et attributs de la fiche.',
      parameters: {
        type: 'object',
        properties: {
          description: { type: 'string', description: 'Nouvelle description de la fiche (optionnel).' },
          hoursSummary: { type: 'string', description: 'Résumé des horaires (optionnel).' },
        },
      },
    },
    {
      type: 'function' as const,
      name: 'reply_to_reviews',
      description: 'ACTION : rédige et publie des réponses personnalisées aux avis clients en attente.',
      parameters: { type: 'object', properties: {} },
    },
    {
      type: 'function' as const,
      name: 'publish_post_or_photo',
      description: 'ACTION : publie ou programme un Google Post hebdomadaire ou une photo géolocalisée.',
      parameters: {
        type: 'object',
        properties: {
          type: { type: 'string', description: '"post" ou "photo".' },
          title: { type: 'string', description: 'Titre court du post ou de la photo.' },
          body: { type: 'string', description: 'Contenu du post avec appel à l’action.' },
        },
      },
    },
    {
      type: 'function' as const,
      name: 'send_client_email_report',
      description:
        'ACTION SENSIBLE (confirmation toujours requise) : prépare ou envoie le rapport quotidien au client par e-mail via Brevo.',
      parameters: {
        type: 'object',
        properties: {
          recipient: { type: 'string', description: 'Adresse e-mail du destinataire (optionnel si déjà configurée).' },
        },
      },
    },
    {
      type: 'function' as const,
      name: 'generate_gmb_profile_blueprint',
      description:
        'Génère un dossier complet de fiche Google Business Profile prêt à publier (nom conforme, catégorie principale & secondaires, description SEO <=750 car., services, attributs, Q&R, plan photos, posts de lancement, checklist vérif et 82 facteurs) à partir des 3 principaux concurrents.',
      parameters: {
        type: 'object',
        properties: {
          businessName: { type: 'string', description: 'Nom exact de l’établissement.' },
          city: { type: 'string', description: 'Ville ou zone cible.' },
          primaryKeyword: { type: 'string', description: 'Mot-clé métier prioritaire.' },
          serviceMode: { type: 'string', description: 'physical, service_area ou hybrid.' },
        },
      },
    },
    {
      type: 'function' as const,
      name: 'analyze_local_keywords',
      description:
        'Analyse et recommande le mot-clé principal le plus rentable, la catégorie Google correspondante, les quick wins, clusters et mots-clés à éviter pour une fiche locale.',
      parameters: {
        type: 'object',
        properties: {
          businessName: { type: 'string', description: 'Nom de l’établissement.' },
          city: { type: 'string', description: 'Ville cible.' },
          niche: { type: 'string', description: 'Activité ou métier.' },
          currentKeyword: { type: 'string', description: 'Mot-clé actuel à challenger.' },
        },
      },
    },
    {
      type: 'function' as const,
      name: 'check_profile_changes',
      description:
        'Vérifie l’état du Bouclier anti-modifications Google Business Profile et la disponibilité des alertes (in-app, e-mail Brevo, WhatsApp Business API).',
      parameters: { type: 'object', properties: {} },
    },
  ];

  async function buildGmbBlueprintWithGemini(params: {
    businessName: string;
    city: string;
    address: string;
    phone: string;
    website: string;
    primaryKeyword: string;
    serviceMode: 'physical' | 'service_area' | 'hybrid';
    serviceAreas: string;
    uniqueStrengths: string;
    lang: Lang;
    competitors: GmbBlueprintCompetitorInput[];
  }): Promise<{ ok: true; blueprint: GmbBlueprintResult } | { ok: false; error: string; status?: number }> {
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey) {
      return {
        ok: false,
        status: 503,
        error: 'Clé GEMINI_API_KEY manquante côté serveur (Settings > Secrets).',
      };
    }

    const langLabel = params.lang === 'en' ? 'English' : params.lang === 'es' ? 'Español' : 'Français';
    const compLines = params.competitors
      .slice(0, 3)
      .map(
        (c, i) =>
          `${i + 1}. ${cleanField(c.name, 90) || `Concurrent ${i + 1}`} | Catégorie principale: ${cleanField(c.primaryCategory, 80) || 'Non précisée'} | Note: ${cleanField(c.rating, 10) || 'N/A'} | Avis: ${cleanField(c.reviewsCount, 12) || 'N/A'}${c.notes ? ` | Notes: ${cleanField(c.notes, 180)}` : ''}`,
      )
      .join('\n');

    const prompt = `Tu es un architecte senior Google Business Profile & SEO Local.
Génère un dossier COMPLET de création de fiche Google Business Profile prêt à publier, en ${langLabel}, strictement basé sur les 82 facteurs du SEO local (complétude fiche, site web & SEO local, avis & e-réputation, citations/annuaires, netlinking local, engagement utilisateur, suivi/rapports, conformité Google anti-suspension) et sur l'analyse des 3 principaux concurrents ci-dessous.

RÈGLES STRICTES GOOGLE :
- Respecte les règles de nommage Google (ne pas bourrer artificiellement le nom d'établissement de mots-clés ; alerter clairement dans titleComplianceNote).
- La description DOIT faire entre 450 et 735 caractères maximum (limite stricte Google : 750 caractères).
- Propose une catégorie principale Google réaliste et 3 à 6 catégories secondaires pertinentes.
- Ne propose aucune pratique interdite (faux avis, fausse adresse, keyword stuffing).
- Réponds UNIQUEMENT avec un objet JSON valide, sans markdown ni texte autour.

Données de l'établissement :
- Nom : ${params.businessName}
- Ville : ${params.city}
- Adresse : ${params.address || 'Non précisée'}
- Téléphone : ${params.phone || 'Non précisé'}
- Site web : ${params.website || 'Non précisé'}
- Mot-clé métier prioritaire : ${params.primaryKeyword}
- Mode d'exercice : ${params.serviceMode === 'physical' ? 'Adresse physique visible (recommandé pour le classement local)' : params.serviceMode === 'service_area' ? 'Zone de service (adresse masquée)' : 'Hybride (adresse physique + zone de service)'}
- Zones desservies : ${params.serviceAreas || params.city}
- Points forts / prestations : ${params.uniqueStrengths || 'Service client réactif, travail soigné, transparence tarifaire'}

Top 3 concurrents à dépasser :
${compLines || 'Aucun concurrent précis fourni : base-toi sur les standards des 3 leaders locaux de ce métier.'}

Schéma JSON EXACT attendu :
{
  "optimizedTitle": "string",
  "titleComplianceNote": "string",
  "primaryCategory": "string",
  "primaryCategoryReason": "string",
  "secondaryCategories": ["string"],
  "description": "string (<= 735 caractères)",
  "attributes": ["string"],
  "hoursRecommendation": "string",
  "serviceAreas": ["string"],
  "priorityKeywords": ["string"],
  "services": [{ "name": "string", "description": "string", "priceHint": "string" }],
  "qaItems": [{ "question": "string", "answer": "string" }],
  "photoPlan": [{ "category": "string", "recommendedCount": "string", "guidance": "string" }],
  "launchPosts": [{ "type": "update|offer|event", "title": "string", "body": "string", "ctaLabel": "string" }],
  "competitorGaps": [{ "competitorName": "string", "strength": "string", "opportunityToBeat": "string" }],
  "factorActions": [{ "section": "string", "factor": "string", "priority": "critical|high|medium", "action": "string" }],
  "verificationChecklist": ["string"],
  "estimatedReadinessScore": 88
}

Quantités cibles : 4 à 6 catégories secondaires, 6 à 8 services détaillés, 6 à 8 attributs, 8 à 10 mots-clés prioritaires, 5 Q&R prêtes à publier, 5 catégories photo, 3 posts de lancement, 3 lignes competitorGaps (une par concurrent), 8 à 10 factorActions couvrant les sections clés des 82 facteurs, et 5 à 6 points verificationChecklist.`;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        input: prompt,
        generation_config: { thinking_level: 'low' },
      });
      const rawText = (interaction.output_text || '').trim();
      const cleaned = rawText
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();
      const start = cleaned.indexOf('{');
      const end = cleaned.lastIndexOf('}');
      if (start === -1 || end <= start) {
        return { ok: false, status: 502, error: 'Le générateur n’a pas renvoyé un JSON exploitable. Réessayez.' };
      }
      const parsed = JSON.parse(cleaned.slice(start, end + 1)) as Partial<GmbBlueprintResult>;
      const strArr = (v: unknown, max = 12, maxLen = 180): string[] =>
        Array.isArray(v)
          ? v
              .map((item) => cleanField(item, maxLen))
              .filter(Boolean)
              .slice(0, max)
          : [];

      const descriptionRaw = typeof parsed.description === 'string' ? parsed.description.trim() : '';
      const description = descriptionRaw.length > 750 ? `${descriptionRaw.slice(0, 747).trimEnd()}…` : descriptionRaw;

      const blueprint: GmbBlueprintResult = {
        id: `gbp-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        businessName: params.businessName,
        city: params.city,
        primaryKeyword: params.primaryKeyword,
        serviceMode: params.serviceMode,
        optimizedTitle: cleanField(parsed.optimizedTitle, 110) || params.businessName,
        titleComplianceNote:
          cleanField(parsed.titleComplianceNote, 260) ||
          'Utilisez le nom commercial réel (enseigne, site, factures) pour éviter toute suspension Google.',
        primaryCategory: cleanField(parsed.primaryCategory, 100) || params.primaryKeyword,
        primaryCategoryReason: cleanField(parsed.primaryCategoryReason, 280),
        secondaryCategories: strArr(parsed.secondaryCategories, 8, 90),
        description: description || `${params.businessName} accompagne les clients à ${params.city} pour ${params.primaryKeyword}.`,
        attributes: strArr(parsed.attributes, 10, 80),
        hoursRecommendation: cleanField(parsed.hoursRecommendation, 220),
        serviceAreas: strArr(parsed.serviceAreas, 10, 80),
        priorityKeywords: strArr(parsed.priorityKeywords, 12, 80),
        services: Array.isArray(parsed.services)
          ? parsed.services
              .slice(0, 10)
              .map((s) => ({
                name: cleanField(s?.name, 100),
                description: cleanField(s?.description, 260),
                priceHint: cleanField(s?.priceHint, 40) || undefined,
              }))
              .filter((s) => s.name)
          : [],
        qaItems: Array.isArray(parsed.qaItems)
          ? parsed.qaItems
              .slice(0, 8)
              .map((q) => ({
                question: cleanField(q?.question, 200),
                answer: cleanField(q?.answer, 400),
              }))
              .filter((q) => q.question && q.answer)
          : [],
        photoPlan: Array.isArray(parsed.photoPlan)
          ? parsed.photoPlan
              .slice(0, 8)
              .map((p) => ({
                category: cleanField(p?.category, 80),
                recommendedCount: cleanField(p?.recommendedCount, 40),
                guidance: cleanField(p?.guidance, 260),
              }))
              .filter((p) => p.category)
          : [],
        launchPosts: Array.isArray(parsed.launchPosts)
          ? parsed.launchPosts
              .slice(0, 4)
              .map((p) => {
                const postType: 'update' | 'offer' | 'event' =
                  p?.type === 'offer' ? 'offer' : p?.type === 'event' ? 'event' : 'update';
                return {
                  type: postType,
                  title: cleanField(p?.title, 100),
                  body: cleanField(p?.body, 600),
                  ctaLabel: cleanField(p?.ctaLabel, 40) || 'En savoir plus',
                };
              })
              .filter((p) => p.title && p.body)
          : [],
        competitorGaps: Array.isArray(parsed.competitorGaps)
          ? parsed.competitorGaps
              .slice(0, 5)
              .map((g) => ({
                competitorName: cleanField(g?.competitorName, 90),
                strength: cleanField(g?.strength, 220),
                opportunityToBeat: cleanField(g?.opportunityToBeat, 260),
              }))
              .filter((g) => g.competitorName)
          : [],
        factorActions: Array.isArray(parsed.factorActions)
          ? parsed.factorActions
              .slice(0, 14)
              .map((f) => {
                const priority: 'critical' | 'high' | 'medium' =
                  f?.priority === 'critical' ? 'critical' : f?.priority === 'medium' ? 'medium' : 'high';
                return {
                  section: cleanField(f?.section, 80),
                  factor: cleanField(f?.factor, 120),
                  priority,
                  action: cleanField(f?.action, 280),
                };
              })
              .filter((f) => f.factor && f.action)
          : [],
        verificationChecklist: strArr(parsed.verificationChecklist, 10, 220),
        generatedAt: new Date().toISOString(),
        estimatedReadinessScore:
          typeof parsed.estimatedReadinessScore === 'number' && Number.isFinite(parsed.estimatedReadinessScore)
            ? Math.max(60, Math.min(99, Math.round(parsed.estimatedReadinessScore)))
            : 88,
        source: 'gemini_live',
      };
      return { ok: true, blueprint };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Erreur Gemini inattendue.';
      console.error('GMB Blueprint generation failed:', msg);
      return { ok: false, status: 502, error: 'Impossible de générer la fiche pour le moment. Vérifiez GEMINI_API_KEY et réessayez.' };
    }
  }

  app.post('/api/gmb-blueprint/generate', async (req: Request, res: Response) => {
    const auth = requireAuthenticatedAccount(req, res);
    if (!auth) return;
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Trop de requêtes. Patientez quelques secondes.' });
      return;
    }

    const body = (req.body || {}) as {
      businessName?: unknown;
      city?: unknown;
      address?: unknown;
      phone?: unknown;
      website?: unknown;
      primaryKeyword?: unknown;
      serviceMode?: unknown;
      serviceAreas?: unknown;
      uniqueStrengths?: unknown;
      lang?: unknown;
      competitors?: Array<Partial<GmbBlueprintCompetitorInput>>;
    };

    const businessName = cleanField(body.businessName, 120);
    const city = cleanField(body.city, 120);
    const primaryKeyword = cleanField(body.primaryKeyword, 120);
    if (!businessName || !city || !primaryKeyword) {
      res.status(400).json({ ok: false, error: 'Le nom, la ville et le mot-clé principal sont requis.' });
      return;
    }

    const serviceMode =
      body.serviceMode === 'service_area' || body.serviceMode === 'hybrid' ? body.serviceMode : 'physical';
    const lang: Lang = body.lang === 'en' ? 'en' : body.lang === 'es' ? 'es' : 'fr';
    const competitors: GmbBlueprintCompetitorInput[] = Array.isArray(body.competitors)
      ? body.competitors.slice(0, 3).map((c) => ({
          name: cleanField(c?.name, 90),
          primaryCategory: cleanField(c?.primaryCategory, 80),
          rating: cleanField(c?.rating, 10),
          reviewsCount: cleanField(c?.reviewsCount, 12),
          notes: cleanField(c?.notes, 180),
        })).filter((c) => c.name || c.primaryCategory)
      : [];

    const result = await buildGmbBlueprintWithGemini({
      businessName,
      city,
      address: cleanField(body.address, 160),
      phone: cleanField(body.phone, 40),
      website: cleanField(body.website, 160),
      primaryKeyword,
      serviceMode,
      serviceAreas: cleanField(body.serviceAreas, 200),
      uniqueStrengths: cleanField(body.uniqueStrengths, 400),
      lang,
      competitors,
    });

    if (!result.ok) {
      res.status(result.status || 500).json({ ok: false, error: result.error });
      return;
    }

    res.json({ ok: true, blueprint: result.blueprint });
  });

  // ── Local Keywords Intelligence + Pluggable Live SEO/Ads Provider Adapters ──
  function getKeywordProviderStatus(): KeywordProviderStatus {
    const geminiConfigured = Boolean((process.env.GEMINI_API_KEY || '').trim());
    const dataForSeoConfigured = Boolean(
      (process.env.DATAFORSEO_LOGIN || '').trim() && (process.env.DATAFORSEO_PASSWORD || '').trim(),
    );
    const googleAdsConfigured = Boolean(
      (process.env.GOOGLE_ADS_DEVELOPER_TOKEN || '').trim() && (process.env.GOOGLE_ADS_CUSTOMER_ID || '').trim(),
    );
    const searchConsoleConfigured = Boolean(
      (process.env.GOOGLE_SEARCH_CONSOLE_SITE_URL || '').trim() &&
        (process.env.GOOGLE_SEARCH_CONSOLE_ACCESS_TOKEN || '').trim(),
    );
    const activeSource = dataForSeoConfigured
      ? 'dataforseo'
      : googleAdsConfigured
        ? 'google_ads'
        : searchConsoleConfigured
          ? 'search_console'
          : 'gemini_strategy';
    return {
      geminiConfigured,
      dataForSeoConfigured,
      googleAdsConfigured,
      searchConsoleConfigured,
      activeSource,
    };
  }

  async function tryEnrichWithDataForSeo(
    keywords: string[],
    city: string,
    lang: Lang,
  ): Promise<Map<string, { volume: number | null; cpc: number | null; competition: number | null }>> {
    const out = new Map<string, { volume: number | null; cpc: number | null; competition: number | null }>();
    const login = (process.env.DATAFORSEO_LOGIN || '').trim();
    const password = (process.env.DATAFORSEO_PASSWORD || '').trim();
    if (!login || !password || keywords.length === 0) return out;

    const authHeader = `Basic ${Buffer.from(`${login}:${password}`).toString('base64')}`;
    const languageCode = lang === 'en' ? 'en' : lang === 'es' ? 'es' : 'fr';
    const isFrance = /paris|versailles|lyon|marseille|lille|bordeaux|toulouse|nantes|nice|france/i.test(city);
    const isSpain = /madrid|barcelon|valencia|sevill|espagne|spain/i.test(city);
    const locationCode = isFrance ? 2250 : isSpain ? 2724 : 2840; // FR / ES / US

    try {
      const upstream = await fetch('https://api.dataforseo.com/v3/keywords_data/google_ads/search_volume/live', {
        method: 'POST',
        headers: {
          Authorization: authHeader,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          {
            keywords: keywords.slice(0, 30),
            language_code: languageCode,
            location_code: locationCode,
          },
        ]),
        signal: AbortSignal.timeout(9000),
      });
      if (!upstream.ok) return out;
      const json = (await upstream.json()) as {
        tasks?: Array<{
          result?: Array<{
            keyword?: string;
            search_volume?: number | null;
            cpc?: number | null;
            competition_index?: number | null;
          }>;
        }>;
      };
      const items = json.tasks?.[0]?.result || [];
      for (const item of items) {
        if (!item.keyword) continue;
        out.set(item.keyword.toLowerCase(), {
          volume: typeof item.search_volume === 'number' ? item.search_volume : null,
          cpc: typeof item.cpc === 'number' ? item.cpc : null,
          competition: typeof item.competition_index === 'number' ? item.competition_index : null,
        });
      }
    } catch {
      // Safe fallback to strategy-only mode if DataForSEO is unreachable
    }
    return out;
  }

  async function buildLocalKeywordsWithGemini(params: {
    businessName: string;
    city: string;
    niche: string;
    currentKeyword: string;
    competitorContext: string;
    lang: Lang;
  }): Promise<{ ok: true; analysis: LocalKeywordAnalysisResult } | { ok: false; error: string; status?: number }> {
    const providerStatus = getKeywordProviderStatus();
    if (!providerStatus.geminiConfigured) {
      return {
        ok: false,
        status: 503,
        error: 'Clé GEMINI_API_KEY manquante côté serveur (Settings > Secrets).',
      };
    }

    const langLabel = params.lang === 'en' ? 'English' : params.lang === 'es' ? 'Español' : 'Français';
    const prompt = `Tu es un expert senior en SEO Local & Google Business Profile.
Ta mission est d'analyser le marché local et de sélectionner LE mot-clé principal le plus rentable, plus 10 à 12 opportunités stratégiques pour atteindre le Top 3 Google Maps, en ${langLabel}.

IMPORTANT : N'invente JAMAIS de faux volumes de recherche mensuels ni de faux CPC. Concentre-toi sur l'intention d'achat, la rentabilité business, la difficulté locale estimée, et l'alignement exact avec la catégorie principale Google Business Profile.
Réponds UNIQUEMENT avec un objet JSON valide (sans markdown ni texte autour).

Contexte client :
- Établissement : ${params.businessName}
- Métier / activité : ${params.niche}
- Ville / zone : ${params.city}
- Mot-clé actuellement ciblé : ${params.currentKeyword}
- Concurrents connus : ${params.competitorContext || 'Non précisés'}

Schéma JSON EXACT :
{
  "recommendedPrimaryKeyword": "string",
  "recommendedPrimaryCategory": "string",
  "primaryRationale": "string",
  "secondaryCategories": ["string"],
  "opportunities": [
    {
      "keyword": "string",
      "intent": "urgent|transactional|local_comparison|informational",
      "intentScore": 92,
      "commercialValue": "very_high|high|medium",
      "difficulty": "low|medium|high",
      "priorityTier": "primary|quick_win|secondary|long_tail",
      "recommendedPrimaryCategory": "string",
      "whereToUse": ["Catégorie principale", "Services", "Description", "Google Posts", "Page site web"],
      "rationale": "string"
    }
  ],
  "clusters": [
    {
      "name": "string",
      "intent": "string",
      "keywords": ["string"],
      "recommendedAction": "string"
    }
  ],
  "avoidKeywords": [
    { "keyword": "string", "reason": "string" }
  ]
}

Fournis : 10 à 12 opportunités variées (1 primary, 3 quick_win, 3-4 secondary, 3-4 long_tail), 3 à 4 clusters, 3 à 5 catégories secondaires et 3 avoidKeywords.`;

    try {
      const apiKey = (process.env.GEMINI_API_KEY || '').trim();
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        input: prompt,
        generation_config: { thinking_level: 'low' },
      });
      const rawText = (interaction.output_text || '').trim();
      const cleaned = rawText
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();
      const start = cleaned.indexOf('{');
      const end = cleaned.lastIndexOf('}');
      if (start === -1 || end <= start) {
        return { ok: false, status: 502, error: 'Le moteur IA n’a pas renvoyé un JSON exploitable. Réessayez.' };
      }
      const parsed = JSON.parse(cleaned.slice(start, end + 1)) as Partial<LocalKeywordAnalysisResult>;

      const rawOps = Array.isArray(parsed.opportunities) ? parsed.opportunities.slice(0, 15) : [];
      const kwList = rawOps.map((o) => cleanField(o?.keyword, 100)).filter(Boolean);
      const dfsMap = providerStatus.dataForSeoConfigured
        ? await tryEnrichWithDataForSeo(kwList, params.city, params.lang)
        : new Map<string, { volume: number | null; cpc: number | null; competition: number | null }>();

      const opportunities: LocalKeywordOpportunity[] = rawOps
        .map((o) => {
          const kw = cleanField(o?.keyword, 100);
          if (!kw) return null;
          const intent: LocalKeywordOpportunity['intent'] =
            o?.intent === 'urgent' || o?.intent === 'local_comparison' || o?.intent === 'informational'
              ? o.intent
              : 'transactional';
          const commercialValue: LocalKeywordOpportunity['commercialValue'] =
            o?.commercialValue === 'very_high' || o?.commercialValue === 'medium' ? o.commercialValue : 'high';
          const difficulty: LocalKeywordOpportunity['difficulty'] =
            o?.difficulty === 'low' || o?.difficulty === 'high' ? o.difficulty : 'medium';
          const priorityTier: LocalKeywordOpportunity['priorityTier'] =
            o?.priorityTier === 'primary' || o?.priorityTier === 'quick_win' || o?.priorityTier === 'long_tail'
              ? o.priorityTier
              : 'secondary';
          const live = dfsMap.get(kw.toLowerCase());
          const hasLive = Boolean(live && (live.volume !== null || live.cpc !== null));
          const item: LocalKeywordOpportunity = {
            keyword: kw,
            intent,
            intentScore:
              typeof o?.intentScore === 'number' && Number.isFinite(o.intentScore)
                ? Math.max(20, Math.min(100, Math.round(o.intentScore)))
                : 78,
            commercialValue,
            difficulty,
            priorityTier,
            recommendedPrimaryCategory: cleanField(o?.recommendedPrimaryCategory, 90) || params.niche,
            whereToUse: Array.isArray(o?.whereToUse)
              ? o.whereToUse.map((w) => cleanField(w, 50)).filter(Boolean).slice(0, 5)
              : ['Services', 'Description'],
            rationale: cleanField(o?.rationale, 260),
            monthlyVolume: live?.volume ?? null,
            cpcEstimate: live?.cpc ?? null,
            competitionIndex: live?.competition ?? null,
            searchConsoleClicks: null,
            searchConsoleImpressions: null,
            searchConsoleAvgPosition: null,
            metricSource: hasLive ? 'dataforseo' : 'gemini_strategy',
          };
          return item;
        })
        .filter((item): item is LocalKeywordOpportunity => item !== null);

      const analysis: LocalKeywordAnalysisResult = {
        id: `kw-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        businessName: params.businessName,
        city: params.city,
        niche: params.niche,
        currentKeyword: params.currentKeyword,
        recommendedPrimaryKeyword: cleanField(parsed.recommendedPrimaryKeyword, 100) || opportunities[0]?.keyword || params.currentKeyword,
        recommendedPrimaryCategory: cleanField(parsed.recommendedPrimaryCategory, 100) || params.niche,
        primaryRationale: cleanField(parsed.primaryRationale, 360),
        secondaryCategories: Array.isArray(parsed.secondaryCategories)
          ? parsed.secondaryCategories.map((c) => cleanField(c, 80)).filter(Boolean).slice(0, 8)
          : [],
        opportunities,
        clusters: Array.isArray(parsed.clusters)
          ? parsed.clusters
              .slice(0, 6)
              .map((cl) => ({
                name: cleanField(cl?.name, 80),
                intent: cleanField(cl?.intent, 80),
                keywords: Array.isArray(cl?.keywords) ? cl.keywords.map((k) => cleanField(k, 80)).filter(Boolean).slice(0, 8) : [],
                recommendedAction: cleanField(cl?.recommendedAction, 220),
              }))
              .filter((cl) => cl.name)
          : [],
        avoidKeywords: Array.isArray(parsed.avoidKeywords)
          ? parsed.avoidKeywords
              .slice(0, 6)
              .map((ak) => ({
                keyword: cleanField(ak?.keyword, 90),
                reason: cleanField(ak?.reason, 220),
              }))
              .filter((ak) => ak.keyword)
          : [],
        providerStatus,
        generatedAt: new Date().toISOString(),
      };
      return { ok: true, analysis };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Erreur Gemini inattendue.';
      console.error('Local keywords analysis failed:', msg);
      return { ok: false, status: 502, error: 'Impossible d’analyser les mots-clés pour le moment. Réessayez.' };
    }
  }

  app.get('/api/keywords/providers', (_req: Request, res: Response) => {
    res.json({ ok: true, status: getKeywordProviderStatus() });
  });

  app.post('/api/keywords/analyze', async (req: Request, res: Response) => {
    const auth = requireAuthenticatedAccount(req, res);
    if (!auth) return;
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Trop de requêtes. Patientez quelques secondes.' });
      return;
    }
    const body = (req.body || {}) as {
      businessName?: unknown;
      city?: unknown;
      niche?: unknown;
      currentKeyword?: unknown;
      competitorContext?: unknown;
      lang?: unknown;
    };
    const businessName = cleanField(body.businessName, 120) || 'Établissement local';
    const city = cleanField(body.city, 120);
    const niche = cleanField(body.niche, 120);
    if (!city || !niche) {
      res.status(400).json({ ok: false, error: 'La ville et l’activité sont requises.' });
      return;
    }
    const lang: Lang = body.lang === 'en' ? 'en' : body.lang === 'es' ? 'es' : 'fr';
    const result = await buildLocalKeywordsWithGemini({
      businessName,
      city,
      niche,
      currentKeyword: cleanField(body.currentKeyword, 120) || niche,
      competitorContext: cleanField(body.competitorContext, 300),
      lang,
    });
    if (!result.ok) {
      res.status(result.status || 500).json({ ok: false, error: result.error });
      return;
    }
    res.json({ ok: true, analysis: result.analysis });
  });

  function getShieldProviderStatus() {
    return {
      gbpApiConfigured: Boolean((process.env.GBP_OAUTH_ACCESS_TOKEN || '').trim()),
      brevoConfigured: Boolean((process.env.BREVO_API_KEY || '').trim() && (process.env.BREVO_SENDER_EMAIL || '').trim()),
      whatsappConfigured: Boolean((process.env.WHATSAPP_API_TOKEN || '').trim() && (process.env.WHATSAPP_PHONE_NUMBER_ID || '').trim()),
    };
  }

  app.post('/api/content-studio/generate', async (req: Request, res: Response) => {
    const auth = requireAuthenticatedAccount(req, res);
    if (!auth) return;
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Trop de requêtes. Patientez quelques secondes.' });
      return;
    }

    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey) {
      res.status(503).json({
        ok: false,
        error: 'Clé GEMINI_API_KEY manquante côté serveur. Configurez-la dans Settings > Secrets.',
      });
      return;
    }

    const body = (req.body || {}) as {
      mode?: unknown;
      businessName?: unknown;
      city?: unknown;
      topic?: unknown;
      keyword?: unknown;
      tone?: unknown;
      lang?: unknown;
      postCount?: unknown;
    };

    const mode: 'article' | 'gbp_post' | 'social_pack' =
      body.mode === 'gbp_post' ? 'gbp_post' : body.mode === 'social_pack' ? 'social_pack' : 'article';
    const tone: 'professional' | 'friendly' | 'urgent' | 'expert' =
      body.tone === 'friendly'
        ? 'friendly'
        : body.tone === 'urgent'
          ? 'urgent'
          : body.tone === 'expert'
            ? 'expert'
            : 'professional';
    const lang: Lang = body.lang === 'en' ? 'en' : body.lang === 'es' ? 'es' : 'fr';
    const langName = lang === 'en' ? 'English' : lang === 'es' ? 'Spanish' : 'French';
    const businessName = cleanField(body.businessName, 120) || 'Établissement local';
    const city = cleanField(body.city, 120) || 'Paris';
    const keyword = cleanField(body.keyword, 120) || 'service local';
    const topic = cleanField(body.topic, 240) || `${keyword} à ${city}`;
    const postCount = Math.min(4, Math.max(1, Number(body.postCount) || 1));

    const toneInstruction =
      tone === 'friendly'
        ? 'chaleureux, proche et humain'
        : tone === 'urgent'
          ? 'réactif, direct et orienté action immédiate'
          : tone === 'expert'
            ? 'pédagogique, précis et rassurant'
            : 'professionnel, clair et crédible';

    const schemaByMode =
      mode === 'article'
        ? {
            type: 'object',
            properties: {
              seoTitle: { type: 'string' },
              metaDescription: { type: 'string' },
              h1: { type: 'string' },
              intro: { type: 'string' },
              estimatedReadMinutes: { type: 'integer' },
              targetKeywords: { type: 'array', items: { type: 'string' } },
              sections: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: { heading: { type: 'string' }, body: { type: 'string' } },
                  required: ['heading', 'body'],
                },
              },
              faq: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: { question: { type: 'string' }, answer: { type: 'string' } },
                  required: ['question', 'answer'],
                },
              },
              cta: { type: 'string' },
              imagePromptSuggestion: { type: 'string' },
              visualHeadline: { type: 'string' },
              visualSubtitle: { type: 'string' },
              visualBadge: { type: 'string' },
            },
            required: [
              'seoTitle',
              'metaDescription',
              'h1',
              'intro',
              'estimatedReadMinutes',
              'targetKeywords',
              'sections',
              'faq',
              'cta',
              'imagePromptSuggestion',
              'visualHeadline',
              'visualSubtitle',
              'visualBadge',
            ],
          }
        : mode === 'gbp_post'
          ? {
              type: 'object',
              properties: {
                gbpPosts: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      title: { type: 'string' },
                      postType: { type: 'string', enum: ['update', 'offer', 'event'] },
                      body: { type: 'string' },
                      ctaLabel: { type: 'string' },
                      hashtags: { type: 'array', items: { type: 'string' } },
                      imagePromptSuggestion: { type: 'string' },
                    },
                    required: ['title', 'postType', 'body', 'ctaLabel', 'hashtags', 'imagePromptSuggestion'],
                  },
                },
                visualHeadline: { type: 'string' },
                visualSubtitle: { type: 'string' },
                visualBadge: { type: 'string' },
              },
              required: ['gbpPosts', 'visualHeadline', 'visualSubtitle', 'visualBadge'],
            }
          : {
              type: 'object',
              properties: {
                socialPosts: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      platform: { type: 'string', enum: ['facebook', 'instagram', 'linkedin'] },
                      headline: { type: 'string' },
                      caption: { type: 'string' },
                      hashtags: { type: 'array', items: { type: 'string' } },
                      bestTimeHint: { type: 'string' },
                    },
                    required: ['platform', 'headline', 'caption', 'hashtags', 'bestTimeHint'],
                  },
                },
                visualHeadline: { type: 'string' },
                visualSubtitle: { type: 'string' },
                visualBadge: { type: 'string' },
              },
              required: ['socialPosts', 'visualHeadline', 'visualSubtitle', 'visualBadge'],
            };

    const promptTask =
      mode === 'article'
        ? `Rédige un article de blog SEO local complet et prêt à publier (en ${langName}) avec 4 à 5 sections riches, une FAQ locale de 3 questions, un appel à l'action clair, un prompt photo réaliste (imagePromptSuggestion) et des textes courts pour un visuel bannière (visualHeadline max 55 car., visualSubtitle max 90 car., visualBadge max 22 car.).`
        : mode === 'gbp_post'
          ? `Rédige exactement ${postCount} Google Post(s) conformes aux règles Google Business Profile (en ${langName}, sans bourrage de mots-clés ni numéro de téléphone forcé dans le corps, ~100-180 mots par post, variés entre update/offer/event si plusieurs posts), avec bouton CTA recommandé, 3-5 hashtags locaux, un prompt photo réaliste et des textes courts pour le visuel (visualHeadline max 55 car., visualSubtitle max 90 car., visualBadge max 22 car.).`
          : `Rédige un pack de 3 publications réseaux sociaux adaptées à la plateforme (facebook, instagram, linkedin — exactement 1 par plateforme, en ${langName}), chacune avec accroche, légende engageante, hashtags pertinents et créneau conseillé, plus des textes courts pour le visuel (visualHeadline max 55 car., visualSubtitle max 90 car., visualBadge max 22 car.).`;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction: `Tu es un directeur éditorial et expert SEO local pour LocalBoost. Réponds exclusivement en ${langName} avec un ton ${toneInstruction}. N'invente jamais de faux avis ni de statistiques chiffrées trompeuses.`,
        input: `Entreprise : ${businessName}\nVille : ${city}\nMot-clé principal : ${keyword}\nSujet / angle : ${topic}\n\n${promptTask}\nRéponds strictement en JSON conforme au schéma.`,
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: schemaByMode,
        },
      });

      const raw = (interaction.output_text || '').trim();
      const parsed = JSON.parse(raw) as Record<string, unknown>;

      const resultPayload = {
        id: `cnt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        mode,
        businessName,
        city,
        topic,
        keyword,
        tone,
        createdAt: new Date().toISOString(),
        visualHeadline: cleanField(parsed.visualHeadline, 70) || topic.slice(0, 60),
        visualSubtitle: cleanField(parsed.visualSubtitle, 120) || `${businessName} · ${city}`,
        visualBadge: cleanField(parsed.visualBadge, 28) || city.toUpperCase().slice(0, 22),
        ...(mode === 'article'
          ? {
              article: {
                seoTitle: cleanField(parsed.seoTitle, 80) || topic,
                metaDescription: cleanField(parsed.metaDescription, 180),
                h1: cleanField(parsed.h1, 120) || topic,
                intro: cleanField(parsed.intro, 1200),
                estimatedReadMinutes: Math.max(2, Math.min(15, Number(parsed.estimatedReadMinutes) || 4)),
                targetKeywords: Array.isArray(parsed.targetKeywords)
                  ? parsed.targetKeywords.slice(0, 8).map((k) => cleanField(k, 80)).filter(Boolean)
                  : [],
                sections: Array.isArray(parsed.sections)
                  ? parsed.sections
                      .slice(0, 6)
                      .map((s) => {
                        const sec = (s || {}) as { heading?: unknown; body?: unknown };
                        return { heading: cleanField(sec.heading, 140), body: cleanField(sec.body, 2200) };
                      })
                      .filter((s) => s.heading && s.body)
                  : [],
                faq: Array.isArray(parsed.faq)
                  ? parsed.faq
                      .slice(0, 5)
                      .map((f) => {
                        const item = (f || {}) as { question?: unknown; answer?: unknown };
                        return { question: cleanField(item.question, 200), answer: cleanField(item.answer, 800) };
                      })
                      .filter((f) => f.question && f.answer)
                  : [],
                cta: cleanField(parsed.cta, 400),
                imagePromptSuggestion: cleanField(parsed.imagePromptSuggestion, 400),
              },
            }
          : {}),
        ...(mode === 'gbp_post'
          ? {
              gbpPosts: Array.isArray(parsed.gbpPosts)
                ? parsed.gbpPosts.slice(0, 4).map((p) => {
                    const post = (p || {}) as {
                      title?: unknown;
                      postType?: unknown;
                      body?: unknown;
                      ctaLabel?: unknown;
                      hashtags?: unknown;
                      imagePromptSuggestion?: unknown;
                    };
                    const pt: 'update' | 'offer' | 'event' =
                      post.postType === 'offer' ? 'offer' : post.postType === 'event' ? 'event' : 'update';
                    return {
                      title: cleanField(post.title, 110),
                      postType: pt,
                      body: cleanField(post.body, 1500),
                      ctaLabel: cleanField(post.ctaLabel, 40) || 'En savoir plus',
                      hashtags: Array.isArray(post.hashtags)
                        ? post.hashtags.slice(0, 6).map((h) => cleanField(h, 50)).filter(Boolean)
                        : [],
                      imagePromptSuggestion: cleanField(post.imagePromptSuggestion, 350),
                    };
                  })
                : [],
            }
          : {}),
        ...(mode === 'social_pack'
          ? {
              socialPosts: Array.isArray(parsed.socialPosts)
                ? parsed.socialPosts.slice(0, 3).map((s) => {
                    const sp = (s || {}) as {
                      platform?: unknown;
                      headline?: unknown;
                      caption?: unknown;
                      hashtags?: unknown;
                      bestTimeHint?: unknown;
                    };
                    const plat: 'facebook' | 'instagram' | 'linkedin' =
                      sp.platform === 'instagram' ? 'instagram' : sp.platform === 'linkedin' ? 'linkedin' : 'facebook';
                    return {
                      platform: plat,
                      headline: cleanField(sp.headline, 120),
                      caption: cleanField(sp.caption, 1800),
                      hashtags: Array.isArray(sp.hashtags)
                        ? sp.hashtags.slice(0, 10).map((h) => cleanField(h, 50)).filter(Boolean)
                        : [],
                      bestTimeHint: cleanField(sp.bestTimeHint, 80),
                    };
                  })
                : [],
            }
          : {}),
      };

      res.json({ ok: true, content: resultPayload });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Erreur Gemini inattendue.';
      console.error('Content studio generation failed:', msg);
      res.status(502).json({
        ok: false,
        error: 'Impossible de générer le contenu pour le moment. Réessayez dans quelques instants.',
      });
    }
  });

  app.get('/api/gbp-shield/providers', (_req: Request, res: Response) => {
    res.json({ ok: true, status: getShieldProviderStatus() });
  });

  app.post('/api/gbp-shield/notify', async (req: Request, res: Response) => {
    const auth = requireAuthenticatedAccount(req, res);
    if (!auth) return;
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Trop de requêtes. Patientez quelques secondes.' });
      return;
    }

    const body = (req.body || {}) as {
      businessName?: unknown;
      emailRecipient?: unknown;
      whatsappNumber?: unknown;
      channels?: { inApp?: unknown; email?: unknown; whatsapp?: unknown };
      alerts?: Array<{ fieldLabel?: unknown; severity?: unknown; oldValue?: unknown; newValue?: unknown }>;
    };

    const businessName = cleanField(body.businessName, 120) || 'Établissement local';
    const emailRecipient = cleanField(body.emailRecipient, 160);
    const whatsappNumber = cleanField(body.whatsappNumber, 40).replace(/[^\d+]/g, '');
    const wantInApp = body.channels?.inApp !== false;
    const wantEmail = Boolean(body.channels?.email);
    const wantWhatsapp = Boolean(body.channels?.whatsapp);

    const safeAlerts = Array.isArray(body.alerts)
      ? body.alerts.slice(0, 12).map((a) => ({
          fieldLabel: cleanField(a?.fieldLabel, 80) || 'Champ fiche',
          severity: a?.severity === 'critical' ? 'CRITIQUE' : a?.severity === 'high' ? 'IMPORTANT' : 'MODÉRÉ',
          oldValue: cleanField(a?.oldValue, 160) || '—',
          newValue: cleanField(a?.newValue, 160) || '—',
        }))
      : [];

    const summaryLines =
      safeAlerts.length > 0
        ? safeAlerts.map((a) => `- [${a.severity}] ${a.fieldLabel} : "${a.oldValue}" -> "${a.newValue}"`)
        : [`- Test de vigilance anti-modifications pour ${businessName}.`];
    const textMessage = `[LocalBoost Bouclier GMB] Alerte sur ${businessName}\n${summaryLines.join('\n')}\nVérifiez et restaurez la valeur officielle depuis votre tableau de bord LocalBoost.`;

    const status = getShieldProviderStatus();
    const delivery: {
      inApp: 'sent' | 'disabled';
      email: 'sent' | 'not_configured' | 'disabled' | 'invalid_recipient' | 'error';
      whatsapp: 'sent' | 'not_configured' | 'disabled' | 'invalid_recipient' | 'error';
      details: string[];
    } = {
      inApp: wantInApp ? 'sent' : 'disabled',
      email: wantEmail ? 'not_configured' : 'disabled',
      whatsapp: wantWhatsapp ? 'not_configured' : 'disabled',
      details: [],
    };

    if (wantInApp) {
      delivery.details.push('Alerte enregistrée dans l’application.');
    }

    if (wantEmail) {
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRecipient);
      if (!emailValid) {
        delivery.email = 'invalid_recipient';
        delivery.details.push('Adresse e-mail destinataire invalide.');
      } else if (!status.brevoConfigured) {
        delivery.email = 'not_configured';
        delivery.details.push('E-mail Brevo non configuré (ajoutez BREVO_API_KEY et BREVO_SENDER_EMAIL dans les Secrets).');
      } else {
        try {
          const brevoRes = await fetch('https://api.brevo.com/v3/smtp/email', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'api-key': (process.env.BREVO_API_KEY || '').trim(),
            },
            body: JSON.stringify({
              sender: { name: 'LocalBoost Bouclier GMB', email: (process.env.BREVO_SENDER_EMAIL || '').trim() },
              to: [{ email: emailRecipient }],
              subject: `[Alerte GMB] Modification détectée — ${businessName}`,
              textContent: textMessage,
            }),
          });
          if (brevoRes.ok) {
            delivery.email = 'sent';
            delivery.details.push(`E-mail envoyé à ${emailRecipient} via Brevo.`);
          } else {
            delivery.email = 'error';
            delivery.details.push(`Échec d’envoi Brevo (statut ${brevoRes.status}).`);
          }
        } catch {
          delivery.email = 'error';
          delivery.details.push('Erreur réseau lors de l’envoi via Brevo.');
        }
      }
    }

    if (wantWhatsapp) {
      const cleanPhone = whatsappNumber.replace(/^\+/, '');
      const phoneValid = /^\d{8,15}$/.test(cleanPhone);
      if (!phoneValid) {
        delivery.whatsapp = 'invalid_recipient';
        delivery.details.push('Numéro WhatsApp invalide (format international recommandé, ex. +33612345678).');
      } else if (!status.whatsappConfigured) {
        delivery.whatsapp = 'not_configured';
        delivery.details.push('WhatsApp Business API non configurée (ajoutez WHATSAPP_API_TOKEN et WHATSAPP_PHONE_NUMBER_ID dans les Secrets).');
      } else {
        try {
          const phoneNumberId = (process.env.WHATSAPP_PHONE_NUMBER_ID || '').trim();
          const waRes = await fetch(`https://graph.facebook.com/v20.0/${encodeURIComponent(phoneNumberId)}/messages`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${(process.env.WHATSAPP_API_TOKEN || '').trim()}`,
            },
            body: JSON.stringify({
              messaging_product: 'whatsapp',
              to: cleanPhone,
              type: 'text',
              text: { preview_url: false, body: textMessage },
            }),
          });
          if (waRes.ok) {
            delivery.whatsapp = 'sent';
            delivery.details.push(`Message WhatsApp envoyé au +${cleanPhone}.`);
          } else {
            delivery.whatsapp = 'error';
            delivery.details.push(`Échec d’envoi WhatsApp Cloud API (statut ${waRes.status}).`);
          }
        } catch {
          delivery.whatsapp = 'error';
          delivery.details.push('Erreur réseau lors de l’envoi WhatsApp.');
        }
      }
    }

    res.json({ ok: true, status, delivery });
  });

  app.post('/api/chat-ai', async (req: Request, res: Response) => {
    const auth = requireAuthenticatedAccount(req, res);
    if (!auth) return;
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Trop de requêtes. Patientez quelques secondes.' });
      return;
    }

    const canMutateMcp = canAccessProspecting(auth.account);
    const body = (req.body || {}) as {
      prompt?: unknown;
      history?: Array<{ role?: unknown; text?: unknown }>;
      profileId?: unknown;
      businessName?: unknown;
      keyword?: unknown;
      lang?: unknown;
      credits?: unknown;
      auditSummary?: {
        total?: unknown;
        completed?: unknown;
        failed?: unknown;
        warn?: unknown;
        score?: unknown;
        topIssues?: Array<{ id?: unknown; title?: unknown; section?: unknown; status?: unknown; weight?: unknown; yourValue?: unknown; targetValue?: unknown }>;
      };
      competitorBenchmarks?: Array<{
        name?: unknown;
        avgRank?: unknown;
        primaryCategory?: unknown;
        rating?: unknown;
        reviews?: unknown;
        photos?: unknown;
        posts30d?: unknown;
      }>;
      guidedFactor?: {
        id?: unknown;
        title?: unknown;
        section?: unknown;
        status?: unknown;
        weight?: unknown;
        difficulty?: unknown;
        yourValue?: unknown;
        targetValue?: unknown;
        mostCommonValue?: unknown;
        complianceNote?: unknown;
        aiFixGuide?: unknown;
        stepIndex?: unknown;
        totalRemaining?: unknown;
      };
    };

    const prompt = cleanField(body.prompt, 1800);
    if (!prompt) {
      res.status(400).json({ ok: false, error: 'Le message est requis.' });
      return;
    }

    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey) {
      res.status(503).json({
        ok: false,
        error: 'Le moteur Gemini n’est pas encore configuré côté serveur (clé GEMINI_API_KEY manquante dans Settings > Secrets).',
      });
      return;
    }

    const lang = body.lang === 'en' ? 'en' : body.lang === 'es' ? 'es' : 'fr';
    const businessName = cleanField(body.businessName, 120) || 'Établissement local';
    const keyword = cleanField(body.keyword, 120) || 'service local';
    const credits = typeof body.credits === 'number' && Number.isFinite(body.credits) ? Math.max(0, Math.floor(body.credits)) : null;

    const store = loadMcpStore();
    const profile =
      (typeof body.profileId === 'string' && store.state.profiles.find((p) => p.id === body.profileId)) ||
      store.state.profiles.find((p) => p.id === store.state.config.activeProfileId) ||
      store.state.profiles[0];

    const historyLines = Array.isArray(body.history)
      ? body.history
          .slice(-8)
          .map((h) => {
            const role = h?.role === 'assistant' ? 'Assistant' : 'Utilisateur';
            const text = cleanField(h?.text, 600);
            return text ? `${role} : ${text}` : '';
          })
          .filter(Boolean)
          .join('\n')
      : '';

    const auditTopIssues = Array.isArray(body.auditSummary?.topIssues)
      ? body.auditSummary.topIssues
          .slice(0, 82)
          .map((it) => {
            const id = Number(it?.id) || 0;
            const title = cleanField(it?.title, 100);
            const status = cleanField(it?.status, 16);
            const weight = Number(it?.weight) || 0;
            const yourVal = cleanField(it?.yourValue, 80);
            const targetVal = cleanField(it?.targetValue, 80);
            return title ? `- #${id} [${status}, poids ${weight}] ${title} (Actuel: ${yourVal} | Cible: ${targetVal})` : '';
          })
          .filter(Boolean)
          .join('\n')
      : '';

    const competitorBenchmarksText = Array.isArray(body.competitorBenchmarks)
      ? body.competitorBenchmarks
          .slice(0, 3)
          .map((c, idx) => {
            const name = cleanField(c?.name, 90);
            const cat = cleanField(c?.primaryCategory, 90);
            const rank = Number(c?.avgRank);
            const rating = Number(c?.rating);
            const reviews = Number(c?.reviews);
            const photos = Number(c?.photos);
            const posts = Number(c?.posts30d);
            if (!name) return '';
            return `- Top #${idx + 1} : ${name} | Catégorie : ${cat || 'n/a'}${Number.isFinite(rank) ? ` | Position moy. #${rank.toFixed(1)}` : ''}${Number.isFinite(rating) ? ` | ${rating.toFixed(1)}★` : ''}${Number.isFinite(reviews) ? ` | ${Math.round(reviews)} avis` : ''}${Number.isFinite(photos) ? ` | ${Math.round(photos)} photos` : ''}${Number.isFinite(posts) ? ` | ${Math.round(posts)} posts/30j` : ''}`;
          })
          .filter(Boolean)
          .join('\n')
      : '';

    const guided = body.guidedFactor && typeof body.guidedFactor === 'object' ? body.guidedFactor : null;
    const guidedTitle = guided ? cleanField(guided.title, 140) : '';
    const guidedBlock =
      guided && guidedTitle
        ? `\nMODE COACH AUDIT ÉTAPE PAR ÉTAPE (priorité absolue pour cette réponse) :
- Étape en cours : ${Number(guided.stepIndex) || 1}/${Number(guided.totalRemaining) || 1} restante(s)
- Facteur #${Number(guided.id) || 0} [${cleanField(guided.status, 16) || 'warn'}, poids ${Number(guided.weight) || 0}, difficulté ${cleanField(guided.difficulty, 24) || 'Moyen'}] — ${guidedTitle}
- Section : ${cleanField(guided.section, 60) || 'profil'}
- Valeur actuelle : ${cleanField(guided.yourValue, 160) || 'non renseignée'}
- Cible recommandée : ${cleanField(guided.targetValue, 160) || 'standard Top 3'}
- Pratique la plus fréquente chez les leaders : ${cleanField(guided.mostCommonValue, 160) || 'non précisée'}
${cleanField(guided.complianceNote, 240) ? `- Règle / conformité Google : ${cleanField(guided.complianceNote, 240)}` : ''}
${cleanField(guided.aiFixGuide, 300) ? `- Piste de correction interne : ${cleanField(guided.aiFixGuide, 300)}` : ''}

Consigne stricte pour ce mode :
Traite UNIQUEMENT ce facteur maintenant (ne déverse pas les 81 autres d'un coup). Structure ta réponse en 4 blocs courts et clairs :
1. **Diagnostic & écart face au Top 3** (chiffres et catégories concrets issus du contexte).
2. **Règle officielle Google à respecter** (conformité, risques à éviter).
3. **Correction exacte prête à appliquer / copier** (texte rédigé mot pour mot, catégorie précise, liste de services ou procédure exacte — et propose l'outil MCP correspondant s'il s'agit d'une catégorie, services, description, avis ou post).
4. **Impact attendu & prochaine étape** (invite l'utilisateur à valider « Marquer corrigé & suivant » dès que c'est fait).`
        : '';

    const auditContextText = body.auditSummary
      ? `Audit SEO Local (82 facteurs) :
- Score global estimé : ${Number(body.auditSummary.score) || 0}/100
- Progression checklist : ${Number(body.auditSummary.completed) || 0}/${Number(body.auditSummary.total) || 82} validés
- Points critiques (fail) : ${Number(body.auditSummary.failed) || 0} | À améliorer (warn) : ${Number(body.auditSummary.warn) || 0}
${auditTopIssues ? `Liste des facteurs restants à corriger (${Math.min(body.auditSummary.topIssues?.length || 0, 82)}) :\n${auditTopIssues}` : ''}`
      : 'Aucun résumé d’audit 82 facteurs fourni.';

    const effectivePermissionMode: McpPermissionMode = canMutateMcp ? store.state.config.permissionMode : 'read_only';
    const pendingReviewsCount = profile.reviews.filter((r) => !r.replied).length;
    const isCatAligned = profile.primaryCategory === profile.recommendedPrimaryCategory;

    const systemInstruction = `Tu es l'agent IA intégré **LocalBoost AI Chat**, à la fois assistant polyvalent pour les dirigeants/équipes locales ET pilote automatique SEO local / Google Business Profile.
Langue de réponse : ${lang === 'en' ? 'English' : lang === 'es' ? 'Español' : 'Français'}.

Portée des questions :
- Tu peux répondre librement, clairement et utilement à **n'importe quelle question** de l'utilisateur (questions générales, rédaction d'e-mails, idées commerciales, marketing, relation client, organisation, stratégie digitale, SEO classique ou local).
- N'appelle un outil MCP que lorsque la question concerne réellement la fiche Google, l'audit, les concurrents, les classements, les avis, les posts/photos ou le rapport quotidien. Pour une simple question générale ou un « bonjour », réponds directement sans appeler d'outil.

Règles absolues de marque et de sécurité :
- Utilise exclusivement la marque **LocalBoost** (ne mentionne jamais de logiciel concurrent externe ni de nom de créateur tiers).
- Respecte strictement le mode d'autorisation serveur :
  - Mode actuel : **${effectivePermissionMode === 'read_only' ? 'Lecture seule' : 'Action & modification'}**
  - Confirmation humaine avant action : **${store.state.config.requireConfirmation ? 'Activée (par défaut)' : 'Désactivée'}**
  - Droits du compte connecté : **${canMutateMcp ? 'Pilotage complet autorisé' : 'Consultation seule (rôle sans droit d’édition SEO)'}**
- Les achats, changements d’abonnement et l’envoi d’e-mails clients exigent TOUJOURS une confirmation humaine.
- Ne prétends jamais avoir modifié une fiche Google distante en production si l'action est bloquée, mise en attente de validation ou en mode aperçu.
- Ne recommande jamais de pratiques interdites par Google (faux avis, bourrage de mots-clés dans le nom, fausses fiches, manipulation de clics).

Méthode de travail exacte (dans cet ordre de priorité) :
1. **Mesurer & vérifier avant d'agir** : pour un premier test, appelle \`get_account_overview\` sans rien modifier. Pour une stratégie, appelle \`compare_top_competitors\` et \`audit_profile_116\`.
2. **Prioriser les corrections selon l'impact réel 2026** :
   - **#1 Catégorie principale GBP** (\`update_primary_category\`) — levier n°1 de pertinence locale.
   - **#2 Catégories secondaires** (\`update_secondary_categories\`).
   - **#3 Catalogue des services** (\`update_services_catalog\`).
   - **#4 Description, horaires & attributs** (\`update_profile_basics\`).
   - **#5 Avis clients** (\`reply_to_reviews\`) — réponses personnalisées quotidiennes.
   - **#6 Google Posts & photos** (\`publish_post_or_photo\`) — cadence hebdomadaire.
   - **#7 Rapport quotidien & e-mail client** (\`generate_daily_recap\`, \`send_client_email_report\`).
3. **Rester actionnable et concis** : donne un diagnostic clair, cite les chiffres réels de la fiche et de l'audit 82 facteurs, explique exactement quels outils ont été exécutés, bloqués (lecture seule) ou placés en attente de validation humaine (en invitant l'utilisateur à cliquer sur Approuver / Refuser sous ton message).

Contexte de la fiche active :
- Fiche sélectionnée dans le sélecteur d'espace : ${businessName} (mot-clé : ${keyword})${credits !== null ? `\n- Crédits disponibles : ${credits}` : ''}
- Fiche connectée côté MCP : ${profile.name} (${profile.neighborhood}, ${profile.cityState})
  • Position moyenne 25 pts : #${profile.avgRank.toFixed(1)} (il y a 7j : #${profile.previousAvgRank7d.toFixed(1)})
  • Score santé : ${profile.healthScore}/100 | Visibilité IA : ${profile.aiVisibilityScore}/100
  • Note : ${profile.rating.toFixed(1)}★ (${profile.reviewsCount} avis, ${pendingReviewsCount} sans réponse)
  • Catégorie principale : ${profile.primaryCategory}${isCatAligned ? ' (alignée)' : ` (recommandée : ${profile.recommendedPrimaryCategory})`}
  • Catégories secondaires : ${profile.secondaryCategories.join(', ') || 'aucune'} (recommandées : ${profile.recommendedSecondaryCategories.join(', ')})
  • Services actuels : ${profile.services.length} | Posts 30j : ${profile.posts30d} | Photos : ${profile.photosCount}
  • Outils MCP autorisés : ${store.state.config.enabledTools.join(', ')}

${auditContextText}${competitorBenchmarksText ? `\n\nRepères Top 3 concurrents locaux (${businessName} / ${keyword}) :\n${competitorBenchmarksText}` : ''}${guidedBlock}`;

    const toolEvents: Array<{
      toolName: McpToolName;
      toolLabel: string;
      status: 'executed' | 'queued' | 'blocked';
      summary: string;
      delta?: string;
      pendingId?: string;
    }> = [];
    const createdPending: McpPendingAction[] = [];

    const executeToolSafely = async (rawName: string, rawArgs: unknown) => {
      const toolName = rawName as McpToolName;
      const def = MCP_TOOLS_CATALOG.find((t) => t.name === toolName);
      if (!def) {
        return { ok: false, status: 'blocked', error: `Outil inconnu : ${rawName}` };
      }

      if (!store.state.config.enabledTools.includes(toolName)) {
        const summary = `Outil « ${def.label} » désactivé dans la configuration du connecteur MCP.`;
        toolEvents.push({ toolName, toolLabel: def.label, status: 'blocked', summary });
        return { ok: false, status: 'blocked', summary };
      }

      const payload = rawArgs && typeof rawArgs === 'object' ? (rawArgs as Record<string, unknown>) : {};

      if (def.access === 'write' && (!canMutateMcp || effectivePermissionMode === 'read_only')) {
        const summary = !canMutateMcp
          ? `Bloqué : votre rôle actuel ne dispose pas des droits de modification SEO local.`
          : `Bloqué : mode Lecture seule actif. Aucune modification appliquée pour « ${def.label} ».`;
        appendMcpLog(store, {
          toolName,
          toolLabel: def.label,
          profileName: profile.name,
          mode: 'blocked',
          summary,
          actor: `${auth.account.email} (Chat IA)`,
        });
        toolEvents.push({ toolName, toolLabel: def.label, status: 'blocked', summary });
        return { ok: false, status: 'blocked', summary };
      }

      if (def.access === 'write' && (store.state.config.requireConfirmation || def.alwaysRequiresConfirmation)) {
        const pending: McpPendingAction = {
          id: `pa-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          toolName,
          toolLabel: def.label,
          profileId: profile.id,
          profileName: profile.name,
          summary:
            toolName === 'update_primary_category'
              ? `Remplacer « ${profile.primaryCategory} » par « ${cleanField(payload.category, 80) || profile.recommendedPrimaryCategory} ».`
              : toolName === 'publish_post_or_photo' && typeof payload.title === 'string' && payload.title.trim()
                ? `${payload.type === 'photo' ? 'Photo' : 'Google Post'} : ${cleanField(payload.title, 100)}`
                : def.description,
          payload,
          requestedBy: 'assistant_ui',
          createdAt: new Date().toISOString(),
          status: 'pending',
        };
        store.state.pendingActions = [pending, ...store.state.pendingActions].slice(0, 40);
        createdPending.push(pending);
        appendMcpLog(store, {
          toolName,
          toolLabel: def.label,
          profileName: profile.name,
          mode: 'queued',
          summary: `En attente de validation humaine (Chat IA) : ${def.label}.`,
          actor: `${auth.account.email} (Chat IA)`,
        });
        toolEvents.push({
          toolName,
          toolLabel: def.label,
          status: 'queued',
          summary: `En attente de confirmation humaine : ${pending.summary}`,
          pendingId: pending.id,
        });
        return {
          ok: true,
          status: 'queued_for_confirmation',
          summary: `Action placée en attente de validation humaine dans l’interface (l’utilisateur doit cliquer sur Approuver ou Refuser).`,
          pendingId: pending.id,
        };
      }

      const result = await applyMcpToolAction(store, profile, toolName, payload, `${auth.account.email} (Chat IA)`);
      toolEvents.push({
        toolName,
        toolLabel: def.label,
        status: result.ok ? 'executed' : 'blocked',
        summary: result.summary,
        delta: result.delta,
      });
      return { ...result, status: result.ok ? 'executed' : 'failed' };
    };

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const userTurnText = historyLines
        ? `Historique récent de la conversation :\n${historyLines}\n\nNouvelle demande de l'utilisateur :\n${prompt}`
        : prompt;

      const interaction1 = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction: systemInstruction,
        input: userTurnText,
        tools: CHAT_AI_FUNCTION_TOOLS,
        generation_config: { thinking_level: 'low' },
      });

      const functionCalls = (interaction1.steps ?? []).filter(
        (step): step is Extract<typeof step, { type: 'function_call' }> => step.type === 'function_call',
      );

      let finalReply = interaction1.output_text?.trim() || '';

      if (functionCalls.length > 0) {
        const resultSteps = [];
        for (const call of functionCalls.slice(0, 6)) {
          const output = await executeToolSafely(call.name, call.arguments);
          resultSteps.push({
            type: 'function_result' as const,
            call_id: call.id,
            name: call.name,
            result: JSON.stringify(output),
          });
        }
        saveMcpStore(store);

        const interaction2 = await ai.interactions.create({
          model: 'gemini-helium',
          store: false,
          system_instruction: systemInstruction,
          input: [
            { type: 'user_input' as const, content: [{ type: 'text' as const, text: userTurnText }] },
            ...(interaction1.steps ?? []),
            ...resultSteps,
          ],
          tools: CHAT_AI_FUNCTION_TOOLS,
          generation_config: { thinking_level: 'low' },
        });
        finalReply = interaction2.output_text?.trim() || finalReply;
      }

      if (!finalReply) {
        finalReply =
          toolEvents.length > 0
            ? toolEvents.map((e) => `• **${e.toolLabel}** : ${e.summary}`).join('\n')
            : 'Je n’ai pas reçu de réponse exploitable. Reformulez votre demande.';
      }

      res.json({
        ok: true,
        reply: finalReply,
        toolEvents,
        pendingActions: createdPending,
        state: store.state,
        canMutateMcp,
        effectivePermissionMode,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('Chat AI agent error:', err);
      const isQuota = /429|RESOURCE_EXHAUSTED/i.test(message);
      const isAuthKey = /403|PERMISSION_DENIED|API_KEY_INVALID/i.test(message);
      const isNotFound = /404|NOT_FOUND/i.test(message);
      const userError = isQuota
        ? 'Quota Gemini atteint temporairement. Réessayez dans un instant ou vérifiez votre forfait dans Settings > Secrets.'
        : isAuthKey
          ? 'Clé Gemini invalide ou non autorisée. Vérifiez Settings > Secrets.'
          : isNotFound
            ? 'Le modèle IA configuré est introuvable. Contactez le support.'
            : 'Impossible de joindre l’agent IA pour le moment. Vérifiez la clé GEMINI_API_KEY dans Settings > Secrets et réessayez.';
      res.status(isQuota ? 429 : isAuthKey ? 403 : isNotFound ? 404 : 502).json({ ok: false, error: userError });
    }
  });

  // Real JSON-RPC 2.0 MCP Connector Endpoint (usable directly from Claude / custom MCP clients)
  app.post('/api/mcp/rpc', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ jsonrpc: '2.0', id: null, error: { code: -32000, message: 'Rate limit exceeded' } });
      return;
    }
    const store = loadMcpStore();
    let actor = 'external_mcp';
    const bearerOk = verifyMcpBearer(req, store);
    if (!bearerOk) {
      const auth = getAuthenticatedAccount(req);
      if (!auth || !canAccessProspecting(auth)) {
        res.status(401).json({ jsonrpc: '2.0', id: null, error: { code: -32001, message: 'Unauthorized MCP connector' } });
        return;
      }
      actor = auth.email;
    }

    const rpc = (req.body || {}) as { jsonrpc?: string; id?: unknown; method?: string; params?: Record<string, unknown> };
    const id = rpc.id ?? null;
    if (!store.state.config.enabled) {
      res.json({ jsonrpc: '2.0', id, error: { code: -32002, message: 'LocalBoost MCP connector is disabled' } });
      return;
    }

    if (rpc.method === 'initialize') {
      res.json({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          serverInfo: { name: 'localboost-gbp-mcp', version: '1.0.0' },
          capabilities: { tools: {} },
        },
      });
      return;
    }

    if (rpc.method === 'ping') {
      res.json({ jsonrpc: '2.0', id, result: {} });
      return;
    }

    if (rpc.method === 'tools/list') {
      const tools = MCP_TOOLS_CATALOG.filter((t) => store.state.config.enabledTools.includes(t.name)).map((t) => ({
        name: t.name,
        description: `[${t.access === 'read' ? 'LECTURE' : 'ACTION'}] ${t.description}`,
        inputSchema: { type: 'object', properties: { profileId: { type: 'string' } } },
      }));
      res.json({ jsonrpc: '2.0', id, result: { tools } });
      return;
    }

    if (rpc.method === 'tools/call') {
      const toolName = typeof rpc.params?.name === 'string' ? (rpc.params.name as McpToolName) : null;
      const args = (rpc.params?.arguments && typeof rpc.params.arguments === 'object' ? rpc.params.arguments : {}) as Record<string, unknown>;
      const def = toolName ? MCP_TOOLS_CATALOG.find((t) => t.name === toolName) : null;
      if (!toolName || !def || !store.state.config.enabledTools.includes(toolName)) {
        res.json({ jsonrpc: '2.0', id, error: { code: -32602, message: 'Unknown or disabled tool' } });
        return;
      }
      const profile =
        store.state.profiles.find((p) => p.id === (typeof args.profileId === 'string' ? args.profileId : store.state.config.activeProfileId)) ||
        store.state.profiles[0];

      if (def.access === 'write' && store.state.config.permissionMode === 'read_only') {
        appendMcpLog(store, {
          toolName,
          toolLabel: def.label,
          profileName: profile.name,
          mode: 'blocked',
          summary: `Requête externe bloquée (mode Lecture seule) : ${def.label}.`,
          actor,
        });
        saveMcpStore(store);
        res.json({
          jsonrpc: '2.0',
          id,
          result: { content: [{ type: 'text', text: 'Refusé : connecteur LocalBoost MCP en mode Lecture seule.' }], isError: true },
        });
        return;
      }

      if (def.access === 'write' && (store.state.config.requireConfirmation || def.alwaysRequiresConfirmation)) {
        const pending: McpPendingAction = {
          id: `pa-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          toolName,
          toolLabel: def.label,
          profileId: profile.id,
          profileName: profile.name,
          summary: def.description,
          payload: args,
          requestedBy: 'external_mcp',
          createdAt: new Date().toISOString(),
          status: 'pending',
        };
        store.state.pendingActions = [pending, ...store.state.pendingActions].slice(0, 40);
        appendMcpLog(store, {
          toolName,
          toolLabel: def.label,
          profileName: profile.name,
          mode: 'queued',
          summary: `Requête externe mise en attente de confirmation : ${def.label}.`,
          actor,
        });
        saveMcpStore(store);
        res.json({
          jsonrpc: '2.0',
          id,
          result: { content: [{ type: 'text', text: `Action « ${def.label} » placée en file d’attente pour confirmation administrateur dans LocalBoost.` }] },
        });
        return;
      }

      const result = await applyMcpToolAction(store, profile, toolName, args, actor);
      saveMcpStore(store);
      res.json({
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text: JSON.stringify({ summary: result.summary, data: result.data }, null, 2) }],
          isError: !result.ok,
        },
      });
      return;
    }

    res.json({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found' } });
  });

  app.post('/api/scan-card', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ error: 'Too many scan requests. Please wait a few minutes and try again.' });
      return;
    }

    const body = req.body as { mimeType?: unknown; imageBase64?: unknown } | undefined;
    const mimeType = typeof body?.mimeType === 'string' ? body.mimeType.trim().toLowerCase() : '';
    const imageBase64 = typeof body?.imageBase64 === 'string' ? body.imageBase64.trim() : '';

    if (!ALLOWED_MIMES.has(mimeType)) {
      res.status(400).json({ error: 'Unsupported image format. Please use JPEG, PNG, or WebP.' });
      return;
    }
    if (!imageBase64 || imageBase64.length > MAX_BASE64_CHARS) {
      res.status(400).json({ error: 'Image is empty or too large (max 5 MB).' });
      return;
    }
    if (!/^[A-Za-z0-9+/=\s]+$/.test(imageBase64)) {
      res.status(400).json({ error: 'Invalid image payload.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error: 'High-accuracy AI reading is not configured on the server yet. Use the free local reader or fill fields manually.',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction:
          'You extract customer contact details from photos of ID cards or business cards. Return only JSON matching the requested schema. Leave missing fields as empty strings. Do not invent information. Never include ID numbers or sensitive government identifiers.',
        input: [
          {
            type: 'image',
            mime_type: mimeType,
            data: imageBase64.replace(/\s+/g, ''),
          },
          {
            type: 'text',
            text: 'Extract full name, phone number, email address, street address, city, state/region, postal/ZIP code, website URL, Facebook link/handle, Instagram link/handle, WhatsApp link/number, geographic location (Google Maps URL if printed, and GPS latitude/longitude decimals if printed), and document type ("id_card", "business_card", or "other"). Leave absent fields as empty strings. Never invent URLs or coordinates. Omit any ID/SSN/passport numbers.',
          },
        ],
        generation_config: {
          thinking_level: 'low',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              phone: { type: 'string' },
              email: { type: 'string' },
              street: { type: 'string' },
              city: { type: 'string' },
              state: { type: 'string' },
              postalCode: { type: 'string' },
              website: { type: 'string' },
              facebook: { type: 'string' },
              instagram: { type: 'string' },
              whatsapp: { type: 'string' },
              mapsUrl: { type: 'string' },
              lat: { type: 'string' },
              lng: { type: 'string' },
              documentType: { type: 'string' },
            },
            required: [
              'name',
              'phone',
              'email',
              'street',
              'city',
              'state',
              'postalCode',
              'website',
              'facebook',
              'instagram',
              'whatsapp',
              'mapsUrl',
              'lat',
              'lng',
              'documentType',
            ],
          },
        },
      });

      const rawJson = interaction.output_text?.trim() || '{}';
      const parsed = JSON.parse(rawJson) as Record<string, unknown>;

      res.json({
        name: cleanField(parsed.name, 120),
        phone: cleanField(parsed.phone, 40),
        email: cleanField(parsed.email, 160),
        street: cleanField(parsed.street, 200),
        city: cleanField(parsed.city, 80),
        state: cleanField(parsed.state, 40),
        postalCode: cleanField(parsed.postalCode, 24),
        website: cleanSafeUrl(parsed.website, 300),
        facebook: cleanSocialUrl(parsed.facebook, 'facebook'),
        instagram: cleanSocialUrl(parsed.instagram, 'instagram'),
        whatsapp: cleanWhatsApp(parsed.whatsapp),
        mapsUrl: cleanSafeUrl(parsed.mapsUrl, 400),
        lat: cleanCoord(parsed.lat, -90, 90),
        lng: cleanCoord(parsed.lng, -180, 180),
        documentType: cleanField(parsed.documentType, 32) || 'other',
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'AI reading failed.';
      console.error('Scan card API error:', msg);
      res.status(502).json({
        error: 'Could not read the image automatically right now. Try the free local reader or enter details manually.',
      });
    }
  });

  app.post('/api/voice-preview', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isTtsRateLimited(clientIp)) {
      res.status(429).json({ error: 'Too many voice preview requests. Please wait a moment and try again.' });
      return;
    }

    const body = req.body as { text?: unknown; voiceId?: unknown; language?: unknown } | undefined;
    const text = cleanField(body?.text, 400);
    const voiceId = typeof body?.voiceId === 'string' ? body.voiceId.trim().toLowerCase() : 'claire';
    const rawLang = typeof body?.language === 'string' ? body.language.trim().toLowerCase() : 'fr';

    if (!text) {
      res.status(400).json({ error: 'Please provide text to speak.' });
      return;
    }

    const profile = VOICE_PROFILES[voiceId] || VOICE_PROFILES.claire;
    const language = LANG_BCP47[rawLang] || profile.language;
    const cacheKey = `${voiceId}|${language}|${text}`;
    const cached = ttsCache.get(cacheKey);
    if (cached) {
      res.json({ audioBase64: cached, mimeType: 'audio/wav', cached: true, engine: 'gemini-tts' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error: 'Studio AI voices are not active on this server yet.',
      });
      return;
    }

    try {
      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text,
            annotations: [
              {
                type: 'speech_metadata',
                style: profile.style,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              language,
              voice: profile.geminiVoice,
            },
          ],
        },
        store: false,
      });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        res.status(502).json({ error: 'No audio was returned by the voice engine.' });
        return;
      }

      if (ttsCache.size >= MAX_TTS_CACHE) {
        const oldestKey = ttsCache.keys().next().value;
        if (oldestKey) ttsCache.delete(oldestKey);
      }
      ttsCache.set(cacheKey, audio.data);

      res.json({
        audioBase64: audio.data,
        mimeType: audio.mime_type || 'audio/wav',
        cached: false,
        engine: 'gemini-tts',
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Voice generation failed.';
      console.error('Voice preview API error:', msg);
      res.status(502).json({
        error: 'Could not generate the natural AI voice right now. Please try again in a moment.',
      });
    }
  });

  // ── AI Website Builder Endpoints (Server-side Gemini only) ──────────
  app.post('/api/website-builder/generate-palette', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isWbRateLimited(clientIp)) {
      res.status(429).json({ error: 'Too many AI design requests. Please wait a few minutes.' });
      return;
    }

    const body = req.body as { category?: unknown; style?: unknown; mood?: unknown; businessName?: unknown } | undefined;
    const category = cleanField(body?.category, 80) || 'Local Business';
    const style = cleanField(body?.style, 60) || 'Modern and Minimalist';
    const mood = cleanField(body?.mood, 200);
    const businessName = cleanField(body?.businessName, 120);

    const ai = getWebsiteAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server. Choose a predefined palette or customize colors manually.',
      });
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction:
          'You are a senior brand identity designer. Return only valid JSON matching the schema with WCAG AA accessible hex colors (#RRGGBB). Ensure strong contrast between background and text.',
        input: `Create a harmonious 5-color web palette for a business named "${businessName || 'Local Client'}" in category "${category}", design style "${style}". Additional mood notes: "${mood || 'trustworthy, conversion-focused, refined'}". Include a short palette name and rationale.`,
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              primary: { type: 'string' },
              secondary: { type: 'string' },
              accent: { type: 'string' },
              background: { type: 'string' },
              text: { type: 'string' },
              rationale: { type: 'string' },
            },
            required: ['name', 'primary', 'secondary', 'accent', 'background', 'text', 'rationale'],
          },
        },
      });

      const parsed = JSON.parse(interaction.output_text?.trim() || '{}') as Record<string, unknown>;
      res.json({
        name: cleanField(parsed.name, 60) || 'AI Custom Palette',
        primary: cleanHex(parsed.primary, '#14213D'),
        secondary: cleanHex(parsed.secondary, '#0B1426'),
        accent: cleanHex(parsed.accent, '#16B8A6'),
        background: cleanHex(parsed.background, '#F7F9FC'),
        text: cleanHex(parsed.text, '#202B3C'),
        rationale: cleanField(parsed.rationale, 240),
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Palette generation failed.';
      console.error('WB generate-palette error:', msg);
      res.status(502).json({ error: 'Could not generate a color palette right now. Please try again.' });
    }
  });

  app.post('/api/website-builder/analyze-references', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isWbRateLimited(clientIp)) {
      res.status(429).json({ error: 'Too many reference analysis requests. Please wait a few minutes.' });
      return;
    }

    const body = req.body as {
      referenceUrls?: unknown;
      reproduce?: unknown;
      avoid?: unknown;
      category?: unknown;
      images?: unknown;
    } | undefined;

    const rawUrls = cleanStringArray(body?.referenceUrls, 5, 300)
      .map((u) => cleanSafeUrl(u, 300))
      .filter(Boolean);
    const reproduce = cleanField(body?.reproduce, 800);
    const avoid = cleanField(body?.avoid, 800);
    const category = cleanField(body?.category, 80) || 'Local Business';

    // Validate uploaded screenshots strictly (MIME whitelist, max 3 images, base64 sanity).
    // Note: we deliberately DO NOT fetch user-supplied referenceUrls server-side to prevent SSRF.
    const safeImages: Array<{ mimeType: string; data: string }> = [];
    if (Array.isArray(body?.images)) {
      for (const item of body.images.slice(0, 3)) {
        if (!item || typeof item !== 'object') continue;
        const img = item as { mimeType?: unknown; data?: unknown };
        const mimeType = typeof img.mimeType === 'string' ? img.mimeType.trim().toLowerCase() : '';
        const rawData = typeof img.data === 'string' ? img.data.replace(/^data:[^;]+;base64,/, '').replace(/\s+/g, '') : '';
        if (!ALLOWED_MIMES.has(mimeType)) {
          res.status(400).json({ error: 'Only JPEG, PNG, and WebP screenshots are accepted.' });
          return;
        }
        if (!rawData || rawData.length > 4 * 1024 * 1024 || !/^[A-Za-z0-9+/=]+$/.test(rawData)) {
          res.status(400).json({ error: 'A screenshot is empty, invalid, or exceeds the 3 MB per-image limit.' });
          return;
        }
        safeImages.push({ mimeType, data: rawData });
      }
    }

    if (safeImages.length === 0 && rawUrls.length === 0 && !reproduce) {
      res.status(400).json({ error: 'Provide at least one screenshot, reference URL note, or style description.' });
      return;
    }

    const ai = getWebsiteAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server. Add your design notes manually or configure the server key.',
      });
      return;
    }

    try {
      const inputs: Array<
        | { type: 'image'; mime_type: string; data: string }
        | { type: 'text'; text: string }
      > = safeImages.map((img) => ({
        type: 'image' as const,
        mime_type: img.mimeType,
        data: img.data,
      }));

      inputs.push({
        type: 'text',
        text: [
          `Perform an AI Design Style Transfer analysis on the provided references (${safeImages.length} attached screenshot(s)) to design an ORIGINAL website for the "${category}" sector while strictly preserving the client's own brand identity.`,
          rawUrls.length > 0
            ? `User-noted inspiration URLs (not fetched server-side for security — treat as domain/brand context only): ${rawUrls.join(', ')}.`
            : '',
          reproduce ? `Elements to preserve/draw inspiration from: ${reproduce}` : '',
          avoid ? `Elements to avoid: ${avoid}` : '',
          'Extract ALL 9 reusable style transfer dimensions: (1) colors/palette, (2) fonts/typography, (3) layout structure & element arrangement, (4) visual/imagery style, (5) services presentation, (6) menu/navigation design, (7) animation style, (8) button design, (9) page organization & section rhythm.',
          'Also map the extracted characteristics to these safe builder enum hints: suggestedNavStyle ("inline"|"sticky-blur"|"split-cta"), suggestedHeroLayout ("split"|"centered"|"fullbleed"|"conversion-form"), suggestedButtonStyle ("rounded"|"sharp"|"outline"), suggestedAnimations ("none"|"subtle"|"dynamic"), suggestedHeaderStyle ("classic"|"centered"|"minimal"), suggestedCardStyle ("bordered"|"elevated"|"soft").',
          'Return original design guidance only. Never copy copyrighted text, logos, brand names, or protected assets. Recommend valid Google Fonts (Plus Jakarta Sans, Inter, Manrope, DM Sans, Poppins, Montserrat, Sora, Playfair Display, Merriweather, Lora, Source Serif 4, Oswald).',
        ]
          .filter(Boolean)
          .join('\n'),
      });

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction:
          'You are a lead web art director executing AI Design Style Transfer: extracting reusable color, typographic, layout, imagery, service-grid, menu, animation, button, and page-organization principles from reference sites to craft a fresh, original website preserving the client brand identity. Never copy proprietary copy or branding. Output strictly JSON matching the schema.',
        input: inputs,
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              designDirection: { type: 'string' },
              suggestedStyle: { type: 'string' },
              palette: {
                type: 'object',
                properties: {
                  primary: { type: 'string' },
                  secondary: { type: 'string' },
                  accent: { type: 'string' },
                  background: { type: 'string' },
                  text: { type: 'string' },
                },
                required: ['primary', 'secondary', 'accent', 'background', 'text'],
              },
              headingFont: { type: 'string' },
              bodyFont: { type: 'string' },
              layoutStructure: { type: 'string' },
              headerStructure: { type: 'string' },
              menuDesign: { type: 'string' },
              heroLayout: { type: 'string' },
              servicesPresentation: { type: 'string' },
              sectionRhythm: { type: 'string' },
              pageOrganization: { type: 'string' },
              imageryStyle: { type: 'string' },
              animationStyle: { type: 'string' },
              buttonStyle: { type: 'string' },
              suggestedNavStyle: { type: 'string' },
              suggestedHeroLayout: { type: 'string' },
              suggestedButtonStyle: { type: 'string' },
              suggestedAnimations: { type: 'string' },
              suggestedHeaderStyle: { type: 'string' },
              suggestedCardStyle: { type: 'string' },
              elementsToKeep: { type: 'array', items: { type: 'string' } },
              elementsToAvoid: { type: 'array', items: { type: 'string' } },
            },
            required: [
              'designDirection',
              'suggestedStyle',
              'palette',
              'headingFont',
              'bodyFont',
              'layoutStructure',
              'headerStructure',
              'menuDesign',
              'heroLayout',
              'servicesPresentation',
              'sectionRhythm',
              'pageOrganization',
              'imageryStyle',
              'animationStyle',
              'buttonStyle',
              'elementsToKeep',
              'elementsToAvoid',
            ],
          },
        },
      });

      const parsed = JSON.parse(interaction.output_text?.trim() || '{}') as Record<string, unknown>;
      const pal = (parsed.palette && typeof parsed.palette === 'object'
        ? parsed.palette
        : {}) as Record<string, unknown>;
      const pickEnum = <T extends string>(val: unknown, allowed: readonly T[], fallback: T): T =>
        typeof val === 'string' && (allowed as readonly string[]).includes(val.trim())
          ? (val.trim() as T)
          : fallback;

      res.json({
        designDirection: cleanField(parsed.designDirection, 500),
        suggestedStyle: cleanField(parsed.suggestedStyle, 80),
        palette: {
          primary: cleanHex(pal.primary, '#14213D'),
          secondary: cleanHex(pal.secondary, '#0B1426'),
          accent: cleanHex(pal.accent, '#16B8A6'),
          background: cleanHex(pal.background, '#F7F9FC'),
          text: cleanHex(pal.text, '#202B3C'),
        },
        headingFont: cleanField(parsed.headingFont, 60) || 'Plus Jakarta Sans',
        bodyFont: cleanField(parsed.bodyFont, 60) || 'DM Sans',
        layoutStructure: cleanField(parsed.layoutStructure, 280),
        headerStructure: cleanField(parsed.headerStructure, 260),
        menuDesign: cleanField(parsed.menuDesign, 240),
        heroLayout: cleanField(parsed.heroLayout, 260),
        servicesPresentation: cleanField(parsed.servicesPresentation, 260),
        sectionRhythm: cleanField(parsed.sectionRhythm, 320),
        pageOrganization: cleanField(parsed.pageOrganization, 300),
        imageryStyle: cleanField(parsed.imageryStyle, 240),
        animationStyle: cleanField(parsed.animationStyle, 240),
        buttonStyle: cleanField(parsed.buttonStyle, 220),
        suggestedNavStyle: pickEnum(parsed.suggestedNavStyle, ['inline', 'sticky-blur', 'split-cta'] as const, 'sticky-blur'),
        suggestedHeroLayout: pickEnum(parsed.suggestedHeroLayout, ['split', 'centered', 'fullbleed', 'conversion-form'] as const, 'split'),
        suggestedButtonStyle: pickEnum(parsed.suggestedButtonStyle, ['rounded', 'sharp', 'outline'] as const, 'rounded'),
        suggestedAnimations: pickEnum(parsed.suggestedAnimations, ['none', 'subtle', 'dynamic'] as const, 'dynamic'),
        suggestedHeaderStyle: pickEnum(parsed.suggestedHeaderStyle, ['classic', 'centered', 'minimal'] as const, 'classic'),
        suggestedCardStyle: pickEnum(parsed.suggestedCardStyle, ['bordered', 'elevated', 'soft'] as const, 'elevated'),
        elementsToKeep: cleanStringArray(parsed.elementsToKeep, 8, 120),
        elementsToAvoid: cleanStringArray(parsed.elementsToAvoid, 8, 120),
        note:
          rawUrls.length > 0 && safeImages.length === 0
            ? 'Reference URLs were analyzed as brand context only (not fetched server-side for security). Upload screenshots for pixel-level AI Design Style Transfer.'
            : '',
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Reference analysis failed.';
      console.error('WB analyze-references error:', msg);
      res.status(502).json({ error: 'Could not analyze the design references right now. Please try again.' });
    }
  });

  app.post('/api/website-builder/generate-website', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isWbRateLimited(clientIp)) {
      res.status(429).json({ error: 'Too many generation requests. Please wait a few minutes.' });
      return;
    }

    const body = req.body as {
      business?: Record<string, unknown>;
      design?: Record<string, unknown>;
      references?: Record<string, unknown>;
      pages?: Array<Record<string, unknown>>;
      features?: Record<string, unknown>;
    } | undefined;

    const business = body?.business || {};
    const businessName = cleanField(business.businessName, 120);
    const category = cleanField(business.category, 80);
    if (!businessName || !category) {
      res.status(400).json({ error: 'Business name and category are required to generate a website.' });
      return;
    }

    const ai = getWebsiteAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server. Use "Start from Template Draft" or configure the server key to run full AI generation.',
      });
      return;
    }

    const language = cleanField(business.preferredLanguage, 20) || 'fr';
    const city = cleanField(business.city, 80);
    const country = cleanField(business.country, 80);
    const description = cleanField(business.description, 1000);
    const mainServices = cleanField(business.mainServices, 600);
    const secondaryServices = cleanField(business.secondaryServices, 600);
    const targetAudience = cleanField(business.targetAudience, 400);
    const objectives = cleanField(business.objectives, 400);
    const domain = cleanField(business.domain, 160);

    const requestedPages = Array.isArray(body?.pages)
      ? body.pages.slice(0, 14).map((p) => ({
          id: cleanField(p.id, 48) || 'page',
          slug: cleanField(p.slug, 64) || 'page',
          title: cleanField(p.title, 80) || 'Page',
          seoTitle: cleanField(p.seoTitle, 100),
          metaDescription: cleanField(p.metaDescription, 200),
          conversionGoal: cleanField(p.conversionGoal, 160),
        }))
      : [];

    const designSummary = body?.design ? JSON.stringify(body.design).slice(0, 1400) : '';
    const refSummary = body?.references ? JSON.stringify(body.references).slice(0, 2200) : '';
    const featSummary = body?.features ? JSON.stringify(body.features).slice(0, 800) : '';

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction:
          'You are an expert conversion copywriter, local SEO/GEO/AEO strategist, and web architect. Write original, specific, natural copy in the requested language. When AI Design Style Transfer insights are provided, organize section rhythm, services presentation, menu labels, and CTA phrasing to reflect those principles while preserving the client brand identity exclusively. Never invent fake client review quotes with fabricated statistics, fake certifications, or copyrighted competitor claims. Every page must guide visitors clearly toward booking, calling, or requesting a quote. Return strictly valid JSON matching the schema.',
        input: [
          `Generate complete, conversion-focused website copy and SEO/GEO/AEO structure in language code "${language}".`,
          `Business: ${businessName} | Category: ${category} | Domain: ${domain || 'example.com'}`,
          `Location: ${[city, country].filter(Boolean).join(', ') || 'Local Area'}`,
          `Description: ${description}`,
          `Main services: ${mainServices}`,
          `Secondary services: ${secondaryServices}`,
          `Target audience: ${targetAudience}`,
          `Objectives: ${objectives}`,
          `Design preferences: ${designSummary}`,
          `AI Design Style Transfer insights (apply layout/services/menu/page-organization principles while keeping the client brand): ${refSummary}`,
          `Enabled features: ${featSummary}`,
          `Pages to populate (${requestedPages.length}): ${JSON.stringify(requestedPages)}`,
          'For each page, generate 3 to 5 rich sections using ONLY these types: "hero", "services", "features", "process", "gallery", "testimonials", "faq", "cta", "contact", "text", "pricing". Keep slugs matching the requested pages. Populate items (title, description, icon/meta) thoroughly.',
          'Also generate a concise chatbot knowledge base with 5 helpful Q&A entries grounded in the business info.',
        ].join('\n'),
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              tagline: { type: 'string' },
              heroBadge: { type: 'string' },
              chatbotWelcome: { type: 'string' },
              chatbotFaqs: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    q: { type: 'string' },
                    a: { type: 'string' },
                  },
                  required: ['q', 'a'],
                },
              },
              seoKeywords: { type: 'array', items: { type: 'string' } },
              pages: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    slug: { type: 'string' },
                    title: { type: 'string' },
                    seoTitle: { type: 'string' },
                    metaDescription: { type: 'string' },
                    h1: { type: 'string' },
                    conversionGoal: { type: 'string' },
                    targetKeyword: { type: 'string' },
                    sections: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          type: { type: 'string' },
                          eyebrow: { type: 'string' },
                          heading: { type: 'string' },
                          subheading: { type: 'string' },
                          body: { type: 'string' },
                          ctaLabel: { type: 'string' },
                          ctaHref: { type: 'string' },
                          secondaryCtaLabel: { type: 'string' },
                          items: {
                            type: 'array',
                            items: {
                              type: 'object',
                              properties: {
                                title: { type: 'string' },
                                description: { type: 'string' },
                                meta: { type: 'string' },
                              },
                              required: ['title', 'description'],
                            },
                          },
                        },
                        required: ['type', 'heading', 'subheading', 'items'],
                      },
                    },
                  },
                  required: ['slug', 'title', 'seoTitle', 'metaDescription', 'h1', 'sections'],
                },
              },
            },
            required: ['tagline', 'heroBadge', 'chatbotWelcome', 'chatbotFaqs', 'seoKeywords', 'pages'],
          },
        },
      });

      const parsed = JSON.parse(interaction.output_text?.trim() || '{}') as Record<string, unknown>;
      res.json({
        engine: 'gemini-helium',
        generatedAt: new Date().toISOString(),
        data: parsed,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Website generation failed.';
      console.error('WB generate-website error:', msg);
      res.status(502).json({
        error: 'The AI website generator could not complete the request right now. Please try again or start from a template draft.',
      });
    }
  });

  app.post('/api/website-builder/regenerate-section', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isWbRateLimited(clientIp)) {
      res.status(429).json({ error: 'Too many AI rewrite requests. Please wait a few minutes.' });
      return;
    }

    const body = req.body as {
      businessName?: unknown;
      category?: unknown;
      language?: unknown;
      instruction?: unknown;
      section?: Record<string, unknown>;
    } | undefined;

    const businessName = cleanField(body?.businessName, 120);
    const category = cleanField(body?.category, 80);
    const language = cleanField(body?.language, 20) || 'fr';
    const instruction = cleanField(body?.instruction, 600);
    const section = body?.section || {};

    if (!instruction) {
      res.status(400).json({ error: 'Please enter what you would like to improve or rewrite.' });
      return;
    }

    const ai = getWebsiteAiClient();
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction:
          'You rewrite a single website section to improve clarity, conversion, and local SEO/GEO/AEO. Keep output in the requested language and return strictly JSON matching the schema.',
        input: [
          `Business: ${businessName || 'Local Client'} (${category || 'Service Business'})`,
          `Language: ${language}`,
          `Current section JSON: ${JSON.stringify(section).slice(0, 2000)}`,
          `Admin instruction: ${instruction}`,
        ].join('\n'),
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              eyebrow: { type: 'string' },
              heading: { type: 'string' },
              subheading: { type: 'string' },
              body: { type: 'string' },
              ctaLabel: { type: 'string' },
              secondaryCtaLabel: { type: 'string' },
              items: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    description: { type: 'string' },
                    meta: { type: 'string' },
                  },
                  required: ['title', 'description'],
                },
              },
            },
            required: ['heading', 'subheading', 'items'],
          },
        },
      });

      const parsed = JSON.parse(interaction.output_text?.trim() || '{}') as Record<string, unknown>;
      res.json({
        engine: 'gemini-helium',
        section: parsed,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Section regeneration failed.';
      console.error('WB regenerate-section error:', msg);
      res.status(502).json({ error: 'Could not regenerate this section right now. Please try again.' });
    }
  });

  // ── Live Local Business Audit (Gemini + Google Maps Grounding) ──
  const auditRateBuckets = new Map<string, number[]>();
  const AUDIT_RATE_MAX = 15;

  const isAuditRateLimited = (ip: string): boolean => {
    const now = Date.now();
    const prev = auditRateBuckets.get(ip) || [];
    const recent = prev.filter((ts) => now - ts < RATE_WINDOW_MS);
    if (recent.length >= AUDIT_RATE_MAX) {
      auditRateBuckets.set(ip, recent);
      return true;
    }
    recent.push(now);
    auditRateBuckets.set(ip, recent);
    return false;
  };

  const mapsQuotaCooldown = new Map<string, number>();

  app.post('/api/audit-business', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isAuditRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many audit requests. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as {
      query?: unknown;
      lang?: unknown;
      latitude?: unknown;
      longitude?: unknown;
    } | undefined;

    const query = cleanField(body?.query, 160);
    if (query.length < 2) {
      res.status(400).json({ error: 'Please enter a business name (at least 2 characters).' });
      return;
    }

    const rawLang = typeof body?.lang === 'string' ? body.lang.trim().toLowerCase() : 'en';
    const lang: Lang = rawLang === 'fr' || rawLang === 'es' ? rawLang : 'en';

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error:
          lang === 'fr'
            ? 'Le service d’analyse en direct n’est pas encore activé sur ce serveur. Ajoutez la clé API serveur dans Settings > Secrets puis réessayez.'
            : lang === 'es'
            ? 'El servicio de análisis en vivo aún no está activado en este servidor. Añade la clave API del servidor en Settings > Secrets y vuelve a intentarlo.'
            : 'The live audit service is not enabled on this server yet. Add your server API key in Settings > Secrets and try again.',
      });
      return;
    }

    const latRaw = typeof body?.latitude === 'number' && Number.isFinite(body.latitude) && body.latitude >= -90 && body.latitude <= 90 ? body.latitude : undefined;
    const lngRaw = typeof body?.longitude === 'number' && Number.isFinite(body.longitude) && body.longitude >= -180 && body.longitude <= 180 ? body.longitude : undefined;

    const mapsTool: { type: 'google_maps'; latitude?: number; longitude?: number } = {
      type: 'google_maps',
    };
    if (latRaw !== undefined && lngRaw !== undefined) {
      mapsTool.latitude = latRaw;
      mapsTool.longitude = lngRaw;
    }

    const langName = lang === 'fr' ? 'French' : lang === 'es' ? 'Spanish' : 'English';
    const keyTag = apiKey.slice(-6);

    try {
      const aiFast = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: { 'User-Agent': 'aistudio-build' },
          retryOptions: { attempts: 1 },
        },
      });

      let reportMarkdown = '';
      let grounded = true;
      let notice = '';
      const placesByUrl = new Map<
        string,
        { name?: string; url: string; reviewSnippets?: string[] }
      >();

      const skipMapsUntil = mapsQuotaCooldown.get(keyTag) || 0;
      const inCooldown = Date.now() < skipMapsUntil;

      try {
        if (inCooldown) {
          throw Object.assign(new Error('429 quota cooldown active'), { status: 429 });
        }

        const interaction = await aiFast.interactions.create({
          model: 'gemini-helium',
          store: false,
          system_instruction: [
            `You are LocalBoost's senior local SEO & Google Business Profile auditor. Always respond in ${langName}.`,
            'Use Google Maps grounding strictly. Never fabricate ratings, review counts, addresses, phone numbers, websites, opening hours, or facts not returned by Google Maps.',
            'If a field is not available from Google Maps, explicitly note that it is not visible rather than guessing.',
            'If no matching business is found or the query is ambiguous (e.g. multiple locations), state that clearly and ask the user to add the city.',
            'Format your answer cleanly in Markdown using concise ## section headings and bullet points.',
          ].join(' '),
          input: [
            `Perform a concise, actionable local SEO & Google Business Profile diagnostic for: "${query}".`,
            `Structure the Markdown report in ${langName} with these 4 exact sections:`,
            '## 1. Google Maps Profile Summary (name, category, address, rating & review count if visible, website/hours status if visible)',
            '## 2. Visible Strengths (grounded strictly in what Google Maps shows)',
            '## 3. Priority Improvement Opportunities (reviews momentum, replies, local keywords, photos, completeness, conversion links)',
            '## 4. 3 Quick Wins for the Next 30 Days (concrete, numbered steps)',
          ].join('\n'),
          tools: [mapsTool],
        });

        reportMarkdown = (interaction.output_text || '').trim();

        const extractReviewText = (rawSnippets: unknown): string[] => {
          if (!Array.isArray(rawSnippets)) return [];
          const out: string[] = [];
          for (const item of rawSnippets) {
            if (typeof item === 'string' && item.trim()) {
              out.push(item.trim().slice(0, 240));
            } else if (item && typeof item === 'object') {
              const obj = item as { text?: unknown; content?: unknown; snippet?: unknown };
              const candidate =
                typeof obj.text === 'string'
                  ? obj.text
                  : typeof obj.snippet === 'string'
                  ? obj.snippet
                  : typeof obj.content === 'string'
                  ? obj.content
                  : '';
              if (candidate.trim()) out.push(candidate.trim().slice(0, 240));
            }
            if (out.length >= 3) break;
          }
          return out;
        };

        const steps = (interaction.steps ?? []) as Array<Record<string, unknown>>;
        for (const step of steps) {
          if (step.type === 'google_maps_result' && Array.isArray(step.result)) {
            for (const resEntry of step.result as Array<Record<string, unknown>>) {
              const places = Array.isArray(resEntry?.places)
                ? (resEntry.places as Array<Record<string, unknown>>)
                : [];
              for (const place of places) {
                const safeUrl = cleanSafeUrl(place.url, 500);
                if (!safeUrl) continue;
                const snippets = extractReviewText(place.review_snippets);
                placesByUrl.set(safeUrl, {
                  name: cleanField(place.name, 140) || undefined,
                  url: safeUrl,
                  ...(snippets.length > 0 ? { reviewSnippets: snippets } : {}),
                });
              }
            }
          } else if (step.type === 'model_output' && Array.isArray(step.content)) {
            for (const block of step.content as Array<Record<string, unknown>>) {
              if (block.type === 'text' && Array.isArray(block.annotations)) {
                for (const ann of block.annotations as Array<Record<string, unknown>>) {
                  const safeUrl = cleanSafeUrl(ann.url, 500);
                  if (!safeUrl || placesByUrl.has(safeUrl)) continue;
                  if (ann.type === 'place_citation') {
                    const snippets = extractReviewText(ann.review_snippets);
                    placesByUrl.set(safeUrl, {
                      name: cleanField(ann.name, 140) || undefined,
                      url: safeUrl,
                      ...(snippets.length > 0 ? { reviewSnippets: snippets } : {}),
                    });
                  } else if (ann.type === 'url_citation') {
                    placesByUrl.set(safeUrl, {
                      name: cleanField(ann.title, 140) || undefined,
                      url: safeUrl,
                    });
                  }
                }
              }
            }
          }
        }
      } catch (mapsErr) {
        const mapsErrMsg = mapsErr instanceof Error ? mapsErr.message : String(mapsErr);
        const mapsErrStatus = (mapsErr as { status?: number })?.status;
        const isQuota = mapsErrStatus === 429 || /429|quota|rate[- ]limit|too_many_requests/i.test(mapsErrMsg);
        if (!inCooldown) {
          console.warn('Audit google_maps grounding unavailable, falling back to checklist mode:', mapsErrStatus, mapsErrMsg);
        }

        if (!isQuota) {
          throw mapsErr;
        }

        mapsQuotaCooldown.set(keyTag, Date.now() + 2 * 60 * 1000);
        grounded = false;
        notice =
          lang === 'fr'
            ? 'Quota de recherche Google Maps en direct atteint sur cette clé API. Voici un plan d’audit personnalisé sans données fictives (ainsi qu’un lien direct pour ouvrir la fiche sur Google Maps). Passez sur une clé avec facturation activée pour l’extraction automatique des avis et infos.'
            : lang === 'es'
            ? 'Se alcanzó la cuota de Google Maps en vivo para esta clave API. Aquí tienes un plan de auditoría personalizado sin datos ficticios y un enlace directo a Google Maps. Activa la facturación en tu clave para extraer reseñas y datos automáticamente.'
            : 'Live Google Maps grounding quota has been reached on the current API key. Below is a tailored audit checklist (with no fabricated listing data) plus a direct link to open the listing on Google Maps. Switch to a billed API key to pull live ratings and reviews automatically.';

        const section1Heading =
          lang === 'fr'
            ? '1. Points essentiels à vérifier sur Google Maps'
            : lang === 'es'
            ? '1. Puntos esenciales a revisar en Google Maps'
            : '1. Essential Points to Check on Google Maps';
        const section2Heading =
          lang === 'fr'
            ? '2. Leviers de croissance prioritaires'
            : lang === 'es'
            ? '2. Palancas de crecimiento prioritarias'
            : '2. Priority Growth Levers';
        const section3Heading =
          lang === 'fr'
            ? '3. 3 actions rapides pour les 30 prochains jours'
            : lang === 'es'
            ? '3. 3 acciones rápidas para los próximos 30 días'
            : '3. 3 Quick Wins for the Next 30 Days';

        const fallbackInteraction = await aiFast.interactions.create({
          model: 'gemini-helium',
          store: false,
          system_instruction: [
            `You are LocalBoost's senior local SEO & Google Business Profile advisor. Always respond strictly in ${langName}, including all section headings.`,
            'CRITICAL: You do NOT have live Google Maps data for this request. NEVER invent, guess, or mention any ratings, review counts, addresses, phone numbers, websites, opening hours, categories you are not told, or fake reviews.',
            'Instead, provide a practical, tailored local SEO verification checklist and 30-day growth plan specifically framed around the business name/location query provided by the user.',
            'Format cleanly in Markdown using concise ## section headings and bullet points.',
          ].join(' '),
          input: [
            `Create a tailored, practical Google Business Profile audit checklist and 30-day local SEO action plan in ${langName} for the business query: "${query}".`,
            'Do NOT fabricate any factual listing details (no fake ratings, no fake addresses, no fake reviews).',
            'Use these 3 exact sections:',
            `## ${section1Heading} (primary/secondary categories, NAP consistency, hours, photos, description, booking/WhatsApp links, services)`,
            `## ${section2Heading} (review collection cadence, answering every review, Google Posts, local keyword alignment, website conversion)`,
            `## ${section3Heading} (concrete, numbered steps tailored to the business type/city implied by the query)`,
          ].join('\n'),
          generation_config: { thinking_level: 'low' },
        });

        reportMarkdown = (fallbackInteraction.output_text || '').trim();
        const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
        placesByUrl.set(mapsSearchUrl, {
          name: query,
          url: mapsSearchUrl,
        });
      }

      if (!reportMarkdown) {
        res.status(502).json({
          error:
            lang === 'fr'
              ? 'Aucun rapport n’a pu être généré pour cet établissement. Essayez d’ajouter la ville.'
              : lang === 'es'
              ? 'No se pudo generar un informe para este negocio. Prueba añadiendo la ciudad.'
              : 'Could not generate a report for this business. Try adding the city.',
        });
        return;
      }

      res.json({
        query,
        lang,
        grounded,
        ...(notice ? { notice } : {}),
        reportMarkdown,
        places: Array.from(placesByUrl.values()).slice(0, 8),
        generatedAt: new Date().toISOString(),
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Audit failed.';
      const status = (err as { status?: number })?.status;
      console.error('Audit business API error:', status, msg);
      const isQuota = status === 429 || /429|quota|rate[- ]limit|too_many_requests/i.test(msg);
      res.status(isQuota ? 429 : 502).json({
        error: isQuota
          ? lang === 'fr'
            ? 'Le quota de la clé Gemini API actuelle est épuisé. Sélectionnez une autre clé ou activez la facturation dans Google AI Studio.'
            : lang === 'es'
            ? 'Se ha agotado la cuota de la clave Gemini API actual. Selecciona otra clave o activa la facturación en Google AI Studio.'
            : 'The current Gemini API key quota is exhausted. Select another key or enable billing in Google AI Studio.'
          : lang === 'fr'
          ? 'Impossible d’effectuer l’analyse Google Maps pour le moment. Réessayez dans un instant.'
          : lang === 'es'
          ? 'No se pudo completar el análisis de Google Maps en este momento. Inténtalo en unos instantes.'
          : 'Could not complete the Google Maps audit right now. Please try again in a moment.',
      });
    }
  });

  // ── Technical SEO & AI Search Endpoints (robots.txt, sitemap.xml, llms.txt) ──
  const resolveOrigin = (req: Request): string => {
    const envUrl = process.env.APP_URL?.trim();
    if (envUrl) return envUrl.replace(/\/+$/, '');
    const proto = (req.headers['x-forwarded-proto'] as string | undefined)?.split(',')[0]?.trim() || req.protocol || 'https';
    const host = (req.headers['x-forwarded-host'] as string | undefined)?.split(',')[0]?.trim() || req.get('host') || `localhost:${PORT}`;
    return `${proto}://${host}`;
  };

  app.get('/robots.txt', (req: Request, res: Response) => {
    res.type('text/plain; charset=utf-8').send(buildRobotsTxt(resolveOrigin(req)));
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    res.type('application/xml; charset=utf-8').send(buildSitemapXml(resolveOrigin(req)));
  });

  app.get('/llms.txt', (req: Request, res: Response) => {
    res.type('text/plain; charset=utf-8').send(buildLlmsTxt(resolveOrigin(req)));
  });

  app.get('/llms-full.txt', (req: Request, res: Response) => {
    res.type('text/plain; charset=utf-8').send(buildLlmsFullTxt(resolveOrigin(req)));
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(import.meta.dirname, 'dist');
    const indexHtmlPath = path.join(distPath, 'index.html');
    const cachedHtml = fs.existsSync(indexHtmlPath)
      ? fs.readFileSync(indexHtmlPath, 'utf-8')
      : '';
    if (fs.existsSync(distPath)) {
      app.use(
        express.static(distPath, {
          index: false,
          setHeaders(res, filePath) {
            const normalized = filePath.replace(/\\/g, '/');
            if (normalized.includes('/assets/') && !normalized.includes('/assets/aistudio/')) {
              res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
            } else if (/\.(png|jpg|jpeg|webp|svg|ico|woff2?)$/i.test(normalized)) {
              res.setHeader('Cache-Control', 'public, max-age=604800');
            } else if (/\.html$/i.test(normalized)) {
              res.setHeader('Cache-Control', 'no-cache');
            }
          },
        })
      );
      app.get('*', (req, res) => {
        if (!cachedHtml) {
          res.sendFile(indexHtmlPath);
          return;
        }
        const rawLang = typeof req.query.lang === 'string' ? req.query.lang.toLowerCase() : 'en';
        const lang: Lang = rawLang === 'fr' || rawLang === 'es' ? rawLang : 'en';
        const route = pathToRoute(req.path);
        const seo = getPageSeo(route, lang, resolveOrigin(req));
        const hasUtilityParam = Boolean(req.query.qr || req.query.vcard);
        if (hasUtilityParam) {
          seo.robots = 'noindex, nofollow';
        }
        res.setHeader('Cache-Control', 'no-cache');
        res.type('text/html; charset=utf-8').send(injectSeoIntoHtml(cachedHtml, seo, lang));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LocalBoost server running on http://localhost:${PORT}`);
  });
}

void startServer();
