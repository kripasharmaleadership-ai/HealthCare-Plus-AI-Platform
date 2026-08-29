import { Link, useLocation } from "react-router-dom";

const labels: Record<string, string> = {
  dashboard: "Dashboard",
  claims: "Claims Intelligence",
  cost: "Cost Prediction",
  classification: "Claims Classification",
  risk: "Risk Prediction",
  serving: "Model Serving",
  monitoring: "Monitoring",
  settings: "Settings",
  overview: "Claims Overview",
  quality: "Data Quality & Anomalies",
  estimator: "Cost Estimator",
  drivers: "Cost Drivers & Trends",
  classify: "Classify Claim",
  evaluation: "Evaluation",
  scoring: "Risk Scoring",
  explainability: "Risk Explainability",
  models: "Models",
  playground: "Inference Playground",
  health: "Platform Health",
  drift: "Drift & Incidents",
};

export function Breadcrumbs() {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumbs">
      <Link to="/dashboard">Home</Link>
      {segments.map((segment, index) => {
        const to = `/${segments.slice(0, index + 1).join("/")}`;
        return (
          <span key={to}>
            <span className="breadcrumb-separator">/</span>
            <Link to={to}>{labels[segment] ?? segment}</Link>
          </span>
        );
      })}
    </nav>
  );
}
