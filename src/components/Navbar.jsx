import React from "react";
import { CiSearch } from "react-icons/ci";
import { FaRegHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { GoPerson } from "react-icons/go";
import { useState } from "react";
import { MdOutlineLocalMall } from "react-icons/md";
import { MdOutlineCancel } from "react-icons/md";
import { CiStar } from "react-icons/ci";
import { BiLogOut } from "react-icons/bi";
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <>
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
          <div className="relative inline-block">
            <button
              onClick={() => setOpen(!open)}
              className="w-10 h-10 text-black  rounded-full flex items-center justify-center"
            >
              <GoPerson className="mb-3" />
            </button>

            {open && (
              <div
                className="absolute right-0 mt-3 w-64 rounded-xl p-4 text-white shadow-lg 
                        bg-gradient-to-br from-gray-600 to-gray-900"
              >
                <ul className="space-y-4  ">
                  <Link to="/account">
                    <li className="flex items-center gap-3 cursor-pointer hover:opacity-80">
                      <GoPerson /> Manage My Account
                    </li>
                  </Link>
                  <li className="flex items-center gap-3 cursor-pointer hover:opacity-80">
                    <MdOutlineLocalMall /> My Order
                  </li>
                  <li className="flex items-center gap-3 cursor-pointer hover:opacity-80">
                    <MdOutlineCancel />
                    My Cancellations
                  </li>
                  <li className="flex items-center gap-3 cursor-pointer hover:opacity-80">
                    <CiStar /> My Reviews
                  </li>
                  <li className="flex items-center gap-3 cursor-pointer hover:opacity-80">
                    <BiLogOut /> Logout
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
      <hr className="text-gray-400" />
    </>
  );
}

export default Navbar;
