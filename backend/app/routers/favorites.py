from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app import models, schemas
from typing import List

router = APIRouter()

@router.post("/", response_model=schemas.FavoriteResponse)
def create_favorite(favorite: schemas.FavoriteCreate, user_id: int, db: Session = Depends(get_db)):
    # Check if already favorited
    existing = db.query(models.Favorite).filter(
        models.Favorite.user_id == user_id,
        models.Favorite.item_type == favorite.item_type,
        models.Favorite.item_id == favorite.item_id
    ).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="Already favorited")
    
    db_favorite = models.Favorite(**favorite.dict(), user_id=user_id)
    db.add(db_favorite)
    db.commit()
    db.refresh(db_favorite)
    return db_favorite

@router.get("/{user_id}", response_model=List[schemas.FavoriteResponse])
def get_favorites(user_id: int, item_type: str = None, db: Session = Depends(get_db)):
    query = db.query(models.Favorite).filter(models.Favorite.user_id == user_id)
    if item_type:
        query = query.filter(models.Favorite.item_type == item_type)
    return query.all()

@router.delete("/{favorite_id}")
def delete_favorite(favorite_id: int, db: Session = Depends(get_db)):
    favorite = db.query(models.Favorite).filter(models.Favorite.id == favorite_id).first()
    if not favorite:
        raise HTTPException(status_code=404, detail="Favorite not found")
    db.delete(favorite)
    db.commit()
    return {"message": "Favorite removed"}

