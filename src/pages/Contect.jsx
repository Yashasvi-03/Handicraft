import { PhoneCall } from "lucide-react";
import React from "react";
import { BsRocketTakeoffFill } from "react-icons/bs";


import { GoLocation, GoMail } from "react-icons/go";


const Contect = () => {
  return (
    <div className="bg-gradient-to-r from-[#0f0c29] via-[#202b63] to-[#24243e] -z-10 min-h-screen flex items-center py-10">
      <div className="flex justify-center w-full px-4">
        
        <div className="w-full md:w-[90%] lg:w-[80%] bg-white/10 rounded-2xl shadow-2xl p-6 md:p-10">
          <h1 className="text-white font-bold text-2xl md:text-3xl text-center mb-8">
            Get in Touch With <span className="text-orange-700">HandiCraft</span>
          </h1>
          <div className="flex flex-col md:flex-row gap-8 md:gap-10">
            {/* Contact Info Section */}
            <div className="w-full md:w-1/2 p-2">
                <div className="flex flex-col gap-4">
                  <h1 className="text-white text-xl md:text-2xl font-semibold">
                    Contact info
                  </h1>
                  <p className="text-gray-400 font-sans text-sm md:text-base">
                    Have a question or need support? We're here to help you with your
                    HandiCraft journey.
                  </p>

                  <div className="flex flex-col gap-4 mt-4">
                    <div className="flex gap-2 items-start">
                      <GoLocation className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                      <div>
                        <span className="font-semibold text-white block">Address:</span>
                        <p className="text-white text-sm md:text-base"> India</p>
                      </div>
                    </div>

                    <div className="flex gap-2 items-start">
                      <GoMail className="w-5 h-5 text-white mt-1 flex-shrink-0"/>
                      <div>
                         <span className="text-white font-semibold block">Email:</span>
                         <p className="text-white text-sm md:text-base">Support@HandiCraft.com</p>
                      </div>
                    </div>

                    <div className="text-white flex gap-2 items-start">
                      <PhoneCall className="h-5 w-5 text-red-500 mt-1 flex-shrink-0"/>
                      <div>
                        <span className="font-semibold block">Phone:</span>
                        <p className="text-sm md:text-base">+91 9876543210</p>
                      </div>
                    </div>
                  </div>
                </div>
            </div>

            {/* Form Section */}
            <div className="w-full md:w-1/2">
              <div className="text-white flex flex-col relative bg-white/5 p-4 rounded-xl">
                <form action="" className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block mb-1 text-sm font-medium">Your Name:</label>
                    <input type="text" id="name" className="bg-white text-black rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block mb-1 text-sm font-medium">Email Address:</label>
                    <input type="email" id="email" className="bg-white text-black rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500" />
                  </div>
                  <div>
                     <label htmlFor="message" className="block mb-1 text-sm font-medium">Your Message:</label>
                     <textarea name="message" id="message" rows={5} placeholder="Type Your Message..." className="w-full border-none rounded-md p-2 bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"></textarea>
                  </div>

                  <div className="relative">
                     <button type="submit" className="w-full bg-gradient-to-r from-red-500 to-purple-500 rounded-md text-white font-semibold p-3 hover:opacity-90 transition-opacity">Send Message</button> 
                     <BsRocketTakeoffFill className="absolute z-10 right-4 top-1/2 -translate-y-1/2 text-white"/> 
                  </div>
                  
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contect;


