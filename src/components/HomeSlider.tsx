"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Link from "next/link";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";

export default function HomeSlider() {
  return (
    <div className="w-full bg-black">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 10000, disableOnInteraction: false }}
        loop
        className="w-full h-[70vh]"
      >
        {/* ===== SLIDE ===== */}
        {[{
          img: "/images/shoes-1.png",
          off: "30% OFF",
          words: [
            "Extreme comfort. Lasting durability. Timeless style.",
            "Crafted for every step you take.",
            "Quality that lasts all day, every day."
          ]
        },
        {
          img: "/images/shoes-2.png",
          off: "40% OFF",
          words: [
            "Comfort that moves. Style that lasts.",
            "Perfect for daily wear & long journeys.",
            "Step with confidence."
          ]
        },
        {
          img: "/images/shoes-3.png",
          off: "35% OFF",
          words: [
            "Strong build. All-day comfort.",
            "Tradition with a modern touch.",
            "Sneakers, loafers & sandals."
          ]
        }].map((slide, i) => (
          <SwiperSlide key={i}>
<div className="h-full flex flex-col md:flex-row items-center justify-between 
                px-6 md:px-20 
                pt-10 sm:pt-12 md:pt-0 
                text-white">

              {/* ===== TEXT AREA ===== */}
              <div className="w-full md:w-1/2 flex flex-col  justify-center order-1 md:order-1">
                <p className="text-red-500 font-bold tracking-widest mb-2">
                  SALE
                </p>

                {/* FIXED HEIGHT TEXT AREA */}
                <div className="min-h-[140px] md:min-h-[180px]">
                  <h1 className="text-3xl md:text-6xl font-extrabold leading-tight">
                    <Typewriter
                      words={slide.words}
                      loop={false}
                      cursor
                      typeSpeed={60}
                      deleteSpeed={0}
                      delaySpeed={2000}
                    />
                  </h1>
                </div>

                <p className="text-gray-300 mt-2">
                  Premium Quality Footwear
                </p>

                <p className="text-green-400 text-3xl font-bold mt-3">
                  {slide.off}
                </p>

                {/* BUTTON ALWAYS FIXED */}
                <div className="mt-6">
                  <Link href="/products">
                    <button className="px-6 py-3 bg-white text-black rounded-full hover:bg-gray-200 transition">
                      Shop Now
                    </button>
                  </Link>
                </div>
              </div>

              {/* ===== IMAGE ===== */}
              <motion.div
                className="w-full md:w-1/2 flex justify-center items-center order-2 md:order-2 mt-8 md:mt-0"
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
              >
                <img
                  src={slide.img}
                  alt="Footwear"
                  className="w-[260px] md:w-[420px] object-contain"
                />
              </motion.div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
