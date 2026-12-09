import { MaskedLines, Eyebrow } from "./Motion";
import { motion } from "framer-motion";

export const PageHero = ({ eyebrow, lines, intro, testId }) => (
  <section className="relative overflow-hidden bg-[var(--navy)] px-6 pb-20 pt-36 text-white sm:pb-28 sm:pt-44" data-testid={testId}>
    <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border border-white/10" />
    <div className="pointer-events-none absolute -right-20 -top-20 h-[360px] w-[360px] rounded-full border border-teal-400/20" />
    <div className="relative mx-auto max-w-7xl">
      <Eyebrow light>{eyebrow}</Eyebrow>
      <MaskedLines lines={lines} className="font-display mt-6 text-5xl leading-[0.95] sm:text-6xl lg:text-7xl" />
      {intro && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.8 }} className="mt-8 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
          {intro}
        </motion.p>
      )}
    </div>
  </section>
);
