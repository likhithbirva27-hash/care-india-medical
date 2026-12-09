import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { LogoWordmark } from "./Logo";

const LINKS = [
  { to: "/treatments", label: "Treatments" },
  { to: "/hospitals", label: "Hospitals" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/contact", label: "Contact" },
];

export const Nav = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/60 bg-white/[0.97] py-2 pl-5 pr-2 shadow-[0_10px_40px_-15px_rgba(13,36,71,0.35)] backdrop-blur-xl">
        <LogoWordmark />
        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
              className={({ isActive }) => `rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${isActive ? "bg-[var(--navy)] text-white" : "text-[var(--navy)] hover:bg-[var(--teal-50)]"}`}>
              {l.label}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Link to="/contact" data-testid="nav-cta-enquiry" className="group hidden items-center gap-2 rounded-full bg-[var(--teal)] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[var(--navy)] sm:inline-flex">
            Free enquiry <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
          </Link>
          <button data-testid="nav-mobile-toggle" onClick={() => setOpen((o) => !o)} aria-label="Menu" className="grid h-10 w-10 place-items-center rounded-full bg-[var(--navy)] text-white lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-2 max-w-7xl rounded-3xl bg-[var(--navy)] p-6 lg:hidden" data-testid="nav-mobile-menu">
            {[...LINKS, { to: "/", label: "Home" }].map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} data-testid={`mobile-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
                className="font-display block border-b border-white/10 py-3 text-2xl text-white">
                {l.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
