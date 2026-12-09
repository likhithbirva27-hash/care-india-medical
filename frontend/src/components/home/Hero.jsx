import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { ArrowRight, Plane, ShieldCheck } from "lucide-react";
import { MaskedLines, Eyebrow } from "../site/Motion";
import { WaIcon } from "../site/WhatsAppFab";
import { IMAGES, waLink } from "../../data/content";
import { trackEvent } from "../../lib/api";

const BADGE = "WE SERVE WITH INTEGRITY • MEDICAL TREATMENT IN INDIA • ";

const RotatingBadge = () => (
  <div className="absolute -left-6 bottom-10 z-20 h-28 w-28 sm:-left-12 sm:h-36 sm:w-36" aria-hidden>
    <svg viewBox="0 0 200 200" className="spin-slow h-full w-full">
      <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
      <circle cx="100" cy="100" r="98" fill="#1FA79A" />
      <text fontSize="13" fill="#fff" letterSpacing="2.2" fontFamily="IBM Plex Mono"><textPath href="#circ" textLength="486" lengthAdjust="spacingAndGlyphs">{BADGE}</textPath></text>
    </svg>
    <span className="absolute inset-0 m-auto grid h-10 w-10 place-items-center rounded-md bg-[var(--red)] text-2xl font-bold text-white sm:h-12 sm:w-12">+</span>
  </div>
);

const HeroVisual = () => {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }} className="relative mx-auto w-full max-w-md [perspective:1200px] lg:max-w-none">
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        initial={{ clipPath: "inset(100% 0 0 0 round 999px 999px 32px 32px)" }}
        animate={{ clipPath: "inset(0% 0 0 0 round 999px 999px 32px 32px)" }}
        transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[32px] bg-[var(--navy-2)]">
        <motion.img style={{ y: imgY, scale: 1.2 }} src={IMAGES.hero} alt="Surgical team at work in an operating theatre" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/70 via-transparent to-transparent" />
      </motion.div>
      <motion.div style={{ transform: "translateZ(60px)" }} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3, duration: 0.8 }}
        className="glass absolute -right-2 top-16 z-20 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-right-8">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--teal)]"><Plane className="h-5 w-5 text-white" /></span>
        <span className="text-sm leading-tight text-white"><b className="block">Medical visa</b>guidance included</span>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.8 }}
        className="glass absolute -bottom-6 right-4 z-20 flex items-center gap-3 rounded-2xl px-4 py-3">
        <ShieldCheck className="h-6 w-6 text-teal-300" />
        <span className="text-sm text-white">Accredited hospitals across India</span>
      </motion.div>
      <RotatingBadge />
    </div>
  );
};

export const Hero = () => (
  <section className="relative overflow-hidden bg-[var(--navy)] px-6 pb-24 pt-32 text-white sm:pt-40" data-testid="home-hero">
    <div className="pointer-events-none absolute inset-0 hero-grid opacity-40" />
    <div className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-[var(--teal)]/20 blur-[120px]" />
    <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <Eyebrow light>HealthCoCare · Medical treatment in India</Eyebrow>
        </motion.div>
        <MaskedLines
          testId="hero-heading"
          className="font-display mt-6 text-[2.9rem] leading-[0.92] sm:text-7xl lg:text-[5.6rem]"
          lines={["World-class", "treatment in India,", <span key="l3"><span className="font-serif-x italic text-teal-300">cared for</span> like family.</span>]}
        />
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
          We guide patients from Bangladesh, Nepal, Myanmar, Africa, the Gulf, Canada, Australia and the USA to trusted Indian hospitals — reports, opinions, visa, travel and recovery, handled with integrity.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.8 }} className="mt-10 flex flex-wrap gap-3">
          <Link to="/contact" data-testid="hero-enquiry-button" className="group inline-flex items-center gap-3 rounded-full bg-[var(--teal)] px-7 py-4 font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-[var(--navy)]">
            Get a free treatment plan <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <a href={waLink()} target="_blank" rel="noreferrer" data-testid="hero-whatsapp-button" onClick={() => trackEvent("whatsapp_click", { location: "hero" })}
            className="inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 font-semibold text-white transition-colors duration-300 hover:border-[#25D366] hover:bg-[#25D366]">
            <WaIcon className="h-5 w-5" /> WhatsApp us
          </a>
        </motion.div>
      </div>
      <div className="lg:col-span-5"><HeroVisual /></div>
    </div>
  </section>
);
