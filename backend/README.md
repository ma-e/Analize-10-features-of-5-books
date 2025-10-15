# Backend - FastAPI

## Requirements
- Python 3.11+
- PostgreSQL 16+

## Setup
1. Create and activate a virtualenv
```bash
python3 -m venv .venv
source .venv/bin/activate
```

2. Install dependencies
```bash
pip install -r backend/requirements.txt
```

3. Start PostgreSQL and set `DATABASE_URL` (example):
```bash
export DATABASE_URL=postgresql://postgres:postgres@localhost:5432/app
```

Create the database `app` in Postgres if it does not exist.

4. Run the API
```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Admin password is `123456` (override by `ADMIN_PASSWORD`).
