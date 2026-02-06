"use client";

import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";

export default function ProductCard({ product }: any) {
  const router = useRouter();
  const { wishlist, toggleWishlist } = useWishlist();

  const isWishlisted = wishlist.some(
    (p: any) => p.id === product.id
  );

  return (
    <div className="group font-body">
      {/* IMAGE */}
      <div
        onClick={() => router.push(`/products/${product.slug}`)}
        className="relative overflow-hidden rounded-lg bg-gray-100 cursor-pointer aspect-square"
      >
        {/* ❤️ HEART */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className="absolute top-2 right-2 z-10 bg-white rounded-full p-1 shadow"
        >
          <Heart
            size={18}
            className={
              isWishlisted
                ? "fill-red-500 text-red-500"
                : "text-gray-400"
            }
          />
        </button>

        <img
          src={product.image_urls?.[0]}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />

        {product.sale_tag && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] px-2 py-1 rounded-full">
            {product.sale_tag}
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div
        onClick={() => router.push(`/products/${product.slug}`)}
        className="mt-2 space-y-1 cursor-pointer"
      >
        <h2 className="font-title text-etalic text-sm sm:text-base line-clamp-2">
          {product.title}
        </h2>

        <div className="flex gap-2 items-center">
          {product.fake_price && (
            <span className="line-through text-red-600 text-xs">
              Rs. {product.fake_price}
            </span>
          )}
          <span className="font-semibold text-green-700 text-sm">
            Rs. {product.price}
          </span>
        </div>
      </div>
    </div>
  );
}
