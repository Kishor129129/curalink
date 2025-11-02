from sqlalchemy import Column, Integer, String, Boolean, Text, JSON, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    user_type = Column(String, index=True)  # 'patient' or 'researcher'
    email = Column(String, unique=True, index=True, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Patient fields
    conditions = Column(JSON, nullable=True)
    location = Column(JSON, nullable=True)
    
    # Researcher fields
    specialties = Column(JSON, nullable=True)
    research_interests = Column(JSON, nullable=True)
    orcid = Column(String, nullable=True)
    research_gate = Column(String, nullable=True)
    available_for_meetings = Column(Boolean, default=False)
    
    # Relationships
    favorites = relationship("Favorite", back_populates="user", cascade="all, delete-orphan")
    forum_posts = relationship("ForumPost", back_populates="author", cascade="all, delete-orphan")

class ClinicalTrial(Base):
    __tablename__ = "clinical_trials"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(Text)
    phase = Column(String)
    status = Column(String)  # Recruiting, Completed, etc.
    location = Column(String)
    eligibility = Column(Text)
    contact_email = Column(String)
    created_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    participants = Column(Integer, default=0)
    target_participants = Column(Integer)

class Expert(Base):
    __tablename__ = "experts"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    specialty = Column(String)
    institution = Column(String)
    location = Column(String)
    research_interests = Column(JSON)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    external_source = Column(String, nullable=True)  # 'pubmed', 'researchgate', etc.

class Publication(Base):
    __tablename__ = "publications"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    authors = Column(String)
    journal = Column(String)
    year = Column(Integer)
    url = Column(String, nullable=True)
    summary = Column(Text)  # AI-generated summary
    source = Column(String)  # 'pubmed', 'orcid', etc.

class ForumPost(Base):
    __tablename__ = "forum_posts"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    content = Column(Text)
    category = Column(String)
    author_id = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    author = relationship("User", back_populates="forum_posts")
    replies = relationship("ForumReply", back_populates="post", cascade="all, delete-orphan")

class ForumReply(Base):
    __tablename__ = "forum_replies"
    
    id = Column(Integer, primary_key=True, index=True)
    content = Column(Text)
    post_id = Column(Integer, ForeignKey("forum_posts.id"))
    author_id = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    post = relationship("ForumPost", back_populates="replies")

class Favorite(Base):
    __tablename__ = "favorites"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    item_type = Column(String)  # 'trial', 'expert', 'publication'
    item_id = Column(Integer)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    user = relationship("User", back_populates="favorites")

