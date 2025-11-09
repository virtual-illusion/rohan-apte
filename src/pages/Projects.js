import React from "react";
import ProjectCard from "../components/ProjectCard";

const PROJECTS = [
  {
    id: "lending-club",
    title: "Lending Club — Loan Default Prediction (Keras)",
    short:
      "End-to-end ML classification model to predict loan defaults using Lending Club data (2005–2016).",
    details: [
      "Built using Keras (TensorFlow backend) with extensive feature engineering, handling class imbalance, and evaluation using precision/recall and AUC.",
      "Preprocessing included missing-value handling, categorical encoding, and feature scaling.",
      "Implemented RandomOverSampler and experimented with XGBoost stacking for ensembling; production-ready model pipeline for retraining.",
    ],
    tech: ["Python", "Keras", "Scikit-Learn", "Pandas", "XGBoost"],
    links: {},
  },
  {
    id: "bing-news",
    title: "Bing News Sentiment Analysis — Microsoft Fabric",
    short:
      "Real-time news ingestion & sentiment analysis using Bing News API, SynapseML on Microsoft Fabric, and Power BI dashboards.",
    details: [
      "Ingested news via REST API, processed in Spark notebooks (Microsoft Fabric), performed sentiment analysis using SynapseML.",
      "Stored incremental results and built Power BI dashboards for sentiment trends and topic analysis.",
      "Implemented incremental load patterns and monitoring; production dashboards for stakeholders.",
    ],
    tech: ["Microsoft Fabric", "SynapseML", "Spark", "Power BI", "REST API"],
    links: {},
  },
  {
    id: "cloud-bakery",
    title: "Cloud Bakery Analytics — Hybrid Cloud Architecture",
    short:
      "Designed a hybrid AWS + Azure architecture for near real-time bakery sales monitoring and analytics.",
    details: [
      "Multi-cloud architecture using Terraform, Docker, Azure Data Factory (ADF) and AWS Glue for ingestion and orchestration.",
      "Implemented near real-time ingestion using ADF pipelines and AWS Glue jobs, centralizing event logs in a data lake.",
      "Built Power BI dashboards for operational KPIs and resource utilization; implemented monitoring via Azure Monitor & CloudWatch.",
    ],
    tech: ["Terraform", "Docker", "Azure Data Factory", "AWS Glue", "Power BI"],
    links: {},
  },
  {
    id: "uk-flight",
    title: "UK Flight Analysis — Power BI Dashboard",
    short:
      "Interactive dashboard analyzing flight delays, cancellations, and trends across UK airports using ETL & DAX.",
    details: [
      "Performed data cleaning and modeling, developed advanced DAX calculations and visualizations in Power BI.",
      "Built filters and drill-throughs to analyze delay reasons and peak congestion windows.",
    ],
    tech: ["Power BI", "SQL", "DAX", "Python"],
    links: {},
  },
  {
    id: "univ-scorecard",
    title: "University Scorecard — AWS Glue ETL",
    short:
      "Automated ETL script using AWS Glue to fetch and transform Government/University Scorecard data and load to Oracle.",
    details: [
      "Implemented robust Glue jobs to extract API data, process it into Spark DataFrames, and load via JDBC to Oracle for reporting.",
    ],
    tech: ["AWS Glue", "Spark", "Oracle", "JDBC"],
    links: {},
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl mb-8">Selected Projects</h2>
        <p className="text-gray-300 max-w-3xl mb-8">
          The following projects highlight my skills in end-to-end data engineering, machine learning, cloud architecture, and dashboarding.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
