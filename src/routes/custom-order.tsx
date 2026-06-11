import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/custom-order")({
  head: () => ({
    meta: [
      { title: "Custom Wood Cuts & Quotes — Abu Contractor" },
      { name: "description", content: "Need a custom timber cut? Tell us species, dimensions, quantity and use-case. We'll send a quote within 24 hours." },
      { property: "og:title", content: "Custom Wood Cuts & Quotes — Abu Contractor" },
      { property: "og:description", content: "Request a custom timber quote — any species, any dimensions." },
    ],
  }),
  component: CustomOrder,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  wood_type: z.string().trim().min(2, "Wood type is required").max(100),
  dimensions: z.string().trim().min(2, "Dimensions required").max(200),
  quantity: z.string().trim().min(1, "Quantity required").max(50),
  use_case: z.string().trim().max(300).optional().or(z.literal("")),
  notes: z.string().trim().max(1000).optional().or(z.literal("")),
});

function CustomOrder() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("quote_requests").insert(parsed.data);
    setSubmitting(false);
    if (error) {
      toast.error("Could not submit. Try again.");
      return;
    }
    toast.success("Quote request sent. We'll be in touch within 24 hours.");
    setDone(true);
    (e.target as HTMLFormElement).reset();
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <div className="text-xs uppercase tracking-[0.2em] text-accent">Custom Cuts</div>
      <h1 className="mt-2 font-display text-4xl font-bold text-foreground md:text-5xl">Request a Quote</h1>
      <p className="mt-3 text-muted-foreground">
        Tell us what you need — species, dimensions, quantity, and what you're building. We'll send a quote within 24 hours.
      </p>

      <form onSubmit={onSubmit} className="mt-10 grid gap-5 rounded-2xl border border-border bg-card p-8">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Full name" name="name" required />
          <Field label="Email" name="email" type="email" required />
          <Field label="Phone / WhatsApp" name="phone" placeholder="+234…" />
          <Field label="Wood type / species" name="wood_type" placeholder="e.g. Iroko, Mahogany, Oak" required />
          <Field label="Dimensions" name="dimensions" placeholder="e.g. 2.4m × 200mm × 25mm" required />
          <Field label="Quantity" name="quantity" placeholder="e.g. 30 planks" required />
        </div>
        <Field label="Intended use" name="use_case" placeholder="Furniture, framing, decking…" />
        <Textarea label="Notes" name="notes" placeholder="Any finish, grade or delivery details" />

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
        >
          {submitting ? "Sending…" : done ? "Send another request" : "Send Quote Request"}
        </button>
      </form>
    </div>
  );
}

function Field({ label, name, type = "text", required, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string; }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wider text-foreground/70">{label}{required && <span className="text-accent"> *</span>}</span>
      <input name={name} type={type} required={required} placeholder={placeholder} className="h-11 rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-ring/30" />
    </label>
  );
}
function Textarea({ label, name, placeholder }: { label: string; name: string; placeholder?: string }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wider text-foreground/70">{label}</span>
      <textarea name={name} placeholder={placeholder} rows={4} className="rounded-md border border-input bg-background p-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-ring/30" />
    </label>
  );
}
