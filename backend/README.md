# Backend – Flask REST API

Headless Flask REST API (Python 3.11) using Flask-SQLAlchemy and Flask-Migrate
against PostgreSQL 16. All responses, including errors, are JSON.

## Project structure

```
backend/
├── app/
│   ├── __init__.py      # create_app() application factory
│   ├── config.py        # Development / Testing / Production configs
│   ├── extensions.py    # db (SQLAlchemy) and migrate (Flask-Migrate)
│   ├── errors.py        # Central JSON error handlers
│   ├── api/             # Blueprints under /api (health, ...)
│   └── models/          # SQLAlchemy models (placeholder)
├── migrations/          # Alembic migrations managed by Flask-Migrate
├── tests/               # pytest suite
├── docker-compose.yml   # Optional local postgres:16
├── requirements.txt
├── requirements-dev.txt
├── .env.example
└── wsgi.py              # Entry point (flask run / WSGI servers)
```

## Setup

```bash
cd backend
python3.11 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements-dev.txt
cp .env.example .env             # then edit values (never commit .env)
```

### Environment variables

| Variable            | Description                                                      |
|---------------------|------------------------------------------------------------------|
| `FLASK_APP`         | Entry point, `wsgi.py`                                           |
| `FLASK_DEBUG`       | `1` to enable the debugger/reloader locally