from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app import models, schemas
from typing import List, Optional

router = APIRouter()

@router.get("/", response_model=List[schemas.ExpertResponse])
def get_experts(
    search: Optional[str] = Query(None),
    specialty: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(models.Expert)
    
    if search:
        query = query.filter(
            (models.Expert.name.ilike(f"%{search}%")) |
            (models.Expert.specialty.ilike(f"%{search}%"))
        )
    if specialty:
        query = query.filter(models.Expert.specialty == specialty)
    
    return query.all()

@router.post("/", response_model=schemas.ExpertResponse)
def create_expert(expert: schemas.ExpertBase, db: Session = Depends(get_db)):
    db_expert = models.Expert(**expert.dict())
    db.add(db_expert)
    db.commit()
    db.refresh(db_expert)
    return db_expert

@router.get("/{expert_id}", response_model=schemas.ExpertResponse)
def get_expert(expert_id: int, db: Session = Depends(get_db)):
    expert = db.query(models.Expert).filter(models.Expert.id == expert_id).first()
    if not expert:
        raise HTTPException(status_code=404, detail="Expert not found")
    return expert

