import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { Reveal, Eyebrow } from "../site/Motion";
import { HOSPITALS, IMAGES } from "../../data/content";

export const HospitalCard = ({ h, i }) => (
  <Reveal delay={(i % 3) * 0.08}>
    <div className="group h-full rounded-xl border border-[var(--line)] bg-white p-6 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-raised)]" data-testid={`hospital-card-${i}`}>
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono-x text-xs text-slate-500">{String(i + 1).padStart(2, "0")}</span>
        <span className="rounded-full bg-[var(--flight-gold)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--ink)]">Example</span>
      </div>
      <h3 className="font-display mt-8 text-2xl leading-tight text-[var(--navy)]">{h.name}</h3>
      <p className="mt-3 flex items-center gap-2 text-sm text-slate-600"><MapPin className="h-4 w-4 text-[var(--teal-d)]" />{h.city}</p>
      <p className="mt-1 text-sm text-slate-500">{h.focus}</p>
    </div>
  </Reveal>
);

export const HospitalsStrip = () => (
  <section className="px-6 py-24 sm:py-32" data-testid="home-hospitals">
    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
      <Reveal className="lg:col-span-5">
        <div className="relative h-full min-h-[340px] overflow-hidden rounded-[20px]">
          <img src={IMAGES.facade} alt="Modern hospital building" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] hover:scale-105" />
        </div>
      </Reveal>
      <div className="lg:col-span-7">
        <Reveal>
          <Eyebrow>Hospital network</Eyebrow>
          <h2 className="font-display mt-4 text-4xl leading-[1] text-[var(--navy)] sm:text-5xl">India's leading <span className="font-serif-x italic text-[var(--teal-d)]">medical cities</span></h2>
          <p className="mt-5 max-w-lg text-base text-slate-600">Delhi NCR, Mumbai, Chennai, Bengaluru and more. The hospitals below are examples of the institutions international patients often consider.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {HOSPITALS.slice(0, 4).map((h, i) => <HospitalCard key={h.name} h={h} i={i} />)}
        </div>
        <Link to="/hospitals" data-testid="home-hospitals-link" className="group mt-8 inline-flex items-center gap-2 font-semibold text-[var(--navy)]">
          See all hospitals <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  </section>
);
