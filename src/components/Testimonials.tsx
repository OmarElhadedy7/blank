import { Reveal } from "./Reveal";

const QUOTES = [
  { q: "The most considered basics I've owned in a decade. The cut on the trousers is faultless.", a: "Eliza M.", r: "Architect, London" },
  { q: "BLANK strips fashion back to its honest form. I wear the white shirt three times a week.", a: "Tomás R.", r: "Editor, Lisbon" },
  { q: "Quietly luxurious. The kind of pieces that make every morning easier.", a: "Hana K.", r: "Designer, Tokyo" },
];

export const Testimonials = () => (
  <section className="bg-secondary">
    <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
      <Reveal>
        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 text-center">Worn by</p>
        <h2 className="text-3xl md:text-4xl text-center mb-16 max-w-xl mx-auto text-balance">A community that values restraint.</h2>
      </Reveal>
      <div className="grid md:grid-cols-3 gap-10 lg:gap-16">
        {QUOTES.map((t, i) => (
          <Reveal key={t.a} delay={i * 120}>
            <figure className="flex flex-col h-full">
              <div className="font-display text-4xl mb-4 leading-none">"</div>
              <blockquote className="font-display text-xl md:text-2xl leading-snug mb-6 flex-1 text-balance">
                {t.q}
              </blockquote>
              <figcaption className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                {t.a} — {t.r}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
