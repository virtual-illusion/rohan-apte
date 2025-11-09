import React from "react";

export default function Footer() {
  return (
    <footer className="py-8 mt-12 border-t border-white/6">
      <div className="container mx-auto px-4 text-center text-gray-400">
        © {new Date().getFullYear()} Rohan C. Apte — Built with React • Tailwind • Framer Motion
      </div>
    </footer>
  );
}
