import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { Reveal, Eyebrow } from "../site/Motion";
import { FAQ } from "../../data/content";

export const Faq = () => (
  <section className="px-6 py-24 sm:py-32" data-testid="faq-section">
    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
      <Reveal className="lg:col-span-4">
        <Eyebrow>Questions</Eyebrow>
        <h2 className="font-display mt-4 text-4xl leading-[1] text-[var(--navy)] sm:text-5xl">Good to <span className="font-serif-x italic text-[var(--teal-d)]">know</span></h2>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-8">
        <Accordion type="single" collapsible className="border-t border-[var(--line)]">
          {FAQ.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`} className="border-[var(--line)]">
              <AccordionTrigger data-testid={`faq-trigger-${i}`} className="font-display py-6 text-left text-xl text-[var(--navy)] hover:no-underline sm:text-2xl">{f.q}</AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-slate-600">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);
