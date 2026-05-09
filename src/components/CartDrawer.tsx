import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart";
import { toast } from "sonner";

export const CartDrawer = () => {
  const { items, open, setOpen, setQty, remove, subtotal, clear } = useCart();

  const checkout = () => {
    toast.success("Order placed", { description: `Thank you — confirmation will be emailed shortly.` });
    clear();
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col p-0 gap-0">
        <SheetHeader className="px-6 py-5 border-b border-border flex-row items-center justify-between space-y-0">
          <SheetTitle className="text-xs tracking-[0.3em] uppercase font-medium">
            Your Bag ({items.length})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" strokeWidth={1} />
            <p className="text-sm text-muted-foreground">Your bag is empty.</p>
            <Button variant="outline" className="rounded-none text-xs tracking-[0.2em] uppercase" onClick={() => setOpen(false)}>
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto divide-y divide-border">
              {items.map((i) => (
                <div key={i.product.id + i.size} className="flex gap-4 p-6">
                  <img src={i.product.img} alt={i.product.name} className="w-20 h-24 object-cover bg-secondary" />
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-medium">{i.product.name}</h4>
                        <p className="text-xs text-muted-foreground mt-0.5">Size {i.size}</p>
                      </div>
                      <button onClick={() => remove(i.product.id, i.size)} aria-label="Remove" className="text-muted-foreground hover:text-foreground">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center border border-border">
                        <button onClick={() => setQty(i.product.id, i.size, i.qty - 1)} className="p-2 hover:bg-secondary" aria-label="Decrease">
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-3 text-sm w-8 text-center">{i.qty}</span>
                        <button onClick={() => setQty(i.product.id, i.size, i.qty + 1)} className="p-2 hover:bg-secondary" aria-label="Increase">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm">${i.product.price * i.qty}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border p-6 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                {subtotal >= 150 ? "Complimentary shipping included." : `Add $${150 - subtotal} for free shipping.`}
              </p>
              <Button onClick={checkout} className="w-full rounded-none h-12 text-xs tracking-[0.2em] uppercase">
                Checkout — ${subtotal}
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};
