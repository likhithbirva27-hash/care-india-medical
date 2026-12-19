import { TriangleAlert } from "lucide-react";
import { Seo } from "../components/site/Seo";
import { useT } from "../i18n";

export default function Legal({ kind }) {
  const t = useT();
  const doc = t.legal[kind];
  const seo = t.pages[kind];
  return (
    <>
      <Seo title={seo.seoTitle} description={seo.seoDesc} path={`/${kind}`} />
      <section className="border-b border-[var(--line)] bg-[var(--surface-alt)] px-6 pb-12 pt-14" data-testid={`${kind}-hero`}>
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-4xl text-[var(--navy)] sm:text-5xl">{doc.title}</h1>
          <p className="mt-3 text-sm text-[var(--ink-muted)]">{t.legal.updated}</p>
        </div>
      </section>
      <section className="px-6 py-14">
        <div className="mx-auto max-w-3xl">
          <p className="flex items-start gap-3 rounded-xl border border-[var(--flight-gold)] bg-[#fdf3df] px-5 py-4 text-sm font-semibold text-[var(--ink)]" data-testid="legal-draft-banner">
            <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--care-red)]" />{t.legal.draft}
          </p>
          {doc.sections.map((s) => (
            <div key={s.h} className="mt-10">
              <h2 className="font-display text-xl text-[var(--navy)]">{s.h}</h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
