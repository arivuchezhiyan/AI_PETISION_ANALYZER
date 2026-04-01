# Complete Setup & Development Guide

This document provides step-by-step instructions for setting up, testing, and deploying the AI-Powered Petition Analysis and Grievance Redressal System.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Docker Setup (Recommended)](#docker-setup)
3. [Local Development Setup](#local-development)
4. [Database Configuration](#database-configuration)
5. [Running Tests](#running-tests)
6. [API Reference](#api-reference)
7. [Troubleshooting](#troubleshooting)

## Prerequisites

### Required
- Git
- Docker & Docker Compose (for containerized setup)
- OR: MySQL 8.0, Python 3.11, Node.js 20 LTS (for local setup)

### Optional
- Postman or similar for API testing
- VS Code or IDE of choice

---

## Docker Setup (Recommended)

### Installation & Startup

```bash
# Clone repository
git clone <repo-url>
cd grievance-system

# Build all services (first time)
docker-compose build

# Start all services
docker-compose up

# Or start in background
docker-compose up -d
```

### Verify Services

```bash
# Check service status
docker-compose ps

# View logs
docker-compose logs backend    # Flask logs
docker-compose logs frontend   # React logs
docker-compose logs mysql      # MySQL logs
```

### Access Applications

| Service         | URL                  | Purpose              |
|-----------------|----------------------|----------------------|
| Frontend        | http://localhost:5173 | React application    |
| Backend API     | http://localhost:5000 | Flask REST API       |
| PhpMyAdmin      | http://localhost:8080 | Database management  |
| MySQL           | localhost:3306        | Database             |

### Default Credentials

**Admin User**
- Email: `admin@grievance.com`
- Password: `Admin@123`
- Role: Admin

**Database**
- Root Username: `root`
- Password: (from .env)
- Database: `grievance_system`
- PhpMyAdmin User: `phpmyadmin` / `phpmyadmin`

### Stop Services

```bash
# Stop all services
docker-compose stop

# Remove all containers (keeps volumes)
docker-compose down

# Remove everything including data
docker-compose down -v
```

---

## Local Development Setup

### Backend Setup

```bash
# Navigate to backend
cd backend

# Create Python virtual environment
python -m venv venv

# Activate environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Download NLTK data
python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords')"

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# IMPORTANT: Update DATABASE_URI, JWT_SECRET_KEY, and email settings

# Train AI models
python training_script.py

# Run Flask development server
python app.py

# Server runs on http://localhost:5000
```

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env if needed
# Default: VITE_API_BASE_URL=http://localhost:5000/api

# Start development server
npm run dev

# Open browser to http://localhost:5173
```

### Database Setup (Local)

```bash
# Create database and tables
mysql -u root -p < database/schema.sql

# This creates:
# - Database: grievance_system
# - 5 tables with proper relationships
# - 6 default departments
# - Default admin user

# Update backend/.env with:
# DATABASE_URI=mysql+pymysql://root:password@localhost:3306/grievance_system
```

---

## Database Configuration

### MySQL Connection String

```
mysql+pymysql://[user]:[password]@[host]:[port]/[database]
```

### Example .env Values

```env
# Backend
FLASK_ENV=development
DEBUG=True
SECRET_KEY=your-super-secret-key-change-in-production
JWT_SECRET_KEY=your-jwt-secret-key
DATABASE_URI=mysql+pymysql://root:password@localhost:3306/grievance_system

# Email Configuration
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-specific-password
MAIL_DEFAULT_SENDER=noreply@grievance-system.com

# File Upload
UPLOAD_FOLDER=uploads/
MAX_CONTENT_LENGTH=52428800  # 50MB

# Frontend
VITE_API_BASE_URL=http://localhost:5000/api
```

### Email Setup (Gmail)

1. Enable 2-Factor Authentication in Google Account
2. Go to https://myaccount.google.com/apppasswords
3. Select "Mail" and "Windows Computer"
4. Copy generated 16-character password
5. Use in `MAIL_PASSWORD` in .env

---

## Running Tests

### Backend Tests

```bash
cd backend

# Run all tests
pytest

# Run with coverage report
pytest --cov=.

# Run specific test file
pytest tests/test_auth.py
pytest tests/test_petitions.py
pytest tests/test_admin.py
pytest tests/test_department.py

# Run with verbose output
pytest -v

# Run with detailed failure info
pytest -vv
```

### Frontend Tests

```bash
cd frontend

# Run all tests once
npm test

# Run tests in watch mode (reruns on file changes)
npm run test:watch

# Generate coverage report
npm run test:coverage

# Run specific test file
npm test -- LoginPage.test.jsx
```

### Test File Locations

**Backend**
- `backend/tests/conftest.py` - Pytest fixtures and setup
- `backend/tests/test_auth.py` - Authentication tests
- `backend/tests/test_petitions.py` - Petition submission/tracking
- `backend/tests/test_admin.py` - Admin functionality
- `backend/tests/test_department.py` - Officer workflow

**Frontend**
- `frontend/src/pages/__tests__/LoginPage.test.jsx` - Login form
- `frontend/src/services/__tests__/api.test.js` - API client
- `frontend/src/context/__tests__/AuthContext.test.jsx` - Auth state

---

## API Reference

### Authentication

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "SecurePass123"
}

Response: 201 Created
{
  "message": "User registered successfully",
  "data": {
    "user": { "id": 1, "email": "john@example.com", "role": "citizen" },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123"
}

Response: 200 OK
{
  "message": "Login successful",
  "data": {
    "user": { "id": 1, "email": "john@example.com", "role": "citizen", "name": "John Doe" },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Get Current User
```
GET /api/auth/me
Authorization: Bearer {token}

Response: 200 OK
{
  "message": "User data fetched",
  "data": {
    "id": 1,
    "email": "john@example.com",
    "name": "John Doe",
    "phone": "1234567890",
    "role": "citizen"
  }
}
```

### Petitions

#### Submit Petition
```
POST /api/petitions/submit
Authorization: Bearer {token}
Content-Type: multipart/form-data

Fields:
- title (string, required, min 5 chars)
- description (string, required, min 50 chars)
- category (string, required, one of: water, roads, electricity, sanitation, safety, others)
- image (file, optional, max 5MB)
- voice (file, optional, max 10MB)

Response: 201 Created
{
  "message": "Petition submitted successfully",
  "data": {
    "id": 1,
    "petition_id": "PET-2024-ABC12",
    "title": "Water Supply Issue",
    "category": "water",
    "urgency_level": "high",
    "ai_confidence": 0.92,
    "is_duplicate": false,
    "status": "received"
  }
}
```

#### Get My Petitions
```
GET /api/petitions/my?page=1
Authorization: Bearer {token}

Response: 200 OK
{
  "message": "Petitions fetched",
  "data": {
    "petitions": [
      {
        "id": 1,
        "petition_id": "PET-2024-ABC12",
        "title": "Water Supply Issue",
        "status": "in_process",
        "urgency_level": "high",
        "created_at": "2024-01-15T10:30:00"
      }
    ],
    "pagination": {
      "page": 1,
      "per_page": 10,
      "total": 5
    }
  }
}
```

#### Track Petition
```
GET /api/petitions/track/PET-2024-ABC12
Authorization: Bearer {token}

Response: 200 OK
{
  "message": "Petition details fetched",
  "data": {
    "petition_id": "PET-2024-ABC12",
    "title": "Water Supply Issue",
    "description": "...",
    "status": "in_process",
    "urgency_level": "high",
    "department": "Water Supply",
    "updates": [
      {
        "status": "in_process",
        "comment": "Working on this issue",
        "created_at": "2024-01-16T14:20:00"
      }
    ]
  }
}
```

#### Add Feedback
```
POST /api/petitions/{petition_id}/feedback
Authorization: Bearer {token}
Content-Type: application/json

{
  "feedback": "Great service, issue resolved quickly"
}

Response: 201 Created
{
  "message": "Feedback submitted",
  "data": { "feedback": "Great service..." }
}
```

### Admin Endpoints

#### Get All Petitions
```
GET /api/admin/petitions?page=1&status=pending&urgency=high&search=water
Authorization: Bearer {admin-token}

Query Parameters:
- page (int, default: 1)
- status (string: received, in_process, resolved)
- urgency (string: high, medium, low)
- category (string: water, roads, electricity, sanitation, safety, others)
- search (string: search in title/description)
- sort_by (string: created_at, urgency_level)

Response: 200 OK
{
  "message": "Petitions fetched",
  "data": {
    "petitions": [ ... ],
    "pagination": { "page": 1, "total": 45 }
  }
}
```

#### Assign Petition
```
PUT /api/admin/petitions/{petition_id}/assign
Authorization: Bearer {admin-token}
Content-Type: application/json

{
  "department_id": 1,
  "comment": "Assigning to water supply department"
}

Response: 200 OK
{
  "message": "Petition assigned",
  "data": {
    "petition_id": "PET-2024-ABC12",
    "department_id": 1,
    "assigned_at": "2024-01-15T11:00:00"
  }
}
```

#### Get Admin Statistics
```
GET /api/admin/stats
Authorization: Bearer {admin-token}

Response: 200 OK
{
  "message": "Stats fetched",
  "data": {
    "summary": {
      "total_petitions": 150,
      "pending": 45,
      "resolved": 105,
      "resolution_rate": 70
    },
    "by_status": {
      "received": 20,
      "in_process": 25,
      "resolved": 105
    },
    "by_department": {
      "Water Supply": 40,
      "Roads": 35,
      "Electricity": 30
    },
    "by_urgency": {
      "high": 20,
      "medium": 50,
      "low": 80
    }
  }
}
```

### Department Officer Endpoints

#### Get Assigned Petitions
```
GET /api/department/petitions?page=1&status=in_process
Authorization: Bearer {officer-token}

Response: 200 OK
{
  "message": "Petitions fetched",
  "data": {
    "petitions": [
      {
        "id": 1,
        "petition_id": "PET-2024-ABC12",
        "title": "Water Supply Issue",
        "citizen": { "name": "John Doe", "email": "john@example.com", "phone": "1234567890" },
        "status": "in_process",
        "urgency_level": "high"
      }
    ]
  }
}
```

#### Update Petition Status
```
PUT /api/department/petitions/{petition_id}/update
Authorization: Bearer {officer-token}
Content-Type: application/json

{
  "status": "in_process",
  "comment": "Team is working on resolving this water supply issue"
}

Response: 200 OK
{
  "message": "Petition updated",
  "data": {
    "petition_id": "PET-2024-ABC12",
    "status": "in_process",
    "updated_at": "2024-01-16T10:30:00"
  }
}
```

---

## Troubleshooting

### Docker Issues

**Ports Already in Use**
```bash
# Find process using port 5000 (Flask)
lsof -i :5000
kill -9 <PID>

# Or change port in docker-compose.yml
```

**Database Connection Error**
```bash
# Wait for MySQL to start (can take 30 seconds)
docker-compose logs mysql

# Check if containers are healthy
docker-compose ps
```

**Permission Denied on Linux**
```bash
# Run with sudo or add user to docker group
sudo docker-compose up
# OR
sudo usermod -aG docker $USER
```

### Backend Issues

**Module Not Found**
```bash
# Verify virtual environment is activated
which python  # Should show venv path

# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

**Database Connection Failed**
```bash
# Check MySQL is running
mysql -u root -p -e "SELECT 1;"

# Verify .env DATABASE_URI is correct
cat .env | grep DATABASE_URI
```

**Email Service Not Working**
```bash
# Test SMTP connection
python -c "
import smtplib
try:
    server = smtplib.SMTP('smtp.gmail.com', 587)
    server.starttls()
    server.login('your-email@gmail.com', 'your-app-password')
    print('SUCCESS')
except Exception as e:
    print(f'ERROR: {e}')
"
```

### Frontend Issues

**npm install Fails**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

**Port 5173 Already in Use**
```bash
# Change port in vite.config.js or kill process
lsof -i :5173
kill -9 <PID>
```

**API Requests Failing**
```bash
# Check VITE_API_BASE_URL in .env
cat frontend/.env | grep VITE_API_BASE_URL

# Backend should be running on http://localhost:5000
# Test with curl:
curl http://localhost:5000/api/auth/me
```

### Common Errors & Solutions

| Error | Solution |
|-------|----------|
| `sqlalchemy.exc.OperationalError` | MySQL not running, check DATABASE_URI |
| `ModuleNotFoundError: nltk` | Run `python -c "import nltk; nltk.download('punkt')"` |
| `CORS error in browser console` | Check backend CORS config, ensure Flask running |
| `JWT token invalid/expired` | Token expires in 24 hours, re-login to get new token |
| `File upload failing` | Check UPLOAD_FOLDER exists and has write permissions |

---

## Development Workflow

### Making Code Changes

1. **Backend Changes**
   - Edit Python files
   - No restart needed (Flask watches for changes in dev mode)
   - Check logs for errors

2. **Frontend Changes**
   - Edit React components
   - Vite hot-reloads automatically
   - Check browser console for errors

3. **Database Changes**
   - Modify schema.sql
   - Run migrations or recreate database
   - Update models to match schema

### Git Workflow

```bash
# Pull latest changes
git pull

# Create feature branch
git checkout -b feature/petition-tracking

# Make changes...
# Run tests
pytest
npm test

# Commit and push
git add .
git commit -m "Add petition tracking feature"
git push origin feature/petition-tracking
```

---

## Performance Monitoring

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend

# Last 100 lines
docker-compose logs --tail=100 backend
```

### Database Queries

Enable query logging in backend:
```python
# In config.py
SQLALCHEMY_ECHO = True  # Development only!
```

### Load Testing

```bash
# Install Apache Bench
apt-get install apache2-utils

# Test backend API (100 requests, 10 concurrent)
ab -n 100 -c 10 http://localhost:5000/api/admin/stats
```

---

## Deployment Checklist

- [ ] All tests passing (`pytest`, `npm test`)
- [ ] Environment variables configured (.env files)
- [ ] Database migrated and seeded
- [ ] AI models trained and saved
- [ ] Docker builds successfully
- [ ] HTTPS configured (in production)
- [ ] Email service working
- [ ] File upload directory permissions correct
- [ ] Load tested under expected traffic
- [ ] Monitoring/logging configured
- [ ] Backup strategy in place

---

For additional help, consult the main [README.md](../README.md) or check test files for usage examples.
