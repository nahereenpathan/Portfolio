import json
from functools import lru_cache
from pathlib import Path

from app.config import get_settings


@lru_cache
def load_content(path: Path | None = None) -> dict:
    """Read the portfolio content once; the JSON file is the single source of truth."""
    content_path = path or get_settings().content_path
    with open(content_path, encoding="utf-8") as fh:
        return json.load(fh)


def public_projects() -> list[dict]:
    """Projects without the internal health-check URL."""
    return [{k: v for k, v in p.items() if k != "health"} for p in load_content()["projects"]]
