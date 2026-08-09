# HealthCare Plus AI Platform

HealthCare Plus AI Platform is the healthcare side of the book project: a microservice-style, enterprise scaffold for building claims, cost, risk, serving, and monitoring capabilities step by step.

The goal is not to ship one giant application. The goal is to keep each healthcare capability isolated as its own module and service boundary, while still allowing a composed local app for development and navigation.

## What Is In The Repo

- `apps/healthcare_plus`: the healthcare application and all domain modules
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

## Run Targets

Use the Makefile targets to launch the composed app or an individual module service:

- `run-healthcare`
- `run-healthcare-claims`
- `run-healthcare-cost`
- `run-healthcare-claims-classification`
- `run-healthcare-risk`
- `run-healthcare-serving`
- `run-healthcare-monitoring`

## Intended Direction

The repository is scaffolded for FastAPI-based services, structured validation, ML workflows, model serving, and later expansion into monitoring, retraining, deployment automation, and production-grade observability.
