import { useParams, Link, Navigate } from "react-router-dom";
import { Check, ArrowLeft } from "lucide-react";
import { Seo } from "../components/site/Seo";
import { PageHero } from "../components/site/PageHero";
import { Reveal, Eyebrow } from "../components/site/Motion";
import { EnquirySection } from "../components/home/EnquirySection";
import { TREATMENTS } from "../data/content";

const HELP = ["Share your reports with suitable specialists", "Compare opinions and estimates from hospitals", "Medical visa invitation and travel guidance", "Coordination during your stay and follow-up at home"];

export default function TreatmentDetail() {
  const { id } = useParams();
  const t = TREATMENTS.find((x) => x.id === id);
  if (!t) return <Navigate to="/treatments" replace />;
  return (
    <>
      <Seo title={`${t.name} in India | HealthCoCare`} description={`${t.short} Plan ${t.name.toLowerCase()} in India with HealthCoCare's international patient team.`} />
      <PageHero testId="treatment-detail-hero" eyebrow={`Treatment · ${t.name}`} lines={[t.name, <span key="b" className="font-serif-x italic text-teal-300">in India.</span>]} intro={t.short} />
      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link to="/treatments" data-testid="treatment-back-link" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--teal-d)]"><ArrowLeft className="h-4 w-4" /> All treatments</Link>
            <Reveal className="mt-8">
              <p className="font-display text-2xl leading-snug text-[var(--navy)] sm:text-3xl" data-testid="treatment-about">{t.about}</p>
            </Reveal>
            <Reveal className="mt-14">
              <Eyebrow>Common procedures</Eyebrow>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2" data-testid="treatment-procedures">
                {t.procedures.map((p) => (
                  <li key={p} className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-white px-5 py-4 text-slate-800"><span className="h-2 w-2 rotate-45 bg-[var(--red)]" />{p}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="mt-14">
              <Eyebrow>How HealthCoCare helps</Eyebrow>
              <ul className="mt-6 space-y-4">
                {HELP.map((h) => <li key={h} className="flex gap-3 text-base text-slate-700"><Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--teal)]" />{h}</li>)}
              </ul>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-5">
            <div className="sticky top-32 overflow-hidden rounded-t-full rounded-b-[28px]">
              <img src={t.image} alt={`${t.name} in an Indian hospital`} className="aspect-[4/5] w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>
      <EnquirySection defaultTreatment={t.name} title={<>Ask about <span className="font-serif-x italic text-teal-100">{t.name.toLowerCase()}</span></>} />
    </>
  );
}
