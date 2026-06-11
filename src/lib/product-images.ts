import planks from "@/assets/product-planks.jpg";
import beams from "@/assets/product-beams.jpg";
import logs from "@/assets/product-logs.jpg";
import mahogany from "@/assets/product-mahogany.jpg";
import pine from "@/assets/product-pine.jpg";
import iroko from "@/assets/product-iroko.jpg";

// Map product slugs -> bundled image asset.
// DB stores a hint path; we resolve to a real imported asset here.
const map: Record<string, string> = {
  "premium-oak-planks": planks,
  "structural-pine-beams": beams,
  "whole-hardwood-logs": logs,
  "mahogany-live-edge-slab": mahogany,
  "pine-construction-boards": pine,
  "iroko-hardwood-planks": iroko,
};

export function productImage(slug: string, fallback?: string | null): string {
  return map[slug] ?? fallback ?? planks;
}
