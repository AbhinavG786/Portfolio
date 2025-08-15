import React from "react";
import { useState } from "react";
import "@fontsource/inter/700.css";
import "@fontsource/raleway/400.css";
import dropdownVector from "../../assets/dropdownVector.svg";

function Contact() {
  const [selectedService, setSelectedService] = useState("");

  const services = [
    "Web Development",
    "UI/UX Design",
    "SEO Optimization",
    "Data Analytics",
    "Other",
  ];

  return (
    <div className="inline-flex mt-55 flex-col justify-start items-center">
      <div className="justify-start text-gray-800 text-5xl font-extrabold font-['Inter']">
        Get In Touch
      </div>
      <span className="bg-gradient-to-r  from-[#4FC3F7] to-[#484E53] bg-clip-text justify-start text-sm font-semibold font-['Inter'] text-transparent">
        Lets work together
      </span>
      <div className="relative mt-20 inline-flex flex-col justify-start items-start gap-4">
        <label
          htmlFor="Name"
          className="justify-start text-gray-800 text-lg font-bold font-['Inter'] leading-snug"
        >
          Name
        </label>
        <input
          type="text"
          placeholder="full name"
          className="w-174 h-16 px-3 rounded-[10px] border border-neutral-600"
        />
        <label
          htmlFor="Email"
          className="justify-start text-gray-800 text-lg font-bold font-['Inter'] leading-snug"
        >
          Email
        </label>
        <input
          type="text"
          placeholder="example@gmail.com"
          className="w-174 h-16 px-3 rounded-[10px] border border-neutral-600"
        />
        <label
          htmlFor="Service"
          className="justify-start text-gray-800 text-lg font-bold font-['Inter'] leading-snug"
        >
          Service
        </label>
        <select
          id="services"
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
          className="w-174 h-16 rounded-[10px] border border-neutral-600 px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="" disabled>
            Select a service
          </option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center transform -translate-y-9 -translate-x-1  text-gray-700">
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
          className="justify-start text-gray-800 text-lg font-bold font-['Inter'] leading-snug"
        >
          Message
        </label>
        <textarea
          placeholder="Type your message..."
          className="w-174 h-56 px-3 py-3 rounded-[10px] border border-neutral-600 resize-none"
        ></textarea>
        <button className="w-174 h-16 relative bg-neutral-600 rounded-[10px] overflow-hidden  hover:bg-neutral-900 transition-colors duration-300">
          <label
            htmlFor="submit"
            className="left-75 top-5 absolute text-center justify-start text-white text-base font-bold font-['Raleway'] leading-normal"
          >
            Get in Touch
          </label>
        </button>
      </div>
    </div>
  );
}

export default Contact;
