"""
Department officer routes for managing assigned petitions
"""
from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from functools import wraps
from extensions import db
from models.petition import Petition
from models.user import User
from models.department import Department
from models.petition_update import PetitionUpdate
from models.notification import Notification
from utils.email_service import send_status_update_email, send_petition_resolved_email
from datetime import datetime

department_bp = Blueprint('department', __name__)


def officer_required(fn):
    """Decorator to check if user is officer"""
    @wraps(fn)
    def wrapper(*args, **kwargs):
        claims = get_jwt()
        if claims.get('role') != 'officer':
            return jsonify({'error': 'Officer access required'}), 403
        return fn(*args, **kwargs)
    return wrapper


@department_bp.route('/petitions', methods=['GET'])
@jwt_required()
@officer_required
def get_department_petitions():
    """Get petitions assigned to officer's department"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user.department_id:
            return jsonify({'error': 'Officer not assigned to a department'}), 400
        
        page = request.args.get('page', 1, type=int)
        per_page = current_app.config.get('ITEMS_PER_PAGE', 10)
        status = request.args.get('status')
        urgency = request.args.get('urgency')
        
        # Build query
        query = Petition.query.filter_by(department_id=user.department_id)
        
        # Apply filters
        if status:
            query = query.filter_by(status=status)
        
        if urgency:
            query = query.filter_by(urgency_level=urgency)
        
        # Order by urgency then by created date
        query = query.order_by(
            Petition.urgency_level.desc(),
            Petition.created_at.desc()
        )
        
        pagination = query.paginate(page=page, per_page=per_page)
        
        petitions = []
        for petition in pagination.items:
            pet_dict = petition.to_dict()
            
            # Add citizen details
            citizen = User.query.get(petition.user_id)
            if citizen:
                pet_dict['citizen'] = {
                    'id': citizen.id,
                    'name': citizen.name,
                    'email': citizen.email,
                    'phone': citizen.phone
                }
            
            petitions.append(pet_dict)
        
        response = {
            'petitions': petitions,
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': pagination.total,
                'pages': pagination.pages
            },
            'department': {
                'id': user.department_id,
                'name': user.department.name if user.department else None
            }
        }
        
        return jsonify(response), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@department_bp.route('/petitions/<int:petition_id>/update', methods=['PUT'])
@jwt_required()
@officer_required
def update_petition_status(petition_id):
    """Update petition status and add comment"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        petition = Petition.query.get(petition_id)
        
        if not petition:
            return jsonify({'error': 'Petition not found'}), 404
        
        # Check authorization - petition must be in officer's department
        if petition.department_id != user.department_id:
            return jsonify({'error': 'Petition not assigned to your department'}), 403
        
        data = request.get_json()
        
        new_status = data.get('status', '').strip().lower()
        comment = data.get('comment', '').strip()
        
        # Validate status
        valid_statuses = ['received', 'in_process', 'resolved']
        if new_status not in valid_statuses:
            return jsonify({'error': f'Status must be one of: {", ".join(valid_statuses)}'}), 400
        
        if not comment or len(comment) < 10:
            return jsonify({'error': 'Comment must be at least 10 characters'}), 400
        
        # Update petition
        old_status = petition.status
        petition.status = new_status
        
        if new_status == 'resolved':
            petition.resolved_at = datetime.utcnow()
        
        # Create update record
        update = PetitionUpdate(
            petition_id=petition.id,
            updated_by=user_id,
            comment=comment,
            status=new_status
        )
        
        db.session.add(update)
        
        # Create notification
        notification = Notification(
            user_id=petition.user_id,
            petition_id=petition.id,
            message=f'Update on petition {petition.petition_id}: Status changed to {new_status}'
        )
        
        db.session.add(notification)
        db.session.commit()
        
        # Send email notification to citizen
        citizen = User.query.get(petition.user_id)
        status_label = new_status.replace('_', ' ').title()
        
        send_status_update_email(
            citizen.email,
            citizen.name,
            petition.petition_id,
            new_status,
            comment,
            user.name
        )
        
        # If resolved, send special email
        if new_status == 'resolved':
            send_petition_resolved_email(
                citizen.email,
                citizen.name,
                petition.petition_id,
                comment
            )
        
        response = {
            'message': 'Petition status updated successfully',
            'petition': petition.to_dict(),
            'update': update.to_dict()
        }
        
        return jsonify(response), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@department_bp.route('/petitions/<int:petition_id>/details', methods=['GET'])
@jwt_required()
@officer_required
def get_petition_details(petition_id):
    """Get detailed view of a specific petition"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        petition = Petition.query.get(petition_id)
        
        if not petition:
            return jsonify({'error': 'Petition not found'}), 404
        
        # Check authorization
        if petition.department_id != user.department_id:
            return jsonify({'error': 'Petition not assigned to your department'}), 403
        
        # Get detailed petition data
        pet_dict = petition.to_dict(include_updates=True)
        
        # Add citizen details
        citizen = User.query.get(petition.user_id)
        if citizen:
            pet_dict['citizen'] = {
                'id': citizen.id,
                'name': citizen.name,
                'email': citizen.email,
                'phone': citizen.phone
            }
        
        # Add department info
        if petition.department_id:
            dept = Department.query.get(petition.department_id)
            if dept:
                pet_dict['department_info'] = {
                    'id': dept.id,
                    'name': dept.name,
                    'description': dept.description
                }
        
        # Add update timeline
        updates = PetitionUpdate.query.filter_by(petition_id=petition.id).all()
        pet_dict['updates_timeline'] = [
            {
                **update.to_dict(),
                'updated_by_name': User.query.get(update.updated_by).name
            }
            for update in updates
        ]
        
        response = {
            'petition': pet_dict
        }
        
        return jsonify(response), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500
