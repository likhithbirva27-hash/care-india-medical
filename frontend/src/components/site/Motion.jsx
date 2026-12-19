import { useT } from "../../i18n";

export const Reveal = ({ children, delay = 0, className = "", ...rest }) => (
  <div className={`fade-in ${className}`} style={delay ? { animationDelay: `${delay}s` } : undefined} {...rest}>
    {children}
  </div>
);

export const Eyebrow = ({ children, light = false, className = "" }) => (
  <p className={`eyebrow ${light ? "text-[var(--teal-soft)]" : "text-[var(--teal-strong)]"} ${className}`}>{children}</p>
);

export const Heading = ({ title, accent, as: Tag = "h2", className = "", accentClass = "text-[var(--teal)]", testId }) => (
  <Tag className={`font-display ${className}`} data-testid={testId}>
    {title} {accent && <span className={accentClass}>{accent}</span>}
  </Tag>
);

export const SectionHead = ({ eyebrow, title, accent, light = false, className = "" }) => (
  <div className={className}>
    <Eyebrow light={light}>{eyebrow}</Eyebrow>
    <Heading title={title} accent={accent} accentClass={light ? "text-teal-300" : "text-[var(--teal)]"}
      className={`mt-4 text-3xl leading-[1.15] sm:text-[2.6rem] ${light ? "text-white" : "text-[var(--navy)]"}`} />
  </div>
);

// Arrow that points "forward" in both LTR and RTL
export const fwd = "rtl:-scale-x-100";

export const useDirArrow = () => useT().dir === "rtl";
