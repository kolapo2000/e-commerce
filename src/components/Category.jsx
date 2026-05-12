import React from "react";
import { CategoryCard } from "./CategoryCard";
import { IoCameraOutline } from "react-icons/io5";
import { IoIosPhonePortrait } from "react-icons/io";
import { HiOutlineDesktopComputer } from "react-icons/hi";
import { BsSmartwatch } from "react-icons/bs";
import { TbDeviceGamepad } from "react-icons/tb";
import { TbHeadphones } from "react-icons/tb";
import { ProductCard } from "./ProductCard";

export function Category() {
  const CategoryData = [
    {
      id: 1,
      icon: <IoIosPhonePortrait />,
      title: "Phones",
    },
    {
      id: 2,
      icon: <HiOutlineDesktopComputer />,
      title: "Computers",
    },
    {
      id: 3,
      icon: <BsSmartwatch />,
      title: "SmartWatch",
    },
    {
      id: 4,
      icon: <IoCameraOutline />,
      title: "Camera",
    },
    {
      id: 5,
      icon: <TbHeadphones />,
      title: "HeadPhones",
    },
    {
      id: 6,
      icon: <TbDeviceGamepad />,
      title: "Gaming",
    },
  ];

  const ProductData = [
    {
      id: 1,
      image: "pic7.jpg",
      title: "The north coat",
      price: 260,
      oldPrice: 360,
      rating: 5,
      reviews: 65,
    },
    {
      id: 2,
      image: "pic8.jpg",
      title: "Gucci duffle bag",
      price: 960,
      oldPrice: 1160,
      rating: 4,
      reviews: 65,
    },
    {
      id: 3,
      image: "pic9.jpg",
      title: "RGB liquid CPU Cooler",
      price: 160,
      oldPrice: 170,
      rating: 4,
      reviews: 65,
    },
    {
      id: 4,
      image: "pic10.jpg",
      title: "Small BookSelf ",
      price: 360,
      rating: 5,
      reviews: 65,
    },
  ];
  return (
    <>
      <div className="grid gap-5 md:gap-4 sm:grid-cols-1 lg:grid-cols-6 py-12 pl-20 font-[poppins] font-normal text-base ">
        {CategoryData.map((data) => (
          <CategoryCard key={data.id} icon={data.icon} title={data.title} />
        ))}
      </div>
      <hr className="text-gray-400 mr-20 ml-20 " />
      <div className="flex gap-5 pl-22 pt-20">
        <div className="w-[20px] h-[40px] bg-red-500 rounded-sm"></div>
        <p className="text-red-500 font-[poppins] text-base mt-2 font-semibold">
          This Month
        </p>
      </div>
      <div className="flex flex-col md:flex-row gap-5 justify-between pt-5">
        <div className="font=[inter] font-semi-bold text-4xl pl-20">
          <p>Best Selling Products</p>
        </div>
        <button className="mx-auto md:mr-20 border rounded-xl px-5 py-2 bg-red-700 text-white font-[poppins] font-medium text-base hover:bg-red-800 transition">
          View All
        </button>
      </div>
      <div>
        <div className="grid  sm:grid-cols-2 lg:grid-cols-4 gap-10 px-15 pt-20">
          {ProductData.map((data) => (
            <ProductCard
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
      </div>
    </>
  );
}
