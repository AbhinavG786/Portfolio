import React from "react";

function Navbar() {
  return (
    <nav>
      <div className="inline-flex justify-start items-center gap-40">
        <div className="justify-start text-white text-3xl font-normal font-['Oleo_Script']">
          Georgy
        </div>
        <div className="flex justify-start items-start gap-12">
          <div className="justify-start text-sky-400 text-lg font-semibold font-['Montserrat']">
            Home
          </div>
          <div className="justify-start text-stone-300 text-lg font-medium font-['Montserrat']">
            About
          </div>
          <div className="justify-start text-stone-300 text-lg font-medium font-['Montserrat']">
            Projects
          </div>
          <div className="justify-start text-stone-300 text-lg font-medium font-['Montserrat']">
            Services
          </div>
          <div className="justify-start text-stone-300 text-lg font-medium font-['Montserrat']">
            Resume
          </div>
        </div>
        <div
          data-property-1="Default"
          className="w-32 h-11 p-2.5 rounded-lg outline outline-1 outline-offset-[-1px] outline-sky-400 flex justify-center items-center gap-2.5"
        >
          <div className="justify-start text-white text-base font-medium font-['Montserrat']">
            Contact Me
          </div>
        </div>
        <div className="w-3.5 h-3.5 outline outline-[1.50px] outline-offset-[-0.75px] outline-neutral-200" />
        <div className="w-7 h-7 outline outline-[1.50px] outline-offset-[-0.75px] outline-neutral-200" />
      </div>
    </nav>
  );
}

export default Navbar;
