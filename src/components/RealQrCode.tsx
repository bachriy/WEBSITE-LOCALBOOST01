import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface RealQrCodeProps {
  value: string;
  color?: string;
  bgColor?: string;
  size?: number;
  className?: string;
  onSvgReady?: (svgString: string) => void;
}

export function RealQrCode({
  value,
  color = '#14213D',
  bgColor = '#FFFFFF',
  size = 192,
  className = '',
  onSvgReady,
}: RealQrCodeProps) {
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    const content = value.trim() || 'https://localboost.example';

    QRCode.toDataURL(content, {
      width: size * 2,
      margin: 2,
      color: { dark: color, light: bgColor },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {
        if (active) setDataUrl('');
      });

    if (onSvgReady) {
      QRCode.toString(content, {
        type: 'svg',
        margin: 2,
        color: { dark: color, light: bgColor },
        errorCorrectionLevel: 'M',
      })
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
  }, [value, color, bgColor, size, onSvgReady]);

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
