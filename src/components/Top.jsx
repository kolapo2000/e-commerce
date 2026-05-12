import React from "react";
import { FaAngleDown } from "react-icons/fa6";
export function Top() {
  return (
    <>
      <div className="bg-black text-white py-2">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 px-4">
          {/* Left text */}
          <div className="flex flex-col md:flex-row items-center gap-3 font-[poppins] text-center">
            <p className="text-sm">
              Summer Sale For All Swim Suits And Free Express Delivery - OFF
              50%!
            </p>
            <p className="font-semibold border-b-2 cursor-pointer">ShopNow</p>
          </div>

          {/* Right language */}
          <div className="hidden md:flex items-center gap-2 font-[poppins] text-sm">
            <p>English</p>
            <FaAngleDown />
          </div>
        </div>
      </div>
    </>
  );
}
