import { Seo } from "../components/site/Seo";
import { PageHero } from "../components/site/PageHero";
import { HospitalCard } from "../components/home/Hospitals";
import { Reveal } from "../components/site/Motion";
import { EnquirySection } from "../components/home/EnquirySection";
import { HOSPITALS, IMAGES } from "../data/content";

export default function Hospitals() {
  return (
    <>
      <Seo title="Hospitals in India for International Patients | HealthCoCare"
        description="Explore leading hospitals in Delhi NCR, Mumbai, Chennai and Bengaluru. HealthCoCare helps you compare options and plan treatment in India." />
      <PageHero testId="hospitals-hero" eyebrow="Hospitals" lines={["Trusted hospitals,", <span key="b"><span className="font-serif-x italic text-teal-300">chosen</span> around you.</span>]}
        intro="We suggest hospitals based on your condition, budget and preferred city, and help you compare opinions before you travel." />
      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900" data-testid="hospitals-example-note">
              The hospitals listed are well-known Indian institutions shown as examples. Replace them with your confirmed partner hospitals.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HOSPITALS.map((h, i) => <HospitalCard key={h.name} h={h} i={i} />)}
          </div>
          <div className="mt-16 grid gap-4 md:grid-cols-2">
            {[IMAGES.atrium, IMAGES.consult].map((src, i) => (
              <Reveal key={src} delay={i * 0.1}>
                <div className="overflow-hidden rounded-[28px]"><img src={src} alt={i ? "Doctor consultation with patient" : "Bright hospital atrium"} className="aspect-[16/10] w-full object-cover transition-transform duration-[1.6s] hover:scale-105" /></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
