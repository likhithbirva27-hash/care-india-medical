import { Seo } from "../components/site/Seo";
import { PageHero } from "../components/site/PageHero";
import { Steps, Travel, Faq, EnquirySection } from "../components/home/Blocks";
import { useT } from "../i18n";

export default function HowItWorks() {
  const t = useT();
  const pg = t.pages.how;
  return (
    <>
      <Seo title={pg.seoTitle} description={pg.seoDesc} path="/how-it-works" />
      <PageHero testId="how-hero" eyebrow={pg.eyebrow} title={pg.title} accent={pg.accent} intro={pg.intro} />
      <Steps dark={false} />
      <Travel />
      <Faq />
      <EnquirySection />
    </>
  );
}
