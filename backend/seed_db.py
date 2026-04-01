from app import create_app
from extensions import db
from models.department import Department

app = create_app()
with app.app_context():
    departments = [
        {'id': 1, 'name': 'Water Supply', 'description': 'Water supply and management issues', 'officer_email': 'officer.water@govt.in'},
        {'id': 2, 'name': 'Road & Transport', 'description': 'Road infrastructure and public transport', 'officer_email': 'officer.roads@govt.in'},    
        {'id': 3, 'name': 'Electricity', 'description': 'Electricity supply and utility complaints', 'officer_email': 'officer.electricity@govt.in'},  
        {'id': 4, 'name': 'Sanitation', 'description': 'Sanitation and waste management', 'officer_email': 'officer.sanitation@govt.in'},
        {'id': 5, 'name': 'Public Safety', 'description': 'Public safety and law enforcement', 'officer_email': 'officer.safety@govt.in'},
        {'id': 6, 'name': 'Others', 'description': 'General and miscellaneous grievances', 'officer_email': 'officer.others@govt.in'}
    ]
    
    for dep_data in departments:
        if not Department.query.get(dep_data['id']):
            dep = Department(**dep_data)
            db.session.add(dep)
            
    db.session.commit()
    print("Database seeded with default departments!")