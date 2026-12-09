import { COUNTRIES } from "../../data/content";

export const Marquee = () => {
  const row = [...COUNTRIES, ...COUNTRIES];
  return (
    <section className="relative overflow-hidden border-y border-[var(--line)] bg-[var(--ivory)] py-8" data-testid="country-marquee" aria-label="Countries we serve">
      <div className="marquee-track flex w-max gap-10">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-10" aria-hidden={k === 1}>
            {row.map((c, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
                <span className={`text-4xl sm:text-6xl ${i % 2 ? "font-serif-x italic text-[var(--teal-d)]" : "font-display text-[var(--navy)]"}`}>{c}</span>
                <span className="h-3 w-3 rotate-45 bg-[var(--flight-gold)]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};
