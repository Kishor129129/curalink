# CuraLink Setup Guide

## Quick Start

### 1. Install Dependencies

**Frontend:**
```bash
cd C:\Users\admin\curai
npm install
```

**Backend:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Database Setup

1. Install PostgreSQL if not already installed
2. Create database:
```sql
CREATE DATABASE curalink;
```

3. Update `.env` file in `backend/` directory:
```
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/curalink
```

4. Initialize database tables:
```bash
cd backend
python init_db.py
```

### 3. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
venv\Scripts\activate
uvicorn main:app --reload
```

**Terminal 2 - Frontend:**
```bash
cd C:\Users\admin\curai
npm run dev
```

### 4. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

## Moving to D:\curai

If you want to move the project to `D:\curai`:

1. **Fix Permissions:**
   - Right-click on `D:\curai` folder
   - Properties → Security → Edit
   - Add your user with Full Control

2. **Or Run as Administrator:**
   - Open PowerShell as Administrator
   - Navigate to project directory
   - Copy files from `C:\Users\admin\curai` to `D:\curai`

3. **Update Paths:**
   - Update any hardcoded paths if needed
   - Update Cursor workspace to point to `D:\curai`

## Troubleshooting

### Permission Errors
- Run terminal/IDE as Administrator
- Check folder permissions
- Move project to user directory

### Database Connection Errors
- Verify PostgreSQL is running
- Check DATABASE_URL in `.env`
- Ensure database `curalink` exists

### Port Already in Use
- Change ports in `next.config.js` (frontend)
- Change port in `main.py` (backend)

## Next Steps

1. Test the landing page
2. Complete patient onboarding
3. Complete researcher onboarding
4. Test dashboard features
5. Integrate external APIs (ClinicalTrials.gov, PubMed)
6. Add AI summaries (OpenAI/Claude integration)

