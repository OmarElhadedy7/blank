import { Reveal } from "./Reveal";

const PRESS = ["VOGUE", "DEZEEN", "WALLPAPER*", "MONOCLE", "GQ", "KINFOLK"];

export const Press = () => (
  <section className="border-y border-border">
    <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-12">
      <Reveal>
        <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground text-center mb-8">As featured in</p>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center">
          {PRESS.map((p) => (
            <div key={p} className="font-display text-lg md:text-xl tracking-[0.2em] text-center text-muted-foreground hover:text-foreground transition-smooth">
              {p}
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);
