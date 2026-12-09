import { Link } from "react-router-dom";
import { BrandLogo } from "./Logo";
import { TREATMENTS, waLink, WHATSAPP_DISPLAY } from "../../data/content";

export const Footer = () => (
  <footer className="relative overflow-hidden bg-[var(--navy-deep)] text-white" data-testid="site-footer">
    <div className="h-1.5 bg-[var(--teal)]" />
    <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-10 pt-20 md:grid-cols-12">
      <div className="md:col-span-5">
        <div className="inline-block rounded-xl bg-white p-7"><BrandLogo link={false} testId="footer-logo" /></div>
        <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-200">
          HealthCoCare helps international patients plan medical treatment in India — from the first report to the flight home.
        </p>
      </div>
      <div className="md:col-span-3">
        <p className="eyebrow text-[var(--teal-soft)]">Treatments</p>
        <ul className="mt-4 space-y-2 text-sm text-slate-200">
          {TREATMENTS.slice(0, 6).map((t) => (
            <li key={t.id}><Link className="transition-colors hover:text-white" to={`/treatments/${t.id}`} data-testid={`footer-treatment-${t.id}`}>{t.name}</Link></li>
          ))}
        </ul>
      </div>
      <div className="md:col-span-4">
        <p className="eyebrow text-[var(--teal-soft)]">Talk to us</p>
        <ul className="mt-4 space-y-2 text-sm text-slate-200">
          <li><a href={waLink()} target="_blank" rel="noreferrer" className="hover:text-white" data-testid="footer-whatsapp">WhatsApp: {WHATSAPP_DISPLAY}</a></li>
          <li>Email: [Add your email]</li>
          <li><Link to="/contact" className="hover:text-white" data-testid="footer-enquiry">Send an enquiry</Link></li>
          <li><Link to="/admin" className="hover:text-white" data-testid="footer-admin">Team login</Link></li>
        </ul>
      </div>
    </div>
    <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-white/15 px-6 py-6 text-xs text-slate-300 sm:flex-row sm:justify-between">
      <span>© {new Date().getFullYear()} HealthCoCare. We Serve With Integrity.</span>
      <span>Information on this site is general and not medical advice.</span>
    </div>
  </footer>
);
