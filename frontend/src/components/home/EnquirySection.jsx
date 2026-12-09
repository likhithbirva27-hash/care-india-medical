import { Reveal, Eyebrow } from "../site/Motion";
import { EnquiryForm } from "../site/EnquiryForm";
import { WaIcon } from "../site/WhatsAppFab";
import { waLink, WHATSAPP_DISPLAY } from "../../data/content";
import { BTN_SECONDARY } from "../site/brand";

export const EnquirySection = ({ defaultTreatment = "", title }) => (
  <section id="enquiry" className="relative overflow-hidden border-t-[3px] border-[var(--teal)] bg-[var(--teal-soft)] px-6 py-24 sm:py-32" data-testid="enquiry-section">
    <div className="pointer-events-none absolute -right-32 bottom-0 h-[500px] w-[500px] rounded-full border-[60px] border-white/50" />
    <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
      <Reveal className="lg:col-span-5">
        <Eyebrow>International patient enquiry</Eyebrow>
        <h2 className="font-display mt-4 text-4xl leading-[1.05] text-[var(--navy)] sm:text-5xl">{title || <>Tell us about the patient. <span className="text-[var(--teal)]">We'll guide the way.</span></>}</h2>
        <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--ink)]">Share a few details and our team will reach out on WhatsApp or email to understand your case and next steps.</p>
        <a href={waLink()} target="_blank" rel="noreferrer" data-testid="enquiry-section-whatsapp" className={`mt-8 ${BTN_SECONDARY}`}>
          <WaIcon className="h-5 w-5" /> {WHATSAPP_DISPLAY}
        </a>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-7"><EnquiryForm defaultTreatment={defaultTreatment} /></Reveal>
    </div>
  </section>
);
