import { Seo } from "../components/site/Seo";
import { Hero } from "../components/home/Hero";
import { Marquee } from "../components/site/Marquee";
import { Specialities } from "../components/home/Specialities";
import { WhyBento } from "../components/home/WhyBento";
import { Steps } from "../components/home/Steps";
import { HospitalsStrip } from "../components/home/Hospitals";
import { Faq } from "../components/home/Faq";
import { EnquirySection } from "../components/home/EnquirySection";

export default function Home() {
  return (
    <>
      <Seo title="Medical Treatment in India for International Patients | HealthCoCare"
        description="HealthCoCare helps patients from Bangladesh, Nepal, Myanmar, Africa, the Gulf, Canada, Australia and the USA plan treatment at trusted hospitals in India." />
      <Hero />
      <Marquee />
      <Specialities />
      <WhyBento />
      <Steps />
      <HospitalsStrip />
      <Faq />
      <EnquirySection />
    </>
  );
}
