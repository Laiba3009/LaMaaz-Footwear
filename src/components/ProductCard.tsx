"use client";

import { useRouter } from "next/navigation";

export default function ProductCard({ product }: any) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/products/${product.slug}`)}
      className="group cursor-pointer font-body"
    >
      {/* IMAGE */}
      <div className="relative overflow-hidden rounded-lg bg-gray-100">
        <img
          src={product.image_urls?.[0]}
          alt={product.title}
          className="w-full h-[360px] object-cover group-hover:scale-105 transition duration-300"
        />

        {product.sale_tag && (
          <span className="absolute top-3 left-3 bg-red-600 text-white text-xs px-3 py-1 rounded-full">
            {product.sale_tag}
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div className="mt-3 space-y-1">
        <h2 className="font-title text-etalic text-lg">
          {product.title}
        </h2>

        <div className="flex gap-2 items-center">
          {product.fake_price && (
            <span className="line-through text-red-600 text-sm">
              Rs. {product.fake_price}
            </span>
          )}
          <span className="font-semibold text-green-700">
            Rs. {product.price}
          </span>
        </div>
      </div>
    </div>
  );
}
