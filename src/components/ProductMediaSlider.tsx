"use client";

import { useState } from "react";
import { Truck } from "lucide-react";

type Props = {
  images?: string[];
  video?: string | null;
  title: string;
  price: number;
  fake_price?: number;
  sale_tag?: string;
  description: string;
};

export default function ProductMediaSlider({
  images = [],
  video,
  title,
  price,
  fake_price,
  sale_tag,
  description

}: Props) {
  const media = [
    ...(video ? [{ type: "video", src: video }] : []),
    ...images.map((img) => ({ type: "image", src: img }))
  ];

  const [active, setActive] = useState(media[0]);
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-8">
      {/* ===== BIG MEDIA ===== */}
      <div
        className="w-full h-[500px] bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center cursor-pointer"
        onClick={() => setOpen(true)}
      >
        {active?.type === "video" ? (
          <video src={active.src} controls className="w-full h-full object-cover" />
        ) : (
          <img src={active?.src} className="w-full h-full object-cover" />
        )}
      </div>

      {/* ===== THUMBNAILS ===== */}
      <div className="flex gap-2 mt-3 overflow-x-auto">
        {media.map((m, i) => (
          <button
            key={i}
            onClick={() => setActive(m)}
            className={`h-20 w-20 rounded border overflow-hidden ${
              active?.src === m.src ? "border-black" : "border-gray-300"
            }`}
          >
            {m.type === "video" ? (
              <video src={m.src} className="h-full w-full object-cover" />
            ) : (
              <img src={m.src} className="h-full w-full object-cover" />
            )}
          </button>
        ))}
      </div>

      {/* ===== PRODUCT INFO ===== */}
      <div className="relative mt-6 bg-white">
        
        <h1 className="text-2xl font-semibold mt-6">{title}</h1>
   {sale_tag && (
          <span className=" left-0 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded">
            {sale_tag}
          </span>
        )}

        <div className="flex items-center gap-3 mt-2">
          {fake_price && fake_price > price && (
            <span className="line-through text-red-600">
              Rs {fake_price}
            </span>
          )}
          <span className="text-xl font-bold text-green-700">Rs. {price}</span>
        </div>

        {/* ===== DELIVERY INFO ===== */}
        <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
          <Truck size={18} />
          <span>Free delivery & return policy available within 5 days</span>
        </div>
        <p className="mt-4 text-gray-700">{description}</p>
      </div>
   
      {/* ===== FULLSCREEN MODAL ===== */}
      {open && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setOpen(false)}
        >
          {active?.type === "video" ? (
            <video src={active.src} controls className="max-h-[90%]" />
          ) : (
            <img src={active?.src} className="max-h-[90%]" />
          )}
        </div>
      )}
    </div>
  );
}
