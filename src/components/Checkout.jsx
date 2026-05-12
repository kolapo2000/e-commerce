import React from "react";
import { Top } from "./Top";
import Navbar from "./Navbar";
import { Footer } from "./Footer";

export function Checkout() {
  return (
    <div>
      <Top />
      <Navbar />
      <div className=" min-h-screen px-4 md:px-16 py-10">
        <p className="text-sm text-gray-500 mb-8">
          Account / My Account / Product / View Cart /{" "}
          <span className="text-black font-medium">CheckOut</span>
        </p>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-semibold mb-6">Billing Details</h2>

            <div className="space-y-5">
              {[
                { label: "First Name*", required: true },
                { label: "Company Name" },
                { label: "Street Address*", required: true },
                { label: "Apartment, floor, etc. (optional)" },
                { label: "Town/City*", required: true },
                { label: "Phone Number*", required: true },
                { label: "Email Address*", required: true },
              ].map((field, index) => (
                <div key={index}>
                  <label className="text-sm text-gray-600 block mb-1">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    className="w-full bg-gray-200 rounded px-4 py-3 outline-none"
                  />
                </div>
              ))}

              <div className="flex items-center gap-2 mt-4">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 accent-red-500"
                />
                <p className="text-sm text-gray-700">
                  Save this information for faster check-out next time
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src="/pic3.jpg"
                    alt=""
                    className="w-12 h-12 object-cover"
                  />
                  <p>LCD Monitor</p>
                </div>
                <p>$650</p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src="/pic5.jpg"
                    alt=""
                    className="w-12 h-12 object-cover"
                  />
                  <p>HI Gamepad</p>
                </div>
                <p>$1100</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between border-b pb-2">
                <span>Subtotal:</span>
                <span>$1750</span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span>Shipping:</span>
                <span>Free</span>
              </div>

              <div className="flex justify-between font-medium pt-2">
                <span>Total:</span>
                <span>$1750</span>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <input type="radio" name="payment" />
                  <span>Bank</span>
                </div>

                <div className="flex gap-2 text-xs text-gray-500">
                  <img src="pic29.jpg" alt="" className="w-12 h-12" />
                  <img src="pic30.jpg" alt="" className="w-6 h-6 mt-3" />
                  <img src="pic31.jpg" alt="" className="w-6 h-6 mt-3" />
                  <img src="pic32.jpg" alt="" className="w-12 h-12" />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input type="radio" name="payment" defaultChecked />
                <span>Cash on delivery</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <input
                type="text"
                placeholder="Coupon Code"
                className="border rounded px-4 py-3 w-90"
              />
              <button className=" block mx-auto bg-red-500 text-white px-5 py-1 rounded w-50">
                Apply Coupon
              </button>
            </div>

            <div className="flex justify-center md:justify-start">
              <button className="bg-red-500 text-white px-8 py-3 rounded">
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
