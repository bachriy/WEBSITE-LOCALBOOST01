import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import {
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
const rateBuckets = new Map<string, number[]>();

function isTtsRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = ttsRateBuckets.get(ip) || [];
  const recent = prev.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= TTS_RATE_MAX) {
    ttsRateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  ttsRateBuckets.set(ip, recent);
  return false;
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = rateBuckets.get(ip) || [];
  const recent = prev.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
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
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    if (process.env.NODE_ENV === 'production' && (req.secure || req.headers['x-forwarded-proto'] === 'https')) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });
  app.use(express.json({ limit: '16mb' }));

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
