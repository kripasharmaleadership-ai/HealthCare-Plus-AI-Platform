FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1

WORKDIR /app

COPY requirements-backend.txt /app/requirements-backend.txt
RUN pip install --upgrade pip && pip install -r /app/requirements-backend.txt

COPY apps/healthcare_plus/src /app/apps/healthcare_plus/src
COPY packages/platform_core/src /app/packages/platform_core/src

ENV PYTHONPATH=/app/apps/healthcare_plus/src:/app/packages/platform_core/src

EXPOSE 8000

CMD ["python", "-m", "uvicorn", "healthcare_plus.app:app", "--host", "0.0.0.0", "--port", "8000"]