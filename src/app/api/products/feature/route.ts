import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";

export async function POST(req: Request) {
  try {
    const { productId, isFeatured, days } = await req.json();

    if (!productId) {
      return NextResponse.json(
        { error: "Product ID missing" },
        { status: 400 }
      );
    }

    // FEATURE ADD
    if (isFeatured) {
      const featuredTill =
        days && days > 0
          ? new Date(Date.now() + days * 24 * 60 * 60 * 1000)
          : null;

      const { error } = await supabaseServer
        .from("products")
        .update({
          is_featured: true,
          featured_till: featuredTill
        })
        .eq("id", productId);

      if (error) throw error;

      return NextResponse.json({
        success: true,
        message: "Product added to featured"
      });
    }

    // FEATURE REMOVE
    const { error } = await supabaseServer
      .from("products")
      .update({
        is_featured: false,
        featured_till: null
      })
      .eq("id", productId);

    if (error) throw error;

    return NextResponse.json({
      success: true,
      message: "Product removed from featured"
    });

  } catch (err: any) {
    console.error("FEATURE API ERROR:", err.message);

    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}
