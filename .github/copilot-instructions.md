<!-- Copilot Instructions for Grievance System Project -->

# AI-Powered Petition Analysis and Grievance Redressal System

## Project Overview
Full-stack web application with Flask backend, React frontend, MySQL database, and AI-powered petition classification system.

## Technology Stack
- **Backend**: Flask 3.0.0, SQLAlchemy, JWT, MySQL
- **Frontend**: React 18.2, Tailwind CSS, Axios, React Router v6
- **AI/ML**: scikit-learn, NLTK, TF-IDF, Logistic Regression
- **Infrastructure**: Docker, Docker Compose
- **Testing**: pytest (backend), Jest (frontend)

## Project Structure
```
grievance-system/
├── backend/          # Flask REST API
├── frontend/         # React SPA
├── database/         # MySQL schema
└── docker-compose.yml
```

## Key Files
- `backend/app.py` - Flask application factory
- `backend/config.py` - Configuration management
- `frontend/src/App.jsx` - Main React component
- `frontend/src/services/api.js` - Axios client
- `database/schema.sql` - Database schema

## Development Workflow
1. Make changes to backend or frontend code
2. Backend changes apply automatically with Flask debug
3. Frontend changes apply automatically with Vite HMR
4. Run tests: `pytest` (backend), `npm test` (frontend)

## Important Notes
- All 22 backend and 20 frontend files are being created from scratch
- AI models are pre-trained and saved as pickle files
- Training script available for model regeneration
- Default admin credentials in README.md
- Complete Docker setup for containerization
