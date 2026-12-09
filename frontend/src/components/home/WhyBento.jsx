import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Building2, HeartHandshake, Plane, Languages } from "lucide-react";
import { Reveal, Eyebrow } from "../site/Motion";
import { IMAGES, WHY } from "../../data/content";

const ICONS = [Building2, HeartHandshake, Plane, Languages];

const Tile = ({ i, className, wide = false }) => {
  const Icon = ICONS[i];
  const w = WHY[i];
  return (
    <Reveal delay={i * 0.08} className={className}>
      <div className={`group flex h-full justify-between rounded-xl border border-[var(--line)] bg-white p-7 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-raised)] ${wide ? "flex-col gap-8 md:flex-row-reverse md:items-center" : "flex-col"}`} data-testid={`why-tile-${i}`}>
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--teal-50)] text-[var(--teal-d)] transition-colors duration-500 group-hover:bg-[var(--teal)] group-hover:text-white"><Icon className="h-6 w-6" /></span>
        <div className={wide ? "" : "mt-10"}>
          <h3 className="font-display text-2xl text-[var(--navy)]">{w.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{w.text}</p>
        </div>
      </div>
    </Reveal>
  );
};

export const WhyBento = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  return (
    <section className="px-6 pb-24 sm:pb-32" data-testid="home-why">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <Eyebrow>Why HealthCoCare</Eyebrow>
          <h2 className="font-display mt-4 max-w-3xl text-4xl leading-[1] text-[var(--navy)] sm:text-5xl">One team beside you, <span className="font-serif-x italic text-[var(--teal-d)]">from report to recovery</span></h2>
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-4 md:grid-rows-[220px_220px_auto]">
          <Reveal className="md:col-span-2 md:row-span-2">
            <div ref={ref} className="relative h-full min-h-[360px] overflow-hidden rounded-[20px] bg-[var(--navy)]" data-testid="why-image-tile">
              <motion.img style={{ y, scale: 1.25 }} src={IMAGES.care} alt="Doctor caring for a patient in hospital" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deep)] via-[var(--navy-deep)]/30 to-transparent" />
              <div className="absolute bottom-0 p-8">
                <p className="font-display text-3xl leading-tight text-white sm:text-4xl">"We Serve With Integrity."</p>
                <p className="mt-3 text-sm text-slate-200">The promise behind every patient we guide.</p>
              </div>
            </div>
          </Reveal>
          <Tile i={0} className="md:col-span-2" />
          <Tile i={1} />
          <Tile i={2} />
          <Tile i={3} wide className="md:col-span-4" />
        </div>
      </div>
    </section>
  );
};
