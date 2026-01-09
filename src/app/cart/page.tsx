"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaTrash } from "react-icons/fa";

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(storedCart);
  }, []);

  function increaseQty(index: number) {
    const updated = [...cart];
    updated[index].qty += 1;
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  }

  function decreaseQty(index: number) {
    const updated = [...cart];
    if (updated[index].qty > 1) {
      updated[index].qty -= 1;
      setCart(updated);
      localStorage.setItem("cart", JSON.stringify(updated));
    }
  }

  function removeItem(index: number) {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  }

  const cartCount = cart.reduce((total, item) => total + item.qty, 0);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Shopping Cart</h1>
        <p className="text-sm text-gray-600">
          Items in cart: <span className="font-semibold">{cartCount}</span>
        </p>
      </div>

      {cart.length === 0 && (
        <p className="text-center text-gray-500">Your cart is empty 🛒</p>
      )}

      {/* Cart Items */}
      <div className="space-y-6">
        {cart.map((item, i) => (
          <div
            key={i}
            className="flex gap-4 border rounded-lg p-4 shadow-sm"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              className="h-24 w-24 object-cover rounded-md"
            />

            {/* Info */}
            <div className="flex-1">
              <h2 className="font-semibold text-lg">{item.title}</h2>
              <p className="text-sm text-gray-500">
                Size: {item.size} | Color: {item.color}
              </p>

              <div className="flex justify-between items-center mt-4">
                {/* Price */}
               <p className="text-lg font-bold">
  <span className="text-black font-italic ">Rs.</span>
  <span className="text-green-600 font-italic">{item.price}</span>
</p>


                {/* Qty + Trash */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center border rounded">
                    <button
                      onClick={() => decreaseQty(i)}
                      className="px-3 py-1 text-lg hover:bg-gray-100"
                    >
                      −
                    </button>
                    <span className="px-4 font-semibold">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => increaseQty(i)}
                      className="px-3 py-1 text-lg hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(i)}
                    className="text-red-600 hover:text-red-800"
                    title="Remove item"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      {cart.length > 0 && (
        <div className="mt-8 border-t pt-6 flex justify-between items-center">
          <div>
            <p className="text-lg font-bold text-black">
               <span className="text-black">Rs.</span>
              <span className="text-green-600">{subtotal}</span>
            </p>
     
            <p className="text-sm text-gray-500">
              Shipping & taxes calculated at checkout
            </p>
          </div>

          <Link href="/checkout">
            <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition">
              Proceed to Checkout
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
