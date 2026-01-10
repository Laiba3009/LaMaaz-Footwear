"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function TopTextSlider() {
  const slides = [
    "🔥 30% OFF on Lamaaz Footwear – Limited Time Only",
    "👟 Premium Comfort Shoes for Everyday Wear",
    "✨ Step in Style with Lamaaz Sneakers & Joggers",
    "🚚 Fast Delivery • Quality Guaranteed • Easy Returns",
  ];

  return (
    <div className="w-full bg-black text-white text-center text-sm sm:text-base py-2">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop
        className="w-full"
      >
        {slides.map((text, index) => (
          <SwiperSlide key={index}>
            <p className="font-medium tracking-wide">{text}</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
