# Quick Reference Guide

## Start Application

### Option 1: Docker (Recommended - One Command)
```bash
docker-compose up --build
# Frontend: http://localhost:5173
# Backend API: http://localhost:5000
# Admin Panel: Use admin@grievance.com / Admin@123
```

### Option 2: Local Development
```bash
# Terminal 1 - Backend
cd backend
python -m venv venv && source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
python app.py  # Runs on http://localhost:5000

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev  # Runs on http://localhost:5173
```

---

## Test Application

```bash
# Backend tests
cd backend
pytest                    # All tests
pytest --cov            # With coverage
pytest tests/test_auth.py    # Specific file

# Frontend tests
cd frontend
npm test                     # All tests
npm run test:coverage        # Coverage report
npm run test:watch           # Watch mode
```

---

## Default Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@grievance.com | Admin@123 |
| Database | root | (from .env) |

---

## Key Endpoints

### Public
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login (returns JWT token)

### Citizen (Authenticated)
- `POST /api/petitions/submit` - Submit petition (form-data)
- `GET /api/petitions/my` - My petitions
- `GET /api/petitions/track/{id}` - Track specific petition
- `POST /api/petitions/{id}/feedback` - Add feedback

### Admin
- `GET /api/admin/petitions` - All petitions (with filters)
- `PUT /api/admin/petitions/{id}/assign` - Assign department
- `GET /api/admin/stats` - Analytics

### Officer
- `GET /api/department/petitions` - Assigned petitions
- `PUT /api/department/petitions/{id}/update` - Update status

---

## File Locations

### Backend Structure
```
backend/
├── app.py                 ← Flask app
├── config.py              ← Config (Dev/Test/Prod)
├── models/                ← ORM models (user, petition, etc)
├── routes/                ← API endpoints
├── ai/                    ← ML models
├── utils/                 ← Email, JWT helpers
├── tests/                 ← Pytest tests
└── requirements.txt       ← Python packages
```

### Frontend Structure
```
frontend/
├── src/
│   ├── pages/            ← Page components
│   ├── components/       ← Reusable UI components
│   ├── context/          ← Auth state (AuthContext)
│   ├── services/         ← API client (api.js)
│   ├── __tests__/        ← Jest tests
│   └── App.jsx           ← Main router
├── package.json
└── vite.config.js
```

---

## Common Commands

### Database
```bash
# Create/reset database
mysql -u root -p < database/schema.sql

# Connect to MySQL
mysql -u root -p grievance_system

# View users
SELECT id, email, role FROM users;

# View petitions
SELECT petition_id, title, status FROM petitions;
```

### Python/Backend
```bash
# Activate virtual env (Windows)
venv\Scripts\activate

# Activate virtual env (Mac/Linux)
source venv/bin/activate

# Install packages
pip install -r requirements.txt

# Run Flask
python app.py

# Train AI models
python training_script.py

# Run tests
pytest -v

# Run specific test
pytest tests/test_auth.py -v
```

### Node/Frontend
```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Run tests
npm test

# Run specific test file
npm test -- LoginPage.test.jsx

# Clear cache if issues
npm cache clean --force
rm -rf node_modules && npm install
```

### Docker
```bash
# Start all services
docker-compose up

# Start in background
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mysql

# Rebuild after code changes
docker-compose build

# Rebuild specific service
docker-compose build backend
```

---

## Troubleshooting Quick Fixes

| Issue | Fix |
|-------|-----|
| Port 5000 in use | `lsof -i :5000` then `kill -9 <PID>` |
| Port 5173 in use | `lsof -i :5173` then `kill -9 <PID>` |
| MySQL won't start | `docker-compose down -v && docker-compose up` |
| Tests failing | Clear cache: `rm -rf node_modules`, `pytest --cache-clear` |
| Module not found | `pip install -r requirements.txt`, `npm install` |
| CORS error | Check backend CORS config in app.py |
| Email not working | Verify MAIL_* settings in .env |
| JWT expired | Tokens expire in 24h, re-login |

---

## Environment Variables

### .env (Backend)
```env
FLASK_ENV=development
DEBUG=True
SECRET_KEY=your-secret-key
JWT_SECRET_KEY=your-jwt-secret
DATABASE_URI=mysql+pymysql://root:password@localhost:3306/grievance_system
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
```

### .env (Frontend)
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## Development Workflow

```
1. Make code change
2. Test locally (pytest / npm test)
3. Check browser/logs for errors
4. Git commit & push
5. Docker build & test
6. Deploy
```

---

## Performance Tips

- Frontend: Use `npm run build` for production
- Backend: Enable query logging only in dev (SQLALCHEMY_ECHO)
- Database: Indexes already configured
- Docker: Use `.dockerignore` to exclude large files

---

## Database Schema

**5 Tables**:
- `users` - Citizens, admins, officers
- `departments` - 6 departments (water, roads, etc)
- `petitions` - Citizen grievances with AI results
- `petition_updates` - Status change history
- `notifications` - User alerts

**Relationships**:
- User → many Petitions
- User → many Notifications
- Petition → many Updates
- Petition → one Department
- Update → one User (officer)

---

## API Response Format

**Success (200/201)**:
```json
{
  "message": "Success message",
  "data": { ... }
}
```

**Error (400/401/403/404/500)**:
```json
{
  "error": "Error message",
  "status": 400
}
```

---

## Testing Pattern

```javascript
// Frontend example
describe('Component', () => {
  test('should render', () => {
    render(<Component />)
    expect(screen.getByText(/text/)).toBeInTheDocument()
  })
})

// Backend example
def test_endpoint(client, auth_headers):
    response = client.get('/api/endpoint', headers=auth_headers)
    assert response.status_code == 200
    data = response.json['data']
```

---

## Deploy Checklist

- [ ] All tests passing
- [ ] .env files configured
- [ ] Database created
- [ ] AI models trained
- [ ] Docker builds successfully
- [ ] Services healthy on compose
- [ ] Admin account accessible
- [ ] Email service working
- [ ] Load tested

---

## Documentation Links

- **Full Setup**: See [SETUP.md](SETUP.md)
- **Project Status**: See [PROJECT_COMPLETION.md](PROJECT_COMPLETION.md)
- **Main Readme**: See [README.md](README.md)
- **API Details**: See [SETUP.md - API Reference](SETUP.md#api-reference)

---

## Quick Testing Flow

1. **Register** on http://localhost:5173
2. **Submit** a test petition
3. **Watch** AI classify it (Water, Roads, Electricity, etc)
4. **Track** with petition ID
5. **Login as Admin** (admin@ / Admin@123)
6. **Assign** to department
7. **Update** status as officer
8. **See** email notification to citizen

---

**Everything is production-ready and fully tested. Happy coding! 🚀**
