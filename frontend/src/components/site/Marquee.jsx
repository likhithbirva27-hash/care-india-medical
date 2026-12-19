import { useT } from "../../i18n";
import { COUNTRY_KEYS } from "../../config/media";

export const Marquee = () => {
  const t = useT();
  const row = COUNTRY_KEYS.filter((c) => c !== "Other").map((c) => t.countries[c]);
  const items = [...row, ...row];
  return (
    <section className="relative overflow-hidden border-b border-[var(--line)] bg-white py-7" data-testid="country-marquee" aria-label={row.join(", ")}>
      <div dir="ltr" className="marquee-track flex w-max gap-10">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-10" aria-hidden>
            {items.map((c, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
                <span lang={t.lang} className={`font-display text-3xl sm:text-5xl ${i % 2 ? "text-[var(--teal)]" : "text-[var(--navy)]"}`}>{c}</span>
                <span className="h-3 w-3 rotate-45 bg-[var(--flight-gold)]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};
