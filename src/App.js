import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ParticleBackground from "./components/ParticleBackground";
import Hero from "./pages/Hero";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Hobbies from "./pages/Hobbies";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";

export default function App() {
  // no dark mode anymore — always light
  //const setDark = false;
  //const dark=false

  return (
    <div className="min-h-screen font-sans bg-gray-50 dark:bg-[#0f172a] text-gray-900 dark:text-gray-100">
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Hobbies />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
