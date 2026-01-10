"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface Product {
  id: string;
  title: string;
  price: number;
  fake_price?: number;
  sale_tag?: string;
  image_urls?: string[];
}

export default function GirlsSneakerSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGirlsSneakers = async () => {
      try {
        // 🔹 Get category id by slug
        const { data: category } = await supabase
          .from("categories")
          .select("id")
          .eq("slug", "girls-sneaker")
          .single();

        if (!category) {
          setLoading(false);
          return;
        }

        // 🔹 Get products of that category
        const { data } = await supabase
          .from("products")
          .select("id,title,price,fake_price,sale_tag,image_urls")
          .eq("category_id", category.id)
          .order("created_at", { ascending: false });

        setProducts(data || []);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchGirlsSneakers();
  }, []);

  if (loading)
    return (
      <div className="text-center py-10 text-gray-500">Loading Girls Sneakers...</div>
    );

  if (products.length === 0)
    return (
      <div className="text-center py-10 text-gray-500">
        No Girls Sneakers found.
      </div>
    );

  return (
    <section className="bg-pink-50 py-10 px-4 sm:px-6 md:px-10">
      <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-6">
        Girls Sneakers
      </h2>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={16}
        slidesPerView={2}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 4 },
        }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <div className="bg-white rounded-xl shadow-sm p-3 h-full flex flex-col">
              {/* IMAGE */}
              <div className="relative w-full h-[160px] sm:h-[180px] md:h-[200px]">
                <Image
                  src={product.image_urls?.[0] || "/placeholder.png"}
                  alt={product.title}
                  fill
                  className="object-contain rounded-lg"
                />

                {/* SALE TAG */}
                {product.sale_tag && (
                  <span className="absolute top-2 left-2 bg-pink-600 text-white text-xs px-2 py-1 rounded">
                    {product.sale_tag}
                  </span>
                )}
              </div>

              {/* CONTENT */}
              <div className="mt-3 text-center flex flex-col gap-1">
                <h3 className="text-sm font-medium line-clamp-2">{product.title}</h3>

                <div className="mt-1 flex justify-center items-center gap-2">
                  <span className="text-black font-semibold">Rs {product.price}</span>
                  {product.fake_price && (
                    <span className="text-gray-400 text-sm line-through">
                      Rs {product.fake_price}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
