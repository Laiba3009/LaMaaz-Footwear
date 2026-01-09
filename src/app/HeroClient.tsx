import HeroClient from "./HeroClient"; // Client component
import { supabase } from "../lib/supabaseClient";

export default async function Page() {
  const { data: featured } = await supabase
    .from("products")
    .select("*")
    .eq("is_featured", true)
    .order("created_at", { ascending: false });

  return <HeroClient featured={featured || []} />;
}
