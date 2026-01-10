"use client";

import Image from "next/image";
import HomeSlider from "@/components/HomeSlider";
import FeaturedSlider from "@/components/FeaturedSlider";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

export interface Product {
  id:number;
  slug: string;
  title: string;
  price: number;
  fake_price?: number;
  sale_tag?: string;
  image_urls?: string[];
}

interface Props {
  featured: Product[];
}

export default function HeroClient({ featured }: Props) {
  return (
    <div className="w-full bg-gray-100 overflow-x-hidden">
      {/* HERO SLIDER */}
      <HomeSlider />

      {/* HERO TEXT */}
      <div className="flex flex-col items-center text-center py-6 px-4">
        <p className="text-sm uppercase tracking-widest mb-2">First Look</p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium mb-4">
          Lamaaz Footwear
        </h1>

        <p className="text-gray-700 text-lg max-w-2xl mb-6">
          Introducing Lamaaz Footwear for every step you take — sneakers, loafers,
          sandals & more. Step confidently, walk in style, and enjoy quality that
          lasts all day, every day.
        </p>

        <Link href="/all-products">
          <button className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition">
            Shop <FaArrowRight />
          </button>
        </Link>
      </div>

      {/* FEATURED PRODUCTS */}
      <div className="bg-white px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <h2 className="text-2xl font-medium">Featured Products</h2>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          {featured.length > 0 ? (
            <FeaturedSlider products={featured} />
          ) : (
            <p className="text-center text-gray-500">No featured products found.</p>
          )}
        </div>
      </div>

      {/* PROMO SECTION */}
      <h1 className="mt-6 sm:mt-8 text-3xl text-center  sm:text-4xl md:text-5xl font-semibold"> STEP INTO WHAT FEELS GOOD </h1> 
      <p className="mt-2 sm:mt-4 text-sm sm:text-base text-center text-gray-700">
         Cause everyone should know the feeling of running in that perfect pair! </p>
      <div className="bg-pink-100 py-16 px-6 rounded-xl mx-4 md:mx-20 my-12 flex flex-col md:flex-row items-center justify-between">
        {/* Text */}
        <div className="max-w-xl text-center md:text-left">
          <p className="text-red-600 font-bold tracking-widest mb-3">SALE</p>

          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Girls Joggers Collection
          </h2>

          <p className="text-gray-700 mb-6">
            Stylish & comfortable joggers designed for school, outings & daily wear.
          </p>

          <Link href="/all-products">
            <button className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full">
              Shop Now <FaArrowRight />
            </button>
          </Link>
        </div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-[280px] md:w-[420px] mt-10 md:mt-0"
        >
          <Image
            src="/images/g-sneaker.jpg"
            alt="Girls Sneakers"
            width={420}
            height={420}
            className="w-full h-auto"
          />
        </motion.div>
      </div>
    </div> // ✅ Ensure only 1 root div wrapping everything
  );
}