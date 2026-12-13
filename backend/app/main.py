from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.content import load_content, public_projects
from app.status import project_status

settings = get_settings()


@asynccontextmanager
async def lifespan(_: FastAPI):
    load_content()
    yield


app = FastAPI(
    title="Nahereen Pathan – Portfolio API",
    description="Serves the portfolio content and the live status of the deployed projects.",
    version="1.0.0",
    lifespan=lifespan,
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_methods=["GET"],
    allow_headers=["Content-Type"],
)


@app.get("/api/health")
def health() -> dict:
    return {"status": "ok"}


@app.get("/api/portfolio")
def portfolio() -> dict:
    content = load_content()
    return {**content, "projects": public_projects()}


@app.get("/api/projects")
def projects() -> list[dict]:
    return public_projects()


@app.get("/api/projects/status")
async def projects_status() -> dict:
    return await project_status()
