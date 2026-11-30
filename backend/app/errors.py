"""Centralised JSON error handling.

Ensures the API never returns Flask's default HTML error pages.
"""

from __future__ import annotations

from flask import Flask, jsonify
from werkzeug.exceptions import HTTPException, InternalServerError


def error_response(code: int, message: str, headers=None):
    """Build a consistent JSON error response.

    Shape: ``{"error": {"code": <int>, "message": <str>}}``
    """
    response = jsonify({"error": {"code": code, "message": message}})
    response.status_code = code
    if headers:
        for key, value in headers:
            response.headers[key] = value
    return response


def register_error_handlers(app: Flask) -> None:
    """Register JSON handlers for HTTP errors and unhandled exceptions."""

    @app.errorhandler(HTTPException)
    def handle_http_exception(error: HTTPException):
        # Keep relevant headers (e.g. ``Allow`` for 405) but drop the
        # HTML content type set by Werkzeug.
        headers = [
            (key, value)
            for key, value in error.get_headers()
            if key.lower() != "content-type"
        ]
        return error_response(error.code or 500, error.name, headers)

    @app.errorhandler(Exception)
    def handle_unexpected_exception(error: Exception):
        if isinstance(error, HTTPException):
            return handle_http_exception(error)
        app.logger.exception("Unhandled exception: %s", error)
        return error_response(500, InternalServerError.name)
