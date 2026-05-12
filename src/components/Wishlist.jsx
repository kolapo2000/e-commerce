import React from "react";
import { Top } from "./Top";
import Navbar from "./Navbar";
import { RiDeleteBin6Line } from "react-icons/ri";
import { GrFormView } from "react-icons/gr";
import { Footer } from "./Footer";
export function Wishlist() {
  return (
    <div>
      <Top />
      <Navbar />
      <div>
        <div className="flex flex-col md:flex-row justify-between py-10 px-20 gap-3">
          <p className="font-[poppins] font-normal text-xl">Wishlist (4)</p>
          <button className="border-1 font-[poppins] font-medium text-base border-gray-400 py-1 px-3 rounded">
            Move All To Bag
          </button>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 px-15">
          <div class="bg-white p-3 rounded shadow relative">
            <span class="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
              -35%
            </span>
            <div className="absolute top-2 right-2 flex flex-col gap-2">
              <button className="bg-white p-1 rounded-full shadow text-xs">
                <RiDeleteBin6Line />
              </button>
            </div>
            <img src="pic8.jpg" class="w-full h-40 object-contain" />

            <button class="w-full bg-black text-white py-2 mt-3 text-sm">
              🛒 Add To Cart
            </button>

            <h3 class="text-sm mt-2 font-medium">Gucci duffle bag</h3>
            <div class="text-sm">
              <span class="text-red-500 font-semibold">$960</span>
              <span class="line-through text-gray-400">$1160</span>
            </div>
          </div>

          <div class="bg-white p-3 rounded shadow relative">
            <div className="absolute top-2 right-2 flex flex-col gap-2">
              <button className="bg-white p-1 rounded-full shadow text-xs">
                <RiDeleteBin6Line />
              </button>
            </div>
            <img src="pic9.jpg" class="w-full h-40 object-contain" />

            <button class="w-full bg-black text-white py-2 mt-3 text-sm">
              🛒 Add To Cart
            </button>

            <h3 class="text-sm mt-2 font-medium">RGB liquid CPU Cooler</h3>
            <p class="text-red-500 font-semibold text-sm">$1960</p>
          </div>

          <div class="bg-white p-3 rounded shadow relative">
            <div className="absolute top-2 right-2 flex flex-col gap-2">
              <button className="bg-white p-1 rounded-full shadow text-xs">
                <RiDeleteBin6Line />
              </button>
            </div>
            <img src="pic18.jpg" class="w-full h-40 object-contain" />

            <button class="w-full bg-black text-white py-2 mt-3 text-sm">
              🛒 Add To Cart
            </button>

            <h3 class="text-sm mt-2 font-medium">GP11 Shooter USB Gamepad</h3>
            <p class="text-red-500 font-semibold text-sm">$550</p>
          </div>

          <div class="bg-white p-3 rounded shadow relative">
            <div className="absolute top-2 right-2 flex flex-col gap-2">
              <button className="bg-white p-1 rounded-full shadow text-xs">
                <RiDeleteBin6Line />
              </button>
            </div>
            <img src="pic19.jpg" class="w-full h-40 object-contain" />

            <button class="w-full bg-black text-white py-2 mt-3 text-sm">
              🛒 Add To Cart
            </button>

            <h3 class="text-sm mt-2 font-medium">Quilted Satin Jacket</h3>
            <p class="text-red-500 font-semibold text-sm">$750</p>
          </div>
        </div>

        <div class="flex justify-between items-center mt-10 mb-4 px-15">
          <div class="flex items-center gap-2">
            <div class="w-5 h-10 bg-red-500 rounded"></div>
            <h2 class="font-semibold text-lg">Just For You</h2>
          </div>

          <button class="border-1 border-gray-400 px-4 py-2 text-sm rounded">
            See All
          </button>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 px-15 pb-10">
          <div class="bg-white p-3 rounded shadow relative">
            <span class="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
              -35%
            </span>
            <div className="absolute top-2 right-2 flex flex-col gap-2">
              <button className="bg-white p-1 rounded-full shadow text-xl">
                <GrFormView />
              </button>
            </div>
            <img src="pic14.jpg" class="w-full h-40 object-contain" />

            <button class="w-full bg-black text-white py-2 mt-3 text-sm">
              🛒 Add To Cart
            </button>

            <h3 class="text-sm mt-2 font-medium">ASUS FHD Gaming Laptop</h3>
            <div class="text-sm">
              <span class="text-red-500 font-semibold">$960</span>
              <span class="line-through text-gray-400">$1160</span>
            </div>
          </div>

          <div class="bg-white p-3 rounded shadow relative">
            <div className="absolute top-2 right-2 flex flex-col gap-2">
              <button className="bg-white p-1 rounded-full shadow text-xl">
                <GrFormView />
              </button>
            </div>
            <img src="pic5.jpg" class="w-full h-40 object-contain" />

            <button class="w-full bg-black text-white py-2 mt-3 text-sm">
              🛒 Add To Cart
            </button>

            <h3 class="text-sm mt-2 font-medium">IPS LCD Gaming Monitor</h3>
            <p class="text-red-500 font-semibold text-sm">$1160</p>
          </div>

          <div class="bg-white p-3 rounded shadow relative">
            <span class="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
              NEW
            </span>
            <div className="absolute top-2 right-2 flex flex-col gap-2">
              <button className="bg-white p-1 rounded-full shadow text-xl">
                <GrFormView />
              </button>
            </div>
            <img src="pic3.jpg" class="w-full h-40 object-contain" />

            <button class="w-full bg-black text-white py-2 mt-3 text-sm">
              🛒 Add To Cart
            </button>

            <h3 class="text-sm mt-2 font-medium">HAVIT HV-G92 Gamepad</h3>
            <p class="text-red-500 font-semibold text-sm">$560</p>
          </div>

          <div class="bg-white p-3 rounded shadow relative">
            <div className="absolute top-2 right-2 flex flex-col gap-2">
              <button className="bg-white p-1 rounded-full shadow text-xl">
                <GrFormView />
              </button>
            </div>
            <img src="pic4.jpg" class="w-full h-40 object-contain" />

            <button class="w-full bg-black text-white py-2 mt-3 text-sm">
              🛒 Add To Cart
            </button>

            <h3 class="text-sm mt-2 font-medium">AK-900 Wired Keyboard</h3>
            <p class="text-red-500 font-semibold text-sm">$200</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
