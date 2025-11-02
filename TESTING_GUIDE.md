# CuraLink MVP - Testing Guide

## Prerequisites Checklist

Before testing, ensure you have:
- ✅ Node.js 18+ installed (`node --version`)
- ✅ Python 3.9+ installed (`python --version`)
- ✅ PostgreSQL 12+ installed and running
- ✅ npm/yarn installed
- ✅ Git (optional, for cloning)

---

## Step 1: Database Setup

### 1.1 Start PostgreSQL Service
```powershell
# Check if PostgreSQL is running
# Windows: Check Services or use pgAdmin

# Or start manually:
net start postgresql-x64-XX  # Replace XX with your version
```

### 1.2 Create Database
```powershell
# Option 1: Using psql
psql -U postgres
CREATE DATABASE curalink;
\q

# Option 2: Using pgAdmin
# Right-click Databases → Create → Database → Name: curalink
```

### 1.3 Create Environment File
Create `backend/.env` file:
```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/curalink
SECRET_KEY=your-secret-key-change-in-production-12345
```

**Note:** Replace `YOUR_PASSWORD` with your PostgreSQL password.

---

## Step 2: Backend Setup

### 2.1 Navigate to Backend Directory
```powershell
cd backend
```

### 2.2 Create Virtual Environment
```powershell
python -m venv venv
```

### 2.3 Activate Virtual Environment
```powershell
# Windows PowerShell
venv\Scripts\Activate.ps1

# If you get execution policy error, run:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Or use Command Prompt:
venv\Scripts\activate.bat
```

### 2.4 Install Dependencies
```powershell
pip install -r requirements.txt
```

### 2.5 Initialize Database Tables
```powershell
python init_db.py
```

You should see: `Database tables created successfully!`

### 2.6 Start Backend Server
```powershell
uvicorn main:app --reload
```

**Expected Output:**
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete.
```

**✅ Backend is running!** Test it: http://localhost:8000/docs (FastAPI docs)

---

## Step 3: Frontend Setup

### 3.1 Open New Terminal Window
Keep the backend running in the first terminal, open a new one.

### 3.2 Navigate to Project Root
```powershell
cd C:\Users\admin\curai
```

### 3.3 Install Dependencies
```powershell
npm install
```

This may take 2-5 minutes.

### 3.4 Start Frontend Server
```powershell
npm run dev
```

**Expected Output:**
```
- ready started server on 0.0.0.0:3000
- Local: http://localhost:3000
```

**✅ Frontend is running!** Open: http://localhost:3000

---

## Step 4: Testing the Application

### Test 1: Landing Page ✅
1. Open http://localhost:3000
2. **Expected:** Clean landing page with two cards:
   - "I am a Patient or Caregiver"
   - "I am a Researcher"
3. **Test:** Click on each card

---

### Test 2: Patient Onboarding ✅

1. Click "I am a Patient or Caregiver"
2. **Step 1 - Conditions:**
   - Enter: "I have Brain Cancer"
   - Click "Add"
   - Add another: "Lung Cancer"
   - Click "Continue"
3. **Step 2 - Location:**
   - Enter City: "New York"
   - Enter Country: "USA"
   - Click "Complete Setup"
4. **Expected:** Redirected to Patient Dashboard

---

### Test 3: Patient Dashboard ✅

**Dashboard Tab:**
- Should show recommended clinical trials
- Should show recommended health experts
- Should show latest publications

**Health Experts Tab:**
- Click "Health Experts" tab
- Search bar should be visible
- Expert cards with Follow/Request Meeting buttons

**Clinical Trials Tab:**
- Click "Clinical Trials" tab
- Search bar and filters (Phase, Status)
- Trial cards with "View Details" and "Contact Trial Administrator"

**Publications Tab:**
- Click "Publications" tab
- Publication cards with summaries
- "Read Full Paper" buttons

**Forums Tab:**
- Click "Forums" tab
- Forum categories displayed
- "Ask a Question" button

**Favorites Tab:**
- Click "Favorites" tab
- Empty state or saved items
- Sections for Trials, Experts, Publications

---

### Test 4: Researcher Onboarding ✅

1. Go back to landing page (http://localhost:3000)
2. Click "I am a Researcher"
3. **Step 1 - Expertise:**
   - Click specialties: "Oncology", "Neurology"
   - Add research interest: "Immunotherapy"
   - Click "Continue"
4. **Step 2 - Additional Info:**
   - Optionally add ORCID ID
   - Toggle "Available for patient meetings"
   - Click "Complete Setup"
5. **Expected:** Redirected to Researcher Dashboard

---

### Test 5: Researcher Dashboard ✅

**Dashboard Tab:**
- My Clinical Trials section
- Potential Collaborators section
- Forum Activity section

**Collaborators Tab:**
- Search bar for collaborators
- Collaborator cards with Connect/View Profile buttons

**My Trials Tab:**
- "Add New Trial" button
- Trial management cards
- Progress bars for recruitment

**Forums Tab:**
- "Create Community" button
- "Ask Question" button
- Patient questions awaiting response

**Favorites Tab:**
- Saved Collaborators
- Saved Publications

---

### Test 6: Backend API Testing ✅

#### Using Browser:
1. Open http://localhost:8000/docs
2. This is FastAPI's interactive API documentation
3. Test endpoints:
   - `GET /` - Should return API info
   - `GET /health` - Should return `{"status": "healthy"}`
   - `POST /api/users/patient` - Create patient
   - `GET /api/trials/` - List trials

#### Using Postman/Thunder Client:
```json
POST http://localhost:8000/api/users/patient
Content-Type: application/json

{
  "conditions": ["Brain Cancer"],
  "location": {"city": "New York", "country": "USA"},
  "userType": "patient"
}
```

---

## Step 5: Testing External APIs

### Test ClinicalTrials.gov Integration:
```powershell
# In browser or Postman
GET http://localhost:8000/api/trials/external/search?search=brain%20cancer
```

### Test PubMed Integration:
```powershell
GET http://localhost:8000/api/publications/external/search?search=brain%20cancer
```

**Note:** These may require internet connection and may have rate limits.

---

## Common Issues & Solutions

### Issue 1: Backend won't start
**Error:** `ModuleNotFoundError: No module named 'fastapi'`
**Solution:**
```powershell
cd backend
venv\Scripts\activate
pip install -r requirements.txt
```

### Issue 2: Database connection error
**Error:** `could not connect to server`
**Solution:**
- Check PostgreSQL is running
- Verify DATABASE_URL in `backend/.env`
- Check password is correct

### Issue 3: Frontend won't start
**Error:** `Port 3000 is already in use`
**Solution:**
```powershell
# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or change port in package.json
```

### Issue 4: CORS errors
**Error:** `CORS policy: No 'Access-Control-Allow-Origin'`
**Solution:**
- Check backend is running on port 8000
- Verify CORS settings in `backend/main.py`
- Clear browser cache

### Issue 5: localStorage not working
**Note:** This is expected in MVP. Data persists in browser until cleared.
- Check browser console for errors
- Ensure JavaScript is enabled

---

## Quick Test Checklist

- [ ] Backend starts on port 8000
- [ ] Frontend starts on port 3000
- [ ] Landing page loads
- [ ] Patient onboarding works
- [ ] Patient dashboard loads
- [ ] Researcher onboarding works
- [ ] Researcher dashboard loads
- [ ] API docs accessible at /docs
- [ ] Database tables created
- [ ] Can create patient via API
- [ ] Can create researcher via API

---

## Next Steps After Testing

1. **Connect Frontend to Backend:**
   - Update API calls to use real endpoints
   - Replace mock data with API responses

2. **Add Authentication:**
   - Implement JWT tokens
   - Replace localStorage with secure sessions

3. **Integrate AI Summaries:**
   - Add OpenAI/Claude API integration
   - Generate summaries for trials/publications

4. **Enhance Features:**
   - Add email functionality
   - Implement meeting requests
   - Add real-time notifications

---

## Testing Video Demo Flow

For your demo video, follow this flow:

1. **Landing Page** (10 sec)
   - Show clean UI
   - Explain the two user types

2. **Patient Flow** (1 min)
   - Onboarding with conditions
   - Dashboard overview
   - Search trials
   - View experts

3. **Researcher Flow** (1 min)
   - Onboarding with specialties
   - Dashboard overview
   - Manage trials
   - View collaborators

4. **Key Features** (30 sec)
   - Forums
   - Favorites
   - Search functionality

**Total: ~3 minutes** (perfect for submission!)

---

## Support

If you encounter issues:
1. Check console logs (F12 in browser)
2. Check backend terminal for errors
3. Verify all services are running
4. Check database connection
5. Review `SETUP.md` for detailed setup

Good luck with your testing! 🚀


