# Architecture Overview

This repository is scaffolded as a healthcare-first enterprise monorepo.

## Principles

- Separate business capabilities by domain module.
- Keep shared platform concerns in a dedicated package.
- Preserve room for API services, ML workflows, and operational tooling.
- Make the book chapters map cleanly to healthcare product features.

## Top-Level Layout

- `apps/healthcare_plus`: healthcare claims intelligence, cost prediction, claims classification, risk prediction, model serving, and monitoring capabilities
- `packages/platform_core`: application factory, health checks, logging, settings, and exceptions

## Module Tree

HealthCare Plus AI Platform
│
├── Claims Intelligence
├── Cost Prediction
├── Claims Classification
├── Risk Prediction
├── Model Serving
└── Monitoring

## Service Shape

Each healthcare module is scaffolded as its own deployable microservice entrypoint while still allowing the root `healthcare_plus.app` to act as a composed local gateway.

- `healthcare_plus.modules.claims_intelligence.app`
- `healthcare_plus.modules.cost_prediction.app`
- `healthcare_plus.modules.claims_classification.app`
- `healthcare_plus.modules.risk_prediction.app`
- `healthcare_plus.modules.model_serving.app`
- `healthcare_plus.modules.monitoring.app`

## Near-Term Expansion Points

- API versioning and request validation
- Dataset ingestion and data quality checks
- Feature engineering pipelines
- Model training, evaluation, and registry workflows
- Batch and online inference endpoints
