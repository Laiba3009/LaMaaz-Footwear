import { supabase } from "../../../lib/supabaseClient";
import { NextResponse } from "next/server";

/* ===== GET categories ===== */
export async function GET() {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

/* ===== ADD category ===== */
export async function POST(req: Request) {
  const body = await req.json();
  const { name } = body;

  const slug = name.toLowerCase().replace(/\s+/g, "-");

  const { error } = await supabase.from("categories").insert({
    name,
    slug
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
