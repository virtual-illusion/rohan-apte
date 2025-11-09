import React from "react";
import { motion } from "framer-motion";

const SKILLS = [
  { name: "Python", level: 90 },
  { name: "SQL", level: 92 },
  { name: "Azure Data Factory", level: 88 },
  { name: "Power BI", level: 90 },
  { name: "Databricks (PySpark)", level: 85 },
  { name: "AWS Glue", level: 80 },
  { name: "Keras/TensorFlow", level: 75 },
  { name: "Microsoft Fabric", level: 80 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-gradient-to-b from-transparent to-white/2">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl mb-6">Skills & Tools</h2>
        <p className="text-gray-300 max-w-3xl mb-8">
          Tools and frameworks I use regularly. Levels are indicative of comfort and production experience.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {SKILLS.map((s) => (
            <div key={s.name} className="bg-white/6 p-4 rounded-lg">
              <div className="flex justify-between mb-2">
                <span className="font-medium text-white">{s.name}</span>
                <span className="text-sm text-gray-300">{s.level}%</span>
              </div>
              <div className="w-full bg-white/8 rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  transition={{ duration: 1.2 }}
                  className="h-3 rounded-full bg-gradient-to-r from-primary to-accent"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
