import { supabase } from "@/integrations/supabase/client";
import { queryOptions } from "@tanstack/react-query";

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  species: string | null;
  description: string | null;
  dimensions: string | null;
  price: number;
  stock: number;
  image_url: string | null;
  featured: boolean;
  created_at: string;
};

export const productsQuery = queryOptions({
  queryKey: ["products"],
  queryFn: async (): Promise<Product[]> => {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) return [];
    return (data ?? []) as Product[];
  } catch {
    return [];
  }
},
});

export const productBySlugQuery = (slug: string) =>
  queryOptions({
    queryKey: ["product", slug],
    queryFn: async (): Promise<Product | null> => {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    if (error) return null;
    return (data as Product) ?? null;
  } catch {
    return null;
  }
},
  });

export const CATEGORIES = ["All", "Planks", "Beams", "Logs", "Hardwood", "Softwood"] as const;
export type Category = (typeof CATEGORIES)[number];
