"""
Authentication routes for user registration and login
"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from extensions import db
from models.user import User
from utils.jwt_helper import generate_token
from utils.email_service import send_welcome_email
from datetime import datetime
import re

auth_bp = Blueprint('auth', __name__)


def validate_email(email):
    """Validate email format"""
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None


def validate_phone(phone):
    """Validate phone number (10 digits)"""
    return re.match(r'^\d{10}$', phone.replace(' ', '').replace('-', '')) is not None


@auth_bp.route('/register', methods=['POST'])
def register():
    """Register a new user"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['name', 'email', 'phone', 'password']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'{field} is required'}), 400
        
        name = data.get('name', '').strip()
        email = data.get('email', '').lower().strip()
        phone = data.get('phone', '').strip()
        password = data.get('password', '')
        
        # New role handling
        requested_role = data.get('role', 'citizen')
        if requested_role not in ['citizen', 'officer']:
            requested_role = 'citizen'
        
        department_id = data.get('department_id')
        if requested_role == 'officer' and not department_id:
            return jsonify({'error': 'Department ID is required for officers'}), 400
            
        # Validation checks
        if len(name) < 2:
            return jsonify({'error': 'Name must be at least 2 characters'}), 400
        
        if not validate_email(email):
            return jsonify({'error': 'Invalid email format'}), 400
        
        if not validate_phone(phone):
            return jsonify({'error': 'Phone number must be 10 digits'}), 400
        
        if len(password) < 8:
            return jsonify({'error': 'Password must be at least 8 characters'}), 400
        
        # Check if user already exists
        existing_user = User.query.filter_by(email=email).first()
        if existing_user:
            return jsonify({'error': 'Email already registered'}), 409
        
        # Create new user
        new_user = User(
            name=name,
            email=email,
            phone=phone,
            role=requested_role,
            is_active=True
        )
        
        if requested_role == 'officer':
            new_user.department_id = department_id
            
        new_user.set_password(password)
        
        db.session.add(new_user)
        db.session.commit()
        
        # Send welcome email
        send_welcome_email(email, name)
        
        # Generate token
        token = generate_token(new_user.id, new_user.email, new_user.role)
        
        response = {
            'message': 'User registered successfully',
            'user': new_user.to_dict(),
            'token': token
        }
        
        return jsonify(response), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@auth_bp.route('/login', methods=['POST'])
def login():
    """Login user and return JWT token"""
    try:
        data = request.get_json()
        
        # Validate required fields
        if not data.get('email') or not data.get('password'):
            return jsonify({'error': 'Email and password are required'}), 400
        
        email = data.get('email', '').lower().strip()
        password = data.get('password', '')
        
        # Find user by email
        user = User.query.filter_by(email=email).first()
        
        if not user:
            return jsonify({'error': 'Invalid email or password'}), 401
        
        if not user.is_active:
            return jsonify({'error': 'Account is inactive. Please contact support'}), 401
        
        # Verify password
        if not user.check_password(password):
            return jsonify({'error': 'Invalid email or password'}), 401
        
        # Generate token
        token = generate_token(user.id, user.email, user.role)
        
        response = {
            'message': 'Login successful',
            'user': user.to_dict(),
            'token': token
        }
        
        return jsonify(response), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_current_user():
    """Get current authenticated user info"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        response = {
            'user': user.to_dict()
        }
        
        return jsonify(response), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@auth_bp.route('/refresh', methods=['POST'])
@jwt_required()
def refresh_token():
    """Refresh JWT token"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        # Generate new token
        token = generate_token(user.id, user.email, user.role)
        
        response = {
            'message': 'Token refreshed',
            'token': token
        }
        
        return jsonify(response), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@auth_bp.route('/logout', methods=['POST'])
@jwt_required()
def logout():
    """Logout user (client-side token removal)"""
    return jsonify({'message': 'Logged out successfully'}), 200
