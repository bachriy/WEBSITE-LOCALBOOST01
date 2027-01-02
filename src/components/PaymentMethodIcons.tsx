interface PaymentIconsStripProps {
  compact?: boolean;
  className?: string;
}

export function VisaBadge() {
  return (
    <span
      role="img"
      className="lb-keep-light inline-flex h-6 w-10 items-center justify-center rounded border border-white/15 bg-white px-1 shadow-sm"
      title="Visa"
      aria-label="Visa"
    >
      <svg viewBox="0 0 38 12" className="h-2.5 w-auto" aria-hidden="true">
        <path
          d="M14.7 11.4l1.9-10.8h3l-1.9 10.8h-3zm13.4-10.5c-.6-.2-1.5-.5-2.7-.5-3 0-5.1 1.5-5.1 3.7 0 1.6 1.5 2.5 2.6 3 1.2.6 1.6.9 1.6 1.4 0 .8-1 1.1-1.9 1.1-1.3 0-2-.2-3-.6l-.4-.2-.4 2.5c.7.3 2.1.6 3.5.6 3.2 0 5.3-1.5 5.3-3.8 0-1.3-.8-2.2-2.5-3-1-.5-1.7-.9-1.7-1.4 0-.5.5-1 1.7-1 1 0 1.7.2 2.2.4l.3.1.5-2.3zm7.5-.3h-2.3c-.7 0-1.3.2-1.6.9l-4.5 10h3.2l.6-1.7h3.9l.4 1.7H38L35.6.6zm-3.7 7l1.2-3.2.3-.9.2.9.7 3.2h-2.4zM12 .6L9 8l-.3-1.6C8.1 4.6 6.4 2.7 4.4 1.7L7.1 11.4h3.2L15.1.6H12z"
          fill="#1434CB"
        />
        <path
          d="M6.4.6H1.5L1.4.8C5.2 1.7 7.7 4 8.7 6.6L7.6 1.5C7.4.8 6.9.6 6.4.6z"
          fill="#F79E1B"
        />
      </svg>
    </span>
  );
}

export function MastercardBadge() {
  return (
    <span
      role="img"
      className="lb-keep-light inline-flex h-6 w-10 items-center justify-center rounded border border-white/15 bg-white px-1 shadow-sm"
      title="Mastercard"
      aria-label="Mastercard"
    >
      <svg viewBox="0 0 32 20" className="h-4 w-auto" aria-hidden="true">
        <circle cx="11.5" cy="10" r="7.5" fill="#EB001B" />
        <circle cx="20.5" cy="10" r="7.5" fill="#F79E1B" fillOpacity="0.9" />
      </svg>
    </span>
  );
}

export function AmexBadge() {
  return (
    <span
      role="img"
      className="lb-keep-light inline-flex h-6 w-10 items-center justify-center rounded border border-white/15 bg-[#016FD0] px-1 shadow-sm"
      title="American Express"
      aria-label="American Express"
    >
      <span className="text-[7px] font-black tracking-tight text-white leading-none" aria-hidden="true">AMEX</span>
    </span>
  );
}

export function PayPalBadge() {
  return (
    <span
      role="img"
      className="lb-keep-light inline-flex h-6 px-2 items-center justify-center rounded border border-white/15 bg-white shadow-sm"
      title="PayPal"
      aria-label="PayPal"
    >
      <span className="text-[8px] font-extrabold tracking-tight leading-none" aria-hidden="true">
        <span className="text-[#003087]">Pay</span>
        <span className="text-[#0068A5]">Pal</span>
      </span>
    </span>
  );
}

export function GooglePayBadge() {
  return (
    <span
      role="img"
      className="lb-keep-light inline-flex h-6 px-2 items-center justify-center rounded border border-white/15 bg-white shadow-sm"
      title="Google Pay"
      aria-label="Google Pay"
    >
      <span className="text-[8px] font-bold tracking-tight text-[#3C4043] leading-none flex items-center gap-0.5" aria-hidden="true">
        <span className="text-[#1A73E8] font-extrabold">G</span>
        <span>Pay</span>
      </span>
    </span>
  );
}

export function ApplePayBadge() {
  return (
    <span
      role="img"
      className="lb-keep-light inline-flex h-6 px-2 items-center justify-center rounded border border-white/20 bg-black shadow-sm"
      title="Apple Pay"
      aria-label="Apple Pay"
    >
      <span className="text-[8px] font-semibold tracking-tight text-white leading-none flex items-center gap-0.5" aria-hidden="true">
        <svg viewBox="0 0 12 14" className="h-2.5 w-auto fill-current" aria-hidden="true">
          <path d="M9.7 7.4c0-1.5 1.2-2.2 1.3-2.3-.7-1-1.8-1.2-2.2-1.2-.9-.1-1.8.6-2.3.6-.5 0-1.2-.6-2-.5-1 0-2 .6-2.5 1.5-1.1 1.9-.3 4.6.8 6.1.5.7 1.1 1.6 1.9 1.5.8 0 1.1-.5 2-.5.9 0 1.2.5 2 .5.8 0 1.4-.7 1.9-1.5.6-.9.9-1.7.9-1.8-.1 0-1.8-.7-1.8-2.4zM8.1 2.7c.4-.5.7-1.2.6-1.9-.6 0-1.4.4-1.8.9-.4.5-.7 1.2-.6 1.9.7 0 1.4-.4 1.8-.9z" />
        </svg>
        <span>Pay</span>
      </span>
    </span>
  );
}

export function StripeBadge() {
  return (
    <span
      role="img"
      className="lb-keep-light inline-flex h-6 px-2 items-center justify-center rounded border border-white/15 bg-[#544CE6] shadow-sm"
      title="Stripe"
      aria-label="Stripe"
    >
      <span className="text-[8px] font-extrabold tracking-tight text-white lowercase leading-none" aria-hidden="true">stripe</span>
    </span>
  );
}

export function WiseBadge() {
  return (
    <span
      role="img"
      className="lb-keep-light inline-flex h-6 px-2 items-center justify-center rounded border border-white/15 bg-[#9FE870] shadow-sm"
      title="Wise"
      aria-label="Wise"
    >
      <span className="text-[8px] font-black tracking-tight text-[#163300] leading-none" aria-hidden="true">wise</span>
    </span>
  );
}

export function PaymentIconsStrip({ compact = false, className = '' }: PaymentIconsStripProps) {
  return (
    <div
      role="group"
      className={`flex flex-wrap items-center gap-1.5 ${className}`}
      aria-label="Accepted payment methods"
    >
      <VisaBadge />
      <MastercardBadge />
      <AmexBadge />
      <PayPalBadge />
      <GooglePayBadge />
      <ApplePayBadge />
      {!compact && <StripeBadge />}
      {!compact && <WiseBadge />}
    </div>
  );
}
