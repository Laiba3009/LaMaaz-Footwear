"use client";

import Link from "next/link";
import { FaSearch } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa6";
import { BiShoppingBag } from "react-icons/bi";
import { IoMenu } from "react-icons/io5";
import { RxCross1 } from "react-icons/rx";
import { useEffect, useState } from "react";
import TopTextSlider from "./TopTextSlider";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);

  // 🔁 LIVE CART COUNT
  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const count = cart.reduce((t: number, i: any) => t + i.qty, 0);
    setCartCount(count);
  };

  useEffect(() => {
    updateCartCount();
    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!search.trim()) return;
    window.location.href = `/products?search=${encodeURIComponent(search)}`;
  }

  return (
    <header className="w-full border-b bg-white relative z-40">
      <TopTextSlider />

      {/* ===== MAIN BAR ===== */}
      <div className="relative flex items-center px-4 py-4">

        {/* LEFT — MENU */}
        <div className="flex items-center">
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(true)}
          >
            <IoMenu />
          </button>
        </div>

        {/* CENTER — LOGO */}
        <Link
          href="/"
          className="
            absolute left-1/2 -translate-x-1/2
            md:static md:translate-x-0
            text-2xl md:text-3xl font-etalic tracking-wide
          "
        >
          Lamaaz<span className="text-gray-500"> Store</span>
        </Link>

        {/* CENTER NAV — DESKTOP */}
        <nav className="hidden md:flex gap-8 text-sm font-medium absolute left-1/2 -translate-x-1/2">
          <Link href="/products">New & Featured</Link>
          <Link href="/products">Men</Link>
          <Link href="/products">Women</Link>
          <Link href="/products">Kids</Link>
          <Link href="/products">Sale</Link>
          <Link href="/products">SNKRS</Link>
        </nav>

        {/* RIGHT — ICONS (ALWAYS VISIBLE) */}
        <div className="ml-auto flex items-center gap-4">

          {/* SEARCH (DESKTOP ONLY) */}
          <form
            onSubmit={handleSearch}
            className="hidden md:block relative"
          >
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="border rounded-full px-4 py-2 pr-9 text-sm w-56"
            />
            <button type="submit">
              <FaSearch className="absolute right-3 top-2.5 text-gray-500" />
            </button>
          </form>

          {/* HEART */}
          <FaRegHeart className="text-xl cursor-pointer" />

          {/* CART */}
          <Link href="/cart" className="relative">
            <BiShoppingBag className="text-2xl" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* ===== MOBILE SEARCH ===== */}
      <form onSubmit={handleSearch} className="md:hidden px-4 pb-4">
        <div className="relative">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products"
            className="w-full border rounded-full px-4 py-2 pr-10 text-sm"
          />
          <button type="submit">
            <FaSearch className="absolute right-4 top-2.5 text-gray-500" />
          </button>
        </div>
      </form>

      {/* ===== MOBILE MENU ===== */}
      <div
        className={`fixed inset-0 bg-black/50 transition ${
          menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className={`bg-white w-3/4 h-full p-6 transition-transform ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex justify-end mb-6">
            <button onClick={() => setMenuOpen(false)}>
              <RxCross1 className="text-xl" />
            </button>
          </div>

          <ul className="space-y-4 text-sm font-medium">
            <li><Link href="/products">New & Featured</Link></li>
            <li><Link href="/products">Men</Link></li>
            <li><Link href="/products">Women</Link></li>
            <li><Link href="/products">Kids</Link></li>
            <li><Link href="/products">Sale</Link></li>
            <li><Link href="/products">SNKRS</Link></li>
          </ul>
        </div>
      </div>
    </header>
  );
}
