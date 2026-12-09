import { Reveal, Eyebrow } from "../site/Motion";
import { EnquiryForm } from "../site/EnquiryForm";
import { WaIcon } from "../site/WhatsAppFab";
import { waLink, WHATSAPP_DISPLAY } from "../../data/content";

export const EnquirySection = ({ defaultTreatment = "", title }) => (
  <section id="enquiry" className="relative overflow-hidden bg-[var(--teal-d)] px-6 py-24 sm:py-32" data-testid="enquiry-section">
    <div className="pointer-events-none absolute -right-32 bottom-0 h-[500px] w-[500px] rounded-full border-[60px] border-white/5" />
    <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
      <Reveal className="text-white lg:col-span-5">
        <Eyebrow light className="!text-white">International patient enquiry</Eyebrow>
        <h2 className="font-display mt-4 text-4xl leading-[1] sm:text-5xl">{title || <>Tell us about the patient. <span className="font-serif-x italic text-teal-100">We'll guide the way.</span></>}</h2>
        <p className="mt-6 max-w-md text-base leading-relaxed text-teal-50">Share a few details and our team will reach out on WhatsApp or email to understand your case and next steps.</p>
        <a href={waLink()} target="_blank" rel="noreferrer" data-testid="enquiry-section-whatsapp" className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-semibold text-[var(--navy)] transition-transform duration-300 hover:-translate-y-0.5">
          <WaIcon className="h-5 w-5 text-[#25D366]" /> {WHATSAPP_DISPLAY}
        </a>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-7"><EnquiryForm defaultTreatment={defaultTreatment} /></Reveal>
    </div>
  </section>
);
