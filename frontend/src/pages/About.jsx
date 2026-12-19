import { UserRound, ShieldCheck, Lock, Receipt } from "lucide-react";
import { Seo } from "../components/site/Seo";
import { PageHero } from "../components/site/PageHero";
import { SectionHead } from "../components/site/Motion";
import { EnquirySection } from "../components/home/Blocks";
import { useT } from "../i18n";
import { SITE } from "../config/site";
import { IMG } from "../config/media";

const HOW_ICONS = [ShieldCheck, Lock, Receipt];

const TeamCard = ({ m, i, t }) => (
  <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-white shadow-[var(--shadow-card)]" data-testid={`team-card-${i}`}>
    {m.photo ? <img src={m.photo} alt={m.name} className="aspect-[4/3] w-full object-cover" />
      : <div className="grid aspect-[4/3] w-full place-items-center bg-[var(--surface-alt)] text-[var(--ink-muted)]" data-testid={`team-photo-slot-${i}`}>
          <span className="flex flex-col items-center gap-2 text-sm font-semibold"><UserRound className="h-10 w-10" />{t.about.photo}</span>
        </div>}
    <div className="p-6">
      <h3 className="font-display text-xl text-[var(--navy)]"><bdi>{m.name}</bdi></h3>
      <p className="mt-1 text-sm font-semibold text-[var(--teal-strong)]">{m.role[t.lang]}</p>
      <p className="mt-3 text-sm text-[var(--ink-muted)]"><b className="text-[var(--ink)]">{t.about.languages}:</b> {m.languages[t.lang]}</p>
    </div>
  </div>
);

export default function About() {
  const t = useT();
  const pg = t.pages.about;
  const a = t.about;
  return (
    <>
      <Seo title={pg.seoTitle} description={pg.seoDesc} path="/about" />
      <PageHero testId="about-hero" eyebrow={pg.eyebrow} title={pg.title} accent={pg.accent} intro={pg.intro} />
      <section className="px-6 py-20 sm:py-24" data-testid="about-story">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead eyebrow={a.storyEyebrow} title={a.storyTitle} />
            {a.story.map((p, i) => <p key={i} className="mt-6 text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">{p}</p>)}
          </div>
          <div className="lg:col-span-6"><div className="overflow-hidden rounded-[20px]"><img src={IMG.arrival} alt={t.alts.arrival} className="aspect-[4/3] w-full object-cover object-bottom" loading="lazy" /></div></div>
        </div>
      </section>
      <section className="bg-[var(--surface-alt)] px-6 py-20 sm:py-24" data-testid="about-team">
        <div className="mx-auto max-w-7xl">
          <SectionHead eyebrow={a.teamEyebrow} title={a.teamTitle} accent={a.teamAccent} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SITE.team.map((m, i) => <TeamCard key={i} m={m} i={i} t={t} />)}
          </div>
        </div>
      </section>
      <section className="px-6 py-20 sm:py-24" data-testid="about-how">
        <div className="mx-auto max-w-7xl">
          <SectionHead eyebrow={a.howEyebrow} title={a.howTitle} accent={a.howAccent} />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {a.how.map((x, i) => {
              const Icon = HOW_ICONS[i];
              return (
                <div key={i} className="rounded-xl border border-[var(--line)] bg-white p-7 shadow-[var(--shadow-card)]" data-testid={`about-how-${i}`}>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--teal-soft)] text-[var(--teal-strong)]"><Icon className="h-6 w-6" /></span>
                  <h3 className="font-display mt-6 text-xl text-[var(--navy)]">{x.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{x.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
