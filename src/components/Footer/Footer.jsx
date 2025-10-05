import React from "react";
import "@fontsource/inter/500.css";
import gmail from "../../assets/gmail.svg";
// import links from "../../assets/links.svg";
import linkedinlight from "../../assets/linkedinlight.svg";
import githublight from "../../assets/githublight.svg";
import instagramlight from "../../assets/instagramlight.svg";
import twitterlight from "../../assets/twitterlight.svg";
import discordlight from "../../assets/discordlight.svg";
// import linkedinfigma from "../../assets/linkedinfigma.svg";

function Footer() {
  return (
    <div className="inline-flex flex-col mt-55 ">
      <div className="inline-flex  sm:gap-64 gap-10 sm:ml-28 ml-12">
        <div className="sm:w-174 w-40 text-left justify-start text-gray-800  sm:text-6xl text-lg font-medium font-['Inter'] capitalize sm:leading-[66.78px] sm:tracking-[4.41px] leading-tight tracking-wider dark:text-[#DEDEDE]">
          <span> Let’s</span><br />
          <span>Work Together -</span>
        </div>
        <div className="sm:w-80 sm:h-20 w-36 h-8 bg-zinc-300/0 rounded-2xl border-[2.00px] border-neutral-800 dark:border-[#484E53]">
          <div className="inline-flex sm:gap-5 gap-1">
            <div className="sm:mt-6.5 sm:ml-4 mt-1.25 ml-2">
              <img src={gmail} alt="gmail" className="sm:w-6 sm:h-6 w-4 h-4 " />
            </div>
            <div className="sm:w-60 sm:h-10 w-24 h-3.5 sm:mt-5 -mt-1 justify-start text-stone-600 sm:text-xl text-[8.5px] font-normal font-['Inter'] leading-9 dark:text-[#C9C9C9]">
              bengupta786@gmail.com
            </div>
          </div>
        </div>
      </div>
      {/* <div className="-mx-[calc((100vw-1280px)/2)] w-screen  mt-10 mb-9 h-0 justify-start items-start outline-1 outline-offset-[-0.50px] outline-neutral-600" /> */}
      <div className=" min-w-screen  mt-10 mb-9 h-0 outline-1 outline-offset-[-0.50px] outline-neutral-600" />
      <div className="inline-flex gap-160 h-8 sm:ml-28 ml-12">
        <div className="w-72 h-8 mr-10 text-left text-gray-800 text-base font-normal font-['Inter'] lowercase leading-normal tracking-tight dark:text-[#A9A9A9] ">
          © 2025 All rights reserved.
          <br />
        </div>
        <div className="inline-flex items-center">
          {/* <img src={linkedinlight} alt="links" className=" w-17 h-17" /> */}
          <img src={linkedinlight} alt="links" className=" w-8 h-8 m-3" />
          <img src={githublight} alt="links" className=" w-8 h-8 m-3" />
          <img src={instagramlight} alt="links" className=" w-8 h-8 m-3" />
          <img src={twitterlight} alt="links" className=" w-8 h-8 m-3" />
          <img src={discordlight} alt="links" className=" w-8 h-8 m-3" />
          {/* <img src={links} alt="" className="" /> */}
        </div>
      </div>
        <div className=" min-w-screen  mt-10 h-0 outline-1 outline-offset-[-0.50px] outline-neutral-600" />
      {/* <div className="-mx-[calc((100vw-1280px)/2)] w-screen mt-6 h-0 justify-start items-start outline-1 outline-offset-[-0.50px] outline-neutral-600" /> */}
    </div>
  );
}

export default Footer;
