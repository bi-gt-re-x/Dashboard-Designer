from datetime import UTC, datetime
from typing import Annotated, Any

from pydantic import AfterValidator, BaseModel, ConfigDict, Field, StringConstraints


def _as_utc(value: datetime) -> datetime:
    """SQLite drops the timezone, so put it back before sending JSON."""
    return value if value.tzinfo else value.replace(tzinfo=UTC)


UtcDatetime = Annotated[datetime, AfterValidator(_as_utc)]
DashboardName = Annotated[
    str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)
]


class WidgetLayout(BaseModel):
    """Position and size, in grid cells."""

    x: int = Field(ge=0)
    y: int = Field(ge=0)
    width: int = Field(ge=1)
    height: int = Field(ge=1)


class Widget(BaseModel):
    id: str
    type: str
    title: str
    settings: dict[str, Any] = Field(default_factory=dict)
    layout: WidgetLayout
    data: Any | None = None


class DashboardData(BaseModel):
    """The document stored in the JSON column.

    Extra keys are kept, so the frontend can add to it (sections, appearance)
    before those parts have a schema of their own.
    """

    model_config = ConfigDict(extra="allow")

    version: int = 1
    widgets: list[Widget] = Field(default_factory=list)

    # TODO: reject duplicate widget ids, unknown types, and overlapping layouts.


class DashboardBase(BaseModel):
    name: DashboardName
    description: str | None = None
    data: DashboardData = Field(default_factory=DashboardData)


class DashboardCreate(DashboardBase):
    pass


class DashboardUpdate(DashboardBase):
    """PUT replaces the whole dashboard, so data must be sent explicitly."""

    data: DashboardData


class DashboardRead(DashboardBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: UtcDatetime
    updated_at: UtcDatetime
