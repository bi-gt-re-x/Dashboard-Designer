from collections.abc import Sequence
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.dashboard import Dashboard
from app.repositories.dashboard_repository import DashboardRepository
from app.schemas.dashboard import DashboardCreate, DashboardRead, DashboardUpdate
from app.services.dashboard_service import DashboardNotFoundError, DashboardService

router = APIRouter(prefix="/dashboards", tags=["dashboards"])


def get_dashboard_service(db: Annotated[Session, Depends(get_db)]) -> DashboardService:
    return DashboardService(DashboardRepository(db))


Service = Annotated[DashboardService, Depends(get_dashboard_service)]


def not_found() -> HTTPException:
    return HTTPException(status.HTTP_404_NOT_FOUND, detail="Dashboard not found")


@router.get("", response_model=list[DashboardRead])
def list_dashboards(service: Service) -> Sequence[Dashboard]:
    return service.list_dashboards()


@router.post("", response_model=DashboardRead, status_code=status.HTTP_201_CREATED)
def create_dashboard(payload: DashboardCreate, service: Service) -> Dashboard:
    return service.create_dashboard(payload)


@router.get("/{dashboard_id}", response_model=DashboardRead)
def get_dashboard(dashboard_id: int, service: Service) -> Dashboard:
    try:
        return service.get_dashboard(dashboard_id)
    except DashboardNotFoundError as error:
        raise not_found() from error


@router.put("/{dashboard_id}", response_model=DashboardRead)
def update_dashboard(dashboard_id: int, payload: DashboardUpdate, service: Service) -> Dashboard:
    try:
        return service.update_dashboard(dashboard_id, payload)
    except DashboardNotFoundError as error:
        raise not_found() from error


@router.delete("/{dashboard_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_dashboard(dashboard_id: int, service: Service) -> None:
    try:
        service.delete_dashboard(dashboard_id)
    except DashboardNotFoundError as error:
        raise not_found() from error
