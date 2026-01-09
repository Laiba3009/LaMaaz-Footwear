"use client";

import useSWR from "swr";
import { useState } from "react";
import ProductCard from "../../components/ProductCard";

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function ProductsPage() {
  const { data: products, error } = useSWR("/api/products", fetcher);
  const { data: categories } = useSWR("/api/categories", fetcher);

  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  if (error) return <div className="p-10">Error loading products</div>;
  if (!products) return <div className="p-10">Loading...</div>;

  const filteredProducts = products.filter((p: any) => {
    if (category && String(p.category_id) !== category) return false;


    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 font-body">
      <h1 className="text-3xl font-title mb-8">All Products</h1>

      {/* FILTER BAR */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-10">
        {/* CATEGORY */}
        <select
          className="border px-4 py-2 rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories?.map((c: any) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* PRODUCTS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {filteredProducts.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No products found
        </p>
      )}
    </div>
  );
}
