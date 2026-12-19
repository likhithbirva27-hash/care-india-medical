import { useParams, Link, Navigate } from "react-router-dom";
import { Check, ArrowLeft } from "lucide-react";
import { Seo } from "../components/site/Seo";
import { PageHero } from "../components/site/PageHero";
import { Eyebrow } from "../components/site/Motion";
import { EnquirySection } from "../components/home/Blocks";
import { useT, usePath } from "../i18n";
import en from "../i18n/en";
import { IMG, TREATMENT_META } from "../config/media";

export default function TreatmentDetail() {
  const { id } = useParams();
  const t = useT();
  const P = usePath();
  const tr = t.treatments[id];
  if (!tr) return <Navigate to={P("/treatments")} replace />;
  const d = t.pages.detail;
  const imgKey = TREATMENT_META[id].img;
  return (
    <>
      <Seo title={d.seoTitle(tr.name)} description={d.seoDesc(tr.name, tr.short)} path={`/treatments/${id}`} />
      <PageHero testId="treatment-detail-hero" eyebrow={`${d.eyebrow} · ${tr.name}`} title={tr.name} accent={d.inIndia} intro={tr.short} />
      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link to={P("/treatments")} data-testid="treatment-back-link" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--teal-strong)]"><ArrowLeft className="h-4 w-4 rtl:-scale-x-100" /> {d.back}</Link>
            <p className="font-head mt-8 text-xl leading-relaxed text-[var(--navy)] sm:text-2xl" data-testid="treatment-about">{tr.about}</p>
            <div className="mt-12">
              <Eyebrow>{d.common}</Eyebrow>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2" data-testid="treatment-procedures">
                {tr.procedures.map((p) => (
                  <li key={p} className="flex items-center gap-3 rounded-xl border border-[var(--line)] bg-white px-5 py-4 text-[var(--ink)]"><span className="h-2 w-2 shrink-0 rotate-45 bg-[var(--flight-gold)]" />{p}</li>
                ))}
              </ul>
            </div>
            <div className="mt-12">
              <Eyebrow>{d.help}</Eyebrow>
              <ul className="mt-6 space-y-4">
                {d.helpItems.map((h) => <li key={h} className="flex gap-3 text-base text-[var(--ink)]"><Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--teal)]" />{h}</li>)}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[20px] shadow-[var(--shadow-raised)] lg:sticky lg:top-24">
              <img src={IMG[imgKey]} alt={t.alts[imgKey]} className="aspect-[4/5] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>
      <EnquirySection defaultTreatment={en.treatments[id].name} title={t.enquiry.askAbout} accent={tr.name} />
    </>
  );
}
