import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { HelpCircle } from 'lucide-react';

interface FeatureInfoTooltipProps {
  text: string;
  label?: string;
  dark?: boolean;
}

interface PopoverCoords {
  top: number;
  left: number;
  arrowTop: number;
  side: 'right' | 'left';
}

export function FeatureInfoTooltip({ text, label = 'More information', dark = false }: FeatureInfoTooltipProps) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<PopoverCoords | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const id = useId();

  const updatePosition = () => {
    const btn = triggerRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const popoverWidth = Math.min(268, window.innerWidth - 24);
    const estimatedHeight = popoverRef.current?.offsetHeight || 110;
    const gap = 10;

    let side: 'right' | 'left' = 'right';
    let left = rect.right + gap;
    if (left + popoverWidth > window.innerWidth - 12) {
      side = 'left';
      left = Math.max(12, rect.left - popoverWidth - gap);
    }

    const centeredTop = rect.top + rect.height / 2 - estimatedHeight / 2;
    const top = Math.max(12, Math.min(window.innerHeight - estimatedHeight - 12, centeredTop));
    const arrowTop = Math.max(16, Math.min(estimatedHeight - 16, rect.top + rect.height / 2 - top));

    setCoords({ top, left, arrowTop, side });
  };

  useEffect(() => {
    if (!open) return;
    updatePosition();
    const raf = requestAnimationFrame(updatePosition);

    const onScrollOrResize = () => updatePosition();
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current &&
        !triggerRef.current.contains(target) &&
        popoverRef.current &&
        !popoverRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    window.addEventListener('scroll', onScrollOrResize, true);
    window.addEventListener('resize', onScrollOrResize);
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScrollOrResize, true);
      window.removeEventListener('resize', onScrollOrResize);
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={label}
        aria-describedby={open ? id : undefined}
        aria-expanded={open}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] ${
          dark
            ? 'text-slate-400 hover:text-[#5EEAD4]'
            : 'text-[#94A3B8] hover:text-[#0E7A6E] dark:text-slate-500 dark:hover:text-[#2DD4BF]'
        }`}
      >
        <HelpCircle className="h-3.5 w-3.5" />
      </button>

      {open &&
        coords &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popoverRef}
            id={id}
            role="tooltip"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            style={{
              top: coords.top,
              left: coords.left,
              width: Math.min(268, window.innerWidth - 24),
            }}
            className="fixed z-[90] rounded-xl border border-[#E5EAF1] bg-white px-3.5 py-3 text-[12px] leading-relaxed text-[#334155] shadow-[0_14px_38px_rgba(15,23,42,0.16)] animate-fade-up dark:border-[#243044] dark:bg-[#0F172A] dark:text-slate-200 dark:shadow-[0_16px_42px_rgba(0,0,0,0.65)]"
          >
            <span
              aria-hidden="true"
              style={{ top: coords.arrowTop - 5 }}
              className={`absolute h-2.5 w-2.5 rotate-45 border-[#E5EAF1] bg-white dark:border-[#243044] dark:bg-[#0F172A] ${
                coords.side === 'right'
                  ? '-left-[6px] border-b border-l'
                  : '-right-[6px] border-r border-t'
              }`}
            />
            <span className="relative block">{text}</span>
          </div>,
          document.body
        )}
    </>
  );
}
