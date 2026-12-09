import { Reveal, Eyebrow } from "../site/Motion";
import { STEPS } from "../../data/content";

export const Steps = ({ dark = true }) => (
  <section className={`px-6 py-24 sm:py-32 ${dark ? "bg-[var(--navy)] text-white" : ""}`} data-testid="steps-section">
    <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <Reveal>
            <Eyebrow light={dark}>How it works</Eyebrow>
            <h2 className={`font-display mt-4 text-4xl leading-[1] sm:text-5xl ${dark ? "text-white" : "text-[var(--navy)]"}`}>Six calm steps to <span className={`font-serif-x italic ${dark ? "text-teal-300" : "text-[var(--teal-d)]"}`}>treatment in India</span></h2>
            <p className={`mt-6 text-base leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>A dedicated coordinator keeps you and your family informed at every stage.</p>
          </Reveal>
        </div>
      </div>
      <ol className="lg:col-span-8">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={0.05}>
            <li className={`group grid grid-cols-[72px_1fr] gap-6 border-t py-8 sm:grid-cols-[120px_1fr] ${dark ? "border-white/15" : "border-[var(--line)]"}`} data-testid={`step-${s.n}`}>
              <span className={`font-display text-5xl transition-colors duration-500 sm:text-7xl ${dark ? "text-white/25 group-hover:text-teal-300" : "text-slate-300 group-hover:text-[var(--teal)]"}`}>{s.n}</span>
              <div>
                <h3 className={`font-display text-2xl sm:text-3xl ${dark ? "text-white" : "text-[var(--navy)]"}`}>{s.title}</h3>
                <p className={`mt-3 max-w-xl text-base leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>{s.text}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);
