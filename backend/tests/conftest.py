"""
pytest configuration and fixtures
"""
import pytest
import os
from app import create_app, db


@pytest.fixture(scope='session')
def app():
    """Create and configure app for testing"""
    os.environ['FLASK_ENV'] = 'testing'
    app = create_app('testing')
    
    with app.app_context():
        db.create_all()
        yield app
        db.session.remove()
        db.drop_all()


@pytest.fixture
def client(app):
    """Create test client"""
    return app.test_client()


@pytest.fixture
def runner(app):
    """Create CLI test runner"""
    return app.test_cli_runner()


@pytest.fixture
def db_session(app):
    """Provide database session"""
    with app.app_context():
        yield db.session
        db.session.rollback()
