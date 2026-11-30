"""API blueprints.

All feature blueprints are nested under ``api_bp`` so that they share the
common ``/api`` URL prefix. Future stories should register their blueprints
here via ``api_bp.register_blueprint(...)``.
"""

from flask import Blueprint

from app.api.health import health_bp

api_bp = Blueprint("api", __name__, url_prefix="/api")
api_bp.register_blueprint(health_bp)
