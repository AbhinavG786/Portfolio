import React from "react";
import darkmode from "../../assets/darkmode.svg"
import "@fontsource/oleo-script/400.css"
import "@fontsource/montserrat/500.css"

function Navbar() {
  return (

    <nav>
     <div className="inline-flex justify-start items-center gap-40">
    <div className="justify-start text-black text-3xl font-normal font-['Oleo_Script']">Abhinav</div>
    <div className="flex justify-start items-start gap-12">
        <div className="justify-start text-sky-400 text-lg font-semibold font-['Montserrat']">Home</div>
        <div className="justify-start text-zinc-950 text-lg font-medium font-['Montserrat']">About</div>
        <div className="justify-start text-zinc-950 text-lg font-medium font-['Montserrat']">Projects</div>
        <div className="justify-start text-zinc-950 text-lg font-medium font-['Montserrat']">Services</div>
        <div className="justify-start text-zinc-950 text-lg font-medium font-['Montserrat']">Resume</div>
    </div>
    <div className="w-32 h-11 p-2.5 rounded-lg outline-2 outline-offset-[-2px] outline-neutral-600 flex justify-center items-center gap-2.5">
        <div className="justify-start text-neutral-600 text-lg font-medium font-['Montserrat']">Contact</div>
    </div>
    <div className="w-7 h-7 relative overflow-hidden flex items-center justify-center">
        {/* <div className="w-6 h-6 left-[3.75px] top-[3.75px] absolute bg-neutral-600" /> */}
        <img src={darkmode} alt="Dark mode" className="w-6 h-6" />
        {/* <div className="w-2 h-2 left-[18.37px] top-[3.75px] absolute bg-neutral-600" /> */}
    </div>
</div>
    </nav>
  );
}

export default Navbar;
