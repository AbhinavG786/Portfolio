import React from "react";
import darkmode from "../../assets/darkmode.svg";
import lightmode from "../../assets/lightMode.svg";
import navbarDropdown from "../../assets/navbarDropdown.svg";
import "@fontsource/oleo-script/400.css";
import "@fontsource/montserrat/500.css";

function Navbar({ toggleDark, dark }) {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <nav className="pt-10 lg:ml-34 sm:ml-8">
      <div className="inline-flex justify-start items-center gap-40">
        <span className=" text-black lg:text-3xl sm:text-2xl font-normal font-['Oleo_Script'] dark:text-white">
          Abhinav
        </span>
        <div className="hidden lg:flex justify-start items-start gap-12">
          <a href="#home" className=" text-sky-400 text-lg font-semibold font-['Montserrat'] hover:text-blue-400">
            Home
          </a>
          <a href="#about" className=" text-zinc-950 text-lg font-medium font-['Montserrat'] dark:text-gray-200 hover:text-blue-400">
            About
          </a>
          <a href="#projects" className=" text-zinc-950 text-lg font-medium font-['Montserrat'] dark:text-gray-200 hover:text-blue-400">
            Projects
          </a>
          <a href="#services" className=" text-zinc-950 text-lg font-medium font-['Montserrat'] dark:text-gray-200 hover:text-blue-400">
            Services
          </a>
          <button className=" text-zinc-950 text-lg font-medium font-['Montserrat'] dark:text-gray-200 hover:text-blue-400">
            Resume
          </button>
        </div>
        <div className="hidden lg:block">
        <a href="#contact" className="w-32 h-11 p-2.5 rounded-lg outline-2 outline-offset-[-2px] outline-neutral-600 flex justify-center items-center hover:bg-gray-300 dark:text-gray-200 dark:outline-sky-400 dark:hover:bg-sky-400">
          <label className="justify-start text-neutral-600 text-lg font-medium font-['Montserrat'] dark:text-gray-200">
            Contact
          </label>
        </a>
        </div>
        <a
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
        </a>

        <button
        className="lg:hidden ml-4"
        onClick={() => setIsOpen(!isOpen)}
      >
        <img src={isOpen ? navbarDropdown : navbarDropdown} alt="menu" className="w-7 h-7" />
      </button>

      {isOpen && (
        <div className="absolute top-20 right-6 bg-white dark:bg-zinc-900 shadow-lg rounded-lg flex flex-col gap-4 p-6 lg:hidden z-50">
          <a href="#home" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#about" onClick={() => setIsOpen(false)}>About</a>
          <a href="#projects" onClick={() => setIsOpen(false)}>Projects</a>
          <a href="#services" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#resume" onClick={() => setIsOpen(false)}>Resume</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
      </div>
    </nav>
  );
}

export default Navbar;
