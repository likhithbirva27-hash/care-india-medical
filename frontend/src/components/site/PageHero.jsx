import { Eyebrow, Heading } from "./Motion";
import { LocationPill } from "./brand";
import { useT } from "../../i18n";

export const PageHero = ({ eyebrow, title, accent, intro, testId, aside }) => {
  const t = useT();
  return (
    <section className="relative overflow-hidden border-b border-[var(--line)] bg-[var(--surface-alt)] px-6 pb-16 pt-14 sm:pb-20 sm:pt-20" data-testid={testId}>
      <svg aria-hidden viewBox="0 0 600 300" className="pointer-events-none absolute -end-20 top-6 hidden w-[520px] text-[var(--flight-gold)] md:block rtl:-scale-x-100">
        <path d="M20 260 C 180 260, 300 60, 560 40" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
      </svg>
      <div className={`relative mx-auto grid max-w-7xl gap-12 ${aside ? "lg:grid-cols-12 lg:items-center" : ""}`}>
        <div className={`fade-in ${aside ? "lg:col-span-7" : ""}`}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading as="h1" title={title} accent={accent} className="mt-5 text-4xl leading-[1.15] text-[var(--navy)] sm:text-5xl lg:text-[3.4rem]" testId={`${testId}-title`} />
          {intro && <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">{intro}</p>}
          <LocationPill soft className="mt-8">{t.pill}</LocationPill>
        </div>
        {aside && <div className="fade-in lg:col-span-5" style={{ animationDelay: "0.1s" }}>{aside}</div>}
      </div>
    </section>
  );
};
