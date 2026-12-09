import { Seo } from "../components/site/Seo";
import { PageHero } from "../components/site/PageHero";
import { EnquirySection } from "../components/home/EnquirySection";

export default function Contact() {
  return (
    <>
      <Seo title="Send a Medical Enquiry | HealthCoCare – Treatment in India"
        description="Send your international patient enquiry to HealthCoCare. Share your country, treatment and reports, and our team will contact you on WhatsApp or email." />
      <PageHero testId="contact-hero" eyebrow="Contact" lines={["Start with", <span key="b">a <span className="font-serif-x italic text-teal-300">conversation.</span></span>]}
        intro="Fill in the form below or message us on WhatsApp. There is no obligation." />
      <EnquirySection />
    </>
  );
}
