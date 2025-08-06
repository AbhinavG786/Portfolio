import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
import About from './components/About/About.jsx'
import Service from './components/Services/Services.jsx'
import Projects from './components/Projects/Projects.jsx'
import Contact from './components/Contact/Contact.jsx'

function App() {

  return (
    <>
    <Navbar />
    <Hero />
    <About />
    <Service />
    <Projects />
    <Contact />
    </>
  )
}

export default App
