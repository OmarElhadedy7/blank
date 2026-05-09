import look1 from "@/assets/lookbook-1.jpg";
import look2 from "@/assets/lookbook-2.jpg";
import look3 from "@/assets/lookbook-3.jpg";
import { Reveal } from "./Reveal";

export const Lookbook = () => (
  <section id="lookbook" className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
    <Reveal>
      <div className="flex items-end justify-between mb-12">
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">Lookbook · SS26</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-balance max-w-2xl">Quiet silhouettes for considered days.</h2>
        </div>
      </div>
    </Reveal>
    <div className="grid grid-cols-12 gap-4 lg:gap-6">
      <Reveal className="col-span-12 md:col-span-7">
        <div className="aspect-[4/5] bg-secondary overflow-hidden">
          <img src={look1} alt="Editorial look one" loading="lazy" width={1024} height={1280} className="w-full h-full object-cover hover:scale-[1.03] transition-smooth" />
        </div>
      </Reveal>
      <Reveal delay={120} className="col-span-12 md:col-span-5 flex flex-col gap-4 lg:gap-6">
        <div className="aspect-square bg-secondary overflow-hidden">
          <img src={look2} alt="Folded knitwear detail" loading="lazy" width={1024} height={1024} className="w-full h-full object-cover hover:scale-[1.03] transition-smooth" />
        </div>
        <div className="aspect-[4/5] bg-secondary overflow-hidden flex-1">
          <img src={look3} alt="Long coat editorial" loading="lazy" width={1024} height={1280} className="w-full h-full object-cover hover:scale-[1.03] transition-smooth" />
        </div>
      </Reveal>
    </div>
  </section>
);
