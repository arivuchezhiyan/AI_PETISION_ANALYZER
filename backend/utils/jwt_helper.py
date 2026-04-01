"""
JWT Token management utilities
"""
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from datetime import timedelta


def generate_token(user_id, user_email, user_role):
    """Generate JWT access token"""
    additional_claims = {
        'email': user_email,
        'role': user_role
    }
    token = create_access_token(
        identity=str(user_id),
        additional_claims=additional_claims,
        expires_delta=timedelta(hours=24)
    )
    return token


def get_token_user_id():
    """Get user ID from JWT token"""
    return get_jwt_identity()


def verify_token(token):
    """Verify a JWT token (utility function)"""
    try:
        identity = get_jwt_identity()
        return identity
    except Exception as e:
        return None
