# Architecture Overview

This document summarizes the backend architecture for the XAI-Powered Code Compliance Auditor.

Components

- FastAPI Backend (`backend/app`): exposes `/api/analyze` and `/api/reports` endpoints.
- Static Analysis Layer (`app.core.static_analysis`): runs Bandit and Semgrep on received code snippets and normalizes findings.
- ML Engine (`app.core.ml_engine`): loads a fine-tuned CodeBERT/DCodeBERT model for vulnerability detection.
- XAI Engine (`app.core.xai_engine`): uses SHAP to generate token- and line-level explanations.
- Fix Recommender (`app.core.fix_recommender`): maps findings to human-readable fix suggestions.
- Database (`app.db`): stores reports (Postgres preferred, SQLite fallback).
- CI/Deployment: Docker + Docker Compose orchestrates `db` and `backend` services.

Data flow

1. Frontend uploads code to `/api/analyze`.
2. Backend runs static analysis (Bandit/Semgrep) and ML inference.
3. SHAP produces an explanation mapping tokens to importance scores.
4. Findings are combined (hybrid scoring), fixes suggested, and the report is stored in the DB.
5. Frontend fetches results via `/api/reports/{id}`.

Scalability & production notes

- Run multiple backend replicas behind a load balancer; keep model artifacts in a shared volume or model store.
- Move SHAP computations to a separate worker queue for large inputs or batch processing.
- Use PostgreSQL in production and enable connection pooling.
- Secure the `/api` endpoints with authentication (JWT) when integrating with the enterprise frontend.
