'use client';
import Image from 'next/image';
import Link from 'next/link';
import { FaSearch } from 'react-icons/fa';
import { FaRegHeart } from 'react-icons/fa6';
import { BiShoppingBag } from 'react-icons/bi';
import { IoMenu } from 'react-icons/io5';
import { RxCross1 } from 'react-icons/rx';
import { useState, useEffect } from 'react';
import TopTextSlider from './TopTextSlider';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const [cart, setCart] = useState<any[]>([]);

useEffect(() => {
  const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
  setCart(storedCart);
}, []);
const cartCount = cart.reduce(
  (total, item) => total + item.qty,
  0
);


  return (
    <div>
      <header>

       <TopTextSlider />

        <div className="bg-[#F5F5F5] flex justify-between items-center px-4 py-2 sm:text-xs text-[8px] font-medium text-gray-500">
          {/* Right side links for large screens */}
          <div className="hidden sm:flex gap-2">
          <Link href="/cart" className="hover:text-gray-800 pr-2 text-[15px]">
            Shopping Cart
            </Link>
            <Link href="/checkout" className="hover:text-gray-800 pr-2 text-[15px]">
              Checkout
            </Link>
            <Link
              href="/contact-us"
              className="hover:text-gray-800 pr-2 text-[15px]"
            >
              Help
            </Link>
            <Link href="/join-us" className="hover:text-gray-800 pr-2 text-[15px]">
              Join Us
            </Link>
            <Link href="/login" className="hover:text-gray-800 text-[15px]">
              Sign In
            </Link>
          </div>
        </div>
>>>>>>> de9cc8a138fab80a9839282d6792b2ef14734015

        {/* Main navigation */}
        <div className="flex flex-wrap justify-between items-center px-4 py-4">
          {/* Left section (Logo) */}
         <div className="text-2xl md:text-3xl font-italic tracking-wide text-black cursor-pointer">
  Lamaaz<span className="text-gray-600"> Store</span>
</div>

          {/* Center section (Navigation Links) for large screens */}
          <nav className="hidden sm:flex gap-4 text-[14px] font-medium md:text-[16px] text-gray-700">
            <Link href="/hero" className="hover:text-black whitespace-nowrap">
              New Featured
            </Link>
            <Link
              href="/products"
              className="hover:text-black whitespace-nowrap"
            >
              Men
            </Link>
            <Link
              href="/products"
              className="hover:text-black whitespace-nowrap"
            >
              Women
            </Link>
            <Link
              href="/products"
              className="hover:text-black whitespace-nowrap"
            >
              Kids
            </Link>
            <Link
              href="/products"
              className="hover:text-black whitespace-nowrap"
            >
              Sale
            </Link>
            <Link
              href="/products"
              className="hover:text-black whitespace-nowrap"
            >
              Help
            </Link>
              <Link
              href="/products"
              className="hover:text-black whitespace-nowrap"
            >
              Sign In
            </Link>
          </nav>

          {/* Right section (Search, Wishlist, Cart) */}
          <div className="flex items-center gap-4 mt-4 sm:mt-0">
            {/* Search Bar */}
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Search"
                className="border border-gray-300 rounded-full pl-4 pr-10 py-2 text-sm focus:outline-none"
              />
              <FaSearch className="absolute right-3 top-2.5 text-gray-500" />
            </div>
            <FaRegHeart className="text-gray-700 sm:w-[24px] sm:h-[24px] w-[16px] h-[16px] cursor-pointer hover:text-black" />
  <Link href="/cart" className="relative hover:text-gray-800">
  <BiShoppingBag className="text-gray-700 sm:w-[24px] sm:h-[24px] w-[16px] h-[16px]" />

  {cartCount > 0 && (
    <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
      {cartCount}
    </span>
  )}
</Link>


          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="block sm:hidden px-4 mt-2">
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="border border-gray-300 rounded-full pl-4 pr-10 py-2 text-sm focus:outline-none w-full"
            />
            <FaSearch className="absolute right-3 top-2.5 text-gray-500" />
          </div>
        </div>
      </header>

      {/* Mobile Menu Button - Positioned at the top-right of the header */}
      <div
        className="sm:hidden block text-3xl text-black cursor-pointer absolute right-4 top-4 z-10"
        onClick={toggleMenu}
      >
        <IoMenu />
      </div>

      {/* Mobile Menu Sidebar */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-50 transition-transform duration-300 ease-in-out ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div
          className={`bg-white w-3/4 h-full p-6 transition-transform duration-300 ease-in-out transform overflow-y-scroll ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          {/* Cross Icon - Positioned at the top right of the sidebar */}
          <div className="flex justify-end items-center">
            <Link href="#" onClick={toggleMenu}>
              <RxCross1 className="text-xl" />
            </Link>
          </div>

          {/* Search Bar inside the Sidebar */}
          <div className="flex px-4 py-3 mt-6 rounded-full w-[96%] bg-light-gray">
            <FaSearch />
            <input
              className="pl-4 focus-visible:outline-none w-[64%] bg-light-gray"
              type="text"
              placeholder="Search"
            />
          </div>

          {/* Sidebar Links */}
          <ul className="space-y-6 mt-6">
            <li>
              <Link href="/hero" onClick={toggleMenu}>
                New & Featured
              </Link>
            </li>
            <li className="border-t-2 pt-6">
              <Link href="/cart" onClick={toggleMenu}>
                Shopping Cart
              </Link>
              </li>
              <li className="border-t-2 pt-6">
              <Link href="/checkout" onClick={toggleMenu}>
                Checkout
              </Link>
              </li>
            <li>
              <Link href="/products" onClick={toggleMenu}>
                Men
              </Link>
            </li>
            <li>
              <Link href="/products" onClick={toggleMenu}>
                Women
              </Link>
            </li>
            <li>
              <Link href="/products" onClick={toggleMenu}>
                Kids
              </Link>
            </li>
            <li>
              <Link href="/products" onClick={toggleMenu}>
                Sale
              </Link>
            </li>
            <li>
              <Link href="/products" onClick={toggleMenu}>
                Sneakers
              </Link>
            </li>
            <li>
              <Link href="/contact-us" onClick={toggleMenu}>
                Help
              </Link>
            </li>
            <li>
              <Link href="/join-us" onClick={toggleMenu}>
                Join Us
              </Link>
            </li>
            <li>
              <Link href="/login" onClick={toggleMenu}>
                Sign In
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

 
