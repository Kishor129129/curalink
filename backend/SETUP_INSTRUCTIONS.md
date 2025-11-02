# 🚀 Quick Setup Instructions

## Your Database Info
- **Database**: `curalink`
- **Port**: `5432`
- **Password**: `abcd`
- **Username**: `postgres` (default)

---

## ⚡ Quick Start (3 Steps)

### 1. Create `.env` file in `backend` folder:

```env
DATABASE_URL=postgresql://postgres:abcd@localhost:5432/curalink
SECRET_KEY=your-secret-key-change-in-production
```

### 2. Install dependencies and create tables:

```powershell
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python init_db.py
```

### 3. Start backend server:

```powershell
uvicorn main:app --reload
```

Backend will run on: **http://localhost:8000**

---

## ✅ Test Connection

Run this to verify everything works:

```powershell
python test_connection.py
```

---

## 🎯 That's It!

Your backend is now connected to PostgreSQL! 🎉

