from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables or .env."""

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    database_url: str
    groq_api_key: str
    groq_model: str = "openai/gpt-oss-20b"
    allowed_origins: str = "http://localhost:5173,https://athavan-portfolio.vercel.app"
    bot_name: str = "Ask Athavan"
    rate_limit_per_minute: int = 12
    rate_limit_per_day: int = 60
    max_context_chunks: int = 5
    max_history_turns: int = 6

    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.allowed_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
