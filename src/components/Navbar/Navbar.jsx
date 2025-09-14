import React from "react";
import darkmode from "../../assets/darkmode.svg";
import lightmode from "../../assets/lightMode.svg";
import "@fontsource/oleo-script/400.css";
import "@fontsource/montserrat/500.css";
import { img } from "framer-motion/client";

function Navbar({ toggleDark, dark }) {
  return (
    <nav className="pt-10  ml-34">
      <div className="inline-flex justify-start items-center gap-40">
        <span className=" text-black text-3xl font-normal font-['Oleo_Script'] dark:text-white">
          Abhinav
        </span>
        <div className="flex justify-start items-start gap-12">
          <button className=" text-sky-400 text-lg font-semibold font-['Montserrat'] hover:text-blue-400">
            Home
          </button>
          <button className=" text-zinc-950 text-lg font-medium font-['Montserrat'] dark:text-gray-200 hover:text-blue-400">
            About
          </button>
          <button className=" text-zinc-950 text-lg font-medium font-['Montserrat'] dark:text-gray-200 hover:text-blue-400">
            Projects
          </button>
          <button className=" text-zinc-950 text-lg font-medium font-['Montserrat'] dark:text-gray-200 hover:text-blue-400">
            Services
          </button>
          <button className=" text-zinc-950 text-lg font-medium font-['Montserrat'] dark:text-gray-200 hover:text-blue-400">
            Resume
          </button>
        </div>
        <button className="w-32 h-11 p-2.5 rounded-lg outline-2 outline-offset-[-2px] outline-neutral-600 flex justify-center items-center hover:bg-gray-300 dark:text-gray-200 dark:outline-sky-400 dark:hover:bg-sky-400">
          <label className="justify-start text-neutral-600 text-lg font-medium font-['Montserrat'] dark:text-gray-200">
            Contact
          </label>
        </button>
        <button
          onClick={toggleDark}
          className="w-7 h-7 relative overflow-hidden flex items-center justify-center"
        >
          {/* <div className="w-6 h-6 left-[3.75px] top-[3.75px] absolute bg-neutral-600" /> */}
          {dark ? (
            <img src={lightmode} alt="Light mode" className="w-6 h-6" />
          ) : (
            <img src={darkmode} alt="Dark mode" className="w-6 h-6" />
          )}
          {/* <div className="w-2 h-2 left-[18.37px] top-[3.75px] absolute bg-neutral-600" /> */}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
