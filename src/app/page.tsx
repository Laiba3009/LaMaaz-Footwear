// src/app/page.tsx
import HeroClient from "@/components/HeroClient";
import { supabase } from "@/lib/supabaseClient";
import { Product } from "@/types/product";

export default async function Page() {
  const { data: featured } = await supabase
    .from("products")
    .select("*")
    .eq("is_featured", true)
    .order("created_at", { ascending: false });

  // id ko string me convert kar do for type-safety
  const mappedFeatured: Product[] = (featured || []).map((p: any) => ({
    ...p,
    id: Number(p.id),

  }));

  return <HeroClient featured={mappedFeatured} />;
}
