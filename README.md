# HealthCare Plus AI Platform

HealthCare Plus AI Platform is the healthcare side of the book project: a microservice-style enterprise scaffold for building claims, cost, risk, serving, monitoring, and dashboard capabilities step by step.

The goal is not to ship one giant application. Each healthcare capability stays isolated as its own module and service boundary, while the composed app and dashboard make local development and deployment straightforward.

## What Is In The Repo

- `apps/healthcare_plus`: the healthcare application and all domain modules
- `apps/healthcare_plus/frontend`: the healthcare dashboard UI scaffold
- `packages/platform_core`: shared platform utilities
- `docs/architecture.md`: architecture notes and repository direction

## Module Layout

The current healthcare module set is:

- Claims Intelligence: claims profiling, schema validation, data quality, anomaly detection, and exploratory analysis
- Cost Prediction: healthcare cost modeling and cost-driver analysis
- Claims Classification: claims outcome and category classification
- Risk Prediction: patient or claim risk scoring and prediction workflows
- Model Serving: inference API scaffolding for trained models
- Monitoring: operational health, drift, and service monitoring scaffolding

## Service Entry Points

- `healthcare_plus.app`: composed healthcare platform for local orchestration
- `healthcare_plus.modules.claims_intelligence.app`: claims intelligence service
- `healthcare_plus.modules.cost_prediction.app`: cost prediction service
- `healthcare_plus.modules.claims_classification.app`: claims classification service
- `healthcare_plus.modules.risk_prediction.app`: risk prediction service
- `healthcare_plus.modules.model_serving.app`: model serving service
- `healthcare_plus.modules.monitoring.app`: monitoring service

## Frontend Entry Point

- `apps/healthcare_plus/frontend`: Vite + React dashboard for the healthcare platform

## Local Run Targets

Use the Makefile targets to launch the composed app or an individual module service:

- `run-healthcare`
- `run-healthcare-web`
- `run-healthcare-claims`
- `run-healthcare-cost`
- `run-healthcare-claims-classification`
- `run-healthcare-risk`
- `run-healthcare-serving`
- `run-healthcare-monitoring`

## Deployment Path

The repository is prepared for Kubernetes and GitHub Actions deployment:

- Backend image: `apps/healthcare_plus/Dockerfile`
- Frontend image: `apps/healthcare_plus/frontend/Dockerfile`
- Kubernetes manifests: `deploy/kubernetes/healthcare-plus/base`
- GitHub Actions workflow: `.github/workflows/deploy-healthcare-plus.yml`

The Kubernetes base contains a namespace, config map, service deployments for each backend module, the frontend deployment, and an ingress that routes `/` to the dashboard and `/api/v1` to the backend gateway.

The GitHub Actions workflow builds and pushes the backend and frontend images, then applies the Kubernetes manifests on `main` using a cluster kubeconfig secret.

## Suggested Environment

- Backend: Python 3.11+, FastAPI, Uvicorn
- Frontend: Node.js 20+, Vite, React
- Delivery: Kubernetes, NGINX ingress, GitHub Actions, GHCR

## Intended Direction

The repository is scaffolded for FastAPI-based services, structured validation, ML workflows, model serving, and later expansion into monitoring, retraining, deployment automation, and production-grade observability.

The frontend is intentionally a separate service boundary so the dashboard can evolve independently from the backend modules.
