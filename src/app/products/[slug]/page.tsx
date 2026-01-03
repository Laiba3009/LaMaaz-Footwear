"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function ProductDetailPage() {
  const { slug } = useParams();

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    async function fetchProduct() {
      const res = await fetch("/api/products");
      const data = await res.json();
      const found = data.find((p: any) => p.slug === slug);
      setProduct(found);
      setLoading(false);
    }

    fetchProduct();
  }, [slug]);

  if (loading) return <div className="p-10">Loading...</div>;
  if (!product) return <div className="p-10">Product not found</div>;

  // convert "34,35,36" → ["34","35","36"]
  const sizes = product.size ? product.size.split(",") : [];
  const colors = product.color ? product.color.split(",") : [];

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{product.title}</h1>

      {/* Images */}
      <div className="flex gap-2 overflow-x-auto mb-4">
        {product.image_urls?.map((img: string, i: number) => (
          <img
            key={i}
            src={img}
            className="h-48 w-48 object-cover rounded"
          />
        ))}
      </div>

      {/* Video */}
      {product.video_url && (
        <video src={product.video_url} controls className="w-full h-64 rounded mb-4" />
      )}

      <p className="mb-2">{product.description}</p>
      <p className="font-semibold mb-4">Price: ${product.price}</p>

      {/* ===== SIZE SELECT ===== */}
      {sizes.length > 0 && (
        <div className="mb-4">
          <p className="font-semibold mb-2">Select Size</p>
          <div className="flex gap-2 flex-wrap">
            {sizes.map((s: string) => (
              <button
                key={s}
                onClick={() => setSelectedSize(s)}
                className={`border px-4 py-2 rounded
                  ${selectedSize === s ? "bg-black text-white" : ""}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ===== COLOR SELECT ===== */}
      {colors.length > 0 && (
        <div className="mb-6">
          <p className="font-semibold mb-2">Select Color</p>
          <div className="flex gap-2 flex-wrap">
            {colors.map((c: string) => (
              <button
                key={c}
                onClick={() => setSelectedColor(c)}
                className={`border px-4 py-2 rounded capitalize
                  ${selectedColor === c ? "bg-black text-white" : ""}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ===== ADD TO CART ===== */}
      <button
        disabled={!selectedSize || !selectedColor}
        className={`px-6 py-3 rounded text-white
          ${selectedSize && selectedColor ? "bg-black" : "bg-gray-400 cursor-not-allowed"}`}
        onClick={() => {
          console.log({
            productId: product.id,
            size: selectedSize,
            color: selectedColor
          });
          alert("Added to cart ✅");
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}
