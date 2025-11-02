"""
Test database connection
Run this to verify your database connection is working
"""
from app.database import engine, Base
from app import models

def test_connection():
    try:
        # Test connection
        with engine.connect() as conn:
            print("[SUCCESS] Database connection successful!")
            print(f"[INFO] Connected to: {engine.url}")
        
        # Test table creation (this won't create if they already exist)
        print("\n[INFO] Checking tables...")
        Base.metadata.create_all(bind=engine)
        print("[SUCCESS] All tables verified/created successfully!")
        
        # List tables
        from sqlalchemy import inspect
        inspector = inspect(engine)
        tables = inspector.get_table_names()
        print(f"\n[INFO] Found {len(tables)} tables:")
        for table in tables:
            print(f"   - {table}")
        
        return True
    except Exception as e:
        print(f"[ERROR] Database connection failed: {e}")
        print("\n[TIPS] Troubleshooting:")
        print("   1. Check PostgreSQL is running")
        print("   2. Verify .env file exists with correct DATABASE_URL")
        print("   3. Check username/password are correct")
        print("   4. Verify database 'curalink' exists")
        return False

if __name__ == "__main__":
    test_connection()

