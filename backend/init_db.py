"""
Initialize database tables
Run this script to create all tables in the database
"""
from app.database import engine, Base
from app import models

def init_db():
    """Create all database tables"""
    Base.metadata.create_all(bind=engine)
    print("Database tables created successfully!")

if __name__ == "__main__":
    init_db()

