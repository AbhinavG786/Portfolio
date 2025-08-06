import React from "react";
import "@fontsource/inter/400.css"

function About() {
  return (
    <div className="mt-[174px]">
      <div className="justify-start text-zinc-800 text-5xl font-extrabold font-['Inter']">
        About Me
        <div className="justify-start text-sky-400 text-sm font-semibold font-['Inter'] ">
          <span className="bg-gradient-to-r  from-[#4FC3F7] to-[#484E53] bg-clip-text text-transparent">
            Get to know me
          </span>
        </div>
      </div>
      <div className="w-[840px] h-[275px] p-0 mx-auto mt-[40px] tracking-wider text-center justify-start text-blue-950 text-base font-medium font-['Inter'] leading-normal">
        Hi there! I'm Abhinav Gupta, a full stack developer specializing in data analytics, predictive modeling, natural language processing, machine learning, and AI chatbots. With a passion for unraveling insights from complex datasets, I'm dedicated to helping businesses make informed decisions and stay ahead in today's data-driven world.<br/><br/>I bring a blend of technical expertise, hands-on experience, and a commitment to clear communication to every project. Whether it's uncovering hidden patterns, predicting future trends, or automating processes with AI, I'm here to help you harness the full potential of your data.<br/><br/>Let's work together to transform your data into actionable insights that drive real results. Get in touch, and let's start unlocking the power of your data today!
        </div>
        <div className="w-52 h-14 p-2.5 mt-[5px] rounded-[75px] outline-1 outline-offset-[-1px] outline-zinc-600 inline-flex justify-center items-center gap-2.5">
    <div className="justify-start text-blue-950 text-base font-medium font-['Montserrat']">Download Resume</div>
</div>
    </div>
  );
}

export default About;
