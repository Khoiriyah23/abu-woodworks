import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/products";
import { productImage } from "@/lib/product-images";
import { formatNaira } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
    >
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={productImage(product.slug, product.image_url)}
          alt={product.name}
          loading="lazy"
          width={1024}
          height={768}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          <span>{product.category}</span>
          {product.stock > 0 ? (
            <span className="text-accent">In stock</span>
          ) : (
            <span className="text-destructive">Out</span>
          )}
        </div>
        <h3 className="font-display text-lg font-semibold leading-tight text-foreground">
          {product.name}
        </h3>
        {product.dimensions && (
          <p className="text-xs text-muted-foreground">{product.dimensions}</p>
        )}
        <div className="mt-auto flex items-end justify-between pt-3">
          <span className="font-display text-xl font-bold text-foreground">
            {formatNaira(product.price)}
          </span>
          <span className="text-xs font-medium text-accent group-hover:underline">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}
