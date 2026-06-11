import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { whatsappUrl, WHATSAPP_NUMBER } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Abu Contractor — Sawmill & Timber" },
      { name: "description", content: "Reach Abu Contractor by phone, WhatsApp or contact form. Premium sawmill timber and custom cuts." },
      { property: "og:title", content: "Contact Abu Contractor" },
      { property: "og:description", content: "Reach Abu Contractor by phone, WhatsApp or contact form." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().min(5, "Tell us a bit more").max(1000),
});

function Contact() {
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse(Object.fromEntries(fd.entries()));
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("contact_messages").insert(parsed.data);
    setSubmitting(false);
    if (error) { toast.error("Could not send. Try again."); return; }
    toast.success("Message sent. We'll reply soon.");
    (e.target as HTMLFormElement).reset();
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <div className="text-xs uppercase tracking-[0.2em] text-accent">Get in Touch</div>
      <h1 className="mt-2 font-display text-4xl font-bold text-foreground md:text-5xl">Talk to the mill.</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Questions about a species, dimensions, delivery or pricing? Send a note or message us on WhatsApp — we usually reply within a few hours.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_360px]">
        <form onSubmit={onSubmit} className="grid gap-5 rounded-2xl border border-border bg-card p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Name" name="name" required />
            <Field label="Email" name="email" type="email" required />
          </div>
          <Field label="Phone" name="phone" placeholder="+234…" />
          <label className="grid gap-1.5">
            <span className="text-xs font-medium uppercase tracking-wider text-foreground/70">Message <span className="text-accent">*</span></span>
            <textarea name="message" rows={5} required className="rounded-md border border-input bg-background p-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-ring/30" />
          </label>
          <button type="submit" disabled={submitting} className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60">
            {submitting ? "Sending…" : "Send Message"}
          </button>
        </form>

        <aside className="space-y-4">
          <a href={whatsappUrl("Hello Abu Contractor!")} target="_blank" rel="noreferrer" className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 hover:border-accent">
            <MessageCircle className="mt-0.5 h-5 w-5 text-accent" />
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">WhatsApp</div>
              <div className="mt-1 font-semibold text-foreground">+{WHATSAPP_NUMBER}</div>
            </div>
          </a>
          <a href={`tel:+${WHATSAPP_NUMBER}`} className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 hover:border-accent">
            <Phone className="mt-0.5 h-5 w-5 text-accent" />
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Phone</div>
              <div className="mt-1 font-semibold text-foreground">+{WHATSAPP_NUMBER}</div>
            </div>
          </a>
          <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
            <MapPin className="mt-0.5 h-5 w-5 text-accent" />
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Location</div>
              <div className="mt-1 font-semibold text-foreground">Nigeria — nationwide delivery</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, name, type = "text", required, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wider text-foreground/70">{label}{required && <span className="text-accent"> *</span>}</span>
      <input name={name} type={type} required={required} placeholder={placeholder} className="h-11 rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-ring/30" />
    </label>
  );
}
