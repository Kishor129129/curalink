from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app import models, schemas
from typing import List

router = APIRouter()

@router.get("/posts", response_model=List[schemas.ForumPostResponse])
def get_posts(category: str = None, db: Session = Depends(get_db)):
    query = db.query(models.ForumPost)
    if category:
        query = query.filter(models.ForumPost.category == category)
    return query.order_by(models.ForumPost.created_at.desc()).all()

@router.post("/posts", response_model=schemas.ForumPostResponse)
def create_post(post: schemas.ForumPostCreate, author_id: int, db: Session = Depends(get_db)):
    db_post = models.ForumPost(**post.dict(), author_id=author_id)
    db.add(db_post)
    db.commit()
    db.refresh(db_post)
    return db_post

@router.get("/posts/{post_id}", response_model=schemas.ForumPostResponse)
def get_post(post_id: int, db: Session = Depends(get_db)):
    post = db.query(models.ForumPost).filter(models.ForumPost.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return post

@router.post("/replies", response_model=schemas.ForumReplyResponse)
def create_reply(reply: schemas.ForumReplyCreate, author_id: int, db: Session = Depends(get_db)):
    # Verify post exists
    post = db.query(models.ForumPost).filter(models.ForumPost.id == reply.post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    # Verify author is a researcher
    author = db.query(models.User).filter(models.User.id == author_id).first()
    if not author or author.user_type != "researcher":
        raise HTTPException(status_code=403, detail="Only researchers can reply")
    
    db_reply = models.ForumReply(**reply.dict(), author_id=author_id)
    db.add(db_reply)
    db.commit()
    db.refresh(db_reply)
    return db_reply

@router.get("/posts/{post_id}/replies", response_model=List[schemas.ForumReplyResponse])
def get_replies(post_id: int, db: Session = Depends(get_db)):
    replies = db.query(models.ForumReply).filter(models.ForumReply.post_id == post_id).all()
    return replies

