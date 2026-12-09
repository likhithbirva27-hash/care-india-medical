import { FileText, Users, Plane, Hotel } from "lucide-react";
import { Seo } from "../components/site/Seo";
import { PageHero } from "../components/site/PageHero";
import { Steps } from "../components/home/Steps";
import { Faq } from "../components/home/Faq";
import { Reveal, Eyebrow } from "../components/site/Motion";
import { EnquirySection } from "../components/home/EnquirySection";

const TRAVEL = [
  { icon: FileText, title: "Medical visa", text: "We help you get the hospital's invitation letter and explain the documents needed for India's medical visa." },
  { icon: Users, title: "Attendants", text: "Plan who travels with the patient and the documents they need." },
  { icon: Plane, title: "Flights & arrival", text: "Guidance on flight timing and airport pickup arrangements." },
  { icon: Hotel, title: "Stay near hospital", text: "Help finding accommodation close to your hospital for the recovery period." },
];

export default function HowItWorks() {
  return (
    <>
      <Seo title="How Medical Treatment in India Works | Visa & Travel | HealthCoCare"
        description="From sharing reports to medical visa, travel, treatment and follow-up — see how HealthCoCare guides international patients step by step." />
      <PageHero testId="how-hero" eyebrow="How it works · Visa & travel" lines={["From first report", <span key="b">to the <span className="font-serif-x italic text-teal-300">flight home.</span></span>]}
        intro="A clear path for patients and families travelling to India for treatment." />
      <Steps dark={false} />
      <section className="bg-white px-6 py-24 sm:py-32" data-testid="travel-section">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <Eyebrow>Visa & travel</Eyebrow>
            <h2 className="font-display mt-4 max-w-2xl text-4xl leading-[1] text-[var(--navy)] sm:text-5xl">The practical details, <span className="font-serif-x italic text-[var(--teal-d)]">handled together</span></h2>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRAVEL.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.06}>
                <div className="h-full rounded-[24px] border border-[var(--line)] bg-[var(--ivory)] p-7" data-testid={`travel-card-${i}`}>
                  <t.icon className="h-8 w-8 text-[var(--teal-d)]" />
                  <h3 className="font-display mt-8 text-2xl text-[var(--navy)]">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Faq />
      <EnquirySection />
    </>
  );
}
