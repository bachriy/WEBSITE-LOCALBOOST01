import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

export function normalizeHexColor(raw: string, fallback = '#14213D'): string {
  const cleaned = raw.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return `#${cleaned
      .split('')
      .map((ch) => ch + ch)
      .join('')
      .toUpperCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toUpperCase()}`;
  }
  return fallback;
}

export function isValidHexColor(raw: string): boolean {
  const cleaned = raw.trim().replace(/^#/, '');
  return /^[0-9a-fA-F]{6}$/.test(cleaned) || /^[0-9a-fA-F]{3}$/.test(cleaned);
}

export function normalizeSafeHttpUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (!parsed.hostname || !parsed.hostname.includes('.')) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function generateShortCode(prefix = 'lb'): string {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const bytes = new Uint8Array(6);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let code = '';
  for (let i = 0; i < bytes.length; i += 1) {
    code += alphabet[bytes[i] % alphabet.length];
  }
  const cleanPrefix = prefix
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 6);
  return cleanPrefix ? `${cleanPrefix}-${code}` : code;
}

export function buildDynamicQrUrl(shortCode: string): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://localboost.app';
  return `${origin}/?qr=${encodeURIComponent(shortCode)}`;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export async function renderQrToCanvas(
  canvas: HTMLCanvasElement,
  options: {
    value: string;
    color?: string;
    bgColor?: string;
    pixelSize: number;
    logoDataUrl?: string | null;
  },
): Promise<void> {
  const { value, bgColor = '#FFFFFF', pixelSize, logoDataUrl } = options;
  const fgColor = normalizeHexColor(options.color || '#14213D');
  const content = value.trim() || 'https://localboost.app';

  canvas.width = pixelSize;
  canvas.height = pixelSize;

  await QRCode.toCanvas(canvas, content, {
    width: pixelSize,
    margin: 2,
    color: { dark: fgColor, light: bgColor },
    // Automatically use High error correction (30% recovery) when a center logo is embedded.
    errorCorrectionLevel: logoDataUrl ? 'H' : 'M',
  });

  if (logoDataUrl) {
    try {
      const img = await loadImage(logoDataUrl);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const boxSize = Math.round(pixelSize * 0.24);
      const boxX = Math.round((pixelSize - boxSize) / 2);
      const boxY = Math.round((pixelSize - boxSize) / 2);
      const radius = Math.round(boxSize * 0.18);

      ctx.save();
      drawRoundedRect(ctx, boxX, boxY, boxSize, boxSize, radius);
      ctx.fillStyle = bgColor;
      ctx.fill();
      ctx.lineWidth = Math.max(2, Math.round(pixelSize * 0.004));
      ctx.strokeStyle = 'rgba(20, 33, 61, 0.08)';
      ctx.stroke();

      const pad = Math.round(boxSize * 0.12);
      const maxW = boxSize - pad * 2;
      const maxH = boxSize - pad * 2;
      const aspect = img.naturalWidth > 0 && img.naturalHeight > 0 ? img.naturalWidth / img.naturalHeight : 1;
      let drawW = maxW;
      let drawH = maxH;
      if (aspect > 1) {
        drawH = maxW / aspect;
      } else {
        drawW = maxH * aspect;
      }
      const drawX = boxX + (boxSize - drawW) / 2;
      const drawY = boxY + (boxSize - drawH) / 2;

      drawRoundedRect(ctx, boxX + pad * 0.5, boxY + pad * 0.5, boxSize - pad, boxSize - pad, radius * 0.75);
      ctx.clip();
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();
    } catch {
      // Ignore invalid logo decode errors; base QR code remains scannable.
    }
  }
}

export async function buildQrSvgString(options: {
  value: string;
  color?: string;
  bgColor?: string;
  logoDataUrl?: string | null;
}): Promise<string> {
  const { value, bgColor = '#FFFFFF', logoDataUrl } = options;
  const fgColor = normalizeHexColor(options.color || '#14213D');
  const content = value.trim() || 'https://localboost.app';

  const rawSvg = await QRCode.toString(content, {
    type: 'svg',
    margin: 2,
    color: { dark: fgColor, light: bgColor },
    errorCorrectionLevel: logoDataUrl ? 'H' : 'M',
  });

  if (!logoDataUrl || !logoDataUrl.startsWith('data:image/')) {
    return rawSvg;
  }

  const vbMatch = rawSvg.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
  const vbSize = vbMatch ? Number(vbMatch[1]) : 41;
  const boxSize = vbSize * 0.24;
  const boxPos = (vbSize - boxSize) / 2;
  const pad = boxSize * 0.12;
  const imgSize = boxSize - pad * 2;
  const imgPos = boxPos + pad;
  const rx = boxSize * 0.18;
  const safeHref = logoDataUrl.replace(/"/g, '&quot;');

  const overlay = `<rect x="${boxPos.toFixed(2)}" y="${boxPos.toFixed(2)}" width="${boxSize.toFixed(2)}" height="${boxSize.toFixed(2)}" rx="${rx.toFixed(2)}" fill="${bgColor}" stroke="rgba(20,33,61,0.12)" stroke-width="0.25"/><image href="${safeHref}" x="${imgPos.toFixed(2)}" y="${imgPos.toFixed(2)}" width="${imgSize.toFixed(2)}" height="${imgSize.toFixed(2)}" preserveAspectRatio="xMidYMid meet"/>`;

  return rawSvg.replace('</svg>', `${overlay}</svg>`);
}

export async function downloadQrPng(options: {
  value: string;
  color?: string;
  bgColor?: string;
  logoDataUrl?: string | null;
  filename?: string;
  pixelSize?: number;
}): Promise<void> {
  const canvas = document.createElement('canvas');
  await renderQrToCanvas(canvas, {
    value: options.value,
    color: options.color,
    bgColor: options.bgColor,
    pixelSize: options.pixelSize || 1024,
    logoDataUrl: options.logoDataUrl,
  });
  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = options.filename || 'localboost-qr.png';
  a.click();
}

export async function downloadQrSvg(options: {
  value: string;
  color?: string;
  bgColor?: string;
  logoDataUrl?: string | null;
  filename?: string;
}): Promise<void> {
  const svg = await buildQrSvgString(options);
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = options.filename || 'localboost-qr.svg';
  a.click();
  URL.revokeObjectURL(url);
}

interface RealQrCodeProps {
  value: string;
  color?: string;
  bgColor?: string;
  size?: number;
  logoDataUrl?: string | null;
  className?: string;
  onSvgReady?: (svgString: string) => void;
}

export function RealQrCode({
  value,
  color = '#14213D',
  bgColor = '#FFFFFF',
  size = 192,
  logoDataUrl = null,
  className = '',
  onSvgReady,
}: RealQrCodeProps) {
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    const content = value.trim() || 'https://localboost.app';
    const canvas = document.createElement('canvas');

    renderQrToCanvas(canvas, {
      value: content,
      color,
      bgColor,
      pixelSize: size * 2,
      logoDataUrl,
    })
      .then(() => {
        if (active) setDataUrl(canvas.toDataURL('image/png'));
      })
      .catch(() => {
        if (active) setDataUrl('');
      });

    if (onSvgReady) {
      buildQrSvgString({ value: content, color, bgColor, logoDataUrl })
        .then((svg) => {
          if (active) onSvgReady(svg);
        })
        .catch(() => {
          // ignore svg generation error
        });
    }

    return () => {
      active = false;
    };
  }, [value, color, bgColor, size, logoDataUrl, onSvgReady]);

  if (!dataUrl) {
    return (
      <div
        className={`lb-keep-light flex items-center justify-center rounded-xl border border-[#E5EAF1] bg-white ${className}`}
        style={{ width: size, height: size }}
      >
        <span className="text-xs text-[#64748B]">QR</span>
      </div>
    );
  }

  return (
    <img
      src={dataUrl}
      alt={`QR code for ${value}`}
      width={size}
      height={size}
      className={`lb-keep-light rounded-xl border border-[#E5EAF1] bg-white ${className}`}
    />
  );
}
