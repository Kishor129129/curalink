from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app import models, schemas
from typing import List, Optional
import requests

router = APIRouter()

@router.get("/", response_model=List[schemas.ClinicalTrialResponse])
def get_trials(
    search: Optional[str] = Query(None),
    phase: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(models.ClinicalTrial)
    
    if search:
        query = query.filter(models.ClinicalTrial.title.ilike(f"%{search}%"))
    if phase:
        query = query.filter(models.ClinicalTrial.phase == phase)
    if status:
        query = query.filter(models.ClinicalTrial.status == status)
    
    return query.all()

@router.post("/", response_model=schemas.ClinicalTrialResponse)
def create_trial(trial: schemas.ClinicalTrialCreate, db: Session = Depends(get_db)):
    db_trial = models.ClinicalTrial(**trial.dict())
    db.add(db_trial)
    db.commit()
    db.refresh(db_trial)
    return db_trial

@router.get("/{trial_id}", response_model=schemas.ClinicalTrialResponse)
def get_trial(trial_id: int, db: Session = Depends(get_db)):
    trial = db.query(models.ClinicalTrial).filter(models.ClinicalTrial.id == trial_id).first()
    if not trial:
        raise HTTPException(status_code=404, detail="Trial not found")
    return trial

@router.get("/external/search")
def search_external_trials(search: str = Query(...)):
    """Search ClinicalTrials.gov API"""
    try:
        # ClinicalTrials.gov API endpoint
        url = "https://clinicaltrials.gov/api/v2/studies"
        params = {
            "query.cond": search,
            "pageSize": 10
        }
        response = requests.get(url, params=params, timeout=10)
        if response.status_code == 200:
            data = response.json()
            # Transform data to match our schema
            trials = []
            for study in data.get("studies", [])[:10]:
                protocol = study.get("protocolSection", {})
                identification = protocol.get("identificationModule", {})
                conditions = protocol.get("conditionsModule", {})
                status = protocol.get("statusModule", {})
                
                trials.append({
                    "title": identification.get("briefTitle", "N/A"),
                    "description": identification.get("briefSummary", ""),
                    "phase": "N/A",
                    "status": status.get("overallStatus", "Unknown"),
                    "location": "Multiple locations",
                    "eligibility": "",
                    "external_id": identification.get("nctId", "")
                })
            return trials
        return []
    except Exception as e:
        print(f"Error fetching external trials: {e}")
        return []

