from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

class UserBase(BaseModel):
    user_type: str

class PatientCreate(UserBase):
    conditions: List[str]
    location: Optional[dict] = None

class ResearcherCreate(UserBase):
    specialties: List[str]
    research_interests: List[str]
    orcid: Optional[str] = None
    research_gate: Optional[str] = None
    available_for_meetings: bool = False

class UserResponse(BaseModel):
    id: int
    user_type: str
    conditions: Optional[List[str]] = None
    location: Optional[dict] = None
    specialties: Optional[List[str]] = None
    research_interests: Optional[List[str]] = None
    
    class Config:
        from_attributes = True

class ClinicalTrialBase(BaseModel):
    title: str
    description: str
    phase: str
    status: str
    location: str
    eligibility: Optional[str] = None
    contact_email: Optional[str] = None
    target_participants: Optional[int] = None

class ClinicalTrialCreate(ClinicalTrialBase):
    pass

class ClinicalTrialResponse(ClinicalTrialBase):
    id: int
    participants: int
    created_at: datetime
    
    class Config:
        from_attributes = True

class ExpertBase(BaseModel):
    name: str
    specialty: str
    institution: str
    location: str
    research_interests: List[str]

class ExpertResponse(ExpertBase):
    id: int
    
    class Config:
        from_attributes = True

class PublicationBase(BaseModel):
    title: str
    authors: str
    journal: str
    year: int
    url: Optional[str] = None
    summary: str

class PublicationResponse(PublicationBase):
    id: int
    
    class Config:
        from_attributes = True

class ForumPostBase(BaseModel):
    title: str
    content: str
    category: str

class ForumPostCreate(ForumPostBase):
    pass

class ForumPostResponse(ForumPostBase):
    id: int
    author_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

class ForumReplyBase(BaseModel):
    content: str

class ForumReplyCreate(ForumReplyBase):
    post_id: int

class ForumReplyResponse(ForumReplyBase):
    id: int
    post_id: int
    author_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

class FavoriteCreate(BaseModel):
    item_type: str  # 'trial', 'expert', 'publication'
    item_id: int

class FavoriteResponse(BaseModel):
    id: int
    item_type: str
    item_id: int
    
    class Config:
        from_attributes = True

