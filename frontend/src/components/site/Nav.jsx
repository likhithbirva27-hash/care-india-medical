import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BrandLogo } from "./Logo";
import { BTN_PRIMARY, LocationPill } from "./brand";

const LINKS = [
  { to: "/treatments", label: "Treatments" },
  { to: "/hospitals", label: "Hospitals" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/contact", label: "Contact" },
];

const Links = ({ prefix }) => (
  <div className="hidden items-center gap-1 lg:flex">
    {LINKS.map((l) => (
      <NavLink key={l.to} to={l.to} data-testid={`${prefix}-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
        className={({ isActive }) => `relative px-4 py-2 text-sm font-semibold transition-colors duration-300 after:absolute after:inset-x-4 after:-bottom-0.5 after:h-[2px] after:origin-left after:bg-[var(--teal)] after:transition-transform after:duration-300 hover:text-[var(--teal-strong)] hover:after:scale-x-100 ${isActive ? "text-[var(--teal-strong)] after:scale-x-100" : "text-[var(--navy)] after:scale-x-0"}`}>
        {l.label}
      </NavLink>
    ))}
  </div>
);

const Actions = ({ open, setOpen, prefix }) => (
  <div className="flex items-center gap-2">
    <Link to="/contact" data-testid={`${prefix}-cta-estimate`} className={`group hidden sm:inline-flex ${BTN_PRIMARY}`}>
      Get a free estimate <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
    </Link>
    <button data-testid={`${prefix}-mobile-toggle`} onClick={() => setOpen((o) => !o)} aria-label="Menu" className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--navy)] text-white lg:hidden">
      {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
    </button>
  </div>
);

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const on = () => setStuck(window.scrollY > 180);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <header className="relative z-40 border-b border-[var(--line)] bg-white" data-testid="site-header">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:py-7">
          <BrandLogo testId="nav-logo-link" />
          <Links prefix="nav" />
          <Actions open={open} setOpen={setOpen} prefix="nav" />
        </nav>
      </header>
      <div className={`fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-white/95 shadow-[var(--shadow-card)] backdrop-blur-xl transition-transform duration-500 ${stuck ? "translate-y-0" : "-translate-y-full"}`} data-testid="sticky-bar">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <LocationPill soft />
          <Links prefix="sticky" />
          <Actions open={open} setOpen={setOpen} prefix="sticky" />
        </nav>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            className="fixed inset-x-3 top-20 z-[55] rounded-2xl bg-[var(--navy)] p-6 shadow-[var(--shadow-raised)] lg:hidden" data-testid="nav-mobile-menu">
            {[...LINKS, { to: "/", label: "Home" }].map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} data-testid={`mobile-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
                className="font-display block border-b border-white/15 py-3 text-2xl text-white">
                {l.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} data-testid="mobile-cta-estimate" className="mt-5 flex items-center justify-center rounded-xl bg-white py-3.5 text-sm font-semibold text-[var(--navy)]">Get a free estimate</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
