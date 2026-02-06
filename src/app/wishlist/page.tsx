"use client";

import { useWishlist } from "../../context/WishlistContext";

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="p-10 text-center text-gray-500">
        Your wishlist is empty ❤️
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-semibold mb-8">My Wishlist</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {wishlist.map((product: any) => (
          <div key={product.id} className="border rounded p-3">
            <img
              src={product.image_urls?.[0]}
              alt={product.title}
              className="h-40 w-full object-cover"
            />
            <h3 className="mt-2 font-semibold">{product.title}</h3>
            <p className="text-sm text-gray-500">
              Rs. {product.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
