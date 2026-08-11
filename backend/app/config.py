from pydantic_settings import BaseSettings
from pathlib import Path
from typing import Literal

from sqlalchemy.engine import URL

ROOT_DIR = Path(__file__).resolve().parent.parent.parent


class Settings(BaseSettings):
    DB_ENGINE: Literal["postgresql", "mysql"] = "postgresql"
    DB_USER: str = "postgres"
    DB_PASSWORD: str
    DB_HOST: str = "localhost"
    DB_PORT: int = 5432
    DB_NAME: str = "ecodrop_db"
    # "prefer" funciona tanto local (Docker, sem SSL) quanto na maioria dos
    # provedores gerenciados. Alguns poolers (ex.: Supavisor do Supabase)
    # exigem SSL explícito para identificar o tenant — nesses casos, defina
    # DB_SSLMODE=require no .env/variáveis de ambiente daquele serviço.
    DB_SSLMODE: str = "prefer"

    @property
    def DATABASE_URL(self) -> str:

        engine = self.DB_ENGINE
        if engine == "mysql":
            driver = "mysql+pymysql"
            query = {}
        else:
            driver = "postgresql"
            query = {"sslmode": self.DB_SSLMODE}

        # Usa URL.create em vez de f-string: escapa corretamente caracteres
        # especiais na senha (@, :, /, %, etc.) para não quebrar o parsing
        # da connection string.
        return URL.create(
            drivername=driver,
            username=self.DB_USER,
            password=self.DB_PASSWORD,
            host=self.DB_HOST,
            port=self.DB_PORT,
            database=self.DB_NAME,
            query=query,
        ).render_as_string(hide_password=False)

    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    ENVIRONMENT: str = "production"
    DEBUG: bool = False
    ALLOWED_ORIGINS: str = "*"
    CORS_ALLOW_ALL: bool = True

    model_config = {"env_file": str(ROOT_DIR / ".env"), "env_file_encoding": "utf-8", "extra": "ignore"}


settings = Settings()
