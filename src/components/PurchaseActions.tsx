"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Props = {
  product: any;
  selectedSize: string | null;
  selectedColor: string | null;
};

export default function PurchaseActions({
  product,
  selectedSize,
  selectedColor
}: Props) {
  const router = useRouter();
  const [qty, setQty] = useState(1);

 function addToCart(goCheckout = false) {
  if (!selectedSize || !selectedColor) {
    alert("Please select size and color first ❗");
    return;
  }

  const cart = JSON.parse(localStorage.getItem("cart") || "[]");

  const item = {
    id: product.id,
    title: product.title,
    price: product.price,
    image: product.image_urls?.[0],
    size: selectedSize,
    color: selectedColor,
    qty
  };

  const existingIndex = cart.findIndex(
    (i: any) =>
      i.id === item.id &&
      i.size === item.size &&
      i.color === item.color
  );

  if (existingIndex > -1) {
    cart[existingIndex].qty += qty;
  } else {
    cart.push(item);
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  // ✅ IMPORTANT: header ko notify karo
  window.dispatchEvent(new Event("cartUpdated"));

  if (goCheckout) {
    router.push("/checkout");
  } else {
    alert("Added to cart ✅");
  }
}


  return (
    <div className="mt-6 space-y-4">
      {/* ================= QUANTITY ================= */}
      <div className="flex items-center gap-3">
        <span className="font-semibold">Quantity</span>

        <div className="flex items-center border rounded">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-3 py-1 text-lg"
          >
            −
          </button>

          <span className="px-4">{qty}</span>

          <button
            onClick={() => setQty((q) => q + 1)}
            className="px-3 py-1 text-lg"
          >
            +
          </button>
        </div>
      </div>

      {/* ================= ACTION BUTTONS ================= */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => addToCart(false)}
          className="px-6 py-3 rounded bg-black text-white w-full sm:w-auto"
        >
          Add to Cart
        </button>

        <button
          onClick={() => addToCart(true)}
          className="px-6 py-3 rounded border border-black text-black w-full sm:w-auto hover:bg-black hover:text-white transition"
        >
          Order Now
        </button>
      </div>
    </div>
  );
}
