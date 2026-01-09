"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import  Link from "next/Link"
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";

export default function HomeSlider() {
  return (
    <div className="w-full bg-black">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 10000, disableOnInteraction: false }} // 10 sec
        loop={true}
        className="w-full h-[65vh]"
      >
        {/* 🔹 SLIDE 1 */}
        <SwiperSlide>
          <div className="flex flex-col md:flex-row items-center justify-between h-full px-10 md:px-20 text-white">
            {/* Text */}
            <div className="max-w-xl">
              <p className="text-red-600 font-bold tracking-widest mb-3">
                SALE
              </p>

              <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
                <Typewriter
                  words={[
                    "Extreme comfort. Lasting durability. Timeless style.",
                    "Lamaaz Footwear crafted for every step you take, whether sneakers, loafers, or sandals.",
                    "Step confidently, walk in style, and enjoy quality that lasts all day, every day.",
                  ]}
                  loop={false}
                  cursor
                  cursorStyle="|"
                  typeSpeed={70}    // slow typing
                  deleteSpeed={0}  // slow deleting
                  delaySpeed={2000} // wait before deleting
                />
              </h1>

              <p className="text-gray-300">
                Men all types available – Premium Quality Footwear
              </p>
               <p className="text-green-400 text-3xl font-bold mb-6">
                30% OFF
              </p>
                <Link href="/products">
                <button className="px-4 py-3 bg-white mt-3 text-black rounded-full">
                  Shop
                </button>
              </Link>
            </div>

            {/* Image */}
            <motion.img
              src="/images/shoes-1.png"
              alt="Shoes"
              className="w-[280px] md:w-[420px]"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            />
          </div>
        </SwiperSlide>

        {/* 🔹 SLIDE 2 */}
        <SwiperSlide>
          <div className="flex flex-col md:flex-row items-center justify-between h-full px-10 md:px-20 text-white">
            <div className="max-w-xl">
              <p className="text-red-600 font-bold tracking-widest mb-3">
                SALE
              </p>

              <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
                <Typewriter
                  words={[
                    "Comfort that moves. Style that lasts.",
                    "Lamaaz Footwear perfect for daily wear and long journeys.",
                    "Step with confidence and enjoy quality that lasts."
                  ]}
                  loop={false}
                  cursor
                  cursorStyle="|"
                  typeSpeed={70}
                  deleteSpeed={0}
                  delaySpeed={2000}
                />
              </h1>

              <p className="text-gray-300">
                Perfect for office & casual wear
              </p>
               <p className="text-green-400 text-3xl font-bold mb-6">
                40% OFF
              </p>
                <Link href="/products">
                <button className="px-4 py-3 bg-white mt-3 text-black rounded-full">
                  Shop
                </button>
              </Link>
            </div>

            <motion.img
              src="/images/shoes-2.png"
              alt="Loafer"
              className="w-[280px] md:w-[420px]"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            />
          </div>
        </SwiperSlide>

        {/* 🔹 SLIDE 3 */}
        <SwiperSlide>
          <div className="flex flex-col md:flex-row items-center justify-between h-full px-10 md:px-20 text-white">
            <div className="max-w-xl">
              <p className="text-red-600 font-bold tracking-widest mb-3">
                SALE
              </p>

              <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
                <Typewriter
                  words={[
                    "Strong build. All-day comfort. Timeless design.",
                    "Lamaaz Footwear step into tradition with a modern touch.",
                    "Perfect for sneakers, loafers, sandals & more."
                  ]}
                  loop={false}
                  cursor
                  cursorStyle="|"
                  typeSpeed={70}
                  deleteSpeed={0}
                  delaySpeed={2000}
                />
              </h1>

              <p className="text-gray-300">
                Men all types available at LamaazStore
              </p>
               <p className="text-green-400 text-3xl font-bold mb-6">
                35% OFF
              </p>
                <Link href="/products">
                <button className="px-4 py-3 bg-white mt-3 text-black rounded-full">
                  Shop
                </button>
              </Link>
            </div>

            <motion.img
              src="/images/shoes-3.png"
              alt="Sandal"
              className="w-[280px] md:w-[420px]"
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
