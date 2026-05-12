import React from "react";
import { MdKeyboardArrowRight } from "react-icons/md";
import { MdArrowRightAlt } from "react-icons/md";
export function Hero() {
  return (
    <>
      <div className="flex flex-col md:flex-row gap-10 pl-23 pt-10">
        <div className=" md:w-1/6 w-full font-[poppins] text-base font-semibold">
          <div className="flex gap-3">
            <p>Woman’s Fashion</p>
            <MdKeyboardArrowRight />
          </div>
          <div className="flex gap-3 pt-2">
            <p>Men’s Fashion</p>
            <MdKeyboardArrowRight />
          </div>
          <p className="pt-2">Electronics</p>
          <p className="pt-2">Home & Lifestyle</p>
          <p className="pt-2">Medicine</p>
          <p className="pt-2">Sports & Outdoor</p>
          <p className="pt-2">Baby’s & Toys</p>
          <p className="pt-2">Groceries & Pets</p>
          <p className="pt-2">Health & Beauty</p>
        </div>

        <div className="md:w-5/6 w-full bg-black text-white flex flex-col md:flex-row justify-between items-center px-6 py-10 gap-6">
          {/* Left content */}
          <div>
            <div className="flex items-center gap-3">
              <img src="pic1.jpg" alt="" className="w-[50px]" />
              <p className="font-[poppins] font-normal">iPhone 14 Series</p>
            </div>

            <div className="font-semibold font-[inter] text-3xl md:text-5xl pt-3">
              <p>
                Up to 10% <br /> off Voucher
              </p>
            </div>

            <div className="flex pt-3 gap-2 items-center cursor-pointer">
              <p>Shop Now</p>
              <MdArrowRightAlt />
            </div>
          </div>

          {/* Right image */}
          <div>
            <img src="pic2.jpg" alt="" className="w-[250px] md:w-[350px] hidden md:block " />
          </div>
        </div>
      </div>
    </>
  );
}
