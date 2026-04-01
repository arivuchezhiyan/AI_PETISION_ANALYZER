from app import create_app`nfrom extensions import db
from models.user import User

app = create_app()
with app.app_context():
    if not User.query.filter_by(email='police@grievance.com').first():
        officer = User(name='Police Officer', email='police@grievance.com', phone='9876543210', role='officer', department_id=5, is_active=True)
        officer.set_password('Police@123')
        db.session.add(officer)
        db.session.commit()
        print("Officer created!")
    else:
        print("Officer exists!")
