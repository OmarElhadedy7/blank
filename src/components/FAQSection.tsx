import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "./Reveal";

const FAQS = [
  { q: "Where are your pieces made?", a: "Every garment is cut and sewn in small family-run ateliers in northern Portugal, using long-staple cotton and Italian merino wool." },
  { q: "What is your sizing philosophy?", a: "We design for a relaxed, considered fit. Each product page includes precise measurements and a recommended size based on body type." },
  { q: "How does the lifetime repair program work?", a: "Send any BLANK piece back at any time and we will repair it free of charge. Shipping is on us, both ways, anywhere in the world." },
  { q: "Do you offer international shipping?", a: "Yes — we ship to 60+ countries. Complimentary express shipping is included on orders over $150." },
  { q: "What is your return window?", a: "30 days from delivery, free of charge, in original condition. Refunds are processed within 3 business days of receipt." },
];

export const FAQSection = () => (
  <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
    <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
      <Reveal className="lg:col-span-4">
        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">FAQ</p>
        <h2 className="text-4xl md:text-5xl text-balance">Everything you might wonder.</h2>
      </Reveal>
      <Reveal delay={150} className="lg:col-span-8">
        <Accordion type="single" collapsible className="border-t border-border">
          {FAQS.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-b border-border">
              <AccordionTrigger className="text-left text-base md:text-lg py-6 hover:no-underline font-sans font-normal">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6 max-w-2xl">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);
