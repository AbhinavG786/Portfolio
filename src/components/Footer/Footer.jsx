import React from "react";
import "@fontsource/inter/500.css";
import gmail from "../../assets/gmail.svg";
import links from "../../assets/links.svg";

function Footer() {
  return (
    <div className="inline-flex flex-col justify-start items-center mt-55">
      <div className="inline-flex justify-center items-center gap-64">
        <div className="w-[693px] text-left justify-start text-gray-800 text-6xl font-medium font-['Inter'] capitalize leading-[66.78px] tracking-[4.41px]">
          Let’s <br />
          Work Together -
        </div>
        <div className="w-80 h-20  bg-zinc-300/0 rounded-2xl border-[2.00px] border-neutral-800" >
        <div className="inline-flex gap-5">
        <div className="mt-6.5">
        <img src={gmail} alt="gmail" className=" " />
        </div>
        <div className="w-60 h-10  mt-5   justify-start text-neutral-600 text-xl font-normal font-['Inter'] leading-9">
          bengupta786@gmail.com
        </div>
        </div>
        </div>
      </div>
      <div className="-mx-[calc((100vw-1280px)/2)] w-screen  mt-10 mb-9 h-0 justify-start items-start outline-1 outline-offset-[-0.50px] outline-neutral-600" />
    <div className="inline-flex gap-165">
        <div className="w-72 h-6 text-left text-gray-800 text-base font-normal font-['Inter'] lowercase leading-normal tracking-tight">© 2023 All rights reserved.<br/></div>
       <div className="">
         <img src={links} alt="links" className=" " />
       </div>
</div>
    </div>
  );
}

export default Footer;
