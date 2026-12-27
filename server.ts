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

interface StoredAccount {
  uid: string;
  email: string;
  displayName: string;
  role: 'client' | 'admin';
  credits: number;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

function readAccounts(): StoredAccount[] {
  try {
    if (!fs.existsSync(USERS_DATA_FILE)) return [];
    const raw = fs.readFileSync(USERS_DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredAccount[]) : [];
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
  return accounts.find((a) => a.uid === session.uid) || null;
}

function setSessionCookie(req: Request, res: Response, token: string) {
  const isSecure = req.secure || req.headers['x-forwarded-proto'] === 'https';
  const sameSite = isSecure ? 'None; Secure' : 'Lax';
  const maxAgeSec = Math.floor(SESSION_TTL_MS / 1000);
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; Max-Age=${maxAgeSec}; SameSite=${sameSite}`
  );
}

function clearSessionCookie(req: Request, res: Response) {
  const isSecure = req.secure || req.headers['x-forwarded-proto'] === 'https';
  const sameSite = isSecure ? 'None; Secure' : 'Lax';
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
    role: a.role,
    credits: a.credits,
    emailVerified: true,
    photoURL: null,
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

  // ── Built-in Local Authentication (Zero Firebase) ─────────────────────────
  app.get('/api/auth/me', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const acc = getAuthenticatedAccount(req);
    res.json({ user: acc ? publicAccount(acc) : null });
  });

  app.post('/api/auth/signup', (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (checkBucket(authBuckets, clientIp, AUTH_MAX)) {
      res.status(429).json({ ok: false, code: 'auth/too-many-requests', error: 'Too many attempts.' });
      return;
    }

    const email = cleanField(req.body?.email, 160).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const rawName = cleanField(req.body?.displayName, 80);
    const captchaProof = cleanField(req.body?.captchaProof, 512);

    if (!verifyCaptchaProofToken(captchaProof, clientIp)) {
      res.status(403).json({ ok: false, code: 'auth/captcha-required', error: 'Human verification required.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ ok: false, code: 'auth/invalid-email', error: 'Invalid email address.' });
      return;
    }
    const strongPw =
      password.length >= 8 &&
      password.length <= 128 &&
      /[a-z]/.test(password) &&
      /[A-Z]/.test(password) &&
      /\d/.test(password) &&
      /[!@#$%&+\-?]/.test(password);
    if (!strongPw) {
      res.status(400).json({ ok: false, code: 'auth/weak-password', error: 'Password does not meet security rules.' });
      return;
    }

    const accounts = readAccounts();
    if (accounts.some((a) => a.email === email)) {
      res.status(409).json({ ok: false, code: 'auth/email-already-in-use', error: 'Email already registered.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const account: StoredAccount = {
      uid: `lb_${crypto.randomBytes(12).toString('hex')}`,
      email,
      displayName: rawName || email.split('@')[0] || 'LocalBoost User',
      role: 'client',
      credits: 60,
      salt,
      passwordHash: hashPassword(password, salt),
      createdAt: new Date().toISOString(),
    };
    accounts.push(account);
    writeAccounts(accounts);

    const token = createSessionToken(account.uid);
    setSessionCookie(req, res, token);
    res.setHeader('Cache-Control', 'no-store');
    res.status(201).json({ ok: true, token, user: publicAccount(account) });
  });

  app.post('/api/auth/login', (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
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
    const account = accounts.find((a) => a.email === email);
    if (!account) {
      // Constant-ish work to deter timing-based email probing
      hashPassword(password || 'placeholder', '00'.repeat(16));
      res.status(401).json({ ok: false, code: 'auth/invalid-credential', error: 'Incorrect email or password.' });
      return;
    }

    const candidateHash = hashPassword(password, account.salt);
    if (!safeEqualStr(candidateHash, account.passwordHash)) {
      res.status(401).json({ ok: false, code: 'auth/invalid-credential', error: 'Incorrect email or password.' });
      return;
    }

    const token = createSessionToken(account.uid);
    setSessionCookie(req, res, token);
    res.setHeader('Cache-Control', 'no-store');
    res.json({ ok: true, token, user: publicAccount(account) });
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
    // Neutral response prevents account enumeration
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
      accounts[idx].credits = Math.max(0, Math.min(5000, Math.round(req.body.credits)));
    }
    writeAccounts(accounts);
    res.json({ ok: true, user: publicAccount(accounts[idx]) });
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
