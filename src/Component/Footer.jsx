import { Instagram } from "lucide-react";
import React from "react";
import { BsLinkedin } from "react-icons/bs";
import { FaFacebook, FaTwitterSquare } from "react-icons/fa";
import ScrollToTop from "./ScrollToTop"; // Import ScrollToTop

const Footer = () => {
  return (
    <div className="bg-[#323232] text-[#d9d9d9] p-4 relative">
      <ScrollToTop /> {/* Add ScrollToTop here, inside relative container */}
      <div className="w-full max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-around items-center gap-x-5 gap-y-8">
        <div className="flex flex-col gap-2 ">
          <h1 className="text-orange-300 text-3xl font-bold">HandiCraft</h1>
          <p className="text-gray-300 gap-1">
            Powering Your World with the Best in HandiCraft.
          </p>
          <div className="text-gray-300 gap-2 mt-2">
            <p>
              123 HandiCraft St, Style City, NY 10001
            </p>
            <p className="mt-1">Email: support@HandiCraft.com</p>
            <p>Phone: (123) 456-7890</p>
          </div>
        </div>
        <div className=" flex flex-col gap-2">
          <h1 className="text-white font-semibold text-xl">Customer Service</h1>
          <ul className="text-white flex flex-col gap-2">
            <li>Contact Us</li>
            <li>Shipping & Returns</li>
            <li>FAQs</li>
            <li>Order Tracking</li>
            <li>Size Guide</li>
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="text-white font-semibold text-xl">Follow Us</h1>
          <div className="text-white mt-4 flex flex-col gap-2">
            <FaFacebook className="h-6 w-6" />
            <Instagram />
            <FaTwitterSquare className="h-6 w-6" />
            <BsLinkedin className="h-6 w-6 " />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="text-white font-semibold text-xl">Stay in the Loop</h1>
          <p className="text-white">
            Subscribe to get special offers, free giveaways, and more.
          </p>
          <div className="flex w-full">
            <button
              type="submit"
              className="bg-[#8B4513] text-white px-4 rounded-l-md hover:bg-[#A0522D] transition duration-300 whitespace-nowrap"
            >
              Subscribe
            </button>
            <input
              type="email"
              className="flex-1 min-w-0 p-2 rounded-r-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#8B4513]"
            />
          </div>
        </div>


      </div>
      {/* button section  */}
        <div className="mt-8   border-t border-orange-700 p-6 text-center text-sm">
          <p className="text-white ">
            &copy;{new Date().getFullYear()}
            <span className="text-orange-500">HandiCraft</span>.All rights reserved
          </p>
        </div>
    </div>
  );
};

export default Footer;
