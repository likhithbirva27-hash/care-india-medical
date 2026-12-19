import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Seo } from "../components/site/Seo";
import { PageHero } from "../components/site/PageHero";
import { EnquirySection } from "../components/home/Blocks";
import { useT, usePath } from "../i18n";
import { TREATMENT_IDS, TREATMENT_META } from "../config/media";

export default function Treatments() {
  const t = useT();
  const P = usePath();
  const pg = t.pages.treatments;
  return (
    <>
      <Seo title={pg.seoTitle} description={pg.seoDesc} path="/treatments" />
      <PageHero testId="treatments-hero" eyebrow={pg.eyebrow} title={pg.title} accent={pg.accent} intro={pg.intro} />
      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TREATMENT_IDS.map((id) => {
            const Icon = TREATMENT_META[id].icon;
            const tr = t.treatments[id];
            return (
              <Link key={id} to={P(`/treatments/${id}`)} data-testid={`treatment-card-${id}`}
                className="group flex h-full min-h-[280px] flex-col justify-between rounded-xl border border-[var(--line)] bg-white p-7 shadow-[var(--shadow-card)] transition-colors duration-500 hover:border-[var(--navy)] hover:bg-[var(--navy)]">
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-xl bg-[var(--teal-soft)] text-[var(--teal-strong)] transition-colors duration-500 group-hover:bg-[var(--teal-strong)] group-hover:text-white"><Icon className="h-7 w-7" /></span>
                  <ArrowUpRight className="h-6 w-6 text-[var(--ink-muted)] transition-colors duration-500 group-hover:text-white rtl:-scale-x-100" />
                </div>
                <div className="mt-8">
                  <h2 className="font-display text-xl text-[var(--navy)] transition-colors duration-500 group-hover:text-white">{tr.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)] transition-colors duration-500 group-hover:text-slate-100">{tr.short}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
