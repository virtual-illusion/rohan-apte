import React from "react";
import { motion } from "framer-motion";
import WiproLogo from "../assets/wipro.jpg";
import UAIRLogo from "../assets/uair-logo.jpg";

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <h2 className="text-4xl mb-6">About Me</h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-4">
            I’m a Data Engineer & Analyst pursuing an MS in Management Information Systems at the University of Arizona. I specialize in cloud data engineering (Azure, AWS), data orchestration, and visual analytics with Power BI. I build robust ETL pipelines, design data lake architectures, and apply machine learning to deliver actionable insights.
          </p>

          <div className="space-y-3">
            <p><strong>Work Experience Highlights</strong></p>

            <ul className="list-disc list-inside text-gray-300">
              <li><strong>Graduate Assistant — UAIR Data Engineering Team (University of Arizona)</strong>: Built and maintained data ingestion and ETL pipelines, automated real-time data ingestion workflows using Microsoft Fabric & Airflow, processed & stored incremental results for reporting, and supported campus analytics. Improved data availability and reduced latency across pipelines.</li>

              <li><strong>Data Analyst — Wipro Technologies</strong>: Engineered ETL solutions and data pipelines, developed data lake structures on cloud platforms, optimized SQL queries and supported BI reporting. Contributed to performance improvements and governance practices that achieved high data quality and faster reporting.</li>
            </ul>
          </div>
        </motion.div>


        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          
          <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
    Work Experience
  </h3>
  <div className="flex flex-col md:flex-row gap-6 items-center mb-8">
    {/* Wipro */}
    <div className="flex items-center gap-4 p-4 rounded-xl bg-white/10 dark:bg-gray-800 shadow-md hover:scale-105 transform transition">
      <img
        src={WiproLogo}
        alt="Wipro Logo"
        className="h-12 w-auto"
      />
      <div>
        <p className="font-semibold text-gray-900 dark:text-white">
          Data Analyst
        </p>
        <p className="text-gray-700 dark:text-gray-300 text-sm">
          Wipro Technologies
        </p>
      </div>
    </div>

    {/* UAIR / University Analytics */}
    <div className="flex items-center gap-4 p-4 rounded-xl bg-white/10 dark:bg-gray-800 shadow-md hover:scale-105 transform transition">
      <img
        src={UAIRLogo}
        alt="UAIR Logo"
        className="h-12 w-auto"
      />
      <div>
        <p className="font-semibold text-gray-900 dark:text-white">
          Graduate Assistant
        </p>
        <p className="text-gray-700 dark:text-gray-300 text-sm">
          University Analytics & Institutional Research
        </p>
      </div>
    </div>
  </div>

          <h3 className="text-2xl mb-4">Education & Certifications</h3>
          <div className="bg-white/5 p-6 rounded-xl mb-4">
            <p className="font-semibold">MS — Management Information Systems</p>
            <p className="text-sm text-gray-300">Eller College of Management, University of Arizona — expected Dec 2025</p>
          </div>

          <div className="bg-white/5 p-6 rounded-xl">
            <p className="font-semibold">Certifications & Key Skills</p>
            <p className="text-sm text-gray-300 mt-2">Azure Certified, Power BI certified; Azure Data Factory, Databricks, Microsoft Fabric, PySpark, SQL, Python, Power BI, AWS Glue, ETL, Keras/TensorFlow</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
