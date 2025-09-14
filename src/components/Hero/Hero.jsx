import React from "react";
import whitecrisscross from "../../assets/whitecrisscross.svg";
import blackcrisscross from "../../assets/blackcrisscross.svg";
import profilePic from "../../assets/profilePic.png";
import "@fontsource/poppins/500.css";

function Hero({dark}) {
  return (
    // <div className="w-[1025px] h-[764px] bg-gradient-to-l from-zinc-900 to-zinc-900/60 rounded-[500px]" >
    <section className="relative w-full overflow-x-hidden h-190 mt-9 mx-60 ">
       {dark ? (
                    <img src={blackcrisscross} alt="criss-cross" className="absolute"  />
                ) : (
                  <img src={whitecrisscross} alt="criss-cross" className="absolute " />
                )}
      {/* <div className="] bg-gradient-to-l from-zinc-900 to-zinc-900/60 rounded-[500px]" /> */}
      <img
        src={profilePic}
        alt="nothing"
        className="absolute w-52 h-48 rounded-full mt-35 ml-102"
      />
      <div className="absolute mt-90 ml-70 text-neutral-600 text-6xl font-bold font-['Poppins'] dark:text-white">
        Abhinav Gupta
      </div>
      <div className="absolute mt-109 ml-96 text-sky-400 text-2xl font-semibold font-['Poppins']  ">
        <span className="bg-gradient-to-r  from-[#4FC3F7] to-[#484E53] bg-clip-text text-transparent ">Full Stack Developer</span>
        <span>🧙‍♂️</span>
      </div>
      <div className="absolute w-210  h-23 mt-120 ml-25  tracking-wider text-center text-neutral-600 text-lg font-medium font-['Poppins'] leading-loose dark:text-gray-300">
        As a passionate full stack developer, I love crafting seamless digital experiences — from intuitive, pixel-perfect frontends to robust scalable backends — turning ideas into impactful, user-friendly solutions.
      </div>
      <button
        data-property-1="Default"
        className="relative w-48 h-14 mt-158 ml-106 rounded-[75px] outline-1 outline-offset-[-1px] outline-neutral-600 dark:outline-sky-400 dark:hover:bg-sky-500 "
      >
        <label className="justify-start text-neutral-600 dark:text-white text-base font-medium font-['Montserrat']">
          Contact Me
        </label>
      </button>
    </section>
  );
}

export default Hero;
