import React, { useMemo } from 'react';
import { buildLogoSvgString, type BuildLogoSvgOptions } from './svgBuilder';

interface LogoPreviewBoxProps extends BuildLogoSvgOptions {
  className?: string;
  checkerboard?: boolean;
  showGrid?: boolean;
  alt?: string;
}

/**
 * Safe SVG renderer using URL-encoded data URI inside <img> — guarantees zero XSS risk,
 * pixel-exact parity with PNG/SVG exports, and instant crisp vector scaling.
 */
export const LogoPreviewBox: React.FC<LogoPreviewBoxProps> = ({
  className = '',
  checkerboard = false,
  showGrid = false,
  alt,
  ...svgOpts
}) => {
  const src = useMemo(() => {
    const svg = buildLogoSvgString(svgOpts);
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }, [
    svgOpts.brand,
    svgOpts.concept,
    svgOpts.palette,
    svgOpts.custom,
    svgOpts.layoutOverride,
    svgOpts.variation,
    svgOpts.iconOnly,
    svgOpts.background,
  ]);

  const bgStyle: React.CSSProperties | undefined = checkerboard
    ? {
        backgroundImage:
          'linear-gradient(45deg, rgba(148,163,184,0.22) 25%, transparent 25%), linear-gradient(-45deg, rgba(148,163,184,0.22) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(148,163,184,0.22) 75%), linear-gradient(-45deg, transparent 75%, rgba(148,163,184,0.22) 75%)',
        backgroundSize: '18px 18px',
        backgroundPosition: '0 0, 0 9px, 9px -9px, -9px 0px',
      }
    : undefined;

  return (
    <div
      style={bgStyle}
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
    >
      {showGrid && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(22,184,166,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,184,166,0.35) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      )}
      <img
        src={src}
        alt={alt || `${svgOpts.brand.name || 'Brand'} logo preview`}
        className="relative z-10 max-w-full max-h-full object-contain select-none"
        draggable={false}
      />
    </div>
  );
};
