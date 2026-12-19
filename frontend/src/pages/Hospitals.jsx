import { Seo } from "../components/site/Seo";
import { PageHero } from "../components/site/PageHero";
import { PartnerCard, PartnerNote } from "../components/home/Sections";
import { EnquirySection } from "../components/home/Blocks";
import { useT } from "../i18n";
import { SITE } from "../config/site";
import { IMG } from "../config/media";

export default function Hospitals() {
  const t = useT();
  const pg = t.pages.hospitals;
  return (
    <>
      <Seo title={pg.seoTitle} description={pg.seoDesc} path="/hospitals" />
      <PageHero testId="hospitals-hero" eyebrow={pg.eyebrow} title={pg.title} accent={pg.accent} intro={pg.intro} />
      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <PartnerNote text={t.partners.note} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SITE.partners.map((p, i) => <PartnerCard key={i} p={p} i={i} labels={t.partners} />)}
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {["atrium", "conversation"].map((k) => (
              <div key={k} className="overflow-hidden rounded-xl"><img src={IMG[k]} alt={t.alts[k]} className="aspect-[16/10] w-full object-cover" loading="lazy" /></div>
            ))}
          </div>
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
