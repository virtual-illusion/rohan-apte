// =======================
// File: src/pages/Home.js
// =======================
import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaEnvelope, FaGithub } from 'react-icons/fa';


export default function Home() {
return (
<section className="relative flex flex-col justify-center items-center text-center h-screen px-4 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
<motion.div className="absolute w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 top-[-10%] left-[-10%] animate-pulse" animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 10, repeat: Infinity }} />
<motion.div className="absolute w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 top-[60%] left-[70%] animate-pulse" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 12, repeat: Infinity }} />
<motion.h1 className="text-6xl md:text-7xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400" initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>Rohan Apte</motion.h1>
<motion.h2 className="text-xl md:text-2xl font-light mb-8 text-gray-200" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }}>Data Engineer | Azure & Power BI Certified | MS MIS @ University of Arizona</motion.h2>
<motion.div className="flex space-x-6 text-3xl mb-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.8 }}>
<a href="https://www.linkedin.com/in/rohan-apte" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors duration-300"><FaLinkedin /></a>
<a href="mailto:rohanca1209@gmail.com" className="hover:text-cyan-400 transition-colors duration-300"><FaEnvelope /></a>
<a href="https://github.com/virtual-illusion" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors duration-300"><FaGithub /></a>
</motion.div>
<motion.div className="mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }}>
<a href="/about" className="px-8 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition-transform transform hover:scale-105 shadow-lg text-lg font-semibold">Learn More About Me</a>
</motion.div>
</section>
);
}

