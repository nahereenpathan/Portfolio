from fastapi.testclient import TestClient

from app.main import app


def test_health():
    with TestClient(app) as client:
        assert client.get("/api/health").json() == {"status": "ok"}


def test_portfolio_hides_health_urls():
    with TestClient(app) as client:
        data = client.get("/api/portfolio").json()
    assert data["profile"]["name"] == "Nahereen Pathan"
    assert len(data["projects"]) == 3
    assert all("health" not in p for p in data["projects"])


def test_contact_endpoint_is_gone():
    with TestClient(app) as client:
        assert client.post("/api/contact", json={}).status_code in (404, 405)
