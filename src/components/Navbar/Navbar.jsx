import React from "react";
import darkmode from "../../assets/darkmode.svg";
import lightmode from "../../assets/lightMode.svg";
import navbarDropdown from "../../assets/navbarDropdown.svg";
import "@fontsource/oleo-script/400.css";
import "@fontsource/montserrat/500.css";

function Navbar({ toggleDark, dark }) {
  const [isOpen, setIsOpen] = React.useState(false);
 const handleScroll = (sectionId) => {
  const section = document.querySelector(sectionId);
  if (section) {
    const yOffset = -80; // navbar height or any adjustment
    const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
};

  return (
    <nav className="pt-10 sm:ml-34 ml-6">
      <div className="inline-flex justify-start items-center sm:gap-40 gap-28">
        <span className=" text-black sm:text-3xl text-2xl font-normal font-['Oleo_Script'] dark:text-white">
          Abhinav
        </span>
        <div className="hidden sm:flex justify-start items-start gap-12">
          <button
            onClick={() => handleScroll("#Home")}
            className=" text-sky-400 text-lg font-semibold font-['Montserrat'] hover:text-blue-400"
          >
            Home
          </button>
          <button
            onClick={() => handleScroll("#About")}
            className=" text-zinc-950 text-lg font-medium font-['Montserrat'] dark:text-gray-200 hover:text-blue-400"
          >
            About
          </button>
          <button
            onClick={() => handleScroll("#Projects")}
            className=" text-zinc-950 text-lg font-medium font-['Montserrat'] dark:text-gray-200 hover:text-blue-400"
          >
            Projects
          </button>
          <button
            onClick={() => handleScroll("#Services")}
            className=" text-zinc-950 text-lg font-medium font-['Montserrat'] dark:text-gray-200 hover:text-blue-400"
          >
            Services
          </button>
          <button className=" text-zinc-950 text-lg font-medium font-['Montserrat'] dark:text-gray-200 hover:text-blue-400">
            Resume
          </button>
        </div>
        <div className="hidden sm:block">
          <button
            onClick={() => handleScroll("#Contact")}
            className="w-32 h-11 p-2.5 rounded-lg outline-2 outline-offset-[-2px] outline-neutral-600 flex justify-center items-center hover:bg-gray-300 dark:text-gray-200 dark:outline-sky-400 dark:hover:bg-sky-400"
          >
            <label className="justify-start text-neutral-600 text-lg font-medium font-['Montserrat'] dark:text-gray-200">
              Contact
            </label>
          </button>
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

        <button className="lg:hidden ml-4" onClick={() => setIsOpen(!isOpen)}>
          {/* <img src={isOpen ? navbarDropdown : navbarDropdown} alt="menu" className="w-7 h-7" /> */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 14 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-black dark:text-white"
          >
            <path
              d="M1 0H6C6.26522 0 6.51957 0.105357 6.70711 0.292893C6.89464 0.48043 7 0.734784 7 1C7 1.26522 6.89464 1.51957 6.70711 1.70711C6.51957 1.89464 6.26522 2 6 2H1C0.734784 2 0.48043 1.89464 0.292893 1.70711C0.105357 1.51957 0 1.26522 0 1C0 0.734784 0.105357 0.48043 0.292893 0.292893C0.48043 0.105357 0.734784 0 1 0ZM8 8H13C13.2652 8 13.5196 8.10536 13.7071 8.29289C13.8946 8.48043 14 8.73478 14 9C14 9.26522 13.8946 9.51957 13.7071 9.70711C13.5196 9.89464 13.2652 10 13 10H8C7.73478 10 7.48043 9.89464 7.29289 9.70711C7.10536 9.51957 7 9.26522 7 9C7 8.73478 7.10536 8.48043 7.29289 8.29289C7.48043 8.10536 7.73478 8 8 8ZM1 4H13C13.2652 4 13.5196 4.10536 13.7071 4.29289C13.8946 4.48043 14 4.73478 14 5C14 5.26522 13.8946 5.51957 13.7071 5.70711C13.5196 5.89464 13.2652 6 13 6H1C0.734784 6 0.48043 5.89464 0.292893 5.70711C0.105357 5.51957 0 5.26522 0 5C0 4.73478 0.105357 4.48043 0.292893 4.29289C0.48043 4.10536 0.734784 4 1 4Z"
              fill="currentColor"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute top-20 right-6 bg-white dark:bg-zinc-900 dark:text-white shadow-lg rounded-lg flex flex-col gap-4 p-6 lg:hidden z-50">
            <button
              onClick={() => {
                handleScroll("#Home");
                setIsOpen(false);
              }}
              className="dark:hover:text-blue-400"
            >
              Home
            </button>
            <button
              onClick={() => {
                handleScroll("#About");
                setIsOpen(false);
              }}
              className="dark:hover:text-blue-400"
            >
              About
            </button>
            <button
              onClick={() => {
                handleScroll("#Projects");
                setIsOpen(false);
              }}
              className="dark:hover:text-blue-400"
            >
              Projects
            </button>
            <button
              onClick={() => {
                handleScroll("#Services");
                setIsOpen(false);
              }}
              className="dark:hover:text-blue-400"
            >
              Services
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="dark:hover:text-blue-400"
            >
              Resume
            </button>
            <button
              onClick={() => {
                handleScroll("#Contact");
                setIsOpen(false);
              }}
              className="dark:hover:text-blue-400"
            >
              Contact
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
