import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Seo } from "../components/site/Seo";
import { PageHero } from "../components/site/PageHero";
import { Reveal } from "../components/site/Motion";
import { EnquirySection } from "../components/home/EnquirySection";
import { TREATMENTS } from "../data/content";

export default function Treatments() {
  return (
    <>
      <Seo title="Treatments in India for International Patients | HealthCoCare"
        description="Cardiac care, joint replacement, cancer treatment, IVF, organ transplant, neurosurgery, cosmetic and dental care in India — explore options with HealthCoCare." />
      <PageHero testId="treatments-hero" eyebrow="Treatments" lines={["Care for every", <span key="b"><span className="text-[var(--teal)]">chapter</span> of health.</span>]}
        intro="Explore the specialities international patients most often travel to India for. Each page explains common procedures and how we help." />
      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TREATMENTS.map((t, i) => (
            <Reveal key={t.id} delay={(i % 4) * 0.06}>
              <Link to={`/treatments/${t.id}`} data-testid={`treatment-card-${t.id}`}
                className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-xl border border-[var(--line)] bg-white p-7 shadow-[var(--shadow-card)] transition-colors duration-500 hover:border-[var(--navy)] hover:bg-[var(--navy)]">
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[var(--teal-50)] text-[var(--teal-d)] transition-colors duration-500 group-hover:bg-[var(--teal)] group-hover:text-white"><t.icon className="h-7 w-7" /></span>
                  <ArrowUpRight className="h-6 w-6 text-slate-400 transition-all duration-500 group-hover:rotate-45 group-hover:text-white" />
                </div>
                <div>
                  <h2 className="font-display text-2xl text-[var(--navy)] transition-colors duration-500 group-hover:text-white">{t.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 transition-colors duration-500 group-hover:text-slate-300">{t.short}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
