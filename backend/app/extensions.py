"""Shared Flask extension instances.

Extensions are instantiated without an application and bound inside
:func:`app.create_app` to avoid circular imports.
"""

from flask_migrate import Migrate
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()
migrate = Migrate()
