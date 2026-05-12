import React from "react";
import { Top } from "./Top";
import Navbar from "./Navbar";
import { Footer } from "./Footer";

export function Login() {
  return (
    <>
      <Top />
      <Navbar />
      <div className="min-h-screen flex flex-col md:flex-row">
        <div className=" md:flex md:w-1/2 items-center justify-center">
          <img src="pic24.jpg" alt="" className="w-full object-contain" />
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center px-6">
          <div className="w-full max-w-md">
            <h2 className="text-4xl font-[inter] font-medium mb-2">
              Log in to your account
            </h2>

            <p className="font-[poppins] font-normal text-base mb-6">
              Enter your details below
            </p>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Email or Phone Number"
                className="w-full border-b border-gray-300 focus:outline-none focus:border-black py-2 bg-transparent font-[poppins] font-normal text-base"
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full border-b border-gray-300 focus:outline-none focus:border-black py-2 bg-transparent font-[poppins] font-normal text-base"
              />
            </form>

            <div className="flex items-center justify-between mt-6">
              <button
                type="submit"
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md transition font-[poppins] font-medium text-base"
              >
                Log In
              </button>

              <p className="text-red-500 cursor-pointer hover:underline font-[poppins] font-normal text-base">
                Forgot Password?
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
