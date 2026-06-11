import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { productsQuery, CATEGORIES, type Category } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";

type Sort = "newest" | "price-asc" | "price-desc";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop Timber — Abu Contractor" },
      { name: "description", content: "Browse premium timber: planks, beams, logs, hardwood and softwood. Filter by category and order online or via WhatsApp." },
      { property: "og:title", content: "Shop Timber — Abu Contractor" },
      { property: "og:description", content: "Premium planks, beams, logs, hardwood and softwood from our sawmill." },
    ],
  }),
  loader: ({ context }) => { context.queryClient.ensureQueryData(productsQuery); },
  component: Shop,
});

function Shop() {
  const { data: products } = useSuspenseQuery(productsQuery);
  const [cat, setCat] = useState<Category>("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("newest");

  const filtered = useMemo(() => {
    let r = products;
    if (cat !== "All") r = r.filter((p) => p.category === cat);
    if (q.trim()) {
      const s = q.toLowerCase();
      r = r.filter((p) =>
        [p.name, p.species, p.description, p.category]
          .filter(Boolean)
          .some((v) => v!.toLowerCase().includes(s)),
      );
    }
    if (sort === "price-asc") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") r = [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [products, cat, q, sort]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <div className="text-xs uppercase tracking-[0.2em] text-accent">The Mill Floor</div>
      <h1 className="mt-2 font-display text-4xl font-bold text-foreground md:text-5xl">Shop Timber</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Hand-graded stock — planks, beams, logs, hardwood and softwood, cut and ready to ship.
      </p>

      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors ${
                cat === c
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-card text-foreground/70 hover:border-accent/50"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search wood, species…"
              className="h-10 w-56 rounded-md border border-input bg-card pl-9 pr-3 text-sm outline-none ring-ring focus:border-accent focus:ring-2"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="h-10 rounded-md border border-input bg-card px-3 text-sm outline-none focus:border-accent"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      {filtered.length === 0 && (
        <div className="mt-16 rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
          No timber matches that search. Try clearing filters.
        </div>
      )}
    </div>
  );
}
