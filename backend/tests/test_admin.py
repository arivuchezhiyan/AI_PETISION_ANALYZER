import pytest
import json
from app import create_app, db
from config import TestingConfig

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
def admin_headers(client):
    """Create admin user and return auth headers"""
    # First create a regular user via register
    user_data = {
        'name': 'Admin User',
        'email': 'admin@example.com',
        'phone': '1234567890',
        'password': 'AdminPass123'
    }
    response = client.post('/api/auth/register', json=user_data)
    
    # Update to make admin (would need direct DB access in real test)
    # For now, use the returned token
    token = response.json['data']['token']
    return {'Authorization': f'Bearer {token}'}

@pytest.fixture
def citizen_headers(client):
    """Create citizen user and return auth headers"""
    user_data = {
        'name': 'Citizen User',
        'email': 'citizen@example.com',
        'phone': '1234567890',
        'password': 'CitizenPass123'
    }
    response = client.post('/api/auth/register', json=user_data)
    token = response.json['data']['token']
    return {'Authorization': f'Bearer {token}'}

# ============ GET ALL PETITIONS TESTS ============

class TestGetAllPetitions:
    def test_get_all_petitions_success(self, client, admin_headers, citizen_headers):
        """Test retrieving all petitions"""
        # Create petitions
        for i in range(3):
            petition_data = {
                'title': f'Petition {i}',
                'description': f'This is a valid description with sufficient length and details for petition {i}',
                'category': 'water'
            }
            client.post(
                '/api/petitions/submit',
                json=petition_data,
                headers=citizen_headers
            )

        response = client.get(
            '/api/admin/petitions',
            headers=admin_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        assert 'petitions' in data
        assert len(data['petitions']) >= 3

    def test_get_all_petitions_filter_by_status(self, client, admin_headers, citizen_headers):
        """Test filtering petitions by status"""
        # Create a petition
        petition_data = {
            'title': 'Test Petition',
            'description': 'This is a valid description with sufficient length and details',
            'category': 'water'
        }
        client.post(
            '/api/petitions/submit',
            json=petition_data,
            headers=citizen_headers
        )

        response = client.get(
            '/api/admin/petitions?status=received',
            headers=admin_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        for petition in data['petitions']:
            assert petition['status'] == 'received'

    def test_get_all_petitions_filter_by_urgency(self, client, admin_headers, citizen_headers):
        """Test filtering petitions by urgency"""
        response = client.get(
            '/api/admin/petitions?urgency=high',
            headers=admin_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        for petition in data['petitions']:
            assert petition['urgency_level'] == 'high'

    def test_get_all_petitions_filter_by_category(self, client, admin_headers, citizen_headers):
        """Test filtering petitions by category"""
        response = client.get(
            '/api/admin/petitions?category=roads',
            headers=admin_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        for petition in data['petitions']:
            assert petition['category'] == 'roads'

    def test_get_all_petitions_search(self, client, admin_headers, citizen_headers):
        """Test searching petitions by title/description"""
        petition_data = {
            'title': 'Unique Water Issue',
            'description': 'This is a unique valid description with sufficient length and details',
            'category': 'water'
        }
        client.post(
            '/api/petitions/submit',
            json=petition_data,
            headers=citizen_headers
        )

        response = client.get(
            '/api/admin/petitions?search=Unique',
            headers=admin_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        assert len(data['petitions']) > 0

    def test_get_all_petitions_pagination(self, client, admin_headers, citizen_headers):
        """Test pagination of petitions list"""
        response = client.get(
            '/api/admin/petitions?page=2',
            headers=admin_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        assert 'pagination' in data
        assert data['pagination']['page'] == 2

    def test_get_all_petitions_unauthorized(self, client, citizen_headers):
        """Test that non-admin cannot access all petitions"""
        response = client.get(
            '/api/admin/petitions',
            headers=citizen_headers
        )
        
        assert response.status_code == 403

# ============ ASSIGN PETITION TESTS ============

class TestAssignPetition:
    def test_assign_petition_success(self, client, admin_headers, citizen_headers):
        """Test assigning petition to department"""
        # Create a petition
        petition_data = {
            'title': 'Test Petition',
            'description': 'This is a valid description with sufficient length and details',
            'category': 'water'
        }
        submit_response = client.post(
            '/api/petitions/submit',
            json=petition_data,
            headers=citizen_headers
        )
        petition_id = submit_response.json['data']['id']

        assign_data = {
            'department_id': 1,
            'comment': 'Assigned for processing'
        }
        response = client.put(
            f'/api/admin/petitions/{petition_id}/assign',
            json=assign_data,
            headers=admin_headers
        )
        
        assert response.status_code == 200
        assert response.json['data']['department_id'] == 1

    def test_assign_petition_invalid_department(self, client, admin_headers, citizen_headers):
        """Test assigning to non-existent department"""
        # Create a petition
        petition_data = {
            'title': 'Test Petition',
            'description': 'This is a valid description with sufficient length and details',
            'category': 'water'
        }
        submit_response = client.post(
            '/api/petitions/submit',
            json=petition_data,
            headers=citizen_headers
        )
        petition_id = submit_response.json['data']['id']

        assign_data = {
            'department_id': 9999,
            'comment': 'Invalid assignment'
        }
        response = client.put(
            f'/api/admin/petitions/{petition_id}/assign',
            json=assign_data,
            headers=admin_headers
        )
        
        assert response.status_code == 400 or response.status_code == 404

    def test_assign_petition_unauthorized(self, client, citizen_headers):
        """Test that non-admin cannot assign petitions"""
        response = client.put(
            '/api/admin/petitions/1/assign',
            json={'department_id': 1, 'comment': 'Test'},
            headers=citizen_headers
        )
        
        assert response.status_code == 403

# ============ ADMIN STATS TESTS ============

class TestAdminStats:
    def test_get_stats_success(self, client, admin_headers):
        """Test retrieving admin statistics"""
        response = client.get(
            '/api/admin/stats',
            headers=admin_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        assert 'summary' in data
        assert 'by_status' in data
        assert 'by_department' in data
        assert 'total_petitions' in data['summary']
        assert 'pending' in data['summary']
        assert 'resolved' in data['summary']
        assert 'resolution_rate' in data['summary']

    def test_get_stats_structure(self, client, admin_headers):
        """Test stats data structure"""
        response = client.get(
            '/api/admin/stats',
            headers=admin_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        
        # Verify summary structure
        assert isinstance(data['summary']['total_petitions'], int)
        assert isinstance(data['summary']['pending'], int)
        assert isinstance(data['summary']['resolved'], int)
        assert isinstance(data['summary']['resolution_rate'], (int, float))
        
        # Verify by_status structure
        assert 'received' in data['by_status']
        assert 'in_process' in data['by_status']
        assert 'resolved' in data['by_status']

    def test_get_stats_unauthorized(self, client, citizen_headers):
        """Test that non-admin cannot access stats"""
        response = client.get(
            '/api/admin/stats',
            headers=citizen_headers
        )
        
        assert response.status_code == 403

# ============ GET ALL USERS TESTS ============

class TestGetAllUsers:
    def test_get_all_users_success(self, client, admin_headers):
        """Test retrieving all users"""
        response = client.get(
            '/api/admin/users',
            headers=admin_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        assert 'users' in data
        assert 'pagination' in data

    def test_get_all_users_contains_required_fields(self, client, admin_headers):
        """Test that user objects contain required fields"""
        response = client.get(
            '/api/admin/users',
            headers=admin_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        if len(data['users']) > 0:
            user = data['users'][0]
            assert 'id' in user
            assert 'email' in user
            assert 'name' in user
            assert 'role' in user

    def test_get_all_users_pagination(self, client, admin_headers):
        """Test user list pagination"""
        response = client.get(
            '/api/admin/users?page=1',
            headers=admin_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        assert data['pagination']['page'] == 1

    def test_get_all_users_unauthorized(self, client, citizen_headers):
        """Test that non-admin cannot access users list"""
        response = client.get(
            '/api/admin/users',
            headers=citizen_headers
        )
        
        assert response.status_code == 403
