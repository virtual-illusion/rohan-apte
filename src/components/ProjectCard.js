import React from "react";
import { motion } from "framer-motion";

export default function ProjectCard({ project }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="bg-white/6 border border-white/6 rounded-xl p-6 shadow-lg"
    >
      <header className="flex items-start justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white">{project.title}</h3>
          <p className="text-sm text-gray-300 mt-1">{project.short}</p>
        </div>
        <div className="text-sm text-gray-400">{project.tech && project.tech.join(", ")}</div>
      </header>

      <div className="mt-4 text-gray-300 space-y-2">
        {project.details.map((d, i) => (
          <p key={i}>• {d}</p>
        ))}
      </div>

      <footer className="mt-4 flex gap-3">
        {/* placeholders for links */}
        <a
          href="https://github.com/virtual-illusion"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors duration-300"
        >
          View Projects
        </a>
        <a
          href="https://github.com/virtual-illusion" // replace with your portfolio or project page
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors duration-300"
        >
          Read More
        </a>
      </footer>
    </motion.article>
  );
}
