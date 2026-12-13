"""Live status of the deployed projects, checked by calling each project's health endpoint."""
import asyncio
import time
from datetime import datetime, timezone

import httpx

from app.config import get_settings
from app.content import load_content

_cache: dict = {"at": 0.0, "data": None}
_lock = asyncio.Lock()


async def _check(client: httpx.AsyncClient, project: dict) -> dict:
    result = {"id": project["id"], "name": project["name"], "endpoint": project["health"]}
    started = time.perf_counter()
    try:
        response = await client.get(project["health"])
        result["ms"] = round((time.perf_counter() - started) * 1000)
        result["code"] = response.status_code
        result["state"] = "live" if response.status_code < 400 else "down"
    except httpx.TimeoutException:
        # Free Render services sleep when idle; this request has started waking it.
        result.update(ms=None, code=None, state="waking")
    except httpx.HTTPError:
        result.update(ms=None, code=None, state="down")
    return result


async def project_status() -> dict:
    settings = get_settings()
    async with _lock:
        data = _cache["data"]
        # While a project is still waking up, re-check sooner so the page can show it going live.
        max_age = 15 if data and any(p["state"] == "waking" for p in data["projects"]) else settings.status_cache_seconds
        if data and time.monotonic() - _cache["at"] < max_age:
            return data
        projects = [p for p in load_content()["projects"] if p.get("health")]
        async with httpx.AsyncClient(timeout=settings.status_timeout_seconds, follow_redirects=True) as client:
            checks = await asyncio.gather(*(_check(client, p) for p in projects))
        data = {"checked_at": datetime.now(timezone.utc).isoformat(), "projects": checks}
        _cache.update(at=time.monotonic(), data=data)
        return data
