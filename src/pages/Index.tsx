import { useState } from "react";
import { ArrowRight, Menu, Search, ShoppingBag, X, Truck, RotateCcw, Leaf, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import hero from "@/assets/hero.jpg";
import { CartProvider, PRODUCTS, Product, useCart } from "@/store/cart";
import { CartDrawer } from "@/components/CartDrawer";
import { ProductDialog } from "@/components/ProductDialog";
import { SearchDialog } from "@/components/SearchDialog";
import { Lookbook } from "@/components/Lookbook";
import { Press } from "@/components/Press";
import { Testimonials } from "@/components/Testimonials";
import { FAQSection } from "@/components/FAQSection";
import { Reveal } from "@/components/Reveal";
import { toast } from "sonner";

const Storefront = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [active, setActive] = useState<Product | null>(null);
  const [email, setEmail] = useState("");
  const { count, setOpen } = useCart();

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email");
      return;
    }
    toast.success("Subscribed", { description: "Welcome to BLANK." });
    setEmail("");
  };

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-primary text-primary-foreground text-xs tracking-[0.2em] uppercase py-2.5 text-center">
        Complimentary shipping on orders over $150
      </div>

      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          <button className="lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Menu">
            <Menu className="h-5 w-5" />
          </button>
          <nav className="hidden lg:flex gap-8 text-sm tracking-wide">
            <button onClick={() => scrollTo("shop")} className="hover:opacity-60 transition-smooth">Shop</button>
            <button onClick={() => scrollTo("lookbook")} className="hover:opacity-60 transition-smooth">Lookbook</button>
            <button onClick={() => scrollTo("collection")} className="hover:opacity-60 transition-smooth">Manifesto</button>
            <button onClick={() => scrollTo("about")} className="hover:opacity-60 transition-smooth">About</button>
          </nav>
          <button onClick={() => scrollTo("top")} className="absolute left-1/2 -translate-x-1/2 font-display text-2xl tracking-[0.3em] font-medium">
            BLANK
          </button>
          <div className="flex items-center gap-4">
            <button aria-label="Search" onClick={() => setSearchOpen(true)} className="hover:opacity-60 transition-smooth">
              <Search className="h-5 w-5" />
            </button>
            <button aria-label="Bag" onClick={() => setOpen(true)} className="hover:opacity-60 transition-smooth relative">
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -top-1 -right-2 text-[10px] bg-primary text-primary-foreground rounded-full h-4 min-w-4 px-1 flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-background lg:hidden">
          <div className="flex justify-between items-center p-6">
            <span className="font-display text-xl tracking-[0.3em]">BLANK</span>
            <button onClick={() => setMenuOpen(false)} aria-label="Close"><X className="h-5 w-5" /></button>
          </div>
          <nav className="flex flex-col gap-6 px-6 pt-8 text-2xl font-display">
            <button className="text-left" onClick={() => scrollTo("shop")}>Shop</button>
            <button className="text-left" onClick={() => scrollTo("collection")}>Collection</button>
            <button className="text-left" onClick={() => scrollTo("about")}>About</button>
            <button className="text-left" onClick={() => scrollTo("journal")}>Journal</button>
          </nav>
        </div>
      )}

      <section id="top" className="relative">
        <div className="grid lg:grid-cols-2 min-h-[calc(100vh-104px)]">
          <div className="flex items-center px-6 lg:px-16 py-20 order-2 lg:order-1 relative">
            <div className="max-w-lg">
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6 fade-up">SS26 — Essentials</p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.02] mb-8 text-balance fade-up fade-up-delay-1">
                Less,<br />but better.
              </h1>
              <p className="text-base md:text-lg text-muted-foreground mb-10 max-w-md leading-relaxed fade-up fade-up-delay-2">
                A wardrobe stripped to its essence. Considered cuts in pure black and white — designed to outlast trends and seasons alike.
              </p>
              <div className="flex flex-wrap gap-4 fade-up fade-up-delay-3">
                <Button size="lg" onClick={() => scrollTo("shop")} className="rounded-none h-12 px-8 text-xs tracking-[0.2em] uppercase">
                  Shop the Collection <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => scrollTo("lookbook")} className="rounded-none h-12 px-8 text-xs tracking-[0.2em] uppercase border-foreground">
                  View Lookbook
                </Button>
              </div>
              <div className="absolute bottom-8 left-6 lg:left-16 hidden md:flex items-center gap-3 text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
                <span className="h-px w-10 bg-muted-foreground/40" />
                Scroll to explore
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 bg-secondary relative overflow-hidden">
            <img src={hero} alt="Model wearing the BLANK essentials collection" width={1280} height={1600} className="w-full h-full object-cover" />
            <div className="absolute top-6 right-6 md:top-8 md:right-8 bg-background/90 backdrop-blur px-4 py-3 text-[10px] tracking-[0.3em] uppercase">
              New · SS26
            </div>
          </div>
        </div>
      </section>

      <div className="border-y border-border py-5 overflow-hidden bg-background">
        <div className="flex marquee whitespace-nowrap text-sm tracking-[0.3em] uppercase">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-12 pr-12 shrink-0">
              {["New Arrivals", "·", "Free Returns", "·", "Carbon Neutral", "·", "Made in Portugal", "·", "Lifetime Repairs", "·"].map((t, j) => (
                <span key={j}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
        {[
          { Icon: Truck, t: "Free Shipping", s: "On orders over $150" },
          { Icon: RotateCcw, t: "30-Day Returns", s: "Free, no questions asked" },
          { Icon: Leaf, t: "Carbon Neutral", s: "Every order, offset" },
          { Icon: Wrench, t: "Lifetime Repairs", s: "We mend what we make" },
        ].map(({ Icon, t, s }, i) => (
          <Reveal key={t} delay={i * 80}>
            <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
              <Icon className="h-5 w-5 mb-2" strokeWidth={1.5} />
              <h3 className="text-xs tracking-[0.2em] uppercase font-sans">{t}</h3>
              <p className="text-xs text-muted-foreground">{s}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <Press />

      <section id="shop" className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <Reveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">The Collection</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl text-balance">Wardrobe Foundations</h2>
            </div>
            <button onClick={() => setSearchOpen(true)} className="hidden md:inline-flex items-center text-xs tracking-[0.2em] uppercase border-b border-foreground pb-1">
              View all <ArrowRight className="ml-2 h-3 w-3" />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <button onClick={() => setActive(p)} className="group block text-left w-full">
                <div className="aspect-[4/5] bg-secondary overflow-hidden mb-4 relative">
                  <img src={p.img} alt={p.name} width={800} height={1000} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-700" />
                  <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition-smooth">
                    <div className="bg-background text-foreground text-[10px] tracking-[0.2em] uppercase text-center py-2">
                      Quick view
                    </div>
                  </div>
                </div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-sm font-medium font-sans tracking-wide">{p.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{p.tag}</p>
                  </div>
                  <span className="text-sm">${p.price}</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <Lookbook />

      <section id="collection" className="bg-primary text-primary-foreground">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-16 py-24 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <p className="text-xs tracking-[0.3em] uppercase opacity-60 mb-6">Manifesto</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.05] mb-8 text-balance">
              We design what you'll keep — not what you'll replace.
            </h2>
            <p className="opacity-70 leading-relaxed mb-8 max-w-md">
              Every piece is built around two non-negotiables: the finest natural fibres, and a silhouette refined over dozens of fittings. Nothing extra. Nothing missing.
            </p>
            <Button variant="outline" onClick={() => scrollTo("about")} className="rounded-none h-12 px-8 text-xs tracking-[0.2em] uppercase border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Our Story
            </Button>
          </Reveal>
          <div className="grid grid-cols-2 gap-px bg-primary-foreground/15">
            {[
              { n: "12", l: "Core Pieces" },
              { n: "100%", l: "Natural Fibres" },
              { n: "0", l: "Plastic Packaging" },
              { n: "∞", l: "Lifetime Repairs" },
            ].map((s, i) => (
              <Reveal key={s.l} delay={i * 100}>
                <div className="bg-primary p-8 lg:p-10 h-full">
                  <div className="font-display text-5xl lg:text-6xl mb-3">{s.n}</div>
                  <div className="text-xs tracking-[0.2em] uppercase opacity-70">{s.l}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <FAQSection />

      <section id="journal" className="bg-secondary">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32 text-center">
          <Reveal>
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Newsletter</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 max-w-2xl mx-auto text-balance">Quiet updates. No noise.</h2>
            <p className="text-muted-foreground mb-10 max-w-md mx-auto">
              Early access to new pieces, restocks, and the occasional essay. One email a month — never more.
            </p>
            <form className="flex max-w-md mx-auto gap-0 border-b border-foreground" onSubmit={onSubscribe}>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="rounded-none border-0 bg-transparent focus-visible:ring-0 px-0 placeholder:text-muted-foreground"
              />
              <Button type="submit" variant="ghost" className="rounded-none text-xs tracking-[0.2em] uppercase">
                Subscribe
              </Button>
            </form>
            <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-6">
              By subscribing you agree to our privacy policy
            </p>
          </Reveal>
        </div>
      </section>

      <footer id="about" className="border-t border-border">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="font-display text-2xl tracking-[0.3em] mb-4">BLANK</div>
            <p className="text-sm text-muted-foreground max-w-xs">Essentials in pure black and white. Built to last.</p>
          </div>
          {[
            { title: "Shop", links: ["New", "Tops", "Bottoms", "Accessories"], action: () => scrollTo("shop") },
            { title: "Help", links: ["Shipping", "Returns", "Sizing", "Contact"], action: () => toast("Coming soon") },
            { title: "Company", links: ["About", "Sustainability", "Stores", "Press"], action: () => scrollTo("collection") },
          ].map((c) => (
            <div key={c.title}>
              <h4 className="text-xs tracking-[0.3em] uppercase mb-4">{c.title}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {c.links.map((l) => (
                  <li key={l}>
                    <button onClick={c.action} className="hover:text-foreground transition-smooth">{l}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-border">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row justify-between text-xs text-muted-foreground gap-2">
            <span>© 2026 BLANK Studio. All rights reserved.</span>
            <span>Designed in Lisbon — Made in Portugal.</span>
          </div>
        </div>
      </footer>

      <CartDrawer />
      <ProductDialog product={active} onClose={() => setActive(null)} />
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} onPick={(p) => setActive(p)} />
    </div>
  );
};

const Index = () => (
  <CartProvider>
    <Storefront />
  </CartProvider>
);

export default Index;
