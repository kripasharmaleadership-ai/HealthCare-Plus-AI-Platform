import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppShell } from "../layout/AppShell";
import { DashboardPage } from "../../domains/dashboard/DashboardPage";
import { SettingsPage } from "../../domains/settings/SettingsPage";
import { ClaimsOverviewPage } from "../../domains/claims/overview/ClaimsOverviewPage";
import { ClaimsQualityPage } from "../../domains/claims/quality/ClaimsQualityPage";
import { CostEstimatorPage } from "../../domains/cost/estimator/CostEstimatorPage";
import { CostDriversPage } from "../../domains/cost/drivers/CostDriversPage";
import { ClassifyClaimPage } from "../../domains/classification/classify/ClassifyClaimPage";
import { ClassificationEvaluationPage } from "../../domains/classification/evaluation/ClassificationEvaluationPage";
import { RiskScoringPage } from "../../domains/risk/scoring/RiskScoringPage";
import { RiskExplainabilityPage } from "../../domains/risk/explainability/RiskExplainabilityPage";
import { ModelServingPage } from "../../domains/serving/models/ModelServingPage";
import { InferencePlaygroundPage } from "../../domains/serving/playground/InferencePlaygroundPage";
import { PlatformHealthPage } from "../../domains/monitoring/health/PlatformHealthPage";
import { DriftIncidentsPage } from "../../domains/monitoring/drift/DriftIncidentsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: "dashboard", element: <DashboardPage /> },
      {
        path: "claims",
        children: [
          { index: true, element: <Navigate to="/claims/overview" replace /> },
          { path: "overview", element: <ClaimsOverviewPage /> },
          { path: "quality", element: <ClaimsQualityPage /> },
        ],
      },
      {
        path: "cost",
        children: [
          { index: true, element: <Navigate to="/cost/estimator" replace /> },
          { path: "estimator", element: <CostEstimatorPage /> },
          { path: "drivers", element: <CostDriversPage /> },
        ],
      },
      {
        path: "classification",
        children: [
          { index: true, element: <Navigate to="/classification/classify" replace /> },
          { path: "classify", element: <ClassifyClaimPage /> },
          { path: "evaluation", element: <ClassificationEvaluationPage /> },
        ],
      },
      {
        path: "risk",
        children: [
          { index: true, element: <Navigate to="/risk/scoring" replace /> },
          { path: "scoring", element: <RiskScoringPage /> },
          { path: "explainability", element: <RiskExplainabilityPage /> },
        ],
      },
      {
        path: "serving",
        children: [
          { index: true, element: <Navigate to="/serving/models" replace /> },
          { path: "models", element: <ModelServingPage /> },
          { path: "playground", element: <InferencePlaygroundPage /> },
        ],
      },
      {
        path: "monitoring",
        children: [
          { index: true, element: <Navigate to="/monitoring/health" replace /> },
          { path: "health", element: <PlatformHealthPage /> },
          { path: "drift", element: <DriftIncidentsPage /> },
        ],
      },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
]);
