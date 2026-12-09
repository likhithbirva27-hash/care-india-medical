import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal, Eyebrow } from "../site/Motion";
import { TREATMENTS } from "../../data/content";

export const Specialities = () => (
  <section className="px-6 py-24 sm:py-32" data-testid="home-specialities">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-7">
          <Eyebrow>Specialities</Eyebrow>
          <h2 className="font-display mt-4 text-4xl leading-[1] text-[var(--navy)] sm:text-5xl">Treatments our patients <span className="font-serif-x italic text-[var(--teal-d)]">travel for</span></h2>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-5">
          <p className="text-base leading-relaxed text-slate-600 md:text-lg">Choose a speciality to learn what's involved and send your reports for an opinion from Indian specialists.</p>
        </Reveal>
      </div>
      <div className="mt-16 border-t border-[var(--line)]">
        {TREATMENTS.map((t, i) => (
          <Reveal key={t.id} delay={i * 0.03}>
            <Link to={`/treatments/${t.id}`} data-testid={`speciality-row-${t.id}`}
              className="spec-row group relative grid grid-cols-[auto_1fr_auto] items-center gap-5 overflow-hidden border-b border-[var(--line)] py-6 sm:grid-cols-[80px_1.2fr_1fr_auto] sm:gap-8 sm:py-8">
              <span className="font-mono-x relative z-10 text-sm text-slate-500 transition-colors duration-500 group-hover:text-teal-200">{String(i + 1).padStart(2, "0")}</span>
              <span className="relative z-10 flex items-center gap-4">
                <t.icon className="hidden h-7 w-7 text-[var(--teal-d)] transition-colors duration-500 group-hover:text-teal-200 sm:block" />
                <span className="font-display text-2xl text-[var(--navy)] transition-colors duration-500 group-hover:text-white sm:text-4xl">{t.name}</span>
              </span>
              <span className="relative z-10 hidden text-sm text-slate-600 transition-colors duration-500 group-hover:text-slate-200 sm:block">{t.short}</span>
              <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-[var(--navy)] transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
