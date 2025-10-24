import React from "react";
import { useState } from "react";
import "@fontsource/inter/700.css";
import "@fontsource/raleway/400.css";
import axios from "axios";
import dropdownVector from "../../assets/dropdownVector.svg";

function Contact() {
  const [selectedService, setSelectedService] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const services = [
    "Backend Development",
    "Frontend Development",
    "SEO Optimization",
    "Website Deployment",
    "Other",
  ];

  const validateName = (name) => {
    if (name.trim() === "") {
      return "Name is required.";
    }
    if (name.trim().length > 50) {
      return "Name must be less than 50 characters";
    }
    if (!/^[a-zA-Z\s]+$/.test(name.trim())) {
      return "Name can only contain letters and spaces";
    }
    return null;
  };

  const validateEmail = (email) => {
    if (email.trim() === "") {
      return "Email is required.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Email is invalid.";
    }
    return null;
  };

  const validateMessage = (message) => {
    if (message.trim() === "") {
      return "Message is required.";
    }
    return null;
  };

  const validateService = (service) => {
    if (service.trim() === "") {
      return "Service is required.";
    }
    return null;
  };

  const validateForm = () => {
    const newErrors = {};
    const nameError = validateName(name);
    const emailError = validateEmail(email);
    const messageError = validateMessage(message);
    const serviceError = validateService(selectedService);

    if (nameError) newErrors.name = nameError;
    if (emailError) newErrors.email = emailError;
    if (messageError) newErrors.message = messageError;
    if (serviceError) newErrors.service = serviceError;

    setErrorMessage(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);

    if (errorMessage.name) {
      setErrorMessage((prevErrors) => ({
        ...prevErrors,
        name: null,
      }));
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    if (errorMessage.email) {
      setErrorMessage((prevErrors) => ({
        ...prevErrors,
        email: null,
      }));
    }
  };

  const handleMessageChange = (e) => {
    const value = e.target.value;
    setMessage(value);

    if (errorMessage.message) {
      setErrorMessage((prevErrors) => ({
        ...prevErrors,
        message: null,
      }));
    }
  };

  const handleServiceChange = (e) => {
    const value = e.target.value;
    setSelectedService(value);

    if (errorMessage.service) {
      setErrorMessage((prevErrors) => ({
        ...prevErrors,
        service: null,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
   setResponseMessage("");

    if (!validateForm()) {
      setIsSubmitting(false);
      return;
    }
    setIsSubmitting(true);
    console.log(isSubmitting);

    try {
      const response = await axios.post("https://portfolio-email-service-zk2b.onrender.com/send-email",{
        name,
        email,
        service: selectedService,
        message,
      });
      if (response.status === 200) {
        setResponseMessage("Message sent successfully! I'll get back to you soon.");
        setName("");
        setEmail("");
        setSelectedService("");
        setMessage("");
      } else {
        setErrorMessage("Failed to send the message. Please try again later.");
      }
    } catch (error) {
      setErrorMessage("An error occurred while sending the email.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="Contact">
      <div
        className="inline-flex sm:mt-54 sm:ml-100
      ml-8 mt-16 flex-col justify-start items-center"
      >
        <div className="justify-start text-gray-800 sm:text-5xl text-2xl font-extrabold font-['Inter'] dark:text-white">
          Get In Touch
        </div>
        <span className="bg-gradient-to-r  from-[#4FC3F7] to-[#484E53] bg-clip-text justify-start text-sm font-semibold font-['Inter'] text-transparent">
          Lets work together
        </span>
        <form onSubmit={handleSubmit}>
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
              className={`sm:w-174 sm:h-16 w-82 h-14 px-3 mx-6 rounded-[10px] placeholder-[#8987A1]  dark:text-white ${
                errorMessage.name
                  ? "border-red-500 border"
                  : "border border-neutral-600 dark:border-[#D6DDED]"
              }`}
              value={name}
              onChange={handleNameChange}
              maxLength={50}
            />
            {errorMessage.name && (
              <p className="text-red-500 text-sm mt-1 mx-6">
                {errorMessage.name}
              </p>
            )}
            <label
              htmlFor="Email"
              className="justify-start text-gray-800 mx-6 text-lg font-bold font-['Inter'] leading-snug dark:text-white "
            >
              Email
            </label>
            <input
              type="text"
              value={email}
              onChange={handleEmailChange}
              placeholder="example@gmail.com"
              className={`sm:w-174 sm:h-16 w-82 h-14 px-3 mx-6 rounded-[10px] placeholder-[#8987A1] dark:text-white ${
                errorMessage.email
                  ? "border-red-500 border"
                  : "border border-neutral-600 dark:border-[#D6DDED] "
              }`}
              maxLength={100}
            />
            {errorMessage.email && (
              <p className="text-red-500 text-sm mt-1 mx-6">
                {errorMessage.email}
              </p>
            )}
            <label
              htmlFor="Service"
              className="justify-start text-gray-800 mx-6 text-lg font-bold font-['Inter'] leading-snug dark:text-white"
            >
              Service
            </label>
            <select
              id="services"
              value={selectedService}
              onChange={handleServiceChange}
              className={`sm:w-174 sm:h-16 w-82 h-14 mx-6 rounded-[10px]  px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white  ${
                errorMessage.service
                  ? "border-red-500 border "
                  : "border border-neutral-600 dark:border-[#D6DDED]"
              }`}
            >
              <option value="" disabled className="">
                Select a service
              </option>
              {services.map((service) => (
                <option
                  key={service}
                  value={service}
                  className="dark:text-black"
                >
                  {service}
                </option>
              ))}
            </select>
            {errorMessage.service && (
              <p className="text-red-500 text-sm mt-1 mx-6">
                {errorMessage.service}
              </p>
            )}
            {/* <div className="pointer-events-none absolute inset-y-0 right-0  flex items-center transform sm:-translate-y-9 -translate-x-6.5 -translate-y-5 text-gray-700">
              <img src={dropdownVector} alt="dropdown" /> */}
            {/* <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg> */}
            {/* </div> */}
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
              className={`sm:w-174 w-82 sm:h-56 h-46 mx-6 px-3 py-3 rounded-[10px]  resize-none placeholder-[#8987A1] dark:text-white ${
                errorMessage.message
                  ? "border-red-500 border"
                  : "border border-neutral-600 dark:border-[#D6DDED]"
              }`}
              value={message}
              onChange={handleMessageChange}
              maxLength={500}
            ></textarea>
            {errorMessage.message && (
              <p className="text-red-500 text-sm mt-1 mx-6">
                {errorMessage.message}
              </p>
            )}
            <button
              type="submit"
              className="sm:w-174 sm:h-16 w-82 h-14 mx-6 relative bg-neutral-600 border rounded-[10px] overflow-hidden dark:bg-white  hover:bg-neutral-900 dark:hover:bg-amber-200 dark:hover:border-gray-300 transition-colors duration-300"
            >
              {!isSubmitting ? (
                <label
                  htmlFor="submit"
                  className="sm:left-75 left-28 sm:top-5 top-4  absolute text-center justify-start text-white dark:text-black text-base font-bold font-['Raleway'] leading-normal"
                >
                  Get in Touch
                </label>
              ) : (
                <label
                  htmlFor="submit"
                  className="sm:left-75 left-28 sm:top-5 top-4  absolute text-center justify-start text-white dark:text-black text-base font-bold font-['Raleway'] leading-normal"
                >
                  Sending...
                </label>
              )}
            </button>
             {responseMessage && (
          <p
            className={`text-center font-medium mx-auto ${
              responseMessage.includes("successfully")
                ? "text-green-600"
                : "text-red-600"
            }`}>
            {responseMessage}
          </p>
        )}
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contact;
