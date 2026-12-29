from collections.abc import Iterator

from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

from app.core.config import settings

# FastAPI may use one session from different threads, which SQLite blocks by default.
connect_args = {"check_same_thread": False} if settings.database_url.startswith("sqlite") else {}

engine = create_engine(settings.database_url, connect_args=connect_args)
SessionLocal = sessionmaker(bind=engine)


def get_db() -> Iterator[Session]:
    """Give each request its own session and close it afterwards."""
    with SessionLocal() as session:
        yield session
