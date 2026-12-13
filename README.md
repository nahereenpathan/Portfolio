# Nahereen Pathan – Portfolio

Personal portfolio built with **React** (Vite, plain CSS) and **FastAPI**.

- `content/portfolio.json` – all text, projects, skills, education and achievements. Edit this file to update the site.
- `backend/` – FastAPI app. Serves the content and checks whether my deployed projects are up.
- `frontend/` – React app. Ships with a copy of the content so it renders instantly, then refreshes it from the API.

## API

| Method | Path | What it returns |
| --- | --- | --- |
| GET | `/api/health` | `{"status": "ok"}` |
| GET | `/api/portfolio` | Everything in `content/portfolio.json` |
| GET | `/api/projects` | The three projects |
| GET | `/api/projects/status` | Live / waking / down for each deployed project, with response time (cached for 60 s) |

Interactive docs: `/docs`.

## Run locally

Backend (Python 3.12):

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
pytest
```

Frontend (Node 20+), in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The frontend calls `http://localhost:8000` unless `VITE_API_BASE_URL` is set.

## Deploy

- **Backend on Render:** New → Blueprint → this repo (`render.yaml`). Set `CORS_ORIGINS` to the Vercel URL, e.g. `https://your-site.vercel.app` (comma-separated for several).
- **Frontend on Vercel:** import the repo, Root Directory `frontend`, framework Vite, env `VITE_API_BASE_URL` = the Render URL. Keep "Include files outside the root directory" on, since the app imports `../content/portfolio.json`.
