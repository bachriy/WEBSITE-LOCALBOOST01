import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

export function useRevealOnScroll(threshold = 0.16) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

interface SectionBackdropProps {
  variant?: 'white' | 'canvas' | 'dark';
  withBeams?: boolean;
}

export function SectionBackdrop({
  variant = 'canvas',
  withBeams = false,
}: SectionBackdropProps) {
  const isDark = variant === 'dark';
  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isDark ? 'opacity-[0.16]' : 'opacity-[0.16] dark:opacity-[0.12]'
        }`}
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(rgba(148, 163, 184, 0.55) 1px, transparent 1px)'
            : 'radial-gradient(rgba(100, 116, 139, 0.45) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'radial-gradient(ellipse 80% 78% at 50% 55%, black 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 78% at 50% 55%, black 25%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full blur-[95px] lb-pin-halo ${
          isDark ? 'bg-[#16B8A6]/20' : 'bg-[#16B8A6]/10 dark:bg-[#16B8A6]/16'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full blur-[95px] lb-pin-halo ${
          isDark ? 'bg-[#3B6BFF]/22' : 'bg-[#3B6BFF]/10 dark:bg-[#3B6BFF]/16'
        }`}
      />
      {withBeams && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
          >
            <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#16B8A6] to-transparent lb-beam-sweep" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden"
          >
            <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#618EFF] to-transparent lb-beam-sweep-reverse" />
          </div>
        </>
      )}
    </>
  );
}

interface SectionOrnamentProps {
  visible: boolean;
  align?: 'left' | 'center';
  kicker?: string;
  dark?: boolean;
}

export function SectionOrnament({
  visible,
  align = 'left',
  kicker,
  dark = false,
}: SectionOrnamentProps) {
  const isCenter = align === 'center';
  return (
    <div
      aria-hidden={!kicker}
      className={`mb-3.5 flex items-center gap-2.5 transition-all duration-700 ${
        isCenter ? 'justify-center' : ''
      } ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
    >
      <span className="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#16B8A6] to-[#618EFF]" />
      <span className="h-2 w-2 rotate-45 rounded-[2px] border border-[#16B8A6] bg-[#16B8A6]/30" />
      <Sparkles className="h-3.5 w-3.5 text-[#618EFF]" />
      {kicker && (
        <span
          className={`text-xs font-semibold ml-1 ${
            dark ? 'text-[#2DD4BF]' : 'text-[#0E7A6E] dark:text-[#2DD4BF]'
          }`}
        >
          {kicker}
        </span>
      )}
      {isCenter && (
        <>
          <span className="h-2 w-2 rotate-45 rounded-[2px] border border-[#618EFF] bg-[#618EFF]/30" />
          <span className="h-[2px] w-10 rounded-full bg-gradient-to-l from-[#16B8A6] to-[#618EFF]" />
        </>
      )}
    </div>
  );
}

interface AnimatedSplitTitleProps {
  before: string;
  highlight: string;
  after?: string;
  visible: boolean;
  dark?: boolean;
  className?: string;
}

export function AnimatedSplitTitle({
  before,
  highlight,
  after,
  visible,
  dark = false,
  className = '',
}: AnimatedSplitTitleProps) {
  return (
    <h2
      className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.16] ${
        dark ? 'text-white' : 'text-[#14213D] dark:text-white'
      } ${visible ? 'lb-headline-enter-right' : 'opacity-0'} ${className}`}
    >
      {before ? `${before} ` : ''}
      <span className="relative inline-block">
        <span
          className={`bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow bg-gradient-to-r ${
            dark
              ? 'from-[#2DD4BF] via-[#618EFF] to-[#2DD4BF]'
              : 'from-[#0E7A6E] via-[#3B6BFF] to-[#0E7A6E] dark:from-[#2DD4BF] dark:via-[#618EFF] dark:to-[#2DD4BF]'
          }`}
        >
          {highlight}
        </span>
        <span
          aria-hidden="true"
          className={`block h-[3px] mt-1 rounded-full bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#16B8A6] origin-right transition-transform duration-900 ease-out delay-300 ${
            visible ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
      </span>
      {after ? ` ${after}` : ''}
    </h2>
  );
}

interface RevealBlockProps {
  children: React.ReactNode;
  variant?: 'depth' | 'slide-right';
  delayMs?: number;
  className?: string;
}

export function RevealBlock({
  children,
  variant = 'depth',
  delayMs = 0,
  className = '',
}: RevealBlockProps) {
  const { ref, visible } = useRevealOnScroll(0.12);
  const animClass =
    variant === 'slide-right' ? 'lb-headline-enter-right' : 'lb-depth-emerge';

  return (
    <div
      ref={(el) => {
        ref.current = el;
      }}
      style={delayMs ? { animationDelay: `${delayMs}ms` } : undefined}
      className={`${visible ? animClass : 'opacity-0'} ${className}`}
    >
      {children}
    </div>
  );
}
