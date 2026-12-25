import { useEffect, useRef, useState } from 'react';
import { MapPin, Sparkles, Star } from 'lucide-react';
import type { Lang } from '../types/site';

interface AudienceSpotlightBandProps {
  lang: Lang;
}

const HEADLINE_PARTS: Record<Lang, { before: string; highlight: string }> = {
  en: {
    before: 'Ready for every business competing to be',
    highlight: 'chosen nearby',
  },
  fr: {
    before: 'Pensé pour chaque activité qui veut être',
    highlight: 'choisie localement',
  },
  es: {
    before: 'Pensado para cada negocio que quiere destacar',
    highlight: 'en su zona',
  },
};

export function AudienceSpotlightBand({ lang }: AudienceSpotlightBandProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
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
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const parts = HEADLINE_PARTS[lang];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0B1426] text-white border-y border-white/10"
    >
      {/* Subtle architectural dot-grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(148, 163, 184, 0.55) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'radial-gradient(ellipse 75% 85% at 50% 50%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 85% at 50% 50%, black 35%, transparent 100%)',
        }}
      />

      {/* Ambient teal & electric-blue glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-[#16B8A6]/20 blur-[90px] lb-pin-halo"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-[#3B6BFF]/22 blur-[90px] lb-pin-halo"
      />

      {/* Sweeping light beam along top border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
      >
        <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#16B8A6] to-transparent lb-beam-sweep" />
      </div>

      {/* Sweeping light beam along bottom border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden"
      >
        <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#618EFF] to-transparent lb-beam-sweep-reverse" />
      </div>

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-16 sm:py-22">
        {/* Decorative floating left pin badge with radar rings */}
        <div
          aria-hidden="true"
          className={`hidden md:flex absolute left-8 lg:left-14 top-1/2 -translate-y-1/2 items-center justify-center transition-all duration-700 ${
            visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}
        >
          <span className="absolute h-20 w-20 rounded-full border border-[#16B8A6]/30 lb-ripple" />
          <span
            className="absolute h-20 w-20 rounded-full border border-[#16B8A6]/20 lb-ripple"
            style={{ animationDelay: '1.1s' }}
          />
          <div className="relative grid h-12 w-12 place-items-center rounded-2xl border border-[#16B8A6]/40 bg-[#0F2430]/90 shadow-[0_0_28px_rgba(22,184,166,0.28)] lb-float-card">
            <MapPin className="h-5 w-5 text-[#2DD4BF]" />
          </div>
        </div>

        {/* Decorative floating right star & sparkle cluster */}
        <div
          aria-hidden="true"
          className={`hidden md:flex absolute right-8 lg:right-14 top-1/2 -translate-y-1/2 items-center justify-center transition-all duration-700 delay-150 ${
            visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}
        >
          <Sparkles className="absolute -top-6 -left-4 h-4 w-4 text-[#618EFF] lb-shimmer-text" />
          <div
            className="relative grid h-12 w-12 place-items-center rounded-2xl border border-[#618EFF]/40 bg-[#111D38]/90 shadow-[0_0_28px_rgba(59,107,255,0.28)] lb-float-card"
            style={{ animationDelay: '1.4s' }}
          >
            <Star className="h-5 w-5 text-[#F4B942] fill-[#F4B942]" />
          </div>
          <span className="absolute -bottom-5 -right-2 h-2 w-2 rounded-full bg-[#16B8A6] shadow-[0_0_12px_#16B8A6] lb-shimmer-text" />
        </div>

        {/* Main animated centerpiece */}
        <div className="relative mx-auto max-w-3xl text-center">
          {/* Top geometric divider ornament */}
          <div
            aria-hidden="true"
            className={`mb-6 flex items-center justify-center gap-3 transition-all duration-700 ${
              visible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-50'
            }`}
          >
            <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#16B8A6]/70" />
            <span className="h-2 w-2 rotate-45 rounded-[2px] border border-[#16B8A6] bg-[#16B8A6]/30" />
            <Sparkles className="h-3.5 w-3.5 text-[#618EFF]" />
            <span className="h-2 w-2 rotate-45 rounded-[2px] border border-[#618EFF] bg-[#618EFF]/30" />
            <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#618EFF]/70" />
          </div>

          {/* Headline sliding in dynamically from the right */}
          <h2
            className={`font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.16] text-white ${
              visible ? 'lb-headline-enter-right' : 'opacity-0'
            }`}
          >
            {parts.before}{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#2DD4BF] via-[#618EFF] to-[#2DD4BF] bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow">
                {parts.highlight}
              </span>
              {/* Animated underline sweeping beneath highlighted phrase */}
              <span
                aria-hidden="true"
                className={`block h-[3px] mt-1 rounded-full bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#16B8A6] origin-right transition-transform duration-900 ease-out delay-300 ${
                  visible ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </span>
          </h2>

          {/* Bottom subtle decorative accent line */}
          <div
            aria-hidden="true"
            className={`mt-7 flex items-center justify-center gap-2 transition-all duration-700 delay-300 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            <span className="h-1 w-1 rounded-full bg-[#16B8A6]/60" />
            <span className="h-1 w-10 rounded-full bg-gradient-to-r from-[#16B8A6] to-[#618EFF]" />
            <span className="h-1 w-1 rounded-full bg-[#618EFF]/60" />
          </div>
        </div>
      </div>
    </section>
  );
}
