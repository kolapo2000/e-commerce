import React from "react";
import { FaRegHeart } from "react-icons/fa";
import { GrFormView } from "react-icons/gr";
import { IoCartOutline } from "react-icons/io5";
export function FlashSalesCard(props) {
  return (
    <>
      <div className="bg-gray-50 p-4 rounded-lg relative space-y-3 hover:shadow-md transition">
        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
          {props.discount}
        </span>

        <div className="absolute top-2 right-2 flex flex-col gap-2">
          <button className="bg-white p-1 rounded-full shadow text-xs">
            <FaRegHeart />
          </button>
          <button className="bg-white p-1 rounded-full shadow text-xs">
            <GrFormView />
          </button>
        </div>

        <img
          src={props.image}
          alt={props.title}
          className="h-32 mx-auto object-contain"
        />

        <button className="w-full bg-black text-white py-2 rounded text-sm">
          🛒 Add To Cart
        </button>

        <h3 className="text-sm font-semibold text-gray-900">{props.title}</h3>

        <div className="flex items-center gap-2">
          <span className="text-red-500 font-bold">${props.price}</span>
          <span className="line-through text-gray-400 text-sm">
            ${props.oldPrice}
          </span>
        </div>

        <div className="text-yellow-400 text-sm">
          {"★".repeat(props.rating)}
          {"☆".repeat(5 - props.rating)}
          <span className="text-gray-500 ml-1 text-xs">({props.reviews})</span>
        </div>
      </div>
    </>
  );
}
