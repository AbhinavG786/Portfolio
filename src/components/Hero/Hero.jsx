import React from "react";
import crisscross from "../../assets/crisscross.svg";
import profilePic from "../../assets/profilePic.png";

function Hero() {
  return (
    // <div className="w-[1025px] h-[764px] bg-gradient-to-l from-zinc-900 to-zinc-900/60 rounded-[500px]" >
    <div className="w-[1025px] h-[764px] mt-[34px]">
      <img src={crisscross} alt="criss-cross" className="absolute ml-[125px]" />
      {/* <div className="] bg-gradient-to-l from-zinc-900 to-zinc-900/60 rounded-[500px]" /> */}
      <img
        src={profilePic}
        alt="nothing"
        className="z-10 top-1/2 left-1/2 absolute w-52 h-48 mx-auto rounded-full border-4 border-white transform -translate-x-1/4 -translate-y-1/2"
      />
      <div className="justify-start relative top-1/2 left-1/7 transform -translate-y-1/4 text-white text-6xl font-bold font-['Poppins']">
        Abhinav Gupta
      </div>
      <div className="relative top-1/2 left-1/6 transform -translate-y-1/4 text-sky-400 text-2xl font-semibold font-['Poppins']">
        Full Stack Developer 🧙‍♂️
      </div>
      <div className="w-[793px] relative h-24 text-center justify-start top-1/2 left-1/4 transform -translate-y-1/16 text-neutral-200 text-lg font-medium font-['Poppins'] leading-loose">As a passionate full stack developer, with expertise in machine learning, AI, and data analytics, I thrive on the challenges of exploring complex data landscapes and uncovering meaningful patterns that drive innovation</div>
    </div>
  );
}

export default Hero;
