from fastapi.testclient import TestClient

URL = "/api/v1/dashboards"

PAYLOAD = {
    "name": "My Dashboard",
    "description": "Daily overview",
    "data": {
        "version": 1,
        "appearance": {"theme": "dark"},
        "widgets": [
            {
                "id": "widget-1",
                "type": "stats-card",
                "title": "Focus Time",
                "settings": {"metric": "focus_time", "period": "weekly"},
                "layout": {"x": 0, "y": 0, "width": 4, "height": 2},
            }
        ],
    },
}


def test_health(client: TestClient) -> None:
    response = client.get("/api/v1/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_create_and_get_dashboard(client: TestClient) -> None:
    created = client.post(URL, json=PAYLOAD)
    assert created.status_code == 201

    dashboard = client.get(f"{URL}/{created.json()['id']}").json()
    assert dashboard["name"] == "My Dashboard"
    assert dashboard["data"]["widgets"][0]["settings"]["metric"] == "focus_time"
    assert dashboard["data"]["appearance"] == {"theme": "dark"}


def test_list_dashboards(client: TestClient) -> None:
    assert client.get(URL).json() == []

    client.post(URL, json=PAYLOAD)

    assert len(client.get(URL).json()) == 1


def test_update_dashboard(client: TestClient) -> None:
    dashboard_id = client.post(URL, json=PAYLOAD).json()["id"]

    response = client.put(
        f"{URL}/{dashboard_id}", json={"name": "Renamed", "data": {"widgets": []}}
    )

    assert response.status_code == 200
    saved = client.get(f"{URL}/{dashboard_id}").json()
    assert saved["name"] == "Renamed"
    assert saved["data"]["widgets"] == []


def test_delete_dashboard(client: TestClient) -> None:
    dashboard_id = client.post(URL, json=PAYLOAD).json()["id"]

    assert client.delete(f"{URL}/{dashboard_id}").status_code == 204
    assert client.get(f"{URL}/{dashboard_id}").status_code == 404


def test_missing_dashboard_returns_404(client: TestClient) -> None:
    assert client.get(f"{URL}/999").status_code == 404
    assert client.put(f"{URL}/999", json=PAYLOAD).status_code == 404
    assert client.delete(f"{URL}/999").status_code == 404


def test_invalid_dashboards_are_rejected(client: TestClient) -> None:
    widget = PAYLOAD["data"]["widgets"][0]
    zero_width = {**widget, "layout": {"x": 0, "y": 0, "width": 0, "height": 2}}

    assert client.post(URL, json={"name": "   "}).status_code == 422
    assert (
        client.post(URL, json={"name": "Bad", "data": {"widgets": [zero_width]}}).status_code
        == 422
    )
