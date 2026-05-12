import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { ExploreProduct } from "./ExploreProduct";
import { ProductPage } from "./ProductPage";
<meta
  http-equiv="Content-Security-Policy"
  content="font-src 'self' *.vercel.com *.gstatic.com vercel.live *.vercel-storage.com;"
></meta>;
export function HeroSection() {
  const ExploreData = [
    {
      id: 1,
      image: "pic12.jpg",
      title: "Breed Dry Dog Food",
      price: 100,
      rating: 3,
      reviews: 35,
    },
    {
      id: 2,
      image: "pic13.jpg",
      title: "CANON EOS DSLR Camera",
      price: 360,
      rating: 4,
      reviews: 95,
    },
    {
      id: 3,
      image: "pic14.jpg",
      title: "ASUS FHD Gaming Laptop",
      price: 700,
      rating: 5,
      reviews: 325,
    },
    {
      id: 4,
      image: "pic15.jpg",
      title: "Curology Product Set ",
      price: 500,
      rating: 4,
      reviews: 145,
    },
    {
      id: 5,
      image: "pic16.jpg",
      title: "Kids Electric Car",
      price: 960,
      rating: 5,
      reviews: 65,
    },
    {
      id: 6,
      image: "pic17.jpg",
      title: "Jr. Zoom Soccer Cleats",
      price: 1160,
      rating: 5,
      reviews: 35,
    },
    {
      id: 7,
      image: "pic18.jpg",
      title: "GP11 Shooter USB Gamepad",
      price: 660,
      rating: 4,
      reviews: 55,
    },
    {
      id: 8,
      image: "pic19.jpg",
      title: "Quilted Satin Jacket",
      price: 660,
      rating: 4,
      reviews: 55,
    },
  ];

  const PageData = [
    {
      id: 1,
      image: "pic20.jpg",
      title: "PlayStation 5",
      description: "Black and White version of the PS5 coming out on sale.",
      button: "Shop Now",
    },
    {
      id: 2,
      image: "pic21.jpg",
      title: "Women’s Collections",
      description: "Featured woman collections that give you another vibe.",
      button: "Shop Now",
    },
    {
      id: 3,
      image: "pic22.jpg",
      title: "Speakers",
      description: "Amazon wireless speakers",
      button: "Shop Now",
    },
    {
      id: 4,
      image: "pic23.jpg",
      title: "Perfume",
      description: "GUCCI INTENSE OUD EDP",
      button: "Shop Now",
    },
  ];
  return (
    <>
      <div className="relative text-white bg-black w-full h-[350px] mt-10 overflow-hidden">
        {/* Left content */}
        <div className="pl-10 pt-10">
          <p className="font-[poppins] font-semibold text-base text-green-400 pb-5">
            Categories
          </p>

          <p className="font-[inter] text-3xl md:text-4xl pb-5">
            Enhance Your <br /> Music Experience
          </p>

          {/* Timer */}
          <div className="flex gap-4 pb-10 flex-wrap">
            <div className="bg-white text-black w-16 h-16 flex flex-col items-center justify-center rounded-full font-[poppins]">
              <span className="font-semibold text-base">23</span>
              <span className="text-xs font-bold">Hours</span>
            </div>

            <div className="bg-white text-black w-16 h-16 flex flex-col items-center justify-center rounded-full font-[poppins]">
              <span className="font-semibold text-base">05</span>
              <span className="text-xs font-bold">Days</span>
            </div>

            <div className="bg-white text-black w-16 h-16 flex flex-col items-center justify-center rounded-full font-[poppins]">
              <span className="font-semibold text-base">59</span>
              <span className="text-xs font-bold">Minutes</span>
            </div>

            <div className="bg-white text-black w-16 h-16 flex flex-col items-center justify-center rounded-full font-[poppins]">
              <span className="font-semibold text-base">35</span>
              <span className="text-xs font-bold">Seconds</span>
            </div>
          </div>

          <button className="bg-green-700 py-2 px-5 rounded-xl font-[poppins] font-medium text-base hover:bg-green-800 transition">
            Buy Now!
          </button>
        </div>

        {/* Image */}
        <div className="absolute right-5 bottom-0 hidden md:block">
          <img src="pic11.jpg" alt="" className="w-[450px] lg:w-[600px]" />
        </div>
      </div>
      <div className="flex gap-5 pl-22 pt-20">
        <div className="w-[20px] h-[40px] bg-red-500 rounded-sm"></div>
        <p className="text-red-500 font-[poppins] text-base mt-2 font-semibold">
          Our Products
        </p>
      </div>
      <div className="flex justify-between">
        <div className="pl-20 pt-5 font-[inter] font-semibold text-4xl">
          <p>Explore Our Products</p>
        </div>
        <div className=" hidden md:flex gap-2 pr-20">
          <FaArrowLeft className="bg-gray-300 rounded-xl text-3xl" />
          <div>
            <FaArrowRight className="bg-gray-300 rounded-xl text-3xl" />
          </div>
        </div>
      </div>
      <div className="grid  sm:grid-cols-2 lg:grid-cols-4 gap-10 px-15 pt-20">
        {ExploreData.map((data) => (
          <ExploreProduct
            key={data.id}
            image={data.image}
            title={data.title}
            price={data.price}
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
      <div className="flex gap-5 pl-22 pt-20">
        <div className="w-[20px] h-[40px] bg-red-500 rounded-sm"></div>
        <p className="text-red-500 font-[poppins] text-base mt-2 font-semibold">
          Featured
        </p>
      </div>
      <div className="">
        <div className="pl-20 pt-5 font-[inter] font-semibold text-4xl">
          <p>New Arrival</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-4 px-6 pt-20">
        {PageData.map((data) => (
          <ProductPage
            key={data.id}
            image={data.image}
            title={data.title}
            description={data.description}
            button={data.button}
          />
        ))}
      </div>
      <div className="py-12 px-6">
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
    </>
  );
}
