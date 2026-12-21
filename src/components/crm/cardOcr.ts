export interface ScannedCardFields {
  name: string;
  phone: string;
  email: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  website: string;
  facebook: string;
  instagram: string;
  whatsapp: string;
  mapsUrl: string;
  lat: string;
  lng: string;
  rawText?: string;
}

const MAX_DIM = 1600;

export function normalizeSafeUrl(raw: string | undefined, maxLen = 300): string {
  const cleaned = (raw || '').trim().replace(/[),.;:]+$/, '');
  if (!cleaned || /^(javascript|data|vbscript|file):/i.test(cleaned)) return '';
  const candidate = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
    return parsed.toString().slice(0, maxLen);
  } catch {
    return '';
  }
}

export function normalizeWhatsAppInput(raw: string | undefined): string {
  const cleaned = (raw || '').trim();
  if (!cleaned) return '';
  if (/^https?:\/\//i.test(cleaned) || /(wa\.me|whatsapp\.com)/i.test(cleaned)) {
    return normalizeSafeUrl(cleaned, 300);
  }
  const digits = cleaned.replace(/\D+/g, '');
  if (digits.length >= 7 && digits.length <= 16) {
    return `https://wa.me/${digits}`;
  }
  return '';
}

export function normalizeSocialHandle(raw: string, platform: 'facebook' | 'instagram'): string {
  const cleaned = raw.trim().replace(/[),.;:]+$/, '');
  if (!cleaned) return '';
  if (/^https?:\/\//i.test(cleaned) || cleaned.includes('.')) {
    return normalizeSafeUrl(cleaned, 300);
  }
  const handle = cleaned.replace(/^@+/, '').replace(/[^a-zA-Z0-9._-]/g, '');
  if (!handle) return '';
  return platform === 'instagram'
    ? `https://instagram.com/${handle}`.slice(0, 300)
    : `https://facebook.com/${handle}`.slice(0, 300);
}

export async function compressImageFile(
  file: File,
): Promise<{ mimeType: 'image/jpeg'; base64: string }> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not load image preview.'));
      el.src = objectUrl;
    });

    const scale = Math.min(1, MAX_DIM / Math.max(img.width, img.height, 1));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Image processing is not supported in this browser.');
    }
    ctx.drawImage(img, 0, 0, width, height);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    const commaIdx = dataUrl.indexOf(',');
    const base64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : '';
    if (!base64) {
      throw new Error('Failed to prepare image for reading.');
    }
    return { mimeType: 'image/jpeg', base64 };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function parseCardText(rawText: string): ScannedCardFields {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 1);

  const emailMatch = rawText.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const email = emailMatch ? emailMatch[0] : '';

  const phoneMatch = rawText.match(/(?:\+?\d[\d\s().-]{7,}\d)/);
  const phone = phoneMatch ? phoneMatch[0].replace(/\s+/g, ' ').trim() : '';

  // Extract URLs (with scheme, www., or well-known social/map domains)
  let website = '';
  let facebook = '';
  let instagram = '';
  let whatsapp = '';
  let mapsUrl = '';
  let lat = '';
  let lng = '';

  const urlRegex =
    /(?:https?:\/\/[^\s<>'"]+|www\.[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:\/[^\s<>'"]*)?|(?:facebook\.com|fb\.com|fb\.me|instagram\.com|instagr\.am|wa\.me|api\.whatsapp\.com|maps\.app\.goo\.gl|goo\.gl\/maps|maps\.google\.com|google\.com\/maps|g\.page)\/[^\s<>'"]+)/gi;
  const foundUrls = rawText.match(urlRegex) || [];

  for (const rawUrl of foundUrls) {
    const safe = normalizeSafeUrl(rawUrl, 400);
    if (!safe) continue;
    const lower = safe.toLowerCase();
    if (/(facebook\.com|fb\.com|fb\.me)/i.test(lower)) {
      if (!facebook) facebook = safe.slice(0, 300);
    } else if (/(instagram\.com|instagr\.am)/i.test(lower)) {
      if (!instagram) instagram = safe.slice(0, 300);
    } else if (/(wa\.me|api\.whatsapp\.com|whatsapp\.com)/i.test(lower)) {
      if (!whatsapp) whatsapp = safe.slice(0, 300);
    } else if (/(maps\.app\.goo\.gl|goo\.gl\/maps|maps\.google\.|google\.com\/maps|g\.page)/i.test(lower)) {
      if (!mapsUrl) mapsUrl = safe.slice(0, 400);
    } else if (!website) {
      website = safe.slice(0, 300);
    }
  }

  // Fallback: labeled social handles & WhatsApp numbers
  for (const line of lines) {
    if (!facebook) {
      const fbLabel = line.match(/(?:facebook|fb)\s*[:\-]\s*([^\s,]+)/i);
      if (fbLabel?.[1]) facebook = normalizeSocialHandle(fbLabel[1], 'facebook');
    }
    if (!instagram) {
      const igLabel = line.match(/(?:instagram|insta|ig)\s*[:\-]\s*(@?[a-z0-9._-]+)/i);
      if (igLabel?.[1]) instagram = normalizeSocialHandle(igLabel[1], 'instagram');
    }
    if (!whatsapp) {
      const waLabel = line.match(/(?:whatsapp|whats\s*app|wa)\s*[:\-]\s*(\+?\d[\d\s().-]{6,}\d|https?:\/\/\S+|wa\.me\/\S+)/i);
      if (waLabel?.[1]) whatsapp = normalizeWhatsAppInput(waLabel[1]);
    }
    if (!website) {
      const bareSite = line.match(/\b((?:[a-z0-9-]+\.)+(?:com|net|org|fr|co|io|biz|info|shop|store|ma|be|ch|ca|uk|de|es|it))\b/i);
      if (bareSite?.[1] && !line.includes('@')) {
        const lower = bareSite[1].toLowerCase();
        if (!/(facebook|instagram|whatsapp|google|gmail|yahoo|outlook|hotmail|icloud)/i.test(lower)) {
          website = normalizeSafeUrl(bareSite[1], 300);
        }
      }
    }
    // GPS coordinates pair (e.g., "30.267153, -97.743061")
    if (!lat || !lng) {
      const coordMatch = line.match(/(-?\d{1,2}\.\d{3,})\s*[,;\s]\s*(-?\d{1,3}\.\d{3,})/);
      if (coordMatch) {
        const parsedLat = Number(coordMatch[1]);
        const parsedLng = Number(coordMatch[2]);
        if (
          Number.isFinite(parsedLat) &&
          Number.isFinite(parsedLng) &&
          parsedLat >= -90 &&
          parsedLat <= 90 &&
          parsedLng >= -180 &&
          parsedLng <= 180
        ) {
          lat = parsedLat.toFixed(6);
          lng = parsedLng.toFixed(6);
        }
      }
    }
  }

  // Try US-style "City, ST 12345" or French/EU "12345 City"
  let city = '';
  let state = '';
  let postalCode = '';
  let street = '';

  for (const line of lines) {
    const usCityStateZip = line.match(/^([A-Za-z .'-]+),\s*([A-Z]{2})\s+(\d{5}(?:-\d{4})?)$/);
    if (usCityStateZip) {
      city = usCityStateZip[1].trim();
      state = usCityStateZip[2].trim();
      postalCode = usCityStateZip[3].trim();
      continue;
    }
    const zipMatch = line.match(/\b(\d{5})\b/);
    if (zipMatch && !postalCode && !/^\+?\d[\d\s().-]{7,}\d$/.test(line)) {
      postalCode = zipMatch[1];
      const after = line.replace(zipMatch[1], '').replace(/^[,\s-]+|[,\s-]+$/g, '').trim();
      if (after && !city) city = after.slice(0, 80);
      continue;
    }
    if (
      !street &&
      /\d+/.test(line) &&
      /(st|street|ave|av\.?|avenue|blvd|rd|road|dr|drive|ln|lane|rue|bd|boulevard|chemin|place|impasse|route|all[eé]e|way|ct|suite|apt)\b/i.test(
        line,
      )
    ) {
      street = line.slice(0, 200);
    }
  }

  // Pick the best candidate line for a person's full name (letters/spaces, no email/phone/digits/URLs)
  const nameCandidate =
    lines.find((l) => {
      if (l.includes('@') || /\d{3,}/.test(l) || /(https?:|www\.|\.com|\.fr|\.net|\.org)/i.test(l)) return false;
      if (/^(carte|identity|identit|republique|republic|driver|license|usa|id|nom|name|adresse|address|facebook|instagram|whatsapp|site|web)/i.test(l)) {
        return false;
      }
      const cleaned = l.replace(/[^A-Za-zÀ-ÿ\s'-]/g, '').trim();
      return cleaned.length >= 4 && cleaned.split(/\s+/).length >= 2 && cleaned.length <= 60;
    }) || '';

  return {
    name: nameCandidate.slice(0, 120),
    phone: phone.slice(0, 40),
    email: email.slice(0, 160),
    street,
    city,
    state,
    postalCode,
    website,
    facebook,
    instagram,
    whatsapp,
    mapsUrl,
    lat,
    lng,
    rawText,
  };
}

export async function scanCardLocally(
  file: File,
  onProgress?: (pct: number) => void,
): Promise<ScannedCardFields> {
  const Tesseract = await import('tesseract.js');
  const result = await Tesseract.recognize(file, 'eng+fra', {
    logger: (msg) => {
      if (msg.status === 'recognizing text' && typeof msg.progress === 'number') {
        onProgress?.(Math.round(msg.progress * 100));
      }
    },
  });
  return parseCardText(result.data.text || '');
}

export async function scanCardWithServerAi(file: File): Promise<ScannedCardFields> {
  const { mimeType, base64 } = await compressImageFile(file);
  const response = await fetch('/api/scan-card', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mimeType, imageBase64: base64 }),
  });

  const data = (await response.json().catch(() => ({}))) as Partial<ScannedCardFields> & {
    error?: string;
  };
  if (!response.ok) {
    throw new Error(data.error || 'Could not read card with AI right now.');
  }

  return {
    name: data.name || '',
    phone: data.phone || '',
    email: data.email || '',
    street: data.street || '',
    city: data.city || '',
    state: data.state || '',
    postalCode: data.postalCode || '',
    website: normalizeSafeUrl(data.website, 300),
    facebook: normalizeSocialHandle(data.facebook || '', 'facebook'),
    instagram: normalizeSocialHandle(data.instagram || '', 'instagram'),
    whatsapp: normalizeWhatsAppInput(data.whatsapp),
    mapsUrl: normalizeSafeUrl(data.mapsUrl, 400),
    lat: typeof data.lat === 'string' ? data.lat : '',
    lng: typeof data.lng === 'string' ? data.lng : '',
  };
}
