"use client";

import { useRouter } from "next/navigation";

interface ProductCardProps {
  product: any;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();

  return (
    <div
      className="border rounded shadow p-4 flex flex-col hover:shadow-lg cursor-pointer"
      onClick={() => router.push(`/products/${product.slug}`)}
    >
      {product.image_urls?.length > 0 ? (
        <img
          src={product.image_urls[0]}
          alt={product.title}
          className="h-40 w-full object-cover rounded mb-2"
        />
      ) : (
        <div className="h-40 w-full bg-gray-200 flex items-center justify-center rounded text-gray-500">
          No Image
        </div>
      )}

      <h2 className="font-semibold text-lg">{product.title}</h2>
      <p className="text-gray-600">Price: ${product.price}</p>
      <p className="text-gray-600">Stock: {product.stock}</p>
    </div>
  );
}
