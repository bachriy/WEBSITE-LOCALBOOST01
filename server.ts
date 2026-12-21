import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const ALLOWED_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_BASE64_CHARS = 7 * 1024 * 1024; // ~5 MB decoded image max

// Lightweight in-memory rate limit per IP to prevent abuse (15 scans / 10 min).
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;
const rateBuckets = new Map<string, number[]>();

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

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '8mb' }));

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
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LocalBoost server running on http://localhost:${PORT}`);
  });
}

void startServer();
