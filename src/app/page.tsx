import HeroClient from "@/components/HeroClient";
import { supabase } from "../lib/supabaseClient";

export default async function Page() {
  const { data: featured } = await supabase
    .from("products")
    .select("id, slug, title, price, fake_price, sale_tag, image_urls")
    .eq("is_featured", true)
    .order("created_at", { ascending: false });

  return <HeroClient featured={featured || []} />;
}
