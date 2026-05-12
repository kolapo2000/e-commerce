import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { FlashSalesCard } from "./FlashSalesCard";
export function FlashSales() {
  const FlashData = [
    {
      id: 1,
      image: "pic3.jpg",
      title: "HAVIT HV-G92 Gamepad",
      price: 120,
      oldPrice: 160,
      discount: "-40%",
      rating: 5,
      reviews: 88,
    },
    {
      id: 2,
      image: "pic4.jpg",
      title: "AK-900 Wired Keyboard",
      price: 960,
      oldPrice: 1160,
      discount: "-40%",
      rating: 4,
      reviews: 75,
    },
    {
      id: 3,
      image: "pic5.jpg",
      title: "IPS LCD Gaming Monitor",
      price: 370,
      oldPrice: 400,
      discount: "-40%",
      rating: 5,
      reviews: 99,
    },
    {
      id: 4,
      image: "pic6.jpg",
      title: "S-Series Comfort Chair ",
      price: 375,
      oldPrice: 400,
      discount: "-40%",
      rating: 5,
      reviews: 99,
    },
  ];
  return (
    <>
      <div className="flex gap-5 pl-22 pt-20">
        <div className="w-[20px] h-[40px] bg-red-500 rounded-sm"></div>
        <p className="text-red-500 font-[poppins] text-base mt-2 font-semibold">
          Today’s
        </p>
      </div>
      <div className="  ">
        <div className="flex flex-col justify-between gap-10 pt-5 pl-20  ">
          <p className="font-[inter] font-semibold text-4xl ">Flash Sales</p>
          <div className="flex  pr-1 gap-5">
            <div>
              <p className="font-[poppins] text-xs font-medium">Days</p>
              <p className="font-[inter] font-bold text-3xl">03</p>
            </div>
            <div>
              <p className="mt-5 text-red-500">:</p>
            </div>
            <div>
              <p className="font-[poppins] text-xs font-medium">Hours</p>
              <p className="font-[inter] font-bold text-3xl">23</p>
            </div>
            <div>
              <p className="mt-5 text-red-500">:</p>
            </div>
            <div>
              <p className="font-[poppins] text-xs font-medium">Minutes</p>
              <p className="font-[inter] font-bold text-3xl">19</p>
            </div>
            <div>
              <p className="mt-5 text-red-500">:</p>
            </div>
            <div>
              <p className="font-[poppins] text-xs font-medium">Seconds</p>
              <p className="font-[inter] font-bold text-3xl">56</p>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="grid  sm:grid-cols-2 lg:grid-cols-4 gap-10 px-15 pt-20">
          {FlashData.map((data) => (
            <FlashSalesCard
              key={data.id}
              image={data.image}
              title={data.title}
              price={data.price}
              oldPrice={data.oldPrice}
              discount={data.discount}
              rating={data.rating}
              reviews={data.reviews}
            />
          ))}
        </div>
        <div className="flex justify-center mt-8 py-15">
          <button className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600">
            View All Products
          </button>
        </div>
        <hr className="text-gray-400 mr-35 ml-35 " />
      </div>
      <div className="flex gap-5 pl-22 pt-20">
        <div className="w-[20px] h-[40px] bg-red-500 rounded-sm"></div>
        <p className="text-red-500 font-[poppins] text-base mt-2 font-semibold">
          Categories
        </p>
      </div>
      <div className="flex flex-col md:flex-row  justify-between">
        <div className="pl-20 pt-5 font-[inter] font-semibold text-4xl">
          <p>Browse By Category</p>
        </div>
        <div className=" hidden md:flex gap-2 pr-20">
          <FaArrowLeft className="bg-gray-300 rounded-xl text-3xl" />
          <div>
            <FaArrowRight className="bg-gray-300 rounded-xl text-3xl" />
          </div>
        </div>
      </div>
    </>
  );
}
