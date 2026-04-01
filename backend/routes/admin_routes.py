"""
Admin dashboard and management routes
"""
from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from functools import wraps
from extensions import db
from models.petition import Petition
from models.user import User
from models.department import Department
from models.petition_update import PetitionUpdate
from datetime import datetime, timedelta
from sqlalchemy import func

admin_bp = Blueprint('admin', __name__)


def admin_required(fn):
    """Decorator to check if user is admin"""
    @wraps(fn)
    def wrapper(*args, **kwargs):
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({'error': 'Admin access required'}), 403
        return fn(*args, **kwargs)
    return wrapper


@admin_bp.route('/petitions', methods=['GET'])
@jwt_required()
@admin_required
def get_all_petitions():
    """Get all petitions with advanced filtering and sorting"""
    try:
        # Get filters
        page = request.args.get('page', 1, type=int)
        per_page = current_app.config.get('ITEMS_PER_PAGE', 10)
        status = request.args.get('status')
        department_id = request.args.get('department_id', type=int)
        urgency = request.args.get('urgency')
        category = request.args.get('category')
        days = request.args.get('days', type=int)  # Last N days
        search = request.args.get('search', '').strip()
        sort_by = request.args.get('sort_by', 'created_at')
        order = request.args.get('order', 'desc')
        
        # Build query
        query = Petition.query
        
        # Apply filters
        if status:
            query = query.filter_by(status=status)
        
        if department_id:
            query = query.filter_by(department_id=department_id)
        
        if urgency:
            query = query.filter_by(urgency_level=urgency)
        
        if category:
            query = query.filter_by(category=category)
        
        if days:
            cutoff_date = datetime.utcnow() - timedelta(days=days)
            query = query.filter(Petition.created_at >= cutoff_date)
        
        if search:
            query = query.filter(
                (Petition.petition_id.ilike(f'%{search}%')) |
                (Petition.title.ilike(f'%{search}%')) |
                (Petition.description.ilike(f'%{search}%'))
            )
        
        # Apply sorting
        if sort_by == 'created_at':
            query = query.order_by(Petition.created_at.desc() if order == 'desc' else Petition.created_at)
        elif sort_by == 'urgency':
            # Map urgency to numeric value for sorting
            urgency_map = {'high': 3, 'medium': 2, 'low': 1}
            query = query.order_by(
                func.field(Petition.urgency_level, 'high', 'medium', 'low').desc() if order == 'desc' else func.field(Petition.urgency_level, 'low', 'medium', 'high')
            )
        elif sort_by == 'status':
            query = query.order_by(Petition.status.desc() if order == 'desc' else Petition.status)
        
        # Get paginated results
        pagination = query.paginate(page=page, per_page=per_page)
        
        petitions = []
        for petition in pagination.items:
            pet_dict = petition.to_dict()
            # Add user info
            user = User.query.get(petition.user_id)
            if user:
                pet_dict['user'] = {
                    'id': user.id,
                    'name': user.name,
                    'email': user.email,
                    'phone': user.phone
                }
            # Add department info
            if petition.department_id:
                dept = Department.query.get(petition.department_id)
                if dept:
                    pet_dict['department'] = dept.name
            petitions.append(pet_dict)
        
        response = {
            'petitions': petitions,
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': pagination.total,
                'pages': pagination.pages
            },
            'filters': {
                'status': status,
                'department_id': department_id,
                'urgency': urgency,
                'category': category,
                'days': days,
                'search': search
            }
        }
        
        return jsonify(response), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@admin_bp.route('/petitions/<int:petition_id>/assign', methods=['PUT'])
@jwt_required()
@admin_required
def assign_petition(petition_id):
    """Assign petition to department"""
    try:
        petition = Petition.query.get(petition_id)
        
        if not petition:
            return jsonify({'error': 'Petition not found'}), 404
        
        data = request.get_json()
        department_id = data.get('department_id', type=int)
        comment = data.get('comment', '').strip()
        
        if not department_id:
            return jsonify({'error': 'Department ID required'}), 400
        
        department = Department.query.get(department_id)
        if not department:
            return jsonify({'error': 'Department not found'}), 404
        
        # Update petition
        user_id = get_jwt_identity()
        old_dept = petition.department_id
        petition.department_id = department_id
        petition.status = 'in_process'
        
        # Create update record
        update_comment = f"Assigned to {department.name} department"
        if comment:
            update_comment += f": {comment}"
        
        update = PetitionUpdate(
            petition_id=petition.id,
            updated_by=user_id,
            comment=update_comment,
            status='in_process'
        )
        
        db.session.add(update)
        db.session.commit()
        
        response = {
            'message': 'Petition assigned successfully',
            'petition': petition.to_dict()
        }
        
        return jsonify(response), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@admin_bp.route('/stats', methods=['GET'])
@jwt_required()
@admin_required
def get_admin_stats():
    """Get dashboard statistics"""
    try:
        # Total petitions
        total_petitions = Petition.query.count()
        
        # Status breakdown
        received_count = Petition.query.filter_by(status='received').count()
        in_process_count = Petition.query.filter_by(status='in_process').count()
        resolved_count = Petition.query.filter_by(status='resolved').count()
        
        # Urgency breakdown
        high_urgency_count = Petition.query.filter_by(urgency_level='high').count()
        medium_urgency_count = Petition.query.filter_by(urgency_level='medium').count()
        low_urgency_count = Petition.query.filter_by(urgency_level='low').count()
        
        # Department breakdown
        dept_stats = db.session.query(
            Department.name,
            func.count(Petition.id).label('count')
        ).outerjoin(Petition).group_by(Department.id).all()
        
        petitions_per_department = {name: count for name, count in dept_stats}
        
        # Duplicate petitions
        duplicates_count = Petition.query.filter_by(is_duplicate=True).count()
        
        # Average resolution time
        resolved_petitions = Petition.query.filter(
            Petition.status == 'resolved',
            Petition.resolved_at.isnot(None)
        ).all()
        
        avg_resolution_days = 0
        if resolved_petitions:
            total_days = sum([
                (p.resolved_at - p.created_at).days 
                for p in resolved_petitions
            ])
            avg_resolution_days = total_days / len(resolved_petitions)
        
        # Category distribution
        category_stats = db.session.query(
            Petition.category,
            func.count(Petition.id).label('count')
        ).group_by(Petition.category).all()
        
        petitions_per_category = {cat: count for cat, count in category_stats}
        
        # Recent petitions
        recent_petitions = Petition.query.order_by(
            Petition.created_at.desc()
        ).limit(10).all()
        
        response = {
            'summary': {
                'total_petitions': total_petitions,
                'pending': received_count + in_process_count,
                'resolved': resolved_count,
                'duplicates': duplicates_count,
                'avg_resolution_days': round(avg_resolution_days, 2),
                'resolution_rate': round((resolved_count / total_petitions * 100) if total_petitions > 0 else 0, 2)
            },
            'by_status': {
                'received': received_count,
                'in_process': in_process_count,
                'resolved': resolved_count
            },
            'by_urgency': {
                'high': high_urgency_count,
                'medium': medium_urgency_count,
                'low': low_urgency_count
            },
            'by_department': petitions_per_department,
            'by_category': petitions_per_category,
            'recent_petitions': [p.to_dict() for p in recent_petitions]
        }
        
        return jsonify(response), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@admin_bp.route('/users', methods=['GET'])
@jwt_required()
@admin_required
def get_all_users():
    """Get all citizens with their petition counts"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = current_app.config.get('ITEMS_PER_PAGE', 10)
        
        # Get citizens only
        pagination = User.query.filter_by(role='citizen').paginate(
            page=page, per_page=per_page
        )
        
        users_data = []
        for user in pagination.items:
            user_dict = user.to_dict()
            
            # Get petition stats for user
            user_dict['petition_stats'] = {
                'total': Petition.query.filter_by(user_id=user.id).count(),
                'pending': Petition.query.filter(
                    Petition.user_id == user.id,
                    Petition.status.in_(['received', 'in_process'])
                ).count(),
                'resolved': Petition.query.filter(
                    Petition.user_id == user.id,
                    Petition.status == 'resolved'
                ).count()
            }
            
            users_data.append(user_dict)
        
        response = {
            'users': users_data,
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': pagination.total,
                'pages': pagination.pages
            }
        }
        
        return jsonify(response), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500
