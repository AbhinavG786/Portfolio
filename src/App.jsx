import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
import About from './components/About/About.jsx'

function App() {

  return (
    <>
     {/* <div className="min-h-screen bg-slate-200">
      <div className="max-w-[1280px] mx-auto px-4"> */}
    <Navbar />
    <Hero />
    <About />
    {/* </div>
    </div> */}
    </>
  )
}

export default App
