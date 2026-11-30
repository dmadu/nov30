"""Tests for the health endpoints and JSON error handling."""

from sqlalchemy.exc import OperationalError

from app.api import health as health_module


def test_health_returns_ok_json(client):
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.content_type.startswith("application/json")
    assert response.get_json() == {"status": "ok"}


def test_not_found_returns_json(client):
    response = client.get("/api/does-not-exist")
    assert response.status_code == 404
    assert response.content_type.startswith("application/json")
    assert response.get_json() == {"error": {"code": 404, "message": "Not Found"}}


def test_method_not_allowed_returns_json(client):
    response = client.post("/api/health")
    assert response.status_code == 405
    assert response.content_type.startswith("application/json")
    assert response.get_json()["error"]["code"] == 405
    assert "GET" in response.headers.get("Allow", "")


def test_unhandled_exception_returns_json_500(app):
    def boom():
        raise RuntimeError("unexpected")

    app.add_url_rule("/api/_boom", "boom", boom)
    response = app.test_client().get("/api/_boom")
    assert response.status_code == 500
    assert response.content_type.startswith("application/json")
    assert response.get_json() == {
        "error": {"code": 500, "message": "Internal Server Error"}
    }


def test_database_health_ok(client, monkeypatch):
    monkeypatch.setattr(health_module, "_ping_database", lambda: None)
    response = client.get("/api/health/db")
    assert response.status_code == 200
    assert response.get_json() == {"status": "ok", "database": "ok"}


def test_database_health_failure_returns_json(client, monkeypatch):
    def fail():
        raise OperationalError("SELECT 1", {}, Exception("connection refused"))

    monkeypatch.setattr(health_module, "_ping_database", fail)
    response = client.get("/api/health/db")
    assert response.status_code == 503
    assert response.content_type.startswith("application/json")
    assert response.get_json() == {
        "error": {"code": 503, "message": "Database Unavailable"}
    }
