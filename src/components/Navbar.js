import React, { useState, useEffect } from "react";
import { FaMoon, FaSun, FaBars, FaTimes } from "react-icons/fa";
import { motion } from "framer-motion";

const NAV = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Hobbies", href: "#hobbies" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close mobile menu after click
  const goto = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <motion.header
      className={`fixed left-0 right-0 top-0 z-50`}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div
        className={`container mx-auto flex items-center justify-between py-4 px-4 rounded-b-xl
          ${scrolled ? "backdrop-blur-md bg-white/6 border border-white/6" : "bg-transparent"}
        `}
      >
        <a href="#home" onClick={(e) => goto(e, "#home")} className="text-2xl font-extrabold text-white">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Rohan Apte</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {NAV.map((n) => (
            <a
              key={n.name}
              href={n.href}
              onClick={(e) => goto(e, n.href)}
              className="text-gray-200/90 hover:text-primary transition"
            >
              {n.name}
            </a>
          ))}

        </nav>

        {/* mobile */}
        <div className="md:hidden flex items-center gap-3">
      
        </div>
      </div>

      {/* mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden w-full bg-white/4 border-t border-white/6"
        >
          <div className="flex flex-col items-center gap-4 py-6">
            {NAV.map((n) => (
              <a
                key={n.name}
                href={n.href}
                onClick={(e) => goto(e, n.href)}
                className="text-white text-lg"
              >
                {n.name}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
