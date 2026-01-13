"use client";

import useSWR from "swr";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import ProductCard from "@/components/ProductCard";

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search")?.toLowerCase() || "";

  const { data: products, error } = useSWR("/api/products", fetcher);
  const { data: categories } = useSWR("/api/categories", fetcher);

  const [category, setCategory] = useState("");

  if (error) return <div className="p-10">Error loading products</div>;
  if (!products) return <div className="p-10">Loading...</div>;

 const filteredProducts = products.filter((p: any) => {
  const matchesCategory =
    !category || String(p.category_id) === category;

  // 🔥 NEW: word-based search
  const searchWords = searchQuery
    .split(" ")
    .map(w => w.trim())
    .filter(Boolean);

  const text = `${p.title} ${p.description || ""}`.toLowerCase();

  const matchesSearch =
    searchWords.length === 0 ||
    searchWords.some(word => text.includes(word));

  return matchesCategory && matchesSearch;
});


  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-semibold mb-8">
        {searchQuery ? `Search results for "${searchQuery}"` : "All Products"}
      </h1>

      {/* FILTER BAR */}
      <div className="mb-8">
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

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {filteredProducts.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="text-center text-gray-500 mt-12">
          No products found
        </p>
      )}
    </div>
  );
}
