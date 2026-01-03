// app/products/page.tsx
"use client"; // optional, agar client-side hooks (useState/useEffect) use ho rahe hain

import useSWR from "swr";
import ProductCard from "../../components/ProductCard"; // aapka component
import { supabase } from "../../lib/supabaseClient";

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function ProductsPage() {
  const { data, error } = useSWR("/api/products", fetcher);

  if (error) return <div>Error loading products</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
      {data.map((product: any) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
