import React from "react";
import { useState } from "react";
import "@fontsource/inter/700.css";
import "@fontsource/raleway/400.css";
import dropdownVector from "../../assets/dropdownVector.svg";
import { section } from "framer-motion/client";

function Contact() {
  const [selectedService, setSelectedService] = useState("");

  const services = [
    "Backend Development",
    "Frontend Development",
    "SEO Optimization",
    "Website Deployment",
    "Other",
  ];

  return (
    <section id="Contact">
    <div className="inline-flex sm:mt-54 sm:ml-100
      ml-8 mt-16 flex-col justify-start items-center">
      <div className="justify-start text-gray-800 sm:text-5xl text-2xl font-extrabold font-['Inter'] dark:text-white">
        Get In Touch
      </div>
      <span className="bg-gradient-to-r  from-[#4FC3F7] to-[#484E53] bg-clip-text justify-start text-sm font-semibold font-['Inter'] text-transparent">
        Lets work together
      </span>
      <div className="relative mt-20 inline-flex flex-col justify-start items-start gap-4">
        <label
          htmlFor="Name"
          className="justify-start text-gray-800 mx-6 text-lg font-bold font-['Inter'] leading-snug dark:text-white "
        >
          Name
        </label>
        <input
          type="text"
          placeholder="full name"
          className="sm:w-174 sm:h-16 w-82 h-14 px-3 mx-6 rounded-[10px] border border-neutral-600 placeholder-[#8987A1] dark:border-[#D6DDED] dark:text-white "
        />
        <label
          htmlFor="Email"
          className="justify-start text-gray-800 mx-6 text-lg font-bold font-['Inter'] leading-snug dark:text-white "
        >
          Email
        </label>
        <input
          type="text"
          placeholder="example@gmail.com"
          className="sm:w-174 sm:h-16 w-82 h-14 px-3 mx-6 rounded-[10px] border border-neutral-600 placeholder-[#8987A1] dark:border-[#D6DDED]  dark:text-white"
        />
        <label
          htmlFor="Service"
          className="justify-start text-gray-800 mx-6 text-lg font-bold font-['Inter'] leading-snug dark:text-white"
        >
          Service
        </label>
        <select
          id="services"
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
          className="sm:w-174 sm:h-16 w-82 h-14 mx-6 rounded-[10px] border border-neutral-600 px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white dark:border-[#D6DDED]"
        >
          <option value="" disabled className="">
            Select a service
          </option>
          {services.map((service) => (
            <option key={service} value={service} className="dark:text-black">
              {service}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0  flex items-center transform sm:-translate-y-9 -translate-x-6.5 -translate-y-5 text-gray-700">
          <img src={dropdownVector} alt="dropdown" />
          {/* <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg> */}
        </div>
        {/* <div className="w-[696px] h-16 relative">
        <div className="w-[696px] h-16 left-0 top-0 absolute rounded-[10px] border border-neutral-600" />
        <div className="left-[33px] top-[20px] absolute inline-flex justify-start items-center gap-[465px]">
            <div className="justify-start text-zinc-400 text-xl font-normal font-['Inter'] leading-loose">Select a service</div>
            <div className="w-3.5 h-3.5 bg-zinc-400" />
        </div>
    </div> */}
        <label
          htmlFor="Email"
          className="justify-start text-gray-800 mx-6 text-lg font-bold font-['Inter'] leading-snug dark:text-white"
        >
          Message
        </label>
        <textarea
          placeholder="Type your message..."
          className="sm:w-174 w-82 sm:h-56 h-46 mx-6 px-3 py-3 rounded-[10px] border border-neutral-600 resize-none placeholder-[#8987A1] dark:text-white"
        ></textarea>
        <button className="sm:w-174 sm:h-16 w-82 h-14 mx-6 relative bg-neutral-600 border rounded-[10px] overflow-hidden dark:bg-white  hover:bg-neutral-900 dark:hover:bg-amber-200 dark:hover:border-gray-300 transition-colors duration-300">
          <label
            htmlFor="submit"
            className="sm:left-75 left-28 sm:top-5 top-4  absolute text-center justify-start text-white dark:text-black text-base font-bold font-['Raleway'] leading-normal"
          >
            Get in Touch
          </label>
        </button>
      </div>
    </div>
    </section>
  );
}

export default Contact;
