# Dashboard Studio API

FastAPI and SQLite backend that stores dashboards. Needs Python 3.11 or newer.

## Setup

Run these from the `backend` folder:

```bash
python3.13 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # optional
```

## Run

```bash
uvicorn app.main:app --reload
```

The API runs at http://localhost:8000, with interactive docs at http://localhost:8000/docs.
The database file is created on first start.

## Test

```bash
pytest
```

Tests use an in-memory database, so your saved dashboards are never touched.

## Structure

A request passes through one layer at a time:

| Layer | Folder | Job |
|---|---|---|
| Route | `app/api/v1/routes` | HTTP: paths, status codes, 404s |
| Service | `app/services` | Rules about dashboards |
| Repository | `app/repositories` | Reading and writing the database |
| Model | `app/models` | The `dashboards` table |

`app/schemas` defines the JSON the API accepts and returns, `app/core/config.py` reads
settings, and `app/db` sets up the connection.

## Endpoints

| Method | Path |
|---|---|
| GET | `/api/v1/health` |
| GET | `/api/v1/dashboards` |
| POST | `/api/v1/dashboards` |
| GET | `/api/v1/dashboards/{dashboard_id}` |
| PUT | `/api/v1/dashboards/{dashboard_id}` |
| DELETE | `/api/v1/dashboards/{dashboard_id}` |

PUT replaces the whole dashboard.

## Left to build

Search for `TODO` in `app/`: stricter widget validation, conflict detection, duplicating
dashboards, version history, and templates.
