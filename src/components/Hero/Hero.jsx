import React from "react";
import whitecrisscross from "../../assets/whitecrisscross.svg";
import blackcrisscross from "../../assets/blackcrisscross.svg";
import profilePic from "../../assets/profilePic.png";
import "@fontsource/poppins/500.css";

function Hero() {
  return (
    // <div className="w-[1025px] h-[764px] bg-gradient-to-l from-zinc-900 to-zinc-900/60 rounded-[500px]" >
    <div className="w-[1025px] h-[764px] mt-[34px] transform -translate-x-10">
      <img src={whitecrisscross} alt="criss-cross" className="absolute ml-[125px]" />
      {/* <div className="] bg-gradient-to-l from-zinc-900 to-zinc-900/60 rounded-[500px]" /> */}
      <img
        src={profilePic}
        alt="nothing"
        className="z-10 top-1/5 left-1/2 absolute w-52 h-48 mx-auto rounded-full border-4 border-white transform translate-x-1/6"
      />
      <div className="justify-start relative top-1/2 left-1/8 transform -translate-y-1/4 text-neutral-600 text-6xl font-bold font-['Poppins']">
        Abhinav Gupta
      </div>
      <div className="relative top-1/2 left-1/7 transform -translate-y-1/4 text-sky-400 text-2xl font-semibold font-['Poppins'] ">
        <span className="bg-gradient-to-r  from-[#4FC3F7] to-[#484E53] bg-clip-text text-transparent">Full Stack Developer</span> 
        <span>🧙‍♂️</span>
      </div>
      <div className="w-[793px] relative h-[90px] tracking-wider text-center justify-start top-1/2 left-1/4 transform -translate-y-1/16 text-neutral-600 text-lg font-medium font-['Poppins'] leading-loose">
        As a passionate full stack developer, with expertise in machine
        learning, AI, and data analytics, I thrive on the challenges of
        exploring complex data landscapes and uncovering meaningful patterns
        that drive innovation
      </div>
      <div
        data-property-1="Default"
        className="w-48 h-14 p-2.5 mt-10 relative top-1/2 left-1/7 rounded-[75px] outline-1 outline-offset-[-1px] outline-neutral-600 inline-flex justify-center items-center gap-2.5"
      >
        <div className="justify-start text-neutral-600 text-base font-medium font-['Montserrat']">
          Contact Me
        </div>
      </div>
    </div>
  );
}

export default Hero;
