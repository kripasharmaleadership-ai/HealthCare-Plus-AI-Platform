.PHONY: run-healthcare run-healthcare-web run-healthcare-claims run-healthcare-cost run-healthcare-claims-classification run-healthcare-risk run-healthcare-serving run-healthcare-monitoring lint test

run-healthcare:
	python -m uvicorn healthcare_plus.app:app --app-dir apps/healthcare_plus/src --reload

run-healthcare-web:
	cd apps/healthcare_plus/frontend && npm run dev

run-healthcare-claims:
	python -m uvicorn healthcare_plus.modules.claims_intelligence.app:app --app-dir apps/healthcare_plus/src --reload

run-healthcare-cost:
	python -m uvicorn healthcare_plus.modules.cost_prediction.app:app --app-dir apps/healthcare_plus/src --reload

run-healthcare-claims-classification:
	python -m uvicorn healthcare_plus.modules.claims_classification.app:app --app-dir apps/healthcare_plus/src --reload

run-healthcare-risk:
	python -m uvicorn healthcare_plus.modules.risk_prediction.app:app --app-dir apps/healthcare_plus/src --reload

run-healthcare-serving:
	python -m uvicorn healthcare_plus.modules.model_serving.app:app --app-dir apps/healthcare_plus/src --reload

run-healthcare-monitoring:
	python -m uvicorn healthcare_plus.modules.monitoring.app:app --app-dir apps/healthcare_plus/src --reload

lint:
	python -m ruff check apps packages

test:
	python -m pytest
