import type { ComponentType } from "react";
import { ClaimsIcon } from "../icons/ClaimsIcon";
import { CostIcon } from "../icons/CostIcon";
import { ClassificationIcon } from "../icons/ClassificationIcon";
import { RiskIcon } from "../icons/RiskIcon";
import { ServingIcon } from "../icons/ServingIcon";
import { MonitoringIcon } from "../icons/MonitoringIcon";
import type { IconProps } from "../icons/types";

export type ModuleAccent = "blue" | "green" | "purple" | "amber" | "teal" | "slate";

export type ModulePage = { label: string; to: string };

export type ModuleDef = {
  key: string;
  label: string;
  shortCode: string;
  icon: ComponentType<IconProps>;
  accent: ModuleAccent;
  description: string;
  basePath: string;
  pages: ModulePage[];
};

export const modules: ModuleDef[] = [
  {
    key: "claims",
    label: "Claims Intelligence",
    shortCode: "CL",
    icon: ClaimsIcon,
    accent: "blue",
    description: "Claims profiling, schema validation, data quality checks, and anomaly detection.",
    basePath: "/claims",
    pages: [
      { label: "Claims Overview", to: "/claims/overview" },
      { label: "Data Quality & Anomalies", to: "/claims/quality" },
    ],
  },
  {
    key: "cost",
    label: "Cost Prediction",
    shortCode: "CP",
    icon: CostIcon,
    accent: "green",
    description: "Healthcare cost modeling, cost-driver analysis, and explainable regression workflows.",
    basePath: "/cost",
    pages: [
      { label: "Cost Estimator", to: "/cost/estimator" },
      { label: "Cost Drivers & Trends", to: "/cost/drivers" },
    ],
  },
  {
    key: "classification",
    label: "Claims Classification",
    shortCode: "CC",
    icon: ClassificationIcon,
    accent: "purple",
    description: "Claims category and outcome classification for downstream business decisions.",
    basePath: "/classification",
    pages: [
      { label: "Classify Claim", to: "/classification/classify" },
      { label: "Evaluation", to: "/classification/evaluation" },
    ],
  },
  {
    key: "risk",
    label: "Risk Prediction",
    shortCode: "RP",
    icon: RiskIcon,
    accent: "amber",
    description: "Patient and claim risk scoring with transparent prediction support.",
    basePath: "/risk",
    pages: [
      { label: "Risk Scoring", to: "/risk/scoring" },
      { label: "Risk Explainability", to: "/risk/explainability" },
    ],
  },
  {
    key: "serving",
    label: "Model Serving",
    shortCode: "MS",
    icon: ServingIcon,
    accent: "teal",
    description: "Inference endpoints and deployment-ready model execution patterns.",
    basePath: "/serving",
    pages: [
      { label: "Models", to: "/serving/models" },
      { label: "Inference Playground", to: "/serving/playground" },
    ],
  },
  {
    key: "monitoring",
    label: "Monitoring",
    shortCode: "MO",
    icon: MonitoringIcon,
    accent: "slate",
    description: "Operational monitoring, health checks, and drift-aware platform visibility.",
    basePath: "/monitoring",
    pages: [
      { label: "Platform Health", to: "/monitoring/health" },
      { label: "Drift & Incidents", to: "/monitoring/drift" },
    ],
  },
];

export function findModuleForPath(pathname: string): ModuleDef | undefined {
  return modules.find((module) => pathname.startsWith(module.basePath));
}
