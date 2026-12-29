from collections.abc import Sequence

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.dashboard import Dashboard


class DashboardRepository:
    """Database access only. Rules about dashboards belong in the service."""

    def __init__(self, db: Session) -> None:
        self.db = db

    def list_all(self) -> Sequence[Dashboard]:
        return self.db.scalars(select(Dashboard).order_by(Dashboard.updated_at.desc())).all()

    def get(self, dashboard_id: int) -> Dashboard | None:
        return self.db.get(Dashboard, dashboard_id)

    def save(self, dashboard: Dashboard) -> Dashboard:
        """Insert a new dashboard or store changes to an existing one."""
        self.db.add(dashboard)
        self.db.commit()
        self.db.refresh(dashboard)
        return dashboard

    def delete(self, dashboard: Dashboard) -> None:
        self.db.delete(dashboard)
        self.db.commit()
