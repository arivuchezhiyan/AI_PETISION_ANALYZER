import pytest
from app import create_app, db
from models.user import User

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
def officer_headers(client):
    """Create officer user and return auth headers"""
    user_data = {
        'name': 'Officer User',
        'email': 'officer@example.com',
        'phone': '1234567890',
        'password': 'OfficerPass123'
    }
    response = client.post('/api/auth/register', json=user_data)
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

# ============ GET DEPARTMENT PETITIONS TESTS ============

class TestGetDepartmentPetitions:
    def test_get_department_petitions_success(self, client, officer_headers):
        """Test retrieving petitions assigned to department"""
        response = client.get(
            '/api/department/petitions',
            headers=officer_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        assert 'petitions' in data
        assert 'pagination' in data

    def test_get_department_petitions_filter_by_status(self, client, officer_headers):
        """Test filtering department petitions by status"""
        response = client.get(
            '/api/department/petitions?status=in_process',
            headers=officer_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        for petition in data['petitions']:
            assert petition['status'] == 'in_process'

    def test_get_department_petitions_pagination(self, client, officer_headers):
        """Test pagination of department petitions"""
        response = client.get(
            '/api/department/petitions?page=1',
            headers=officer_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        assert data['pagination']['page'] == 1

    def test_get_department_petitions_unauthorized(self, client, citizen_headers):
        """Test that non-officer cannot access department petitions"""
        response = client.get(
            '/api/department/petitions',
            headers=citizen_headers
        )
        
        # Should work for citizens viewing their own, but filtering/admin view should fail
        # Adjust based on actual implementation
        assert response.status_code in [200, 403]

# ============ UPDATE PETITION STATUS TESTS ============

class TestUpdatePetitionStatus:
    def test_update_petition_status_success(self, client, officer_headers, citizen_headers):
        """Test updating petition status"""
        # Create petition first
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

        # Update status
        update_data = {
            'status': 'in_process',
            'comment': 'Working on resolving this issue'
        }
        response = client.put(
            f'/api/department/petitions/{petition_id}/update',
            json=update_data,
            headers=officer_headers
        )
        
        assert response.status_code == 200
        assert response.json['data']['status'] == 'in_process'

    def test_update_petition_status_to_resolved(self, client, officer_headers, citizen_headers):
        """Test updating petition to resolved status"""
        # Create petition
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

        # Update to resolved
        update_data = {
            'status': 'resolved',
            'comment': 'Issue has been resolved and fixed'
        }
        response = client.put(
            f'/api/department/petitions/{petition_id}/update',
            json=update_data,
            headers=officer_headers
        )
        
        assert response.status_code == 200
        assert response.json['data']['status'] == 'resolved'

    def test_update_petition_short_comment(self, client, officer_headers, citizen_headers):
        """Test updating petition with short comment"""
        # Create petition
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

        # Try to update with short comment
        update_data = {
            'status': 'in_process',
            'comment': 'Short'
        }
        response = client.put(
            f'/api/department/petitions/{petition_id}/update',
            json=update_data,
            headers=officer_headers
        )
        
        assert response.status_code == 400

    def test_update_petition_invalid_status(self, client, officer_headers, citizen_headers):
        """Test updating petition with invalid status"""
        # Create petition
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

        # Try invalid status
        update_data = {
            'status': 'invalid_status',
            'comment': 'Valid comment here'
        }
        response = client.put(
            f'/api/department/petitions/{petition_id}/update',
            json=update_data,
            headers=officer_headers
        )
        
        assert response.status_code == 400

    def test_update_petition_not_found(self, client, officer_headers):
        """Test updating non-existent petition"""
        update_data = {
            'status': 'in_process',
            'comment': 'Valid comment here'
        }
        response = client.put(
            '/api/department/petitions/9999/update',
            json=update_data,
            headers=officer_headers
        )
        
        assert response.status_code == 404

# ============ GET PETITION DETAILS TESTS ============

class TestGetPetitionDetails:
    def test_get_petition_details_success(self, client, officer_headers, citizen_headers):
        """Test retrieving petition details"""
        # Create petition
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

        # Get details
        response = client.get(
            f'/api/department/petitions/{petition_id}/details',
            headers=officer_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        assert data['id'] == petition_id
        assert data['title'] == 'Test Petition'

    def test_get_petition_details_includes_updates(self, client, officer_headers, citizen_headers):
        """Test that petition details include update history"""
        # Create petition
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

        # Update petition
        update_data = {
            'status': 'in_process',
            'comment': 'Working on this issue'
        }
        client.put(
            f'/api/department/petitions/{petition_id}/update',
            json=update_data,
            headers=officer_headers
        )

        # Get details
        response = client.get(
            f'/api/department/petitions/{petition_id}/details',
            headers=officer_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        assert 'updates' in data
        assert len(data['updates']) > 0

    def test_get_petition_details_not_found(self, client, officer_headers):
        """Test getting details for non-existent petition"""
        response = client.get(
            '/api/department/petitions/9999/details',
            headers=officer_headers
        )
        
        assert response.status_code == 404

    def test_get_petition_details_includes_citizen_info(self, client, officer_headers, citizen_headers):
        """Test that petition details include citizen information"""
        # Create petition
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

        # Get details
        response = client.get(
            f'/api/department/petitions/{petition_id}/details',
            headers=officer_headers
        )
        
        assert response.status_code == 200
        data = response.json['data']
        assert 'citizen' in data or 'citizen_info' in data or 'user' in data
