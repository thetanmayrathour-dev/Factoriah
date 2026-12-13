import React from "react";
import { FaLongArrowAltRight } from "react-icons/fa";
function HeroSection() {
  return (
    <main className="bg-black  flex justify-center items-center">
      <div
        style={{ marginTop: "120px", marginBottom: "130px" }}
        className=" grid grid-cols-1 md:grid-cols-2  w-3/4 justify-center flex text-white gap-8 items-center"
      >
        <div className="text-white ">
          <h1 className="text-7xl  font-bold leading-tight">
            Explore the World, One Country at a Time
          </h1>
          <p className=" text-gray-300 text-4xl leading-relaxed">
            Discover the history, culture and beauty of every nation. Short
            search, and filter through countries to find the details you
          </p>
          <button
            type="button"
            style={{ marginTop: "30px" }}
            className="flex justify-center text-center items-center gap-4 px-4 py-2 border border-white/40 rounded-lg hover:bg-white/10 h-12 w-1xl"
          >
            Start Exploring
            <FaLongArrowAltRight />
          </button>
        </div>
        <div className="flex justify-center h-full w-full">
          <img
            src="/images/wordimg.webp"
            alt="World"
            className="w-full  rounded-xl object-contain"
          />
        </div>
      </div>
    </main>
  );
}

export default HeroSection;
