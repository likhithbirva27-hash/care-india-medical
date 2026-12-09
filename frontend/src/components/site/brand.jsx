export const BTN =
  "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-[background-color,color,transform,border-color] duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--teal)]";
export const BTN_PRIMARY = `${BTN} bg-[var(--navy)] text-white hover:bg-[var(--navy-deep)]`;
export const BTN_SECONDARY = `${BTN} bg-[var(--teal-strong)] text-white hover:bg-[var(--navy-deep)]`;
export const BTN_GHOST = `${BTN} border border-[var(--line)] bg-white text-[var(--navy)] hover:border-[var(--navy)]`;

const PinCross = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
    <path d="M12 7v6M9 10h6" />
  </svg>
);

export const LocationPill = ({ children = "Medical Treatment in India", soft = false, className = "", testId }) =>
  soft ? (
    <span data-testid={testId} className={`inline-flex items-center gap-2 rounded-full bg-[var(--teal-soft)] px-3 py-1 text-[13px] font-semibold leading-[18px] text-[var(--teal-strong)] ${className}`}>
      <PinCross className="h-4 w-4" />{children}
    </span>
  ) : (
    <span data-testid={testId} className={`font-head inline-flex items-center gap-3 rounded-full bg-[var(--teal-strong)] py-2 pl-4 pr-6 text-base font-semibold text-white ${className}`}>
      <PinCross className="h-5 w-5" /><span className="w-px self-stretch bg-white/60" />{children}
    </span>
  );

export const TaglineRule = ({ children = "We Serve With Integrity", className = "" }) => (
  <p className={`eyebrow flex items-center gap-3 text-[var(--teal-strong)] ${className}`}>
    <span className="h-[2px] w-10 rounded bg-[var(--teal)]" />{children}<span className="h-[2px] w-10 rounded bg-[var(--teal)]" />
  </p>
);
