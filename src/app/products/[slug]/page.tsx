"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProductMediaSlider from "@/components/ProductMediaSlider";
import PurchaseActions from "@/components/PurchaseActions";


export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProduct() {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProduct(data.find((p: any) => p.slug === slug));
      setLoading(false);
    }
    fetchProduct();
  }, [slug]);

  if (loading) return <div className="p-10">Loading...</div>;
  if (!product) return <div className="p-10">Product not found</div>;

  const sizes = product.size?.split(",") || [];
  const colors = product.color?.split(",") || [];

  return (
    <div className="max-w-5xl mx-auto p-6">
      <ProductMediaSlider
        images={product.image_urls}
        video={product.video_url}
        title={product.title}
        price={product.price}
        fake_price={product.fake_price}
        sale_tag={product.sale_tag}
        description={product.description}
      />
      {/* SIZE */}
      {sizes.length > 0 && (
        <div className="mb-4">
          <p className="font-semibold mb-2">Select Size</p>
          <div className="flex gap-2 flex-wrap">
            {sizes.map((s: string) => (
              <button
                key={s}
                onClick={() => setSelectedSize(s)}
                className={`px-4 py-2 border rounded ${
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
        <div className="mb-6">
          <p className="font-semibold mb-2">Select Color</p>
          <div className="flex gap-2 flex-wrap">
            {colors.map((c: string) => (
              <button
                key={c}
                onClick={() => setSelectedColor(c)}
                className={`px-4 py-2 border rounded capitalize ${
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
  );
}
