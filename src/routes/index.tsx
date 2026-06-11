import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Axe, Ruler, Truck, ShieldCheck, Star } from "lucide-react";
import heroImg from "@/assets/hero-sawmill.jpg";
import { productsQuery } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abu Contractor — Premium Timber. Precision Cut." },
      { name: "description", content: "Sawmill & wood contracting in Nigeria. Premium planks, beams, hardwood and custom cuts delivered to your site." },
      { property: "og:title", content: "Abu Contractor — Premium Timber. Precision Cut." },
      { property: "og:description", content: "Sawmill & wood contracting. Premium planks, beams, hardwood and custom cuts." },
    ],
  }),
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(productsQuery);
  },
  component: Home,
});

function Home() {
  const { data: products } = useSuspenseQuery(productsQuery);
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Stacks of freshly cut hardwood timber at the sawmill"
            width={1920}
            height={1080}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/70 to-charcoal/30" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-28 md:py-40">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber/40 bg-charcoal/60 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-amber backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" /> Established Sawmill
            </div>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] text-cream md:text-7xl">
              Premium Timber.<br />
              <span className="text-amber">Precision Cut.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base text-cream/80 md:text-lg">
              From rough-sawn beams to live-edge slabs — Abu Contractor mills, cuts
              and delivers heritage-grade wood for builders, joiners and visionaries.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-md bg-amber px-6 py-3 text-sm font-semibold text-amber-foreground transition-transform hover:scale-[1.02]"
              >
                Shop Timber <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/custom-order"
                className="inline-flex items-center gap-2 rounded-md border border-cream/30 bg-transparent px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-cream/10"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {[
            { Icon: Axe, t: "Milled In-House", d: "Cut on our own sawmill" },
            { Icon: Ruler, t: "Custom Dimensions", d: "Made to your spec" },
            { Icon: Truck, t: "Site Delivery", d: "Nationwide logistics" },
            { Icon: ShieldCheck, t: "Quality Graded", d: "Hand-inspected stock" },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-md bg-accent/15 text-accent">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">{t}</div>
                <div className="text-xs text-muted-foreground">{d}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-accent">Featured</div>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
              Hand-picked from the mill
            </h2>
          </div>
          <Link to="/shop" className="hidden text-sm font-medium text-accent hover:underline md:inline">
            View all →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-amber">Our Craft</div>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
              Two decades of sawdust, sweat and standards.
            </h2>
            <p className="mt-5 text-primary-foreground/80">
              Abu Contractor began as a single bandsaw and a stubborn promise:
              no shortcuts, no soft grades, no excuses. Today we mill, cut and
              deliver across the country for contractors, furniture makers and
              custom builds.
            </p>
            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-amber px-5 py-3 text-sm font-semibold text-amber-foreground transition-transform hover:scale-[1.02]"
            >
              Read our story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { n: "20+", l: "Years of milling" },
              { n: "5,000+", l: "Orders delivered" },
              { n: "30+", l: "Wood species" },
            ].map((s) => (
              <div key={s.l} className="rounded-lg border border-cream/15 p-5">
                <div className="font-display text-3xl font-bold text-amber">{s.n}</div>
                <div className="mt-1 text-xs text-primary-foreground/70">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-xs uppercase tracking-[0.2em] text-accent">Testimonials</div>
        <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
          Trusted on site, in studios and on the workshop floor.
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { q: "Their oak beams held up a whole reno without a complaint. Cleanest cuts I've sourced in Lagos.", n: "Tunde A.", r: "General Contractor" },
            { q: "I asked for an awkward 2.7m mahogany slab. Got it in 4 days. Grain is unreal.", n: "Chioma K.", r: "Furniture Maker" },
            { q: "Reliable, straight-grade pine every single delivery. We don't shop anywhere else.", n: "BuildRight Ltd.", r: "Construction Firm" },
          ].map((t) => (
            <figure key={t.n} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
              <div className="flex gap-1 text-amber">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <blockquote className="text-sm text-foreground/85">"{t.q}"</blockquote>
              <figcaption className="mt-auto">
                <div className="text-sm font-semibold text-foreground">{t.n}</div>
                <div className="text-xs text-muted-foreground">{t.r}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="wood-grain overflow-hidden rounded-2xl border border-border p-10 text-center md:p-16">
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Need a custom cut? We're listening.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Tell us the species, dimensions and what you're building. We'll send a quote.
          </p>
          <Link
            to="/custom-order"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            Request a Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
