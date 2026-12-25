import { useEffect, useRef, useState } from 'react';
import { CalendarCheck2, MapPin, Sparkles, Star } from 'lucide-react';
import type { Lang } from '../types/site';
import { UI_COPY, t } from '../data/translations';

interface ThreePillarsSectionProps {
  lang: Lang;
}

const PILLAR_STYLES = [
  {
    icon: MapPin,
    accentBar: 'from-[#16B8A6] via-[#2DD4BF] to-[#3B6BFF]',
    badgeClass:
      'border-[#16B8A6]/35 bg-[#E6F9F6] text-[#0E7A6E] dark:border-[#16B8A6]/45 dark:bg-[#092422] dark:text-[#2DD4BF] shadow-[0_0_24px_rgba(22,184,166,0.22)]',
    ringColor: 'border-[#16B8A6]/35',
    hoverBorder: 'hover:border-[#16B8A6]/60 dark:hover:border-[#2DD4BF]/55',
    glowBg: 'bg-[#16B8A6]/18',
    numColor: 'text-[#0E7A6E] dark:text-[#2DD4BF]',
    hasPulse: true,
    hasStarFill: false,
  },
  {
    icon: Star,
    accentBar: 'from-[#F4B942] via-[#16B8A6] to-[#618EFF]',
    badgeClass:
      'border-[#F4B942]/45 bg-[#FEF8E8] text-[#B45309] dark:border-[#F4B942]/45 dark:bg-[#231B0B] dark:text-[#F4B942] shadow-[0_0_24px_rgba(244,185,66,0.22)]',
    ringColor: 'border-[#F4B942]/35',
    hoverBorder: 'hover:border-[#F4B942]/60 dark:hover:border-[#F4B942]/55',
    glowBg: 'bg-[#F4B942]/16',
    numColor: 'text-[#B45309] dark:text-[#F4B942]',
    hasPulse: false,
    hasStarFill: true,
  },
  {
    icon: CalendarCheck2,
    accentBar: 'from-[#3B6BFF] via-[#618EFF] to-[#16B8A6]',
    badgeClass:
      'border-[#3B6BFF]/35 bg-[#EEF2FF] text-[#3B6BFF] dark:border-[#618EFF]/45 dark:bg-[#101C36] dark:text-[#7BA3FF] shadow-[0_0_24px_rgba(59,107,255,0.22)]',
    ringColor: 'border-[#618EFF]/35',
    hoverBorder: 'hover:border-[#3B6BFF]/55 dark:hover:border-[#618EFF]/55',
    glowBg: 'bg-[#3B6BFF]/18',
    numColor: 'text-[#3B6BFF] dark:text-[#7BA3FF]',
    hasPulse: false,
    hasStarFill: false,
  },
];

export function ThreePillarsSection({ lang }: ThreePillarsSectionProps) {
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
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white border-b border-[#E5EAF1]"
    >
      {/* Subtle architectural dot-grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18] dark:opacity-[0.14]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(100, 116, 139, 0.45) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'radial-gradient(ellipse 80% 75% at 50% 60%, black 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 75% at 50% 60%, black 25%, transparent 100%)',
        }}
      />

      {/* Soft ambient glows behind the three pillars */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-8 h-72 w-72 rounded-full bg-[#16B8A6]/10 dark:bg-[#16B8A6]/16 blur-[95px] lb-pin-halo"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-[#3B6BFF]/10 dark:bg-[#3B6BFF]/16 blur-[95px] lb-pin-halo"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14213D]">
            {t(UI_COPY.home.flywheelTitle, lang)}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#64748B]">
            {t(UI_COPY.home.flywheelSub, lang)}
          </p>

          {/* Subtle geometric accent divider */}
          <div
            aria-hidden="true"
            className={`mt-5 flex items-center gap-2.5 transition-all duration-700 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
            }`}
          >
            <span className="h-[2px] w-12 rounded-full bg-gradient-to-r from-[#16B8A6] to-[#618EFF]" />
            <Sparkles className="h-3.5 w-3.5 text-[#16B8A6]" />
            <span className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-[#618EFF]/70" />
          </div>
        </div>

        {/* 3D perspective stage for staggered depth reveal */}
        <div
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          style={{ perspective: '1400px' }}
        >
          {UI_COPY.home.pillars.map((pillar, idx) => {
            const style = PILLAR_STYLES[idx] || PILLAR_STYLES[0];
            const Icon = style.icon;
            const staggerDelayMs = idx * 240;

            return (
              <div
                key={pillar.num}
                style={{ animationDelay: `${staggerDelayMs}ms` }}
                className={`group relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-[#F7F9FC] dark:bg-[#0B0F16] p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(20,33,61,0.12)] dark:hover:shadow-[0_22px_55px_rgba(0,0,0,0.65)] ${style.hoverBorder} ${
                  visible ? 'lb-depth-emerge' : 'opacity-0'
                }`}
              >
                {/* Sweeping highlight beam on card top border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden"
                >
                  <div
                    className={`h-full w-full bg-gradient-to-r ${style.accentBar} opacity-70 group-hover:opacity-100 transition-opacity`}
                  />
                </div>

                {/* Inner corner glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full ${style.glowBg} blur-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
                />

                {/* Oversized decorative watermark number */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-4 font-display text-5xl font-extrabold tracking-tight text-[#14213D]/[0.05] dark:text-white/[0.06] select-none"
                >
                  {pillar.num}
                </span>

                <div className="relative">
                  {/* Floating decorative icon badge */}
                  <div className="relative inline-flex items-center justify-center mb-5">
                    {style.hasPulse && (
                      <span
                        aria-hidden="true"
                        className={`absolute h-14 w-14 rounded-2xl border ${style.ringColor} lb-ripple`}
                      />
                    )}
                    <div
                      className={`relative grid h-12 w-12 place-items-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${style.badgeClass}`}
                    >
                      <Icon
                        className={`h-5 w-5 ${style.hasStarFill ? 'fill-current' : ''}`}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`font-mono-data text-sm font-bold ${style.numColor}`}>
                      {pillar.num}.
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 max-w-[36px] bg-gradient-to-r from-current to-transparent opacity-30 text-[#64748B]"
                    />
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-bold text-[#14213D] dark:text-white">
                    {t(pillar.title, lang)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                    {t(pillar.desc, lang)}
                  </p>
                </div>

                {/* Bottom decorative accent progress bar */}
                <div
                  aria-hidden="true"
                  className="relative mt-6 h-[3px] w-full overflow-hidden rounded-full bg-[#E5EAF1] dark:bg-white/10"
                >
                  <div
                    style={{ transitionDelay: `${staggerDelayMs + 280}ms` }}
                    className={`h-full rounded-full bg-gradient-to-r ${style.accentBar} origin-left transition-transform duration-700 ease-out ${
                      visible ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
