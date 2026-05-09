import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Product, useCart } from "@/store/cart";
import { toast } from "sonner";

export const ProductDialog = ({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) => {
  const { add } = useCart();
  const [size, setSize] = useState<string>("");

  return (
    <Dialog open={!!product} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-4xl p-0 rounded-none border-border">
        {product && (
          <div className="grid md:grid-cols-2">
            <div className="bg-secondary aspect-square md:aspect-auto">
              <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-8 md:p-10 flex flex-col">
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">{product.tag}</p>
              <DialogTitle className="font-display text-3xl mb-2">{product.name}</DialogTitle>
              <p className="text-base mb-6">${product.price}</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-8">{product.description}</p>

              <div className="mb-8">
                <p className="text-xs tracking-[0.2em] uppercase mb-3">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`min-w-12 h-10 px-3 text-sm border transition-smooth ${
                        size === s ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <Button
                className="rounded-none h-12 text-xs tracking-[0.2em] uppercase mt-auto"
                onClick={() => {
                  if (!size) {
                    toast.error("Please select a size");
                    return;
                  }
                  add(product, size);
                  setSize("");
                  onClose();
                }}
              >
                Add to Bag — ${product.price}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
