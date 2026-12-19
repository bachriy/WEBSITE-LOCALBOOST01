interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showMark?: boolean;
}

export function BrandLogo({ variant = 'dark', showMark = true }: BrandLogoProps) {
  const isLight = variant === 'light';
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      {showMark && (
        <svg
          width="30"
          height="30"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            width="36"
            height="36"
            rx="9"
            fill={isLight ? '#16B8A6' : '#14213D'}
            fillOpacity={isLight ? 0.16 : 1}
          />
          <path
            d="M18 7.5C13.3 7.5 9.5 11.1 9.5 15.6C9.5 21.4 18 28.5 18 28.5C18 28.5 26.5 21.4 26.5 15.6C26.5 11.1 22.7 7.5 18 7.5Z"
            stroke="#16B8A6"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 17.5V14.2M18 19.3V12.2M21.5 19.3V13.2"
            stroke="#F4B942"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      )}
      <span
        className={`font-display text-[19px] font-bold tracking-tight ${
          isLight ? 'text-white' : 'text-[#14213D]'
        }`}
      >
        Local<span className="text-[#16B8A6]">Boost</span>
      </span>
    </span>
  );
}
