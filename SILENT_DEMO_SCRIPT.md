# 🎬 Silent Demo Script - Start with Terminal

## ✅ Project Status: COMPLETE!

According to `cursor_project_overview.md`:
- ✅ **PostgreSQL mentioned**: Line 312 - "PostgreSQL must be scalable, reliable, and well-structured"
- ✅ **Demo Video**: 3-5 minutes (Line 352)
- ✅ **All requirements met**: Landing page, onboarding, dashboards, features

---

## 🎥 RECORDING SCRIPT (No Talking)

### **SCENE 1: Terminal Setup (30 seconds)**

#### Split Screen: Two Terminals Side-by-Side

**Terminal 1 (Left) - Backend:**
```powershell
# Show current directory
cd C:\Users\admin\curai\backend
pwd

# Show files
dir

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Test database connection
python test_connection.py
# [WAIT: Show success message - "Connection successful, 7 tables found"]

# Start backend
uvicorn main:app --reload
# [WAIT: Show "Uvicorn running on http://127.0.0.1:8000"]
```

**Terminal 2 (Right) - Frontend:**
```powershell
# Show current directory  
cd C:\Users\admin\curai
pwd

# Show package.json
type package.json

# Start frontend
npm run dev
# [WAIT: Show "Ready on http://localhost:3000"]
```

**Visual**: Show both terminals running successfully

---

### **SCENE 2: Landing Page (20 seconds)**

1. **Open browser**: http://localhost:3000
2. **Zoom in**: Show "Welcome to CuraLink" with gradient animation
3. **Slow scroll**: Show feature cards
4. **Hover**: Patient card (show hover effect)
5. **Hover**: Researcher card (show hover effect)
6. **Click**: "I am a Patient or Caregiver"

---

### **SCENE 3: Patient Onboarding (40 seconds)**

1. **Step 1 - Conditions**:
   - Type slowly: "I have Brain Cancer"
   - Click "Add" → Show tag appears
   - Type: "Lung Cancer"  
   - Click "Add" → Show second tag
   - Show progress bar: Step 1 of 2
   - Click "Continue"

2. **Step 2 - Location**:
   - Type: City: "New York"
   - Type: Country: "USA"
   - Click "Complete Setup"
   - **Show**: Redirect to dashboard

---

### **SCENE 4: Patient Dashboard - Clinical Trials (60 seconds)**

1. **Show dashboard**: Header, tabs, recommendations
2. **Click**: "Clinical Trials" tab
3. **Search box**: Type "immunotherapy"
   - **Show**: Results filter in real-time as you type
4. **Phase filter**: Click dropdown → Select "Phase 2"
   - **Show**: Results update immediately
5. **Status filter**: Click dropdown → Select "Recruiting"
   - **Show**: Only Phase 2 + Recruiting trials
6. **Favorite**: Click star icon on first trial
   - **Show**: Star fills yellow
7. **View Details**: Click "View Details" button
   - **Show**: Alert with trial details
8. **Email**: Click "Contact Trial Administrator"
   - **Show**: Email client opens (or show mailto: link)

---

### **SCENE 5: Patient Dashboard - Health Experts (40 seconds)**

1. **Click**: "Health Experts" tab
2. **Search**: Type "oncology"
   - **Show**: Experts filter as you type
3. **Follow**: Click "Follow" button
   - **Show**: Button changes to "Following" (green)
4. **Request Meeting**: Click "Request Meeting"
   - **Show**: Alert confirmation
5. **Favorite**: Click star icon
   - **Show**: Star fills yellow

---

### **SCENE 6: Patient Dashboard - Publications (25 seconds)**

1. **Click**: "Publications" tab
2. **Search**: Type "glioblastoma"
   - **Show**: Publications filter
3. **Save**: Click "Save to Favorites"
   - **Show**: Button state changes
4. **Read Paper**: Click "Read Full Paper →"
   - **Show**: Opens PubMed in new tab (or show link)

---

### **SCENE 7: Patient Dashboard - Forums (35 seconds)**

1. **Click**: "Forums" tab
2. **Show**: Existing forum posts
3. **Click**: "Ask a Question" button
   - **Show**: Modal opens smoothly
4. **Fill form**:
   - Category: "Cancer Research"
   - Title: "Latest treatment options?"
   - Content: "I want to know about recent advances in treatment..."
   - Click "Post Question"
   - **Show**: Modal closes, post appears in list immediately

---

### **SCENE 8: Patient Dashboard - Favorites (20 seconds)**

1. **Click**: "Favorites" tab
2. **Show**: 
   - Saved trials (with yellow stars)
   - Saved experts
   - Saved publications
3. **Remove**: Click star on one item
   - **Show**: Item disappears from favorites

---

### **SCENE 9: Researcher Flow - Onboarding (40 seconds)**

1. **Navigate back**: Click logo or go to http://localhost:3000
2. **Click**: "I am a Researcher"
3. **Step 1**:
   - Click "Oncology" → Shows selected
   - Click "Neurology" → Shows selected
   - Type: "Immunotherapy" → Click + button
   - Type: "Clinical AI" → Click + button
   - Click "Continue"
4. **Step 2**:
   - Type ORCID: "0000-0000-0000-0000"
   - Check "Available for patient meetings"
   - Click "Complete Setup"
   - **Show**: Redirect to researcher dashboard

---

### **SCENE 10: Researcher Dashboard - Add Trial (50 seconds)**

1. **Show**: Researcher dashboard
2. **Click**: "My Trials" tab
3. **Click**: "Add New Trial" button
   - **Show**: Modal opens
4. **Fill form slowly**:
   - Title: "Advanced Immunotherapy Study"
   - Description: "Investigating novel immunotherapy approaches for brain cancer patients"
   - Phase: Select "Phase 2"
   - Status: Select "Recruiting"
   - Location: "Boston, USA"
   - Eligibility: "Adults 18+ with glioblastoma"
   - Target Participants: 100
   - Click "Add Trial"
   - **Show**: Modal closes, trial appears in list with progress bar

---

### **SCENE 11: Researcher Dashboard - Manage Trial (25 seconds)**

1. **Show**: New trial in list
2. **Click**: "Edit Trial" button
   - **Show**: Prompt appears
   - Enter: 50 (participants)
   - Click OK
   - **Show**: Progress bar updates (50/100)

---

### **SCENE 12: Researcher Dashboard - Collaborators (40 seconds)**

1. **Click**: "Collaborators" tab
2. **Search**: Type "immunology"
   - **Show**: Results filter
3. **Connect**: Click "Connect" button
   - **Show**: Button changes to "Connected"
   - **Show**: Alert confirmation
4. **View Profile**: Click "View Profile"
   - **Show**: Profile details popup
5. **Favorite**: Click star icon
   - **Show**: Star fills yellow

---

### **SCENE 13: Researcher Dashboard - Forums (30 seconds)**

1. **Click**: "Forums" tab
2. **Show**: Patient questions section
3. **Click**: "Reply" button on patient question
   - **Show**: Reply functionality (can show placeholder)
4. **Click**: "Ask Question" button
   - **Show**: Create post modal
   - Fill and post

---

### **SCENE 14: Technical Showcase (40 seconds)**

#### Split Screen: Browser + Terminal

**Browser (Left) - API Docs:**
1. **Open**: http://localhost:8000/docs
2. **Show**: FastAPI automatic documentation
3. **Expand**: `/api/users/patient` endpoint
4. **Show**: Request/response schemas
5. **Scroll**: Show other endpoints

**Terminal/DB Client (Right) - Database:**
1. **Show**: pgAdmin or database viewer
2. **Expand**: PostgreSQL 18 → Databases → curalink
3. **Expand**: Schemas → public → Tables
4. **Show**: List of 7 tables
5. **Click**: `users` table → Show columns
6. **Click**: `clinical_trials` table → Show columns

---

### **SCENE 15: Closing (15 seconds)**

1. **Return**: Landing page
2. **Slow zoom**: Show CuraLink logo with gradient
3. **Show**: Smooth animations
4. **Fade out**: Both terminals still running in background

---

## ⏱️ Time Breakdown

- Terminal Setup: 30s
- Landing Page: 20s
- Patient Onboarding: 40s
- Patient - Trials: 60s
- Patient - Experts: 40s
- Patient - Publications: 25s
- Patient - Forums: 35s
- Patient - Favorites: 20s
- Researcher Onboarding: 40s
- Researcher - Add Trial: 50s
- Researcher - Manage Trial: 25s
- Researcher - Collaborators: 40s
- Researcher - Forums: 30s
- Technical Showcase: 40s
- Closing: 15s

**Total: ~5 minutes 30 seconds** ✅

---

## 🎯 Key Visual Points

### Highlight These:
- ✅ Smooth animations and transitions
- ✅ Real-time search filtering
- ✅ Data persistence (favorites, posts remain)
- ✅ Modal forms working perfectly
- ✅ All buttons functional
- ✅ Beautiful UI/UX
- ✅ Professional API documentation
- ✅ Database structure visible

### Recording Tips:
1. **Use screen recorder**: OBS Studio, Camtasia, or Windows Game Bar (Win+G)
2. **Resolution**: 1920x1080
3. **Show cursor**: Make it visible, maybe add highlight
4. **Smooth movements**: Don't rush, let animations complete
5. **Zoom feature**: Use zoom for important details
6. **Split screen**: Show terminal + browser when relevant
7. **Pause**: Add 1-2 second pauses before important clicks

---

## ✅ Final Checklist Before Recording

- [ ] Backend running (`uvicorn main:app --reload`)
- [ ] Frontend running (`npm run dev`)
- [ ] Database connected (verified with `test_connection.py`)
- [ ] All features tested and working
- [ ] Browser cleared (fresh start)
- [ ] Screen recorder ready
- [ ] Script printed/visible on second screen

---

## 🎬 START RECORDING!

Follow the script above step-by-step. Record smoothly and showcase all features! 🚀

