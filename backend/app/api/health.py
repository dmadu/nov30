"""Health-check endpoints used to verify the service is running."""

from flask import Blueprint, current_app, jsonify
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.errors import error_response
from app.extensions import db

health_bp = Blueprint("health", __name__, url_prefix="/health")


def _ping_database() -> None:
    """Execute a trivial query to confirm database connectivity."""
    db.session.execute(text("SELECT 1"))


@health_bp.get("")
def health():
    """Return a static OK payload confirming the app responds."""
    return jsonify({"status": "ok"}), 200


@health_bp.get("/db")
def database_health():
    """Check database connectivity, returning JSON in all cases."""
    try:
        _ping_database()
    except SQLAlchemyError as exc:
        current_app.logger.warning("Database health check failed: %s", exc)
        try:
            db.session.rollback()
        except SQLAlchemyError:  # pragma: no cover - defensive
            pass
        return error_response(503, "Database Unavailable")
    finally:
        db.session.remove()
    return jsonify({"status": "ok", "database": "ok"}), 200
