import React from "react";
import { Top } from "./Top";
import { Link } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { FaRegHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { GoPerson } from "react-icons/go";
import { FaAngleUp } from "react-icons/fa";
import { useState } from "react";
import { Footer } from "./Footer";
export function Cart() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <Top />
      <div className="flex flex-col md:flex-row justify-between pt-10 pb-5 gap-3 px-25">
        <div>
          <h4 className="font-extrabold text-2xl font-[inter]">Exclusive</h4>
        </div>

        <ul className="hidden md:flex gap-6 font-[poppins]">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/sign">Sign Up</Link>
          </li>
        </ul>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="fixed top-23 right-6 mt-10 text-black md:hidden text-3xl"
        >
          ☰
        </button>

        {/* Mobile dropdown */}
        <div
          className={`fixed md:hidden absolute right-6 top-33 mt-9 z-50 rounded-md  transition ${
            isOpen ? "block" : "hidden"
          }`}
        >
          <ul className="flex flex-col gap-3 p-4">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/sign">Sign Up</Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col md:flex-row gap-5 ">
          <div className="flex gap-5 bg-gray-300 rounded-lg px-2 pt-1">
            <p className="font-[poppins] text-sm text-gray-600">
              What are you looking for?
            </p>
            <CiSearch className="mt-1" />
          </div>
          <Link to="/wishlist">
            <FaRegHeart className="mt-1" />
          </Link>
          <Link to="/cart">
            <IoCartOutline className="mt-1" />
          </Link>
          <Link to="/account">
            <GoPerson className="mt-1" />
          </Link>
        </div>
      </div>
      <p className="text-sm text-gray-500 mb-6 pl-20">
        Home / <span className="text-black font-medium">Cart</span>
      </p>

      <div className="px-6 py-4 hidden md:grid grid-cols-4 bg-white  rounded-md shadow-sm font-medium">
        <p>Product</p>
        <p>Price</p>
        <p>Quantity</p>
        <p className="text-right">Subtotal</p>
      </div>

      <div className=" space-y-4 mt-4">
        <div className="bg-white px-6 py-4 rounded-md shadow-sm flex flex-col md:grid md:grid-cols-4 items-center gap-4">
          <div className="flex items-center gap-3 w-full">
            <img src="/pic5.jpg" alt="" className="w-16 h-16 object-cover" />
            <p>LCD Monitor</p>
          </div>

          <p>$650</p>

          <input
            type="number"
            defaultValue={1}
            className="w-16 border rounded px-2 py-1 text-center"
          />

          <p className="md:text-right font-medium ">$650</p>
        </div>

        <div className="bg-white p-4 rounded-md shadow-sm flex flex-col md:grid md:grid-cols-4 items-center gap-4">
          <div className="flex items-center gap-3 w-full">
            <img src="/pic3.jpg" alt="" className="w-16 h-16 object-cover" />
            <p>HI Gamepad</p>
          </div>

          <p>$550</p>

          <input
            type="number"
            defaultValue={2}
            className="w-16 border rounded px-2 py-1 text-center"
          />

          <p className="md:text-right font-medium">$1100</p>
        </div>
      </div>

      <div className=" px-6 py-3 flex flex-col md:flex-row justify-between mt-6 gap-4">
        <button className="border px-6 py-2 rounded hover:bg-gray-100">
          Return To Shop
        </button>
        <button className="border px-6 py-2 rounded hover:bg-gray-100">
          Update Cart
        </button>
      </div>

      <div className="w-full py-10 ">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
          <div className="flex items-center gap-4 w-full lg:w-auto">
            <input
              type="text"
              placeholder="Coupon Code"
              className="border-1 rounded px-4 py-3 w-64 outline-none"
            />
            <button className="bg-red-500 text-white px-6 py-3 rounded">
              Apply Coupon
            </button>
          </div>

          <div className="w-full max-w-md border-2  rounded-md p-6 bg-white">
            <h2 className="text-lg font-semibold mb-6">Cart Total</h2>

            <div className="flex justify-between items-center pb-4 border-b border-gray-300">
              <span className="text-gray-700">Subtotal:</span>
              <span className="text-gray-900">$1750</span>
            </div>

            <div className="flex justify-between items-center py-4 border-b border-gray-300">
              <span className="text-gray-700">Shipping:</span>
              <span className="text-gray-900">Free</span>
            </div>

            <div className="flex justify-between items-center pt-4 mb-6">
              <span className="text-gray-900 font-medium">Total:</span>
              <span className="text-gray-900 font-medium">$1750</span>
            </div>
            <Link to="/checkout">
              <button className="w-full bg-red-500 text-white py-3 rounded">
                Proceed to checkout
              </button>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
