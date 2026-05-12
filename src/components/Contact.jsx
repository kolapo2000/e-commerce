import React from "react";
import { Top } from "./Top";
import Navbar from "./Navbar";
import { Footer } from "./Footer";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
export function Contact() {
  return (
    <div>
      <Top />
      <Navbar />
      <div className="flex gap-3 pl-25 pt-10">
        <p className="font-[poppins] text-gray-400 font-normal text-sm">Home</p>
        <p className="font-[poppins]  font-normal text-sm">/</p>
        <p className="font-[poppins]  font-normal text-sm">Contact</p>
      </div>

      <div className="bg-gray-100 py-10 flex justify-center">
        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-red-500 text-white p-3 rounded-full">
                <FaPhoneAlt />
              </div>
              <div className="font-[poppins]">
                <h3 className="font-semibold text-base">Call To Us</h3>
                <p className="text-sm font-normal mt-1">
                  We are available 24/7, 7 days a week.
                </p>
                <p className="text-sm font-normal mt-2">Phone: +8801611112222</p>
              </div>
            </div>

            <hr className="my-6" />

            <div className="flex items-start gap-4">
              <div className="bg-red-500 text-white p-3 rounded-full">
                <FaEnvelope />
              </div>
              <div className="font-[poppins]">
                <h3 className="font-semibold text-base">Write To US</h3>
                <p className="text-sm font-normal mt-1">
                  Fill out our form and we will contact you within 24 hours.
                </p>
                <p className="text-sm mt-2">Emails: customer@exclusive.com</p>
                <p className="text-sm">Emails: support@exclusive.com</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm md:col-span-2 font-[poppins] font-normal text-base">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <input
                type="text"
                placeholder="Your Name *"
                className="bg-gray-100 p-3 rounded-md outline-none"
              />
              <input
                type="email"
                placeholder="Your Email *"
                className="bg-gray-100 p-3 rounded-md outline-none"
              />
              <input
                type="text"
                placeholder="Your Phone *"
                className="bg-gray-100 p-3 rounded-md outline-none"
              />
            </div>

            <textarea
              placeholder="Your Message"
              rows="6"
              className="w-full bg-gray-100 p-3 rounded-md outline-none mb-6"
            ></textarea>

            <div className="flex justify-center">
              <button className="  bg-red-500 text-white px-6 py-3 rounded-md hover:bg-red-600 transition">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
