import { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar/Navbar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import About from "./components/About/About.jsx";
import Service from "./components/Services/Services.jsx";
import Projects from "./components/Projects/Projects.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from "@vercel/analytics/react"

function App() {
  const [dark, setDark] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
      return storedTheme === "dark";
    }
    // Detect system preference
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);


  return (
    <>
      {/* <div className={dark ? "dark" : ""  }> */}
        <div className={`${dark ? "dark" : ""} min-h-screen overflow-x-hidden bg-slate-200 dark:bg-zinc-900 transition-colors duration-300`}>
        <Navbar toggleDark={() => setDark((prev) => !prev)} dark={dark} />
        <Hero dark={dark}/>
        <About />
        <Service />
        <Projects />
        <Contact />
        <Footer />
        <SpeedInsights />
        <Analytics />
      </div>
    </>
  );
}

export default App;
