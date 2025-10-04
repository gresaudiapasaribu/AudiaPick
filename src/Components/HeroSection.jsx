import React from "react";
import bgHero from "../assets/images/bgHero.webp";
const HeroSection = () => {
  return (
    <div className="relative">
      <div className="absolute bottom-5 md:bottom-20 left-8 text-Accent">
        <h1 className="text-3xl font-black md:text-5xl">
          Look Cool. Feel Great. All Year Round
        </h1>
        <h2 className="my-2 text-xl md:text-2xl font-semibold italic">
          Pick Your Perfect Look
        </h2>
        <button className="bg-white p-3 py-2 md:p-5 md:py-3 rounded-full text-button font-semibold cursor-pointer hover:bg-Primary duration-200">
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
