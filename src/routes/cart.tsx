import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatNaira } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Abu Contractor" },
      { name: "description", content: "Review your timber order and check out via WhatsApp." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, setQuantity, remove, subtotal, clear } = useCart();

  const message =
    items.length === 0
      ? ""
      : `Hello Abu Contractor, I'd like to place an order:\n\n` +
        items.map((i) => `• ${i.name} (${i.dimensions ?? ""}) × ${i.quantity} — ${formatNaira(i.price * i.quantity)}`).join("\n") +
        `\n\nSubtotal: ${formatNaira(subtotal)}`;

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <div className="text-xs uppercase tracking-[0.2em] text-accent">Checkout</div>
      <h1 className="mt-2 font-display text-4xl font-bold text-foreground md:text-5xl">Your Cart</h1>

      {items.length === 0 ? (
        <div className="mt-12 rounded-xl border border-dashed border-border p-16 text-center">
          <p className="text-muted-foreground">Your cart is empty.</p>
          <Link to="/shop" className="mt-4 inline-block text-accent hover:underline">Browse the shop →</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
          <div className="divide-y divide-border rounded-xl border border-border bg-card">
            {items.map((i) => (
              <div key={i.id} className="flex gap-4 p-4">
                <img src={i.image} alt={i.name} className="h-24 w-24 rounded-md object-cover" />
                <div className="flex flex-1 flex-col gap-1">
                  <Link to="/products/$slug" params={{ slug: i.slug }} className="font-semibold text-foreground hover:text-accent">
                    {i.name}
                  </Link>
                  {i.dimensions && <span className="text-xs text-muted-foreground">{i.dimensions}</span>}
                  <span className="text-sm font-semibold text-foreground">{formatNaira(i.price)}</span>
                  <div className="mt-auto flex items-center gap-3">
                    <div className="flex h-9 items-center rounded-md border border-input bg-background">
                      <button onClick={() => setQuantity(i.id, i.quantity - 1)} className="px-3 text-foreground hover:text-accent">−</button>
                      <span className="w-8 text-center text-sm font-semibold">{i.quantity}</span>
                      <button onClick={() => setQuantity(i.id, i.quantity + 1)} className="px-3 text-foreground hover:text-accent">+</button>
                    </div>
                    <button onClick={() => remove(i.id)} className="inline-flex items-center gap-1 text-xs text-destructive hover:underline">
                      <Trash2 className="h-3 w-3" /> Remove
                    </button>
                  </div>
                </div>
                <div className="text-right font-semibold text-foreground">
                  {formatNaira(i.price * i.quantity)}
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold text-foreground">{formatNaira(subtotal)}</span>
            </div>
            <div className="mt-1 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Delivery</span>
              <span className="text-xs text-muted-foreground">Calculated on WhatsApp</span>
            </div>
            <div className="mt-4 border-t border-border pt-4 text-lg font-bold text-foreground">
              <div className="flex justify-between">
                <span>Total</span>
                <span>{formatNaira(subtotal)}</span>
              </div>
            </div>
            <a
              href={whatsappUrl(message)}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-md bg-accent px-5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.01]"
            >
              Checkout via WhatsApp
            </a>
            <button onClick={clear} className="mt-3 w-full text-xs text-muted-foreground hover:text-destructive">
              Clear cart
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
