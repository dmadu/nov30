"""Tests for application creation, configuration and extensions."""

import pytest
from flask import Flask

from app import create_app
from app.config import ConfigurationError

PG_URI = "postgresql+psycopg2://user:pass@localhost:5432/app_db"


def test_create_app_returns_flask_instance(app):
    assert isinstance(app, Flask)
    assert app.config["TESTING"] is True


def test_extensions_registered(app):
    assert "sqlalchemy" in app.extensions
    assert "migrate" in app.extensions


def test_track_modifications_disabled(app):
    assert app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] is False


def test_testing_uri_uses_postgresql(app):
    assert app.config["SQLALCHEMY_DATABASE_URI"].startswith("postgresql")


@pytest.mark.parametrize("config_name", ["development", "production"])
def test_database_uri_uses_postgresql(monkeypatch, config_name):
    monkeypatch.setenv("DATABASE_URL", PG_URI)
    monkeypatch.setenv("SECRET_KEY", "test-secret")
    application = create_app(config_name)
    assert application.config["SQLALCHEMY_DATABASE_URI"].startswith("postgresql")
    assert application.config["SQLALCHEMY_TRACK_MODIFICATIONS"] is False


def test_postgres_scheme_is_normalized(monkeypatch):
    monkeypatch.setenv("DATABASE_URL", "postgres://user:pass@localhost/app_db")
    monkeypatch.setenv("SECRET_KEY", "test-secret")
    application = create_app("development")
    assert application.config["SQLALCHEMY_DATABASE_URI"].startswith(
        "postgresql+psycopg2://"
    )


@pytest.mark.parametrize("config_name", ["development", "production"])
def test_missing_database_url_fails_clearly(monkeypatch, config_name):
    monkeypatch.delenv("DATABASE_URL", raising=False)
    monkeypatch.setenv("SECRET_KEY", "test-secret")
    with pytest.raises(ConfigurationError, match="DATABASE_URL"):
        create_app(config_name)


def test_non_postgres_database_url_rejected(monkeypatch):
    monkeypatch.setenv("DATABASE_URL", "sqlite:///app.db")
    monkeypatch.setenv("SECRET_KEY", "test-secret")
    with pytest.raises(ConfigurationError):
        create_app("development")


def test_production_requires_secret_key(monkeypatch):
    monkeypatch.setenv("DATABASE_URL", PG_URI)
    monkeypatch.delenv("SECRET_KEY", raising=False)
    with pytest.raises(ConfigurationError, match="SECRET_KEY"):
        create_app("production")


def test_unknown_config_name_rejected():
    with pytest.raises(ConfigurationError):
        create_app("staging-unknown")
