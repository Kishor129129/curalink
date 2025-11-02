# 🗄️ Database Setup Guide - CuraLink

## ✅ Database Created Successfully!

Your PostgreSQL database is ready:
- **Database Name**: `curalink`
- **Port**: `5432`
- **Password**: `abcd`
- **PostgreSQL Version**: 18

---

## 📝 Step 1: Create `.env` File

Create a file named `.env` in the `backend` folder with this content:

```env
DATABASE_URL=postgresql://postgres:abcd@localhost:5432/curalink
SECRET_KEY=your-secret-key-change-in-production
```

**Note**: Replace `postgres` with your PostgreSQL username if it's different.

---

## 🔧 Step 2: Install Python Dependencies

Open PowerShell in the `backend` folder and run:

```powershell
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

---

## 🗃️ Step 3: Create Database Tables

After activating your virtual environment, run:

```powershell
python init_db.py
```

This will create all the necessary tables:
- `users` (patients and researchers)
- `clinical_trials`
- `experts`
- `publications`
- `forum_posts`
- `forum_replies`
- `favorites`

---

## ✅ Step 4: Verify Tables Created

You can verify the tables were created by:
1. Opening pgAdmin or your PostgreSQL client
2. Expanding `curalink` database
3. Expanding `Schemas` → `public` → `Tables`
4. You should see all the tables listed

---

## 🚀 Step 5: Start the Backend Server

```powershell
# Make sure venv is activated
venv\Scripts\activate

# Start the server
uvicorn main:app --reload
```

The API will be available at: **http://localhost:8000**

Test it by visiting: **http://localhost:8000/docs** (FastAPI auto-generated docs)

---

## 🧪 Step 6: Test Database Connection

Run this test script to verify the connection:

```powershell
python -c "from app.database import engine; print('✅ Database connection successful!' if engine.connect() else '❌ Connection failed')"
```

---

## 📋 Quick Checklist

- [ ] `.env` file created in `backend` folder
- [ ] Python virtual environment created and activated
- [ ] Dependencies installed (`pip install -r requirements.txt`)
- [ ] Database tables created (`python init_db.py`)
- [ ] Backend server starts without errors
- [ ] Can access http://localhost:8000/docs

---

## 🔍 Troubleshooting

### Connection Error?
- Check PostgreSQL is running: `pg_ctl status` or check Windows Services
- Verify password in `.env` matches your database password
- Check username (default is `postgres`)
- Verify port 5432 is correct

### Tables Not Created?
- Make sure you're in the `backend` directory
- Activate virtual environment first
- Check for error messages in the console
- Verify database `curalink` exists

### Import Errors?
- Make sure you're in the `backend` directory
- Virtual environment is activated
- All dependencies are installed

---

## 🎯 Next Steps

Once the database is set up:
1. Frontend can connect to backend API
2. Data will persist in PostgreSQL instead of localStorage
3. You can test full stack functionality

---

## 📝 Connection String Format

```
postgresql://[username]:[password]@[host]:[port]/[database]
```

Your connection string:
```
postgresql://postgres:abcd@localhost:5432/curalink
```

