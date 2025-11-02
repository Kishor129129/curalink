from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app import models, schemas
from typing import List

router = APIRouter()

@router.post("/patient", response_model=schemas.UserResponse)
def create_patient(user: schemas.PatientCreate, db: Session = Depends(get_db)):
    db_user = models.User(
        user_type="patient",
        conditions=user.conditions,
        location=user.location
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@router.post("/researcher", response_model=schemas.UserResponse)
def create_researcher(user: schemas.ResearcherCreate, db: Session = Depends(get_db)):
    db_user = models.User(
        user_type="researcher",
        specialties=user.specialties,
        research_interests=user.research_interests,
        orcid=user.orcid,
        research_gate=user.research_gate,
        available_for_meetings=user.available_for_meetings
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@router.get("/{user_id}", response_model=schemas.UserResponse)
def get_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

