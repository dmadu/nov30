"""Application package exposing the Flask application factory."""

from __future__ import annotations

import os

from flask import Flask

from app.config import get_config
from app.errors import register_error_handlers
from app.extensions import db, migrate


def _resolve_config_name(config_name: str | None) -> str:
    """Determine the configuration name, defaulting to development."""
    return (
        config_name
        or os.getenv("APP_ENV")
        or os.getenv("FLASK_ENV")
        or "development"
    ).strip().lower()


def create_app(config_name: str | None = None) -> Flask:
    """Create and configure a Flask application instance.

    Args:
        config_name: One of ``development``, ``testing`` or ``production``.
            When omitted, ``APP_ENV`` (or ``FLASK_ENV``) is used, falling
            back to ``development``.

    Returns:
        A fully configured :class:`flask.Flask` application.
    """
    app = Flask(__name__)

    config_object = get_config(_resolve_config_name(config_name))
    app.config.from_object(config_object)

    # Preserve insertion order in JSON payloads for readability.
    app.json.sort_keys = False

    _init_extensions(app)
    _register_blueprints(app)
    register_error_handlers(app)

    return app


def _init_extensions(app: Flask) -> None:
    """Bind shared extension instances to the application."""
    db.init_app(app)
    migrate.init_app(app, db)

    # Import models so that Flask-Migrate autogenerate detects them.
    from app import models  # noqa: F401


def _register_blueprints(app: Flask) -> None:
    """Register all API blueprints under the common ``/api`` prefix."""
    from app.api import api_bp

    app.register_blueprint(api_bp)
