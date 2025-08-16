import React from "react";
import "@fontsource/inter/400.css"

function About() {
  return (
    <div className="mt-[174px]">
      <div className="justify-start text-zinc-800 text-5xl font-extrabold font-['Inter'] dark:text-white">
        About Me
        <div className="justify-start text-sky-400 text-sm font-semibold font-['Inter'] ">
          <span className="bg-gradient-to-r  from-[#4FC3F7] to-[#484E53] bg-clip-text text-transparent">
            Get to know me
          </span>
        </div>
      </div>
      <div className="w-[840px] h-[275px] p-0 mx-auto mt-[40px] tracking-wider text-center justify-start text-blue-950 text-base font-medium font-['Inter'] leading-normal dark:text-gray-300">
       Hi there! I'm Abhinav Gupta, a full stack developer specializing in crafting responsive, user-friendly frontends and building robust, scalable backends. With a passion for creating seamless digital experiences, I'm dedicated to helping businesses deliver impactful products that stand out in today's competitive landscape.<br/><br/>I bring a blend of technical expertise, hands-on experience, and a commitment to clear communication to every project. Whether it's designing intuitive interfaces, optimizing backend performance, or integrating complex systems, I'm here to help you bring your vision to life.<br/><br/>Let's work together to turn ideas into powerful, reliable applications that make a real difference. Get in touch, and let's start building something amazing today!
        </div>
        <button className="w-52 h-14 mt-10 ml-6 rounded-[75px] outline-1 outline-offset-[-1px] outline-zinc-600 inline-flex justify-center items-center  dark:outline-sky-400  dark:hover:bg-sky-400">
    <label className="justify-start text-blue-950 text-base font-medium font-['Montserrat'] dark:text-white">Download Resume</label>
</button>
    </div>
  );
}

export default About;
