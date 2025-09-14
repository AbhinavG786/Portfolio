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
    <div className="inline-flex flex-col justify-start items-center mt-55 ml-28">
      <div className="inline-flex justify-center items-center gap-64">
        <div className="w-174 text-left justify-start text-gray-800 text-6xl font-medium font-['Inter'] capitalize leading-[66.78px] tracking-[4.41px] dark:text-[#DEDEDE]">
          Let’s <br />
          Work Together -
        </div>
        <div className="w-80 h-20  bg-zinc-300/0 rounded-2xl border-[2.00px] border-neutral-800 dark:border-[#484E53]">
          <div className="inline-flex gap-5">
            <div className="mt-6.5 ml-4">
              <img src={gmail} alt="gmail" className=" " />
            </div>
            <div className="w-60 h-10  mt-5 justify-start text-neutral-600 text-xl font-normal font-['Inter'] leading-9 dark:text-[#C9C9C9]">
              bengupta786@gmail.com
            </div>
          </div>
        </div>
      </div>
      <div className="-mx-[calc((100vw-1280px)/2)] w-screen  mt-10 mb-9 h-0 justify-start items-start outline-1 outline-offset-[-0.50px] outline-neutral-600" />
      <div className="inline-flex gap-160 h-8">
        <div className="w-72 h-8 mr-10 text-left text-gray-800 text-base font-normal font-['Inter'] lowercase leading-normal tracking-tight dark:text-[#A9A9A9]">
          © 2025 All rights reserved.
          <br />
        </div>
        <div className="inline-flex items-center ">
          {/* <img src={linkedinlight} alt="links" className=" w-17 h-17" /> */}
          <img src={linkedinlight} alt="links" className=" w-8 h-8 m-3" />
          <img src={githublight} alt="links" className=" w-8 h-8 m-3" />
          <img src={instagramlight} alt="links" className=" w-8 h-8 m-3" />
          <img src={twitterlight} alt="links" className=" w-8 h-8 m-3" />
          <img src={discordlight} alt="links" className=" w-8 h-8 m-3" />
          {/* <img src={links} alt="" className="" /> */}
        </div>
      </div>
      <div className="-mx-[calc((100vw-1280px)/2)] w-screen mt-6 h-0 justify-start items-start outline-1 outline-offset-[-0.50px] outline-neutral-600" />
    </div>
  );
}

export default Footer;
