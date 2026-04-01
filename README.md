# AI-Powered Petition Analysis and Grievance Redressal System

A comprehensive full-stack web application for managing citizen grievances and petitions with AI-powered classification, priority detection, and intelligent routing.

## 🚀 Features

- **Citizen Portal**: Easy petition submission with file uploads (images, voice)
- **AI Classification**: Automatic petition categorization using ML models
- **Urgency Detection**: Real-time urgency level assessment
- **Duplicate Detection**: Identifies similar petitions using cosine similarity
- **Admin Dashboard**: Complete analytics and petition management
- **Department Officers**: Status updates and citizen notifications
- **Role-Based Access**: Citizen, Admin, and Officer role permissions
- **Email Notifications**: Real-time updates via SMTP
- **JWT Authentication**: Secure token-based auth with 24-hour expiry
- **Responsive Design**: Mobile-friendly using Tailwind CSS
- **Docker Support**: Complete containerization for easy deployment

## 📋 Tech Stack

### Backend
- **Framework**: Flask 3.0.0
- **Database**: MySQL with SQLAlchemy ORM
- **Authentication**: JWT tokens (Flask-JWT-Extended)
- **Email**: Flask-Mail with SMTP
- **AI/ML**: scikit-learn, NLTK, TF-IDF, Logistic Regression
- **Python**: 3.11+

### Frontend
- **Framework**: React 18.2 with Vite bundler
- **Styling**: Tailwind CSS 3.4
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Charts**: Recharts
- **Export**: jsPDF for PDF generation
- **Node**: 20 LTS

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Database**: MySQL 8.0
- **CORS**: Enabled for cross-origin requests

## 📁 Project Structure

```
grievance-system/
├── backend/                    # Flask REST API
│   ├── models/                # SQLAlchemy ORM models
│   ├── routes/                # API endpoints (auth, petitions, admin, department)
│   ├── ai/                    # AI/ML models (classifier, urgency, duplicate checker)
│   ├── utils/                 # Email service, JWT helpers
│   ├── tests/                 # Pytest test suite
│   ├── uploads/               # File upload storage
│   ├── app.py                 # Flask application factory
│   ├── config.py              # Configuration management
│   └── requirements.txt        # Python dependencies
├── frontend/                   # React application
│   ├── src/
│   │   ├── pages/             # Page components
│   │   ├── components/        # Reusable components
│   │   ├── context/           # React Context (Auth)
│   │   ├── services/          # API client
│   │   ├── __tests__/         # Jest test suite
│   │   ├── App.jsx            # Main app component
│   │   ├── main.jsx           # Entry point
│   │   └── index.css          # Global styles
│   ├── public/                # Static assets
│   ├── package.json           # Node dependencies
│   ├── vite.config.js         # Vite configuration
│   └── tailwind.config.js     # Tailwind configuration
├── database/
│   └── schema.sql             # MySQL schema and seed data
├── docker-compose.yml         # Docker orchestration
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose (recommended)
- OR: MySQL 8.0, Python 3.11, Node 20 LTS

### Option 1: Docker (Recommended)

```bash
# Clone/navigate to project
cd grievance-system

# Build and start all services
docker-compose up --build

# Application will be available at:
# Frontend: http://localhost:5173
# Backend API: http://localhost:5000
# PhpMyAdmin: http://localhost:8080 (optional)
```

### Option 2: Local Development Setup

#### Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Edit .env with your settings (especially database URI and email credentials)

# Download NLTK data
python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords')"

# Run Flask app
python app.py
```

#### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev
```

#### Database Setup

```bash
# Create MySQL database
mysql -u root -p < database/schema.sql

# Update backend/.env with database credentials
```

## 📊 Database Schema

### Tables
- **users**: Citizens, admins, and officers (with password hashing)
- **departments**: 6 pre-configured departments (Water, Roads, Electricity, Sanitation, Safety, Others)
- **petitions**: Citizen grievances with AI analysis results
- **petition_updates**: Status change history and comments
- **notifications**: User notifications

### Default Admin Credentials
```
Email: admin@grievance.com
Password: Admin@123
Role: Admin
```

## 🤖 AI Models

### 1. Petition Classifier
- **Algorithm**: TF-IDF + Logistic Regression
- **Categories**: 6 (water, roads, electricity, sanitation, safety, others)
- **Confidence Score**: Included with classification
- **Model Storage**: `backend/ai/models/classifier.pkl`

### 2. Urgency Detector
- **Keywords**: emergency, critical, danger, flood, fire, death, accident, immediate, severe, urgent
- **Levels**: High, Medium, Low
- **Real-time**: Evaluated during petition submission

### 3. Duplicate Checker
- **Method**: Cosine Similarity (TF-IDF vectors)
- **Threshold**: 0.85 similarity score
- **Scope**: Last 30 days, same user
- **Non-blocking**: Flags duplicate but allows submission

### Training AI Models

```bash
# From backend directory
python training_script.py

# This regenerates all models from synthetic sample data
# For production, train with real petition dataset
```

## 🔐 Authentication & Security

- **JWT Tokens**: 24-hour expiry
- **Password Hashing**: bcrypt with salt
- **CORS Configuration**: Whitelist specific origins
- **Role-Based Access Control**:
  - `citizen`: Submit, view own petitions, track status
  - `admin`: Analytics, filter all petitions, assign departments
  - `officer`: View assigned petitions, update status, notify citizens

## 📧 Email Configuration

Configure SMTP settings in `.env`:

```env
MAIL_SERVER=smtp.gmail.com         # Your SMTP server
MAIL_PORT=587                      # SMTP port
MAIL_USE_TLS=True
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password    # Use app-specific password for Gmail
MAIL_DEFAULT_SENDER=noreply@grievance-system.com
```

For Gmail:
1. Enable 2-factor authentication
2. Generate app-specific password
3. Use that password in `MAIL_PASSWORD`

## 🧪 Testing

```bash
# Backend tests
cd backend
pytest                           # Run all tests
pytest --cov                    # With coverage report
pytest -v                       # Verbose output
pytest tests/test_auth.py       # Specific test file

# Frontend tests
cd frontend
npm test                        # Run tests
npm run test:coverage          # With coverage
npm run test:watch             # Watch mode
```

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login (returns JWT token)
- `GET /api/auth/me` - Get current user info

### Petition Endpoints
- `POST /api/petitions/submit` - Submit new petition with AI analysis
- `GET /api/petitions/my` - Get citizen's petitions
- `GET /api/petitions/track/:petition_id` - Track specific petition
- `POST /api/petitions/:id/feedback` - Add feedback/rating

### Admin Endpoints
- `GET /api/admin/petitions` - All petitions with filters
- `PUT /api/admin/petitions/:id/assign` - Assign to department
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/users` - List all citizens

### Department Officer Endpoints
- `GET /api/department/petitions` - Officer's assigned petitions
- `PUT /api/department/petitions/:id/update` - Update status and comment

## 🚀 Deployment

### Docker Deployment
```bash
# Build images
docker-compose build

# Run services
docker-compose up -d

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Stop services
docker-compose down
```

### Environment Variables

**Backend (.env)**
```
FLASK_ENV=production
SECRET_KEY=your-secret-key
JWT_SECRET_KEY=your-jwt-secret
DATABASE_URI=mysql+pymysql://user:pass@db:3306/grievance_system
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=email@gmail.com
MAIL_PASSWORD=app-password
```

**Frontend (.env)**
```
VITE_API_BASE_URL=https://api.yourdomain.com/api
```

## 📈 Performance Optimization

- **Frontend**: Vite bundling, code splitting, lazy loading
- **Backend**: SQLAlchemy connection pooling, indexed queries
- **Database**: Proper indexing on frequently queried columns
- **AI Models**: Pre-trained models, TF-IDF vectorization caching

## 🐛 Troubleshooting

### Database Connection Error
- Verify MySQL service is running
- Check `DATABASE_URI` in `.env`
- Ensure database and tables are created: `mysql < database/schema.sql`

### Email Not Sending
- Check SMTP credentials in `.env`
- For Gmail: Enable 2FA and use app-specific password
- Check Flask logs for SMTP errors

### Frontend Build Issues
```bash
cd frontend
rm -rf node_modules
npm install
npm run build
```

### AI Models Not Loading
```bash
cd backend
python training_script.py
```

## 📞 Support

For issues, questions, or contributions:
1. Check existing documentation
2. Review test files for usage examples
3. Check application logs for error details

## 📄 License

This project is built as a comprehensive educational and production-ready system.

## 🎯 Next Steps

1. **Start development server**: `docker-compose up` or local setup
2. **Register a citizen account** on the frontend
3. **Submit a test petition** to see AI classification in action
4. **Login as admin** with default credentials
5. **Assign petition to department** and update status as officer
6. **Track notification flow** and verify email alerts

---

**Last Updated**: March 2026
**Version**: 1.0.0
**Status**: Production Ready
