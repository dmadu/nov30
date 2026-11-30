"""Environment-based configuration classes.

All secrets and connection settings are read from environment variables.
Configuration values are resolved when a config object is instantiated, so
changes to the environment (e.g. in tests) are honoured per app instance.
"""

from __future__ import annotations

import os
import secrets
import warnings


class ConfigurationError(RuntimeError):
    """Raised when required configuration is missing or invalid."""


def normalize_database_uri(uri: str, variable_name: str) -> str:
    """Validate a database URI and normalise it to the psycopg2 dialect.

    Accepts ``postgres://``, ``postgresql://`` and ``postgresql+psycopg2://``
    URIs. Any other engine is rejected so the app never silently falls back
    to a different database.
    """
    uri = uri.strip()
    if uri.startswith("postgres://"):
        uri = "postgresql+psycopg2://" + uri[len("postgres://"):]
    elif uri.startswith("postgresql://"):
        uri = "postgresql+psycopg2://" + uri[len("postgresql://"):]

    if not uri.startswith("postgresql"):
        raise ConfigurationError(
            f"{variable_name} must be a PostgreSQL connection URI "
            "(e.g. postgresql+psycopg2://user:password@host:5432/dbname)."
        )
    return uri


class BaseConfig:
    """Settings shared by all environments."""

    DEBUG = False
    TESTING = False
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ENGINE_OPTIONS = {"pool_pre_ping": True}

    def __init__(self) -> None:
        self.SECRET_KEY = self._resolve_secret_key()
        self.SQLALCHEMY_DATABASE_URI = self._resolve_database_uri()

    def _resolve_secret_key(self) -> str:
        secret_key = os.getenv("SECRET_KEY")
        if not secret_key:
            raise ConfigurationError(
                "SECRET_KEY environment variable is not set."
            )
        return secret_key

    def _resolve_database_uri(self) -> str:
        uri = os.getenv("DATABASE_URL")
        if not uri:
            raise ConfigurationError(
                "DATABASE_URL environment variable is not set. Provide a "
                "PostgreSQL 16 connection URI, e.g. "
                "postgresql+psycopg2://user:password@localhost:5432/dbname"
            )
        return normalize_database_uri(uri, "DATABASE_URL")


class DevelopmentConfig(BaseConfig):
    """Local development settings."""

    DEBUG = True

    def _resolve_secret_key(self) -> str:
        secret_key = os.getenv("SECRET_KEY")
        if not secret_key:
            warnings.warn(
                "SECRET_KEY is not set; using an ephemeral random key for "
                "development. Set SECRET_KEY in your .env file.",
                RuntimeWarning,
                stacklevel=2,
            )
            secret_key = secrets.token_hex(32)
        return secret_key


class TestingConfig(BaseConfig):
    """Settings for the automated test suite."""

    TESTING = True
    DEFAULT_TEST_DATABASE_URL = "postgresql+psycopg2://localhost:5432/app_test"

    def _resolve_secret_key(self) -> str:
        return os.getenv("SECRET_KEY") or secrets.token_hex(32)

    def _resolve_database_uri(self) -> str:
        uri = os.getenv("TEST_DATABASE_URL") or self.DEFAULT_TEST_DATABASE_URL
        return normalize_database_uri(uri, "TEST_DATABASE_URL")


class ProductionConfig(BaseConfig):
    """Production settings. SECRET_KEY and DATABASE_URL are mandatory."""


CONFIG_BY_NAME = {
    "development": DevelopmentConfig,
    "testing": TestingConfig,
    "production": ProductionConfig,
}


def get_config(name: str) -> BaseConfig:
    """Return an instantiated configuration object for ``name``."""
    try:
        config_class = CONFIG_BY_NAME[name]
    except KeyError as exc:
        valid = ", ".join(sorted(CONFIG_BY_NAME))
        raise ConfigurationError(
            f"Unknown configuration '{name}'. Valid options: {valid}."
        ) from exc
    return config_class()
