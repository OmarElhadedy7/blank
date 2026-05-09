import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { toast } from "sonner";
import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";
import p4 from "@/assets/product-4.jpg";

export type Product = {
  id: string;
  name: string;
  price: number;
  tag: "White" | "Black";
  img: string;
  description: string;
  sizes: string[];
};

export const PRODUCTS: Product[] = [
  { id: "tee", name: "Essential Tee", price: 48, tag: "White", img: p1, description: "Heavyweight 240gsm organic cotton, garment-dyed for a soft, lived-in hand. A relaxed boxy fit.", sizes: ["XS", "S", "M", "L", "XL"] },
  { id: "hoodie", name: "Heavy Hoodie", price: 120, tag: "Black", img: p2, description: "500gsm brushed-back fleece. Double-lined hood, ribbed cuffs, kangaroo pocket. Made to outlast.", sizes: ["S", "M", "L", "XL"] },
  { id: "trouser", name: "Tailored Trouser", price: 140, tag: "Black", img: p3, description: "Stretch wool blend with a relaxed straight leg. Hidden side adjusters, clean front.", sizes: ["28", "30", "32", "34", "36"] },
  { id: "cap", name: "Six-Panel Cap", price: 36, tag: "White", img: p4, description: "Washed cotton twill with an unstructured crown and adjustable strap back.", sizes: ["One Size"] },
];

export type CartItem = { product: Product; size: string; qty: number };

type CartCtx = {
  items: CartItem[];
  add: (p: Product, size: string) => void;
  remove: (id: string, size: string) => void;
  setQty: (id: string, size: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
};

const Ctx = createContext<CartCtx | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  const add: CartCtx["add"] = (product, size) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { product, size, qty: 1 }];
    });
    toast.success(`${product.name} added`, { description: `Size ${size}` });
    setOpen(true);
  };

  const remove: CartCtx["remove"] = (id, size) =>
    setItems((p) => p.filter((i) => !(i.product.id === id && i.size === size)));

  const setQty: CartCtx["setQty"] = (id, size, qty) =>
    setItems((p) =>
      p
        .map((i) => (i.product.id === id && i.size === size ? { ...i, qty: Math.max(0, qty) } : i))
        .filter((i) => i.qty > 0)
    );

  const clear = () => setItems([]);

  const value = useMemo<CartCtx>(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const subtotal = items.reduce((s, i) => s + i.qty * i.product.price, 0);
    return { items, add, remove, setQty, clear, count, subtotal, open, setOpen };
  }, [items, open]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
};
