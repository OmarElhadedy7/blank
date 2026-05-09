import { Search } from "lucide-react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { PRODUCTS, Product } from "@/store/cart";

export const SearchDialog = ({
  open,
  onOpenChange,
  onPick,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onPick: (p: Product) => void;
}) => {
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search products..." />
      <CommandList>
        <CommandEmpty>No products found.</CommandEmpty>
        <CommandGroup heading="Products">
          {PRODUCTS.map((p) => (
            <CommandItem
              key={p.id}
              value={`${p.name} ${p.tag}`}
              onSelect={() => {
                onPick(p);
                onOpenChange(false);
              }}
              className="gap-3"
            >
              <img src={p.img} alt="" className="w-10 h-10 object-cover bg-secondary" />
              <div className="flex-1">
                <div className="text-sm">{p.name}</div>
                <div className="text-xs text-muted-foreground">{p.tag}</div>
              </div>
              <span className="text-sm">${p.price}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Suggestions">
          <CommandItem><Search className="h-3 w-3 mr-2" />New arrivals</CommandItem>
          <CommandItem><Search className="h-3 w-3 mr-2" />Lookbook SS26</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};
