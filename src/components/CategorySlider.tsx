"use client";

import useSWR from "swr";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function CategorySlider() {
  const { data: categories } = useSWR("/api/categories", fetcher);

  if (!categories || categories.length === 0) return null;

  return (
    <div className="bg-white py-10">
      <h2 className="text-center text-2xl font-semibold mb-6">
        Shop by Category
      </h2>

      <div className="flex gap-6 overflow-x-auto px-6 scrollbar-hide">
        {categories.map((cat: any, i: number) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            viewport={{ once: true }}
            className="flex-shrink-0 text-center"
          >
            <Link href={`/all-products?category=${cat.slug}`}>
              <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border hover:border-black transition cursor-pointer mx-auto">
                <Image
                  src={cat.image_url || "/images/category-placeholder.png"}
                  alt={cat.name}
                  width={140}
                  height={140}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="mt-3 text-sm font-medium capitalize">
                {cat.name}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
