"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type CartItem = {
  id: string;
  title: string;
  price: number;
  qty: number;
  size: string;
  color: string;
  image: string; // ✅ ADD IMAGE
};

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    address: ""
  });

  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) setCart(JSON.parse(stored));
  }, []);

  // ✅ TOTAL CALCULATION
  const subtotal = cart.reduce(
    (sum, i) => sum + i.price * i.qty,
    0
  );

  const delivery = subtotal > 3000 ? 0 : 250;
  const total_price = subtotal + delivery;

  async function placeOrder() {
    if (!form.name || !form.phone || !form.address) {
      alert("Please fill all address fields");
      return;
    }

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("orders").insert({
      items: cart,
      subtotal,
      delivery_charges: delivery,
      total_price: total_price,
      payment_method: "cash_on_delivery",
      name: form.name,
      phone: form.phone,
      city: form.city,
      address: form.address,
      status: "pending"
    });

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      localStorage.removeItem("cart");
      alert("Order placed successfully (Cash on Delivery) ✅");
      window.location.href = "/";
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-6 grid md:grid-cols-2 gap-6">
      {/* ================= ADDRESS ================= */}
      <div>
        <h1 className="text-2xl font-bold mb-6">Checkout</h1>

        <div className="border p-4 rounded mb-6">
          <h2 className="font-semibold mb-3">Delivery Address</h2>

          <input
            placeholder="Full Name"
            className="border p-2 w-full mb-2"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
          <input
            placeholder="Phone Number"
            className="border p-2 w-full mb-2"
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
          />
          <input
            placeholder="City"
            className="border p-2 w-full mb-2"
            onChange={(e) =>
              setForm({ ...form, city: e.target.value })
            }
          />
          <textarea
            placeholder="Complete Address"
            className="border p-2 w-full"
            onChange={(e) =>
              setForm({ ...form, address: e.target.value })
            }
          />
        </div>

        {/* PAYMENT */}
        <div className="border p-4 rounded bg-gray-50">
          <h2 className="font-semibold mb-2">Payment Method</h2>
          <p className="text-sm text-gray-600">
            Cash on Delivery (COD) — Pay when your order arrives.
          </p>
        </div>
      </div>

      {/* ================= ORDER SUMMARY ================= */}
      <div className="border p-4 rounded">
        <h2 className="font-semibold mb-4">Order Summary</h2>

        {/* PRODUCTS LIST */}
        {cart.map((item, i) => (
          <div key={i} className="flex gap-3 mb-4 border-b pb-3">
            {/* ✅ IMAGE FIX */}
            <img
              src={item.image}
              className="h-16 w-16 object-cover rounded"
            />

            <div className="flex-1">
              <p className="font-medium">{item.title}</p>
              <p className="text-sm text-gray-600">
                Size: {item.size} | Color: {item.color}
              </p>
              <p className="text-sm">
                {item.qty} × Rs {item.price}
              </p>
            </div>

            <p className="font-semibold">
              Rs {item.price * item.qty}
            </p>
          </div>
        ))}

        {/* TOTALS */}
        <div className="flex justify-between mt-3">
          <span>Subtotal</span>
          <span>Rs {subtotal}</span>
        </div>

        <div className="flex justify-between mt-2">
          <span>Delivery Charges</span>
          <span>
            {delivery === 0 ? "Free" : `Rs ${delivery}`}
          </span>
        </div>

        <div className="flex justify-between font-bold mt-3 text-lg">
          <span>Total</span>
          <span>Rs {total_price}</span>
        </div>

        <button
          disabled={loading}
          onClick={placeOrder}
          className="mt-5 w-full bg-black text-white py-3 rounded disabled:opacity-60"
        >
          {loading ? "Placing Order..." : "Place Order (COD)"}
        </button>
      </div>
    </div>
  );
}
