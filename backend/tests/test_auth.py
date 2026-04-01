"""
Tests for authentication routes
"""
import pytest
from app import create_app, db
from models.user import User


@pytest.fixture
def app():
    """Create test app"""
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


def test_user_registration_success(client):
    """Test successful user registration"""
    response = client.post('/api/auth/register', json={
        'name': 'John Doe',
        'email': 'john@example.com',
        'phone': '9876543210',
        'password': 'password123'
    })
    
    assert response.status_code == 201
    data = response.get_json()
    assert data['message'] == 'User registered successfully'
    assert data['user']['role'] == 'citizen'
    assert 'token' in data


def test_user_registration_invalid_email(client):
    """Test registration with invalid email"""
    response = client.post('/api/auth/register', json={
        'name': 'John Doe',
        'email': 'invalid-email',
        'phone': '9876543210',
        'password': 'password123'
    })
    
    assert response.status_code == 400
    assert 'Invalid email' in response.get_json()['error']


def test_user_registration_short_password(client):
    """Test registration with short password"""
    response = client.post('/api/auth/register', json={
        'name': 'John Doe',
        'email': 'john@example.com',
        'phone': '9876543210',
        'password': 'pass123'  # Less than 8 chars
    })
    
    assert response.status_code == 400
    assert 'at least 8 characters' in response.get_json()['error']


def test_user_registration_invalid_phone(client):
    """Test registration with invalid phone"""
    response = client.post('/api/auth/register', json={
        'name': 'John Doe',
        'email': 'john@example.com',
        'phone': '12345',  # Less than 10 digits
        'password': 'password123'
    })
    
    assert response.status_code == 400
    assert 'Phone number must be 10 digits' in response.get_json()['error']


def test_user_login_success(client):
    """Test successful login"""
    # First register
    client.post('/api/auth/register', json={
        'name': 'John Doe',
        'email': 'john@example.com',
        'phone': '9876543210',
        'password': 'password123'
    })
    
    # Then login
    response = client.post('/api/auth/login', json={
        'email': 'john@example.com',
        'password': 'password123'
    })
    
    assert response.status_code == 200
    data = response.get_json()
    assert data['message'] == 'Login successful'
    assert 'token' in data
    assert data['user']['email'] == 'john@example.com'


def test_user_login_invalid_email(client):
    """Test login with invalid email"""
    response = client.post('/api/auth/login', json={
        'email': 'nonexistent@example.com',
        'password': 'password123'
    })
    
    assert response.status_code == 401
    assert 'Invalid email or password' in response.get_json()['error']


def test_user_login_wrong_password(client):
    """Test login with wrong password"""
    # First register
    client.post('/api/auth/register', json={
        'name': 'John Doe',
        'email': 'john@example.com',
        'phone': '9876543210',
        'password': 'password123'
    })
    
    # Try login with wrong password
    response = client.post('/api/auth/login', json={
        'email': 'john@example.com',
        'password': 'wrongpassword'
    })
    
    assert response.status_code == 401
    assert 'Invalid email or password' in response.get_json()['error']


def test_get_current_user(client):
    """Test getting current user info"""
    # Register and get token
    reg_response = client.post('/api/auth/register', json={
        'name': 'John Doe',
        'email': 'john@example.com',
        'phone': '9876543210',
        'password': 'password123'
    })
    
    token = reg_response.get_json()['token']
    
    # Get current user
    response = client.get('/api/auth/me', headers={
        'Authorization': f'Bearer {token}'
    })
    
    assert response.status_code == 200
    data = response.get_json()
    assert data['user']['email'] == 'john@example.com'


def test_get_current_user_no_token(client):
    """Test getting current user without token"""
    response = client.get('/api/auth/me')
    
    assert response.status_code == 401


if __name__ == '__main__':
    pytest.main([__file__])
