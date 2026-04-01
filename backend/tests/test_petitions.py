import pytest
import json
from app import create_app, db
from config import TestingConfig
from models.petition import Petition
from models.user import User
from datetime import datetime

@pytest.fixture
def app():
    app = create_app('testing')
    with app.app_context():
        db.create_all()
        yield app
        db.session.remove()
        db.drop_all()

@pytest.fixture
def client(app):
    return app.test_client()

@pytest.fixture
def runner(app):
    return app.test_cli_runner()

@pytest.fixture
def auth_headers(client):
    """Create a test user and return auth headers"""
    user_data = {
        'name': 'Test User',
        'email': 'test@example.com',
        'phone': '1234567890',
        'password': 'TestPass123'
    }
    response = client.post('/api/auth/register', json=user_data)
    token = response.json['data']['token']
    return {'Authorization': f'Bearer {token}'}

# ============ PETITION SUBMISSION TESTS ============

class TestPetitionSubmission:
    def test_submit_petition_success(self, client, auth_headers):
        """Test successful petition submission"""
        petition_data = {
            'title': 'Water Supply Issue in Area A',
            'description': 'Tap water is not available for the past 5 days. This is affecting all households in our locality.',
            'category': 'water'
        }
        response = client.post(
            '/api/petitions/submit',
            json=petition_data,
            headers=auth_headers
        )
        
        assert response.status_code == 201
        data = response.json['data']
        assert 'petition_id' in data
        assert data['petition_id'].startswith('PET-')
        assert data['category'] == 'water'
        assert 'urgency_level' in data
        assert 'ai_confidence' in data

    def test_submit_petition_missing_title(self, client, auth_headers):
        """Test petition submission without title"""
        petition_data = {
            'description': 'Some description here',
            'category': 'roads'
        }
        response = client.post(
            '/api/petitions/submit',
            json=petition_data,
            headers=auth_headers
        )
        
        assert response.status_code == 400
        assert 'title' in response.json['error'].lower()

    def test_submit_petition_short_description(self, client, auth_headers):
        """Test petition submission with short description"""
        petition_data = {
            'title': 'Short',
            'description': 'Too short',
            'category': 'electricity'
        }
        response = client.post(
            '/api/petitions/submit',
            json=petition_data,
            headers=auth_headers
        )
        
        assert response.status_code == 400

    def test_submit_petition_invalid_category(self, client, auth_headers):
        """Test petition submission with invalid category"""
        petition_data = {
            'title': 'Valid Title',
            'description': 'This is a valid description with sufficient length and details',
            'category': 'invalid_category'
        }
        response = client.post(
            '/api/petitions/submit',
            json=petition_data,
            headers=auth_headers
        )
        
        assert response.status_code == 400

    def test_submit_petition_unauthorized(self, client):
        """Test petition submission without authentication"""
        petition_data = {
            'title': 'Test Petition',
            'description': 'This is a valid description with sufficient length and details',
            'category': 'water'
        }
        response = client.post('/api/petitions/submit', json=petition_data)
        
        assert response.status_code == 401

# ============ PETITION TRACKING TESTS ============

class TestPetitionTracking:
    def test_track_petition_success(self, client, auth_headers):
        """Test successful petition tracking"""
        # Submit a petition first
        petition_data = {
            'title': 'Test Petition',
            'description': 'This is a valid description with sufficient length and details',
            'category': 'water'
        }
        submit_response = client.post(
            '/api/petitions/submit',
            json=petition_data,
            headers=auth_headers
        )
        petition_id = submit_response.json['data']['petition_id']

        # Track the petition
        response = client.get(
            f'/api/petitions/track/{petition_id}',
            headers=auth_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        assert data['petition_id'] == petition_id
        assert 'updates' in data
        assert data['status'] in ['received', 'in_process', 'resolved']

    def test_track_petition_not_found(self, client, auth_headers):
        """Test tracking non-existent petition"""
        response = client.get(
            '/api/petitions/track/PET-9999-NOTFOUND',
            headers=auth_headers
        )
        
        assert response.status_code == 404

    def test_track_invalid_petition_id_format(self, client, auth_headers):
        """Test tracking with invalid petition ID format"""
        response = client.get(
            '/api/petitions/track/INVALID',
            headers=auth_headers
        )
        
        assert response.status_code == 400

# ============ USER PETITIONS RETRIEVAL TESTS ============

class TestGetMyPetitions:
    def test_get_my_petitions_empty(self, client, auth_headers):
        """Test getting petitions when none exist"""
        response = client.get(
            '/api/petitions/my',
            headers=auth_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        assert data['petitions'] == []
        assert data['pagination']['page'] == 1
        assert data['pagination']['total'] == 0

    def test_get_my_petitions_with_data(self, client, auth_headers):
        """Test getting user's petitions"""
        # Submit multiple petitions
        for i in range(3):
            petition_data = {
                'title': f'Petition {i}',
                'description': f'This is a valid description with sufficient length and details for petition {i}',
                'category': 'water'
            }
            client.post(
                '/api/petitions/submit',
                json=petition_data,
                headers=auth_headers
            )

        response = client.get(
            '/api/petitions/my',
            headers=auth_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        assert len(data['petitions']) == 3
        assert data['pagination']['total'] == 3

    def test_get_my_petitions_pagination(self, client, auth_headers):
        """Test pagination of user's petitions"""
        # Submit 15 petitions
        for i in range(15):
            petition_data = {
                'title': f'Petition {i}',
                'description': f'This is a valid description with sufficient length and details for petition {i}',
                'category': 'water'
            }
            client.post(
                '/api/petitions/submit',
                json=petition_data,
                headers=auth_headers
            )

        # Get page 2 with 10 per page
        response = client.get(
            '/api/petitions/my?page=2',
            headers=auth_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        assert len(data['petitions']) == 5  # Remaining 5
        assert data['pagination']['page'] == 2

# ============ PETITION FEEDBACK TESTS ============

class TestPetitionFeedback:
    def test_add_feedback_success(self, client, auth_headers):
        """Test adding feedback to petition"""
        # Submit a petition
        petition_data = {
            'title': 'Test Petition',
            'description': 'This is a valid description with sufficient length and details',
            'category': 'water'
        }
        submit_response = client.post(
            '/api/petitions/submit',
            json=petition_data,
            headers=auth_headers
        )
        petition_id = submit_response.json['data']['id']

        # Add feedback
        feedback_data = {'feedback': 'Great service, thank you for resolving this issue quickly'}
        response = client.post(
            f'/api/petitions/{petition_id}/feedback',
            json=feedback_data,
            headers=auth_headers
        )
        
        assert response.status_code == 201
        assert 'feedback' in response.json['data']

    def test_add_feedback_short_message(self, client, auth_headers):
        """Test adding feedback with short message"""
        # Submit a petition
        petition_data = {
            'title': 'Test Petition',
            'description': 'This is a valid description with sufficient length and details',
            'category': 'water'
        }
        submit_response = client.post(
            '/api/petitions/submit',
            json=petition_data,
            headers=auth_headers
        )
        petition_id = submit_response.json['data']['id']

        # Add short feedback
        feedback_data = {'feedback': 'Bad'}
        response = client.post(
            f'/api/petitions/{petition_id}/feedback',
            json=feedback_data,
            headers=auth_headers
        )
        
        assert response.status_code == 400

    def test_add_feedback_petition_not_found(self, client, auth_headers):
        """Test adding feedback to non-existent petition"""
        feedback_data = {'feedback': 'Valid feedback here'}
        response = client.post(
            '/api/petitions/9999/feedback',
            json=feedback_data,
            headers=auth_headers
        )
        
        assert response.status_code == 404
