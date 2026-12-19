import { Link } from "react-router-dom";
import { ArrowRight, Plane, ShieldCheck, BadgeCheck, Building2, Clock3, Languages } from "lucide-react";
import { WaAnchor, WaIcon } from "../site/WhatsAppFab";
import { BTN_PRIMARY, BTN_SECONDARY, LocationPill, TaglineRule } from "../site/brand";
import { useT, usePath } from "../../i18n";
import { IMG } from "../../config/media";

const RotatingBadge = ({ text }) => (
  <div className="absolute -start-5 bottom-10 z-20 h-28 w-28 sm:-start-10 sm:h-32 sm:w-32" aria-hidden>
    <svg viewBox="0 0 200 200" className="spin-slow h-full w-full">
      <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
      <circle cx="100" cy="100" r="98" fill="#077a78" />
      {text && <text fontSize="14" fill="#fff" fontWeight="600"><textPath href="#circ" textLength="486" lengthAdjust="spacingAndGlyphs">{text}</textPath></text>}
    </svg>
    <span className="absolute inset-0 m-auto grid h-10 w-10 place-items-center rounded-md bg-white text-2xl font-bold text-[var(--care-red)] sm:h-12 sm:w-12">+</span>
  </div>
);

const HeroVisual = () => {
  const t = useT();
  return (
    <div className="fade-in relative mx-auto w-full max-w-xl lg:max-w-none" style={{ animationDelay: "0.15s" }}>
      <div className="relative aspect-[5/4] overflow-hidden rounded-[20px] bg-[var(--surface-alt)] shadow-[var(--shadow-raised)] lg:aspect-[1/1]">
        <img src={IMG.hero} alt={t.alts.hero} className="h-full w-full object-cover object-[45%_center]" fetchpriority="high" />
      </div>
      <div className="absolute -end-2 top-8 z-20 flex items-center gap-3 rounded-xl border border-[var(--line)] bg-white px-4 py-3 shadow-[var(--shadow-raised)] sm:-end-6">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--teal-soft)]"><Plane className="h-5 w-5 text-[var(--teal-strong)] rtl:-scale-x-100" /></span>
        <span className="text-sm leading-tight text-[var(--ink)]"><b className="block text-[var(--navy)]">{t.hero.chip1}</b>{t.hero.chip1b}</span>
      </div>
      <div className="absolute -bottom-6 end-4 z-20 flex items-center gap-3 rounded-xl border border-[var(--line)] bg-white px-4 py-3 shadow-[var(--shadow-raised)]">
        <ShieldCheck className="h-6 w-6 text-[var(--teal-strong)]" />
        <span className="text-sm font-medium text-[var(--ink)]">{t.hero.chip2}</span>
      </div>
      {/* Curved text only renders reliably in Latin script; the Arabic page shows the mark without text */}
      <RotatingBadge text={t.dir === "ltr" ? `${t.tagline} • ${t.pill} • ` : ""} />
    </div>
  );
};

export const Hero = () => {
  const t = useT();
  const P = usePath();
  return (
    <section className="relative overflow-hidden bg-white px-6 pb-20 pt-12 sm:pt-16" data-testid="home-hero">
      <div className="pointer-events-none absolute inset-y-0 end-0 hidden w-[42%] bg-[var(--surface-alt)] lg:block" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12">
        <div className="fade-in lg:col-span-7">
          <TaglineRule>{t.tagline}</TaglineRule>
          <h1 data-testid="hero-heading" className="font-display mt-6 text-[2.15rem] leading-[1.18] text-[var(--navy)] sm:text-5xl lg:text-[3.5rem]">
            {t.hero.title} <span className="text-[var(--teal)]">{t.hero.accent}</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">{t.hero.body}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to={P("/contact")} data-testid="hero-enquiry-button" className={`group ${BTN_PRIMARY}`}>
              {t.nav.cta} <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100" />
            </Link>
            <WaAnchor location="hero" testId="hero-whatsapp-button" className={BTN_SECONDARY}><WaIcon className="h-5 w-5" /> {t.wa.chat}</WaAnchor>
          </div>
          <LocationPill className="mt-10" testId="hero-location-pill">{t.pill}</LocationPill>
        </div>
        <div className="lg:col-span-5"><HeroVisual /></div>
      </div>
    </section>
  );
};

const TRUST_ICONS = [BadgeCheck, Building2, Clock3, Languages];

export const TrustStrip = () => {
  const t = useT();
  return (
    <section className="border-y border-[var(--line)] bg-[var(--surface-alt)] px-6 py-10" data-testid="trust-strip">
      <ul className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {t.trust.map((x, i) => {
          const Icon = TRUST_ICONS[i];
          return (
            <li key={i} className="flex items-start gap-4" data-testid={`trust-item-${i}`}>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-[var(--teal-strong)] shadow-[var(--shadow-card)]"><Icon className="h-6 w-6" /></span>
              <div>
                <p className="font-display text-xl text-[var(--navy)]"><bdi>{x.title}</bdi></p>
                <p className="mt-1 text-sm leading-snug text-[var(--ink-muted)]">{x.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
