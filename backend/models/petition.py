"""
Petition model for storing grievance petitions
"""
from datetime import datetime
from extensions import db


class Petition(db.Model):
    """Petition model for storing citizen grievances"""
    __tablename__ = 'petitions'
    
    id = db.Column(db.Integer, primary_key=True)
    petition_id = db.Column(db.String(50), unique=True, nullable=False, index=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, index=True)
    title = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text, nullable=False)
    category = db.Column(db.String(100))
    department_id = db.Column(db.Integer, db.ForeignKey('departments.id'), index=True)
    urgency_level = db.Column(db.String(20), default='low', index=True)  # low, medium, high
    status = db.Column(db.String(20), default='received', index=True)  # received, in_process, resolved
    ai_confidence = db.Column(db.Float, default=0.0)
    is_duplicate = db.Column(db.Boolean, default=False)
    image_path = db.Column(db.String(500))
    voice_path = db.Column(db.String(500))
    created_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    resolved_at = db.Column(db.DateTime)
    
    # Relationships
    updates = db.relationship('PetitionUpdate', backref='petition', lazy=True, cascade='all, delete-orphan')
    notifications = db.relationship('Notification', backref='petition', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self, include_updates=False):
        """Convert petition to dictionary"""
        data = {
            'id': self.id,
            'petition_id': self.petition_id,
            'user_id': self.user_id,
            'title': self.title,
            'description': self.description,
            'category': self.category,
            'department_id': self.department_id,
            'urgency_level': self.urgency_level,
            'status': self.status,
            'ai_confidence': self.ai_confidence,
            'is_duplicate': self.is_duplicate,
            'image_path': self.image_path,
            'voice_path': self.voice_path,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
            'resolved_at': self.resolved_at.isoformat() if self.resolved_at else None,
        }
        
        if include_updates:
            data['updates'] = [update.to_dict() for update in self.updates]
        
        return data
    
    def __repr__(self):
        return f'<Petition {self.petition_id}>'
