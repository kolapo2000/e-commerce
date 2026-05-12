import React from "react";
import { Top } from "./Top";
import Navbar from "./Navbar";
import { Footer } from "./Footer";
import { Link } from "react-router-dom";
export function Sign() {
  return (
    <>
      <Top />
      <Navbar />
      <div className="min-h-screen flex flex-col md:flex-row">
        <div className=" md:flex md:w-1/2 items-center justify-center ">
          <img
            src="pic24.jpg"
            alt=""
            className="w-full object-contain"
          />
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">
            <h2 className="text-4xl mb-2 font-[inter] font-medium">
              Create an account
            </h2>

            <p className=" mb-6 font-[poppins] font-normal text-base">
              Enter your details below
            </p>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full border-b border-gray-300 focus:outline-none focus:border-black py-2 bg-transparent font-[poppins] font-normal text-base"
              />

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

              <button
                type="submit"
                className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-md transition font-[poppins] font-medium text-base"
              >
                Create Account
              </button>
            </form>

            <button className="w-full mt-4 border font-[poppins] font-normal text-base py-3 rounded-md flex items-center justify-center gap-2 hover:bg-gray-50 transition">
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="google"
                className="w-5 h-5"
              />
              Sign up with Google
            </button>

            <p className=" text-gray-500 mt-6 text-center font-[poppins] font-normal text-base">
              Already have an account?{" "}
              <Link to="/login">
                <span className="text-black font-medium cursor-pointer hover:underline font-[poppins] font-normal text-base">
                  Log in
                </span>
              </Link>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
