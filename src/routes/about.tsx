import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Hammer, Leaf } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Abu Contractor — Sawmill & Wood Craft" },
      { name: "description", content: "Two decades of milling, cutting and delivering premium timber. Meet the team behind Abu Contractor." },
      { property: "og:title", content: "About Abu Contractor — Sawmill & Wood Craft" },
      { property: "og:description", content: "Two decades of milling, cutting and delivering premium timber." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div>
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="text-xs uppercase tracking-[0.2em] text-amber">Our Story</div>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">
            Built on sawdust, sweat and a stubborn standard.
          </h1>
          <p className="mt-6 max-w-2xl text-primary-foreground/80">
            Abu Contractor started with a single bandsaw and a promise: never cut
            corners on the cuts. Two decades later, we mill, grade and deliver
            premium timber to contractors, joiners and visionaries across the country.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-3">
        {[
          { Icon: Hammer, t: "Craftsmanship", d: "Every plank, beam and slab is hand-graded before it leaves the mill." },
          { Icon: Award, t: "20+ Years Experience", d: "From custom homes to bespoke furniture — we've supplied them all." },
          { Icon: Leaf, t: "Responsibly Sourced", d: "We work only with licensed forestry partners and replant where we cut." },
        ].map(({ Icon, t, d }) => (
          <div key={t} className="rounded-xl border border-border bg-card p-7">
            <div className="grid h-12 w-12 place-items-center rounded-md bg-accent/15 text-accent">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-foreground">{t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-20">
        <div className="rounded-2xl border border-border bg-card p-8 md:p-12">
          <div className="text-xs uppercase tracking-[0.2em] text-accent">Founder</div>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground">Mallam Abu</h2>
          <p className="mt-4 text-foreground/80">
            A second-generation millwright, Abu learned the trade from his father
            in the timber yards of the old market. Today he leads a team of
            graders, sawyers and contractors who treat every customer's project
            like their own. If it doesn't pass Abu's eye, it doesn't ship.
          </p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
