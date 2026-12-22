import gmail from "../../assets/gmail.svg";
import { useState } from "react";

import axios from "axios";

export default function Contact() {
  const [selectedService, setSelectedService] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState({});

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
        setResponseMessage("Failed to send the message. Please try again later.");
      }
    } catch {
      setResponseMessage("An error occurred while sending the email.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="Contact" className="block">
      <div className="wrap contact-layout">
        <div className="invitation">
          <div className="command">./contact</div>
          <h2>Get in Touch<span>.</span></h2>
          <p>Have a project in mind? Tell me what you’re building and where you’d like a hand.</p>
          <a className="email" href="https://mail.google.com/mail/?view=cm&fs=1&to=bengupta786@gmail.com" target="_blank" rel="noreferrer">
            <img src={gmail} alt="" /> bengupta786@gmail.com ↗
          </a>
          <svg className="flight" viewBox="0 0 360 138" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M6 104C97 159 174 24 105 42C47 57 161 173 279 57" strokeDasharray="5 6" strokeWidth="1.6" />
            <circle cx="6" cy="104" r="4" fill="currentColor" />
            <g strokeWidth="2" strokeLinejoin="round">
              <path d="M257 34L344 5L312 86L294 59L277 74L279 47Z" fill="currentColor" fillOpacity=".09" />
              <path d="M279 47L344 5L294 59L277 74L286 54L312 86" />
            </g>
          </svg>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <label>
            Name
            <input autoComplete="name" value={name} onChange={handleNameChange}
              placeholder="Full name" maxLength={50} required />
            {errorMessage.name && <small role="alert">{errorMessage.name}</small>}
          </label>
          <label>
            Email
            <input type="email" autoComplete="email" value={email} onChange={handleEmailChange}
              placeholder="example@gmail.com" maxLength={100} required />
            {errorMessage.email && <small role="alert">{errorMessage.email}</small>}
          </label>
          <label>
            Service
            <select value={selectedService} onChange={handleServiceChange} required>
              <option value="" disabled>Select a service</option>
              {services.map(service => <option key={service}>{service}</option>)}
            </select>
            {errorMessage.service && <small role="alert">{errorMessage.service}</small>}
          </label>
          <label>
            Message
            <textarea placeholder="Type your message..." value={message}
              onChange={handleMessageChange} maxLength={500} required />
            {errorMessage.message && <small role="alert">{errorMessage.message}</small>}
          </label>
          <button className="button" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message ↗"}
          </button>
          {responseMessage && <p role="status">{responseMessage}</p>}
        </form>
      </div>
    </section>
  );
}
