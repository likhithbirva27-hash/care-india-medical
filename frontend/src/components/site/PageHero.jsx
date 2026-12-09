import { MaskedLines, Eyebrow } from "./Motion";
import { motion } from "framer-motion";
import { LocationPill } from "./brand";

export const PageHero = ({ eyebrow, lines, intro, testId }) => (
  <section className="relative overflow-hidden border-b border-[var(--line)] bg-[var(--surface-alt)] px-6 pb-16 pt-14 sm:pb-24 sm:pt-20" data-testid={testId}>
    <svg aria-hidden viewBox="0 0 600 300" className="pointer-events-none absolute -right-20 top-6 hidden w-[560px] text-[var(--flight-gold)] md:block">
      <path d="M20 260 C 180 260, 300 60, 560 40" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
    </svg>
    <div className="relative mx-auto max-w-7xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <MaskedLines lines={lines} className="font-display mt-5 text-4xl leading-[1.05] text-[var(--navy)] sm:text-5xl lg:text-[3.5rem]" />
      {intro && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.8 }} className="mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
          {intro}
        </motion.p>
      )}
      <LocationPill soft className="mt-8" />
    </div>
  </section>
);
