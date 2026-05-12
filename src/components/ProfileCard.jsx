import React from "react";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
export function ProfileCard(props) {
  return (
    <>
      <div className="bg-gray-100 rounded-xl  p-4 w-80  ">
        <img
          src={props.image}
          alt=""
          className="w-[236px] h-[391px]  rounded-lg  "
        />
    
      <div className=" text-center">
        <h2 className="text-[32px] font-semibold">{props.name}</h2>
        <p className="text-gray-500 text-sm mb-3">{props.role}</p>

        <div className="flex justify-center gap-4 text-gray-600">
          <FaTwitter className="cursor-pointer hover:text-black" />
          <FaInstagram className="cursor-pointer hover:text-black" />
          <FaLinkedin className="cursor-pointer hover:text-black" />
        </div>
        </div>
      </div>
      
    </>
  );
}
