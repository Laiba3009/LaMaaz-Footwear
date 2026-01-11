"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProductMediaSlider from "@/components/ProductMediaSlider";
import PurchaseActions from "@/components/PurchaseActions";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState<any>(null);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProduct() {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProduct(data.find((p: any) => p.slug === slug));
    }
    fetchProduct();
  }, [slug]);

  if (!product) return <div className="p-6">Loading...</div>;

  const sizes = product.size?.split(",") || [];
  const colors = product.color?.split(",") || [];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* ===== TOP SECTION ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT IMAGES */}
        <ProductMediaSlider
          images={product.image_urls}
          video={product.video_url}
          title={product.title}
        />

        {/* RIGHT INFO */}
        <div className="space-y-4">
          {product.sale_tag && (
            <span className="bg-red-600 text-white text-xs px-3 py-1 rounded">
              {product.sale_tag}
            </span>
          )}

          <h1 className="text-3xl font-semibold">{product.title}</h1>

          <div className="flex items-center gap-3">
            {product.fake_price && (
              <span className="line-through text-red-500">
                Rs {product.fake_price}
              </span>
            )}
            <span className="text-2xl text-green-600 font-bold">
              Rs {product.price}
            </span>
          </div>

          {/* SIZE */}
          {sizes.length > 0 && (
            <div>
              <p className="font-medium mb-1">Size</p>
              <div className="flex gap-2 flex-wrap">
                {sizes.map((s: string) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-3 py-2 border rounded ${
                      selectedSize === s ? "bg-black text-white" : ""
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* COLOR */}
          {colors.length > 0 && (
            <div>
              <p className="font-medium mb-1">Color</p>
              <div className="flex gap-2 flex-wrap">
                {colors.map((c: string) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`px-3 py-2 border rounded capitalize ${
                      selectedColor === c ? "bg-black text-white" : ""
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          <PurchaseActions
            product={product}
            selectedSize={selectedSize}
            selectedColor={selectedColor}
          />
        </div>
      </div>

      {/* ===== BOTTOM ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-14">
        <div>
          <h3 className="text-sm font-semibold uppercase mb-2">
            Product Description
          </h3>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {product.description}
          </p>
        </div>

        {product.image_urls?.[0] && (
          <img
            src={product.image_urls[0]}
            alt={product.title}
            className="rounded-lg w-full object-cover"
          />
        )}
      </div>
    </div>
  );
}
