# 🎥 Quick Demo Script (Silent Recording)

## Terminal Commands to Show

### Terminal 1 - Backend
```powershell
cd C:\Users\admin\curai\backend
.\venv\Scripts\Activate.ps1
python test_connection.py
uvicorn main:app --reload
```

### Terminal 2 - Frontend  
```powershell
cd C:\Users\admin\curai
npm run dev
```

---

## Browser Actions (In Order)

### 1. Landing Page (15s)
- Show landing page
- Hover over cards
- Click "I am a Patient or Caregiver"

### 2. Patient Onboarding (30s)
- Type: "I have Brain Cancer" → Add
- Type: "Lung Cancer" → Add  
- Continue → Enter location → Complete Setup

### 3. Patient Dashboard - Trials (45s)
- Click "Clinical Trials" tab
- Search: "immunotherapy"
- Filter: Phase 2
- Filter: Recruiting
- Click star (favorite)
- Click "View Details"
- Click "Contact Trial Administrator"

### 4. Patient Dashboard - Experts (30s)
- Click "Health Experts" tab
- Search: "oncology"
- Click "Follow"
- Click "Request Meeting"
- Click star (favorite)

### 5. Patient Dashboard - Publications (20s)
- Click "Publications" tab
- Search: "glioblastoma"
- Click "Save to Favorites"
- Click "Read Full Paper"

### 6. Patient Dashboard - Forums (30s)
- Click "Forums" tab
- Click "Ask a Question"
- Fill form → Post
- Show post appears

### 7. Patient Dashboard - Favorites (15s)
- Click "Favorites" tab
- Show saved items

### 8. Researcher Flow (2m)
- Go to landing page
- Click "I am a Researcher"
- Onboarding: Select specialties → Add interests → Complete
- Dashboard → "My Trials" → "Add New Trial"
- Fill form → Add Trial
- "Edit Trial" → Update participants
- "Collaborators" → Search → Connect
- "Forums" → Reply to patient question

### 9. Technical (30s)
- Show http://localhost:8000/docs
- Show database tables in pgAdmin

### 10. Closing (10s)
- Return to landing page
- Show animations
- Fade out

**Total: ~5 minutes**

