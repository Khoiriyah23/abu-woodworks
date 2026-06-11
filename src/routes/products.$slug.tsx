import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { productBySlugQuery } from "@/lib/products";
import { productImage } from "@/lib/product-images";
import { formatNaira } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/products/$slug")({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(productBySlugQuery(params.slug));
    if (!data) throw notFound();
    return { product: data };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Abu Contractor` },
          { name: "description", content: loaderData.product.description ?? `Premium ${loaderData.product.category} from Abu Contractor sawmill.` },
          { property: "og:title", content: `${loaderData.product.name} — Abu Contractor` },
          { property: "og:description", content: loaderData.product.description ?? "" },
        ]
      : [],
  }),
  component: ProductPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="font-display text-3xl font-bold">Product not found</h1>
      <Link to="/shop" className="mt-6 inline-block text-accent hover:underline">← Back to shop</Link>
    </div>
  ),
  errorComponent: ({ reset }) => (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="font-display text-2xl font-bold">Could not load product</h1>
      <button onClick={reset} className="mt-4 text-accent hover:underline">Try again</button>
    </div>
  ),
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: product } = useSuspenseQuery(productBySlugQuery(slug));
  const [qty, setQty] = useState(1);
  const { add } = useCart();
  if (!product) return null;

  const image = productImage(product.slug, product.image_url);

  function addToCart() {
    if (!product) return;
    add(
      {
        id: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image,
        dimensions: product.dimensions,
      },
      qty,
    );
    toast.success(`${product.name} added to cart`);
  }

  const waMsg = `Hello Abu Contractor, I'd like to order:\n• ${product.name} (${product.dimensions ?? ""}) × ${qty}\nTotal: ${formatNaira(product.price * qty)}`;

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent">
        <ArrowLeft className="h-4 w-4" /> Back to shop
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={image} alt={product.name} width={1024} height={1024} className="aspect-square w-full object-cover" />
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-accent">{product.category}</div>
          <h1 className="mt-2 font-display text-4xl font-bold text-foreground">{product.name}</h1>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-foreground">{formatNaira(product.price)}</span>
            {product.stock > 0 ? (
              <span className="text-sm text-accent">● {product.stock} in stock</span>
            ) : (
              <span className="text-sm text-destructive">Out of stock</span>
            )}
          </div>

          {product.description && (
            <p className="mt-6 text-base leading-relaxed text-foreground/80">{product.description}</p>
          )}

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-lg border border-border bg-card p-5 text-sm">
            {product.species && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Species</dt>
                <dd className="mt-1 font-medium text-foreground">{product.species}</dd>
              </div>
            )}
            {product.dimensions && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Dimensions</dt>
                <dd className="mt-1 font-medium text-foreground">{product.dimensions}</dd>
              </div>
            )}
          </dl>

          <div className="mt-8 flex items-center gap-3">
            <div className="flex h-12 items-center rounded-md border border-input bg-card">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-full px-4 text-lg text-foreground hover:text-accent">−</button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="h-full px-4 text-lg text-foreground hover:text-accent">+</button>
            </div>
            <button
              onClick={addToCart}
              disabled={product.stock === 0}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
            >
              <ShoppingCart className="h-4 w-4" /> Add to Cart
            </button>
          </div>

          <a
            href={whatsappUrl(waMsg)}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-accent px-6 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.01]"
          >
            Order via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
