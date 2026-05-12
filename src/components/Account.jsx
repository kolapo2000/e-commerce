import React from "react";
import { Top } from "./Top";
import Navbar from "./Navbar";
import { Footer } from "./Footer";

export function Account() {
  return (
    <div>
      <Top />
      <Navbar />
      <div className="flex flex-col md:flex-row gap-3 justify-between pl-25 pt-10 pr-15">
        <div className="flex gap-3 ">
          <p className="font-[poppins] text-gray-400 font-normal text-sm">
            Home
          </p>
          <p className="font-[poppins]  font-normal text-sm">/</p>
          <p className="font-[poppins]  font-normal text-sm">My Account</p>
        </div>
        <div>
          <p>
            Welcome! <span className="text-red-500">Md Rimel</span>
          </p>
        </div>
      </div>
      <div className="min-h-screen  p-4 md:p-8">
        <div className="max-w-6xl mx-auto bg-white shadow rounded-lg overflow-hidden md:flex">

          <div className="w-full md:w-1/4  p-6">
            <h2 className="font-semibold  mb-4">Manage My Account</h2>
            <ul className="space-y-2 text-sm">
              <li className="text-red-500 font-medium cursor-pointer">
                My Profile
              </li>
              <li className="text-gray-500 cursor-pointer">Address Book</li>
              <li className="text-gray-500 cursor-pointer">
                My Payment Options
              </li>
            </ul>

            <h2 className="font-semibold  mt-6 mb-2">My Orders</h2>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-500 cursor-pointer">My Returns</li>
              <li className="text-gray-500 cursor-pointer">My Cancellations</li>
            </ul>

            <h2 className="font-semibold  mt-6">My WishList</h2>
          </div>

    
          <div className="w-full md:w-3/4 p-6">
            <h2 className="text-lg font-semibold text-red-500 mb-6">
              Edit Your Profile
            </h2>

            <form className="space-y-6">

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm ">First Name</label>
                  <input
                    type="text"
                    defaultValue="Md"
                    className="w-full mt-1 p-2 bg-gray-100  text-gray-600 rounded focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm ">Last Name</label>
                  <input
                    type="text"
                    defaultValue="Rimel"
                    className="w-full mt-1 p-2 bg-gray-100 rounded focus:outline-none"
                  />
                </div>
              </div>


              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm ">Email</label>
                  <input
                    type="email"
                    defaultValue="rimelllll@gmail.com"
                    className="w-full mt-1 p-2 bg-gray-100  text-gray-600 rounded focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm ">Address</label>
                  <input
                    type="text"
                    defaultValue="Kingston, 5236, United State"
                    className="w-full mt-1 p-2 bg-gray-100 text-gray-600 rounded focus:outline-none"
                  />
                </div>
              </div>

    
              <div>
                <h3 className="text-sm  mb-2">Password Changes</h3>
                <div className="space-y-3">
                  <input
                    type="password"
                    placeholder="Current Password"
                    className="w-full p-2 bg-gray-100 rounded focus:outline-none"
                  />
                  <input
                    type="password"
                    placeholder="New Password"
                    className="w-full p-2 bg-gray-100 rounded focus:outline-none"
                  />
                  <input
                    type="password"
                    placeholder="Confirm New Password"
                    className="w-full p-2 bg-gray-100 rounded focus:outline-none"
                  />
                </div>
              </div>


              <div className="flex justify-end items-center gap-4">
                <button type="button" className="text-gray-500 hover:underline">
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 transition"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
