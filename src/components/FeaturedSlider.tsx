"use client";

import Image from "next/image";
import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Product = {
  id: number;
  slug: string;
  title: string;
  price: number;
  fake_price?: number | null;
  sale_tag?: string | null;
  image_urls?: string[];
  size?: string;
  color?: string;
};

export default function FeaturedSlider({ products }: { products: Product[] }) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () =>
    sliderRef.current?.scrollBy({ left: -320, behavior: "smooth" });

  const scrollRight = () =>
    sliderRef.current?.scrollBy({ left: 320, behavior: "smooth" });

  return (
    <div className="relative w-full overflow-hidden">

      {/* LEFT ICON */}
      <button
        onClick={scrollLeft}
        className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-20
                   bg-white shadow-lg rounded-full p-2"
      >
        <ChevronLeft size={22} />
      </button>

      {/* RIGHT ICON */}
      <button
        onClick={scrollRight}
        className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-20
                   bg-white shadow-lg rounded-full p-2"
      >
        <ChevronRight size={22} />
      </button>

      {/* SLIDER */}
      <div
        ref={sliderRef}
        className="flex gap-5 overflow-x-scroll snap-x snap-mandatory
                   scroll-smooth no-scrollbar px-0"
      >
        {products.map((p) => {
          const imageSrc =
            p.image_urls?.[0] && p.image_urls[0].startsWith("http")
              ? p.image_urls[0]
              : "/images/placeholder.png";

          return (
            <div
              key={p.id}
              className="min-w-[260px] sm:min-w-[300px]
                         bg-gray-100 rounded-2xl shadow snap-start"
            >
              <Link href={`/products/${p.slug}`} className="relative block">
                {p.sale_tag && (
                  <span className="absolute top-3 left-3 bg-red-600 text-white
                                   text-xs px-3 py-1 rounded-full z-10">
                    {p.sale_tag}
                  </span>
                )}

                <Image
                  src={imageSrc}
                  alt={p.title}
                  width={400}
                  height={400}
                  className="object-cover rounded-t-2xl w-full h-[280px]"
                />
              </Link>

              <div className="p-4 flex flex-col gap-3">
                <p className="font-medium line-clamp-2">{p.title}</p>

                <div className="flex items-center justify-between">
                  <div>
                    {p.fake_price && (
                      <span className="text-xs text-red-500 line-through block">
                        Rs {p.fake_price}
                      </span>
                    )}
                    <span className="text-lg font-bold">
                      Rs {p.price}
                    </span>
                  </div>

                  <button
                    onClick={() => addToCart(p)}
                    className="px-4 py-2 text-sm bg-black text-white
                               rounded-full hover:bg-gray-800"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ================= CART FUNCTION ================= */
function addToCart(product: Product) {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");

  const item = {
    id: product.id,
    title: product.title,
    price: product.price,
    image: product.image_urls?.[0] || "/images/placeholder.png",
    size: product.size?.split(",")[0] || "Default",
    color: product.color?.split(",")[0] || "Default",
    qty: 1,
  };

  const index = cart.findIndex(
    (i: any) =>
      i.id === item.id &&
      i.size === item.size &&
      i.color === item.color
  );

  if (index > -1) cart[index].qty += 1;
  else cart.push(item);

  localStorage.setItem("cart", JSON.stringify(cart));
  window.dispatchEvent(new Event("cartUpdated"));
}
