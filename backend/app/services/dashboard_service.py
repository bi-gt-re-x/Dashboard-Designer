from collections.abc import Sequence

from app.models.dashboard import Dashboard
from app.repositories.dashboard_repository import DashboardRepository
from app.schemas.dashboard import DashboardCreate, DashboardUpdate


class DashboardNotFoundError(Exception):
    pass


class DashboardService:
    """Business rules for dashboards. Knows nothing about HTTP or SQL."""

    def __init__(self, repository: DashboardRepository) -> None:
        self.repository = repository

    def list_dashboards(self) -> Sequence[Dashboard]:
        return self.repository.list_all()

    def get_dashboard(self, dashboard_id: int) -> Dashboard:
        dashboard = self.repository.get(dashboard_id)
        if dashboard is None:
            raise DashboardNotFoundError
        return dashboard

    def create_dashboard(self, payload: DashboardCreate) -> Dashboard:
        return self.repository.save(Dashboard(**payload.model_dump(mode="json")))

    def update_dashboard(self, dashboard_id: int, payload: DashboardUpdate) -> Dashboard:
        # TODO: detect conflicting edits (e.g. compare updated_at) before adding sync.
        dashboard = self.get_dashboard(dashboard_id)
        for field, value in payload.model_dump(mode="json").items():
            setattr(dashboard, field, value)
        return self.repository.save(dashboard)

    def delete_dashboard(self, dashboard_id: int) -> None:
        self.repository.delete(self.get_dashboard(dashboard_id))

    # TODO: duplicate a dashboard, version history, custom templates.
