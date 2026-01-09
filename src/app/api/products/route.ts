import { v4 as uuidv4 } from "uuid";
import { supabase } from "../../../lib/supabaseClient";
import { NextResponse } from "next/server";

/* =======================
   GET: Products list
======================= */
export async function GET() {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("GET error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

/* =======================
   POST: Add Product
   Multiple Images + Single Video Upload
======================= */
export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const price = Number(formData.get("price"));
    const size = formData.get("size") as string;
    const color = formData.get("color") as string;
    const stock = Number(formData.get("stock"));
    const fake_price = Number(formData.get("fake_price"));
    const sale_tag = formData.get("sale_tag") as string;
    const images = formData.getAll("images") as File[]; // multiple images
    const video = formData.get("video") as File | null;

    let image_urls: string[] = [];
    let video_url: string | null = null;

    /* ===== IMAGE UPLOAD ===== */
    for (let img of images) {
      const imgPath = `images/${Date.now()}-${img.name}`;
      const { error } = await supabase.storage.from("products").upload(imgPath, img);
      if (!error) {
        const publicUrl = supabase.storage.from("products").getPublicUrl(imgPath).data.publicUrl;
        if (publicUrl) image_urls.push(publicUrl);
      }
    }

    /* ===== VIDEO UPLOAD ===== */
    if (video) {
      const videoPath = `videos/${Date.now()}-${video.name}`;
      const { error } = await supabase.storage.from("products").upload(videoPath, video);
      if (!error) {
        video_url = supabase.storage.from("products").getPublicUrl(videoPath).data.publicUrl;
      }
    }

const slug = `${title.toLowerCase().replace(/\s+/g, "-")}-${uuidv4().slice(0, 8)}`;

    /* ===== INSERT INTO DB ===== */
    const { data, error } = await supabase.from("products").insert({
      title,
      description,
      price,
      fake_price,
      size,
      color,
      sale_tag,
      stock,
      image_urls, // multiple images array
      video_url,  // single video
      slug
    });

    if (error) {
      console.error("DB insert error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    console.error("POST crash:", err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
