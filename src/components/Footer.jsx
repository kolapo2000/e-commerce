import React from "react";
import { TiSocialFacebook } from "react-icons/ti";
import { CiTwitter } from "react-icons/ci";
import { IoLogoInstagram } from "react-icons/io";
import { RiLinkedinLine } from "react-icons/ri";
export function Footer() {
  return (
    <div>
      <footer className="bg-black text-white px-6 py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
          <div>
            <h2 className="font-bold text-lg mb-3">Exclusive</h2>
            <p className="mb-3">Subscribe</p>
            <p className="text-sm mb-3">Get 10% off your first order</p>

            <div className="flex border border-gray-600 rounded overflow-hidden">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-black px-3 py-2 text-sm outline-none flex-1"
              />
              <button className="px-4">➤</button>
            </div>
          </div>

          <div>
            <h2 className="font-semibold mb-3">Support</h2>
            <p className=" text-sm">
              111 Bijoy sarani, Dhaka,
              <br />
              DH 1515, Bangladesh.
            </p>
            <p className="text-sm mt-2">exclusive@gmail.com</p>
            <p className=" text-sm mt-2">+88015-88888-9999</p>
          </div>

          <div>
            <h2 className="font-semibold mb-3">Account</h2>
            <ul className="space-y-2  text-sm">
              <li>My Account</li>
              <li>Login / Register</li>
              <li>Cart</li>
              <li>Wishlist</li>
              <li>Shop</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-3">Quick Link</h2>
            <ul className="space-y-2 text-sm">
              <li>Privacy Policy</li>
              <li>Terms Of Use</li>
              <li>FAQ</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-3">Download App</h2>
            <p className="text-gray-400 text-sm mb-3">
              Save $3 with App New User Only
            </p>
            <div className="flex items-center gap-3 ">
              <div className="border-3">
                <img src="pic33.jpg" alt="" className="w-20 h-20" />
              </div>

              <div className="space-y-2">
                <div className="   rounded  border ">
                  <img src="pic34.jpg" alt="" className=" w-[104px] h-[30px]" />
                </div>
                <div className=" rounded border ">
                  <img src="pic35.jpg" alt="" className=" w-[104px] h-[30px]" />
                </div>
              </div>
            </div>

            <div className="flex gap-6 mt-4  text-lg">
              <TiSocialFacebook className="text-white" />
              <CiTwitter className="text-white" />
              <IoLogoInstagram className="text-white" />
              <RiLinkedinLine className="text-white" />
            </div>
          </div>
        </div>

        <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-800 pt-6">
          © Copyright Rimel 2022. All right reserved
        </div>
      </footer>
    </div>
  );
}
