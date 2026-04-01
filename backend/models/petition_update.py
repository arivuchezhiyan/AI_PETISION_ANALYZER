"""
PetitionUpdate model for tracking petition status changes
"""
from datetime import datetime
from extensions import db


class PetitionUpdate(db.Model):
    """PetitionUpdate model for tracking petition updates and comments"""
    __tablename__ = 'petition_updates'
    
    id = db.Column(db.Integer, primary_key=True)
    petition_id = db.Column(db.Integer, db.ForeignKey('petitions.id'), nullable=False, index=True)
    updated_by = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    comment = db.Column(db.Text, nullable=False)
    status = db.Column(db.String(20))  # received, in_process, resolved
    created_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)
    
    def to_dict(self, include_user=True):
        """Convert update to dictionary"""
        data = {
            'id': self.id,
            'petition_id': self.petition_id,
            'updated_by': self.updated_by,
            'comment': self.comment,
            'status': self.status,
            'created_at': self.created_at.isoformat() if self.created_at else None,
        }
        
        if include_user and self.user:
            data['user'] = {
                'id': self.user.id,
                'name': self.user.name,
                'email': self.user.email,
                'role': self.user.role,
            }
        
        return data
    
    def __repr__(self):
        return f'<PetitionUpdate {self.id}>'
