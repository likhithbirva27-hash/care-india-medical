import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { ArrowRight, Plane, ShieldCheck } from "lucide-react";
import { MaskedLines } from "../site/Motion";
import { WaIcon } from "../site/WhatsAppFab";
import { BTN_PRIMARY, BTN_SECONDARY, LocationPill, TaglineRule } from "../site/brand";
import { IMAGES, waLink } from "../../data/content";
import { trackEvent } from "../../lib/api";

const BADGE = "WE SERVE WITH INTEGRITY • MEDICAL TREATMENT IN INDIA • ";

const RotatingBadge = () => (
  <div className="absolute -left-6 bottom-10 z-20 h-28 w-28 sm:-left-12 sm:h-36 sm:w-36" aria-hidden>
    <svg viewBox="0 0 200 200" className="spin-slow h-full w-full">
      <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
      <circle cx="100" cy="100" r="98" fill="#077a78" />
      <text fontSize="13" fill="#fff" letterSpacing="2.2" fontFamily="Poppins" fontWeight="600"><textPath href="#circ" textLength="486" lengthAdjust="spacingAndGlyphs">{BADGE}</textPath></text>
    </svg>
    <span className="absolute inset-0 m-auto grid h-10 w-10 place-items-center rounded-md bg-white text-2xl font-bold text-[var(--care-red)] sm:h-12 sm:w-12">+</span>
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
        initial={{ clipPath: "inset(100% 0 0 0 round 20px)" }}
        animate={{ clipPath: "inset(0% 0 0 0 round 20px)" }}
        transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[5/4] overflow-hidden rounded-[20px] bg-[var(--surface-alt)] shadow-[var(--shadow-raised)] lg:aspect-[1/1]">
        <motion.img style={{ y: imgY, scale: 1.2 }} src={IMAGES.hero} alt="Doctor talking with a mother and her son" className="h-full w-full object-cover object-center lg:object-[70%_center]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#03315c]/40 via-transparent to-transparent" />
      </motion.div>
      <motion.div style={{ transform: "translateZ(60px)" }} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute -right-2 top-12 z-20 flex items-center gap-3 rounded-xl border border-[var(--line)] bg-white px-4 py-3 shadow-[var(--shadow-raised)] sm:-right-8">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--teal-soft)]"><Plane className="h-5 w-5 text-[var(--teal-strong)]" /></span>
        <span className="text-sm leading-tight text-[var(--ink)]"><b className="block text-[var(--navy)]">Medical visa</b>guidance included</span>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute -bottom-6 right-4 z-20 flex items-center gap-3 rounded-xl border border-[var(--line)] bg-white px-4 py-3 shadow-[var(--shadow-raised)]">
        <ShieldCheck className="h-6 w-6 text-[var(--teal-strong)]" />
        <span className="text-sm font-medium text-[var(--ink)]">Accredited hospitals across India</span>
      </motion.div>
      <RotatingBadge />
    </div>
  );
};

export const Hero = () => (
  <section className="relative overflow-hidden bg-[var(--surface)] px-6 pb-24 pt-12 sm:pt-16" data-testid="home-hero">
    <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] rounded-bl-[20px] bg-[var(--surface-alt)] lg:block" />
    <svg aria-hidden viewBox="0 0 800 400" className="pointer-events-none absolute -right-10 top-2 hidden w-[52%] text-[var(--flight-gold)] lg:block">
      <motion.path d="M10 120 C 220 60, 480 10, 790 40" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, delay: 0.6, ease: "easeInOut" }} />
    </svg>
    <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <TaglineRule />
        </motion.div>
        <MaskedLines
          testId="hero-heading"
          className="font-display mt-6 text-[2.1rem] leading-[1.08] text-[var(--navy)] sm:text-6xl lg:text-[3.6rem]"
          lines={["World-class", "treatment", "in India, cared", <span key="l3">for like <span className="text-[var(--teal)]">family.</span></span>]}
        />
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
          We guide patients from Bangladesh, Nepal, Myanmar, Africa, the Gulf, Canada, Australia and the USA to trusted Indian hospitals. Reports, opinions, visa, travel and recovery, handled with integrity.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.8 }} className="mt-9 flex flex-wrap gap-3">
          <Link to="/contact" data-testid="hero-enquiry-button" className={`group ${BTN_PRIMARY}`}>
            Get a free estimate <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <a href={waLink()} target="_blank" rel="noreferrer" data-testid="hero-whatsapp-button" onClick={() => trackEvent("whatsapp_click", { location: "hero" })} className={BTN_SECONDARY}>
            <WaIcon className="h-5 w-5" /> Chat on WhatsApp
          </a>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.8 }} className="mt-10">
          <LocationPill testId="hero-location-pill" />
        </motion.div>
      </div>
      <div className="lg:col-span-5"><HeroVisual /></div>
    </div>
  </section>
);
