"""
Petition submission and tracking routes
"""
from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity
from werkzeug.utils import secure_filename
from extensions import db
from models.petition import Petition
from models.petition_update import PetitionUpdate
from models.notification import Notification
from models.user import User
from models.department import Department
from utils.email_service import send_petition_confirmation_email, send_status_update_email
from ai.classifier import classify_petition
from ai.urgency_detector import detect_urgency
from ai.duplicate_checker import check_user_duplicates
from datetime import datetime, timedelta
import os
import uuid
import mimetypes

petition_bp = Blueprint('petitions', __name__)


def generate_petition_id():
    """Generate unique petition ID: PET-YYYY-XXXXX"""
    year = datetime.utcnow().year
    random_suffix = uuid.uuid4().hex[:5].upper()
    return f"PET-{year}-{random_suffix}"


def allowed_file(filename, allowed_extensions):
    """Check if file is allowed"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in allowed_extensions


@petition_bp.route('/submit', methods=['POST'])
@jwt_required()
def submit_petition():
    """Submit a new petition with optional file uploads"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        # Get form data
        title = request.form.get('title', '').strip()
        description = request.form.get('description', '').strip()
        category = request.form.get('category', '').strip().lower()
        
        # Validate required fields
        if not title or len(title) < 5:
            return jsonify({'error': 'Title must be at least 5 characters'}), 400
        
        if not description or len(description) < 50:
            return jsonify({'error': 'Description must be at least 50 characters'}), 400
        
        # Check for duplicates in user's recent petitions
        thirty_days_ago = datetime.utcnow() - timedelta(days=30)
        recent_petitions = Petition.query.filter(
            Petition.user_id == user_id,
            Petition.created_at >= thirty_days_ago
        ).all()
        
        is_duplicate, similarity, dup_petition = check_user_duplicates(description, recent_petitions)
        
        # AI Classification
        classified_category, department_id, confidence = classify_petition(description)
        
        # AI Urgency Detection
        urgency_level = detect_urgency(description)
        
        # Handle file uploads
        image_path = None
        voice_path = None
        
        upload_folder = current_app.config['UPLOAD_FOLDER']
        os.makedirs(upload_folder, exist_ok=True)
        
        # Process image upload
        if 'image' in request.files:
            image_file = request.files['image']
            if image_file and image_file.filename:
                if allowed_file(image_file.filename, current_app.config['ALLOWED_IMAGE_EXTENSIONS']):
                    filename = f"{uuid.uuid4()}_{secure_filename(image_file.filename)}"
                    image_path = os.path.join('uploads', filename)
                    image_file.save(os.path.join(upload_folder, filename))
        
        # Process voice upload
        if 'voice' in request.files:
            voice_file = request.files['voice']
            if voice_file and voice_file.filename:
                if allowed_file(voice_file.filename, current_app.config['ALLOWED_AUDIO_EXTENSIONS']):
                    filename = f"{uuid.uuid4()}_{secure_filename(voice_file.filename)}"
                    voice_path = os.path.join('uploads', filename)
                    voice_file.save(os.path.join(upload_folder, filename))
        
        # Get department
        department = Department.query.get(department_id)
        if not department:
            department = Department.query.get(6)  # Default to 'Others'
        
        # Create petition
        petition_id = generate_petition_id()
        
        new_petition = Petition(
            petition_id=petition_id,
            user_id=user_id,
            title=title,
            description=description,
            category=classified_category,
            department_id=department_id,
            urgency_level=urgency_level,
            status='received',
            ai_confidence=confidence,
            is_duplicate=is_duplicate,
            image_path=image_path,
            voice_path=voice_path
        )
        
        db.session.add(new_petition)
        db.session.flush()  # Flush to get ID before commit
        
        # Create initial update record
        initial_update = PetitionUpdate(
            petition_id=new_petition.id,
            updated_by=user_id,
            comment='Petition submitted and received by system',
            status='received'
        )
        db.session.add(initial_update)
        
        # Create notification
        notification = Notification(
            user_id=user_id,
            petition_id=new_petition.id,
            message=f'Your petition {petition_id} has been submitted successfully'
        )
        db.session.add(notification)
        
        db.session.commit()
        
        # Send confirmation email
        send_petition_confirmation_email(
            user.email,
            user.name,
            petition_id,
            classified_category,
            department.name
        )
        
        # Prepare response
        response = {
            'message': 'Petition submitted successfully',
            'petition': {
                'id': new_petition.id,
                'petition_id': petition_id,
                'title': title,
                'status': 'received',
                'category': classified_category,
                'department': department.name,
                'urgency_level': urgency_level,
                'ai_confidence': f"{confidence:.2%}",
                'is_duplicate': is_duplicate,
                'created_at': new_petition.created_at.isoformat(),
            }
        }
        
        # Add duplicate warning if applicable
        if is_duplicate and dup_petition:
            response['duplicate_warning'] = {
                'message': 'Similar petition already exists',
                'similar_petition': dup_petition,
                'similarity_score': f"{similarity:.2%}"
            }
        
        return jsonify(response), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@petition_bp.route('/my', methods=['GET'])
@jwt_required()
def get_my_petitions():
    """Get citizen's own petitions with pagination"""
    try:
        user_id = get_jwt_identity()
        page = request.args.get('page', 1, type=int)
        per_page = current_app.config.get('ITEMS_PER_PAGE', 10)
        
        # Get paginated petitions
        pagination = Petition.query.filter_by(user_id=user_id).order_by(
            Petition.created_at.desc()
        ).paginate(page=page, per_page=per_page)
        
        petitions = [p.to_dict() for p in pagination.items]
        
        response = {
            'petitions': petitions,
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


@petition_bp.route('/track/<petition_id>', methods=['GET'])
@jwt_required()
def track_petition(petition_id):
    """Track specific petition by ID with update timeline"""
    try:
        user_id = get_jwt_identity()
        
        # Get petition
        petition = Petition.query.filter_by(petition_id=petition_id).first()
        
        if not petition:
            return jsonify({'error': 'Petition not found'}), 404
        
        # Check authorization (citizen can only view their own petitions)
        user = User.query.get(user_id)
        with open('trace.log', 'w') as f:
            f.write(repr(user.role) + ' ' + repr(str(petition.user_id)) + ' ' + repr(str(user_id)))
        if user.role == 'citizen' and str(petition.user_id) != str(user_id):
            return jsonify({'error': 'Unauthorized access'}), 403
            
        # Get petition with all updates
        petition_data = petition.to_dict(include_updates=True)
        
        # Get department details
        if petition.department_id:
            department = Department.query.get(petition.department_id)
            petition_data['department_info'] = {
                'id': department.id,
                'name': department.name,
                'description': department.description,
                'officer_email': department.officer_email
            }
        
        # Calculate time taken if resolved
        if petition.status == 'resolved' and petition.resolved_at:
            time_taken = (petition.resolved_at - petition.created_at).days
            petition_data['days_to_resolve'] = time_taken
        
        # Mark notifications as read
        Notification.query.filter(
            Notification.user_id == user_id,
            Notification.petition_id == petition.id
        ).update({'is_read': True})
        db.session.commit()
        
        response = {
            'petition': petition_data
        }
        
        return jsonify(response), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@petition_bp.route('/<petition_id>/feedback', methods=['POST'])
@jwt_required()
def add_petition_feedback(petition_id):
    """Add feedback to a petition"""
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        petition = Petition.query.filter_by(petition_id=petition_id).first()
        
        if not petition:
            return jsonify({'error': 'Petition not found'}), 404
        
        # Check authorization
        if str(petition.user_id) != str(user_id):
            return jsonify({'error': 'Unauthorized access'}), 403
            
        # Add feedback as update
        feedback_comment = data.get('feedback', '').strip()
        
        if not feedback_comment or len(feedback_comment) < 10:
            return jsonify({'error': 'Feedback must be at least 10 characters'}), 400
        
        update = PetitionUpdate(
            petition_id=petition.id,
            updated_by=user_id,
            comment=feedback_comment,
            status=petition.status
        )
        
        db.session.add(update)
        db.session.commit()
        
        response = {
            'message': 'Feedback added successfully',
            'update': update.to_dict()
        }
        
        return jsonify(response), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@petition_bp.route('/download/<petition_id>/pdf', methods=['GET'])
@jwt_required()
def download_petition_pdf(petition_id):
    """Download petition as PDF (frontend handles actual PDF generation)"""
    try:
        user_id = get_jwt_identity()
        
        petition = Petition.query.filter_by(petition_id=petition_id).first()
        
        if not petition:
            return jsonify({'error': 'Petition not found'}), 404
        
        # Check authorization
        user = User.query.get(user_id)
        with open('trace.log', 'w') as f:
            f.write(repr(user.role) + ' ' + repr(str(petition.user_id)) + ' ' + repr(str(user_id)))
        if user.role == 'citizen' and str(petition.user_id) != str(user_id):
            return jsonify({'error': 'Unauthorized access'}), 403
            
        # Return petition data for PDF generation (frontend responsibility)
        response = {
            'petition': petition.to_dict(include_updates=True),
            'message': 'Use this data to generate PDF on frontend'
        }
        
        return jsonify(response), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500
