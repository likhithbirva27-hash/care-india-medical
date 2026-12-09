import { Link } from "react-router-dom";
import { LogoFull } from "./Logo";
import { TREATMENTS, waLink, WHATSAPP_DISPLAY } from "../../data/content";

export const Footer = () => (
  <footer className="relative overflow-hidden bg-[var(--navy)] text-white" data-testid="site-footer">
    <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-10 pt-20 md:grid-cols-12">
      <div className="md:col-span-5">
        <div className="w-56 rounded-2xl bg-white p-3"><LogoFull className="w-full" /></div>
        <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-300">
          HealthCoCare helps international patients plan medical treatment in India — from the first report to the flight home.
        </p>
      </div>
      <div className="md:col-span-3">
        <p className="font-mono-x text-xs uppercase tracking-[0.25em] text-teal-300">Treatments</p>
        <ul className="mt-4 space-y-2 text-sm text-slate-300">
          {TREATMENTS.slice(0, 6).map((t) => (
            <li key={t.id}><Link className="transition-colors hover:text-white" to={`/treatments/${t.id}`} data-testid={`footer-treatment-${t.id}`}>{t.name}</Link></li>
          ))}
        </ul>
      </div>
      <div className="md:col-span-4">
        <p className="font-mono-x text-xs uppercase tracking-[0.25em] text-teal-300">Talk to us</p>
        <ul className="mt-4 space-y-2 text-sm text-slate-300">
          <li><a href={waLink()} target="_blank" rel="noreferrer" className="hover:text-white" data-testid="footer-whatsapp">WhatsApp: {WHATSAPP_DISPLAY}</a></li>
          <li>Email: [Add your email]</li>
          <li><Link to="/contact" className="hover:text-white" data-testid="footer-enquiry">Send an enquiry</Link></li>
          <li><Link to="/admin" className="hover:text-white" data-testid="footer-admin">Team login</Link></li>
        </ul>
      </div>
    </div>
    <p aria-hidden className="font-display pointer-events-none select-none whitespace-nowrap px-4 text-center text-[19vw] leading-[0.8] text-white/[0.06]">HealthCoCare</p>
    <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-white/10 px-6 py-6 text-xs text-slate-400 sm:flex-row sm:justify-between">
      <span>© {new Date().getFullYear()} HealthCoCare. We Serve With Integrity.</span>
      <span>Information on this site is general and not medical advice.</span>
    </div>
  </footer>
);
