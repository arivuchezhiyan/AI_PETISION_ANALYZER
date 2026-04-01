# How to Run This Application

## Prerequisites Check

Before starting, ensure you have:
- Docker & Docker Compose (for containerized setup)
  OR
- MySQL 8.0, Python 3.11+, Node 20+ (for local setup)

---

## Method 1: Docker (Recommended - Easiest)

### Step 1: Navigate to Project
```bash
cd grievance-system
```

### Step 2: Build & Start (One Command)
```bash
docker-compose up --build
```

This will:
- Build the React app with Vite
- Build the Flask API
- Create MySQL database
- Initialize all services
- Download all dependencies

### Step 3: Wait for Services to Start
Look for messages like:
```
backend_1   | INFO: Application startup complete
frontend_1  | Port 5173 is in use
mysql_1     | [entrypoint] MySQL Server initialized
```

### Step 4: Open in Browser
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **PhpMyAdmin**: http://localhost:8080 (optional)

### Step 5: Test with Default Account
```
Email: admin@grievance.com
Password: Admin@123
```

### To Stop Services
```bash
docker-compose down
```

### To View Logs
```bash
# All logs
docker-compose logs -f

# Backend only
docker-compose logs -f backend

# Frontend only
docker-compose logs -f frontend

# Database only
docker-compose logs -f mysql
```

---

## Method 2: Local Development Setup

### Setup Backend

#### Step 1: Navigate & Create Virtual Environment
```bash
cd backend
python -m venv venv
```

#### Step 2: Activate Virtual Environment
```bash
# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

#### Step 3: Install Python Dependencies
```bash
pip install -r requirements.txt
```

#### Step 4: Download NLTK Data
```bash
python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords')"
```

#### Step 5: Setup Database
```bash
# Create database
mysql -u root -p < ../database/schema.sql
```

When prompted, enter your MySQL root password.

#### Step 6: Create .env File
```bash
cp .env.example .env
```

Edit `.env` with your settings:
```
FLASK_ENV=development
DEBUG=True
SECRET_KEY=your-secret-key
JWT_SECRET_KEY=your-jwt-secret
DATABASE_URI=mysql+pymysql://root:your_password@localhost:3306/grievance_system
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-specific-password
```

#### Step 7: Train AI Models
```bash
python training_script.py
```

Expected output:
```
Training classifier...
Training completed!
Models saved to ai/models/
```

#### Step 8: Start Flask Server
```bash
python app.py
```

Expected output:
```
* Running on http://127.0.0.1:5000
* Press CTRL+C to quit
```

### Setup Frontend (New Terminal)

#### Step 1: Navigate & Install Dependencies
```bash
cd frontend
npm install
```

This installs:
- React, Vite, React Router
- Tailwind CSS
- Axios, Recharts
- Jest and testing libraries

#### Step 2: Create .env File
```bash
cp .env.example .env
```

File should contain:
```
VITE_API_BASE_URL=http://localhost:5000/api
```

#### Step 3: Start Development Server
```bash
npm run dev
```

Expected output:
```
  VITE v5.0.8  ready in 234 ms

  ➜  Local:   http://127.0.0.1:5173/
  ➜  press h to show help
```

#### Step 4: Open in Browser
Visit http://localhost:5173

---

## Verify Everything Works

### 1. Check Services Are Running

**Backend Check:**
```bash
curl http://localhost:5000/api/auth/me
# Should return 401 (unauthorized, which is expected)
```

**Frontend Check:**
Open http://localhost:5173 in browser
Should see landing page with logo

**Database Check:**
```bash
mysql -u root -p grievance_system
mysql> SELECT COUNT(*) FROM users;
# Should show 1 (the admin user)
```

### 2. Test User Registration
1. Click "Register" on landing page
2. Fill form:
   - Name: Test User
   - Email: test@example.com
   - Phone: 1234567890
   - Password: TestPass123
3. Click "Sign Up"
4. Should redirect to citizen dashboard

### 3. Test Petition Submission
1. Click "Submit Petition" in sidebar
2. Fill the form:
   - Title: "Test Water Issue"
   - Description: "There has been no water supply in our area for the past 5 days..."
   - Category: Water
3. Click "Next" through 3 steps
4. Click "Submit Petition"
5. Should see success message with Petition ID (PET-YYYY-XXXXX)

### 4. Test Admin Dashboard
1. Logout (top-right menu)
2. Login as admin:
   - Email: admin@grievance.com
   - Password: Admin@123
3. Should see Admin Dashboard with charts
4. Should see the petition you just created in the table

### 5. Test Tracking
1. Copy the Petition ID from the success page
2. Logout
3. Register again or login as original user
4. Go to "Track Petition" in sidebar
5. Paste Petition ID
6. Should see full petition details and timeline

---

## Run Tests

### Backend Tests
```bash
cd backend

# Run all tests
pytest

# Run with coverage report
pytest --cov

# Run specific test file
pytest tests/test_auth.py -v

# Expected: 58+ tests passing
```

### Frontend Tests
```bash
cd frontend

# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode (reruns on file changes)
npm run test:watch

# Expected: 26+ tests passing
```

---

## Troubleshooting

### Docker Won't Start
```bash
# Check if ports are in use
lsof -i :5000
lsof -i :5173
lsof -i :3306

# Kill the process if needed
kill -9 <PID>

# Or change ports in docker-compose.yml
```

### Database Connection Error
```bash
# Make sure MySQL is running
mysql -u root -p

# Check connection string in .env
cat backend/.env | grep DATABASE_URI

# Standard format:
# mysql+pymysql://root:password@localhost:3306/grievance_system
```

### API Calls Return 401
- Token expired (expires after 24 hours)
- Re-login to get new token
- Check Authorization header in network tab

### Email Not Sending
1. Check MAIL_USERNAME and MAIL_PASSWORD in .env
2. For Gmail: Enable 2FA and use app-specific password
3. Verify .env has correct values

### Port Already in Use
```bash
# Find and kill process
lsof -i :5000    # Flask
lsof -i :5173    # Vite
kill -9 <PID>
```

### Module Not Found (Python)
```bash
# Activate virtual environment
source venv/bin/activate

# Or Windows
venv\Scripts\activate

# Reinstall
pip install -r requirements.txt --force-reinstall
```

### npm install Fails
```bash
# Clear cache
npm cache clean --force

# Delete and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## Development Commands Cheat Sheet

### Backend
```bash
# Activate venv
source venv/bin/activate    # Mac/Linux
venv\Scripts\activate       # Windows

# Run server
python app.py

# Run tests
pytest
pytest --cov
pytest tests/test_auth.py

# Train AI models
python training_script.py

# Database operations
mysql -u root -p grievance_system
```

### Frontend
```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build production
npm run build

# Run tests
npm test
npm run test:coverage
npm run test:watch
```

### Docker
```bash
# Start
docker-compose up --build

# Start in background
docker-compose up -d

# Stop
docker-compose down

# View logs
docker-compose logs -f backend
```

---

## What to Expect

### After First Run

**Frontend will show:**
- Landing page with navigation
- Responsive design
- Working links

**Backend will show:**
- Flask server running on port 5000
- CORS enabled
- Database connected
- Email service ready

**Database will have:**
- 6 pre-configured departments
- 1 admin user (admin@grievance.com)
- Empty petitions/updates tables

### User Workflow

1. **Citizen**: Register → Submit Petition → Track → See AI Analysis
2. **Admin**: Login → View all petitions → Assign to department → View stats
3. **Officer**: See assigned petitions → Update status → Citizen gets email
4. **Citizen**: Receives email notification → Can track petition

---

## Performance Notes

- **First load**: May take 30-60 seconds as services start
- **Database**: Already indexed for fast queries
- **Frontend**: Vite hot-reload enables instant development updates
- **Backend**: Flask watches files for changes (no restart needed)

---

## Next Steps

1. ✅ Run the application (this guide)
2. ✅ Test all user workflows
3. ✅ Run full test suite
4. ✅ review code in src/ and backend/
5. ✅ Customize email templates if needed
6. ✅ Train AI models with your real data
7. ✅ Deploy to production

---

## Need More Help?

- **Quick Guide**: See [QUICK_START.md](QUICK_START.md)
- **Detailed Setup**: See [SETUP.md](SETUP.md)
- **API Reference**: See [SETUP.md - API Reference](SETUP.md#api-reference)
- **Project Status**: See [PROJECT_COMPLETION.md](PROJECT_COMPLETION.md)
- **File Structure**: See [FILE_MANIFEST.md](FILE_MANIFEST.md)

---

**Everything is ready to run. Just follow the steps above! 🚀**
