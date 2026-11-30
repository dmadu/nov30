"""Shared pytest fixtures."""

import pytest

from app import create_app


@pytest.fixture
def app():
    """Application instance built with the testing configuration."""
    application = create_app("testing")
    yield application


@pytest.fixture
def client(app):
    """Flask test client."""
    return app.test_client()
