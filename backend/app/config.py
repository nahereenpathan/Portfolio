from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

REPO_ROOT = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    # Comma-separated list of frontend origins allowed to call the API.
    cors_origins: str = "http://localhost:5173"
    content_path: Path = REPO_ROOT / "content" / "portfolio.json"
    # How long project status results are reused before the live backends are pinged again.
    status_cache_seconds: int = 60
    status_timeout_seconds: float = 10.0

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
