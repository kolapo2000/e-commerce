import React from "react";
import { Top } from "./Top";
import Navbar from "./Navbar";
import { DashboardCard } from "./DashboardCard";
import { GiShop } from "react-icons/gi";
import { PiCurrencyCircleDollar } from "react-icons/pi";
import { FaShoppingBag } from "react-icons/fa";
import { TbMoneybag } from "react-icons/tb";
import { ProfileCard } from "./ProfileCard";
import { Footer } from "./Footer";
export function About() {
  const DashboardData = [
    {
      id: 1,
      icon: <GiShop />,
      title: "10.5k",
      content: "Sallers active our site",
    },
    {
      id: 2,
      icon: <PiCurrencyCircleDollar />,
      title: "33k",
      content: "Mopnthly Produduct Sale",
    },
    {
      id: 3,
      icon: <FaShoppingBag />,
      title: "45.5k",
      content: "Customer active in our site",
    },
    {
      id: 4,
      icon: <TbMoneybag />,
      title: "25k",
      content: "Anual gross sale in our site",
    },
  ];

  const ProfileData = [
    {
      id: "1",
      image: "pic26.jpg",
      name: "Tom Cruise",
      role: "Founder & Chairman",
    },
    {
      id: "2",
      image: "pic27.jpg",
      name: "Emma Watson",
      role: "Managing Director",
    },
    {
      id: "3",
      image: "pic28.jpg",
      name: "Will Smith",
      role: "Product Designer",
    },
  ];
  return (
    <div>
      <Top />
      <Navbar />
      <div className="flex gap-3 pl-25 pt-10">
        <p className="font-[poppins] text-gray-400 font-normal text-sm">Home</p>
        <p className="font-[poppins]  font-normal text-sm">/</p>
        <p className="font-[poppins]  font-normal text-sm">About</p>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-10 px-6 md:px-20 pt-10">
        <div className="pt-10 md:pt-20 max-w-2xl">
          <h3 className="font-[inter] font-semibold text-4xl md:text-[54px]">
            Our Story
          </h3>

          <p className="font-[poppins] text-base font-normal pb-5 pt-3 text-gray-700">
            Launched in 2015, Exclusive is South Asia’s premier online shopping
            marketplace with an active presence in Bangladesh. Supported by a
            wide range of tailored marketing, data and service solutions,
            Exclusive has 10,500 sellers and 300 brands and serves 3 million
            customers across the region.
          </p>

          <p className="font-[poppins] text-base font-normal text-gray-700">
            Exclusive has more than 1 Million products to offer, growing very
            fast. It offers a diverse assortment in categories ranging from
            consumer goods.
          </p>
        </div>

        <img
          src="pic25.jpg"
          alt=""
          className="w-full md:w-[500px] h-auto rounded-lg"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 px-6 md:px-20 pt-20 font-[poppins] text-base font-normal">
        {DashboardData.map((data) => (
          <DashboardCard
            key={data.id}
            icon={data.icon}
            content={data.content}
            title={data.title}
          />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-6 md:px-20 pt-10">
        {ProfileData.map((data) => (
          <ProfileCard
            key={data.id}
            image={data.image}
            name={data.name}
            role={data.role}
          />
        ))}
      </div>
      <div className="flex gap-2 mt-10 justify-center">
        <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
        <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
        <span className="w-3 h-3 bg-red-500 rounded-full"></span>
        <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
        <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
      </div>
      <div className="py-12 px-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div>
            <div className="w-16 h-16 mx-auto rounded-full bg-black text-white flex items-center justify-center text-2xl">
              🚚
            </div>
            <h3 className="mt-4 font-semibold text-lg">
              FREE AND FAST DELIVERY
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Free delivery for all orders over $140
            </p>
          </div>

          <div>
            <div className="w-16 h-16 mx-auto rounded-full bg-black text-white flex items-center justify-center text-2xl">
              🎧
            </div>
            <h3 className="mt-4 font-semibold text-lg">
              24/7 CUSTOMER SERVICE
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Friendly 24/7 customer support
            </p>
          </div>

          <div>
            <div className="w-16 h-16 mx-auto rounded-full bg-black text-white flex items-center justify-center text-2xl">
              ✔️
            </div>
            <h3 className="mt-4 font-semibold text-lg">MONEY BACK GUARANTEE</h3>
            <p className="text-gray-500 text-sm mt-1">
              We return money within 30 days
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
