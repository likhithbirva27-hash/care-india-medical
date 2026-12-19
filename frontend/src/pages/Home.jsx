import { Seo } from "../components/site/Seo";
import { Hero, TrustStrip } from "../components/home/Hero";
import { Marquee } from "../components/site/Marquee";
import { Specialities, PartnersStrip, PatientStory } from "../components/home/Sections";
import { WhyBento, Steps, Faq, EnquirySection } from "../components/home/Blocks";
import { useT } from "../i18n";

export default function Home() {
  const t = useT();
  return (
    <>
      <Seo title={t.pages.home.seoTitle} description={t.pages.home.seoDesc} path="/" />
      <Hero />
      <TrustStrip />
      <Marquee />
      <Specialities />
      <WhyBento />
      <Steps />
      <PartnersStrip />
      <PatientStory />
      <Faq />
      <EnquirySection />
    </>
  );
}
