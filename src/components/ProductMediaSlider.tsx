"use client";

import { useState } from "react";

type Props = {
  images?: string[];
  video?: string | null;
  title: string;
};

export default function ProductMediaSlider({
  images = [],
  video,
  title,
}: Props) {
  const media = [
    ...(video ? [{ type: "video", src: video }] : []),
    ...images.map((img) => ({ type: "image", src: img })),
  ];

  const [active, setActive] = useState(media[0]);
  const [open, setOpen] = useState(false);

  if (!media.length) return null;

  return (
    <div>
      {/* MAIN IMAGE */}
      <div
        className="w-full h-[480px] bg-gray-100 rounded-lg overflow-hidden cursor-pointer"
        onClick={() => setOpen(true)}
      >
        {active?.type === "video" ? (
          <video src={active.src} controls className="w-full h-full object-cover" />
        ) : (
          <img src={active?.src} alt={title} className="w-full h-full object-cover" />
        )}
      </div>

      {/* THUMBNAILS */}
      <div className="flex gap-2 mt-3 overflow-x-auto">
        {media.map((m, i) => (
          <button
            key={i}
            onClick={() => setActive(m)}
            className={`h-20 w-20 border rounded overflow-hidden ${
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

      {/* FULLSCREEN */}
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
