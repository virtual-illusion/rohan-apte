import React from "react";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion";
import rohanPhoto from "../assets/parking_lot_rohan_photo.jpg";



export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col justify-center">
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl leading-tight"
          >
            Hi, I’m{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              Rohan Apte
            </span>
          </motion.h1>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
            <p className="mt-4 text-xl text-gray-200 max-w-2xl">
              <ReactTyped
                strings={[
                  "Data Engineer • Cloud & BI • Machine Learning",
                  "Azure & Power BI Certified • MS MIS @ University of Arizona",
                  "Building scalable ETL pipelines, data lakes & analytics"
                ]}
                typeSpeed={40}
                backSpeed={30}
                loop
              />
            </p>
          </motion.div>

          <motion.div className="mt-8 flex gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <a href="#projects" className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-black font-semibold shadow-lg">
              View Projects
            </a>
            <a href="#contact" className="px-6 py-3 rounded-full border border-white/10 text-white hover:bg-white/6">
              Contact Me
            </a>
          </motion.div>

          <motion.div className="mt-8 text-sm text-gray-100 max-w-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
            <p>
              Graduate Assistant, UAIR Data Engineering Team — experienced with Azure Data Factory, Databricks, Microsoft Fabric,
              Power BI, Spark and ETL orchestration. Seeking full-time opportunities starting December 2025.
            </p>
          </motion.div>
        </div>

        <div className="flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="w-80 h-80 rounded-2xl bg-gradient-to-tr from-white/6 to-white/3 border border-white/8 shadow-2xl flex items-center justify-center"
          >
            {/* Profile placeholder - replace with your image in src/assets/profile.jpg */}
            <div className="w-72 h-72 rounded-2xl overflow-hidden">
              <img
                src={rohanPhoto}
                alt="Rohan"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
