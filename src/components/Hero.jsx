import React from "react";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <div className="flex flex-col sm:flex-row border border-gray-400">
      {/* HERO LEFT SIDE */}
      <div className="w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0">
        <div className="text-[#414141]">
          <div className="flex items-center gap-2">
            <div className="w-8 sm:w-11 h-0.5 bg-[#414141]"></div>
            <p className="font-medium text-sm md:text-base whitespace-nowrap">
              OUR BESTSELLER
            </p>
          </div>
          <h1 className="prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed">
            Latest Arrivals
          </h1>
          <div className="flex items-center gap-2">
            <p className="font-semibold text-sm md:text-base">SHOP NOW</p>
            <div className="w-8 sm:w-11 h-px bg-[#414141]"></div>
          </div>
        </div>
      </div>
      {/* HERO RIGHT SIDE */}
      <img
        className=" hover:scale-110 transition ease-in-out w-full sm:w-1/2"
        src={assets.bg7}
        alt="bag1"
      />
    </div>
  );
};

export default Hero;
