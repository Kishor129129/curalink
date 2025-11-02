from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app import models, schemas
from typing import List, Optional
import requests

router = APIRouter()

@router.get("/", response_model=List[schemas.PublicationResponse])
def get_publications(
    search: Optional[str] = Query(None),
    journal: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(models.Publication)
    
    if search:
        query = query.filter(models.Publication.title.ilike(f"%{search}%"))
    if journal:
        query = query.filter(models.Publication.journal == journal)
    
    return query.all()

@router.post("/", response_model=schemas.PublicationResponse)
def create_publication(pub: schemas.PublicationBase, db: Session = Depends(get_db)):
    db_pub = models.Publication(**pub.dict())
    db.add(db_pub)
    db.commit()
    db.refresh(db_pub)
    return db_pub

@router.get("/external/search")
def search_external_publications(search: str = Query(...)):
    """Search PubMed API"""
    try:
        # PubMed API endpoint
        url = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi"
        params = {
            "db": "pubmed",
            "term": search,
            "retmax": 10,
            "retmode": "json"
        }
        response = requests.get(url, params=params, timeout=10)
        if response.status_code == 200:
            data = response.json()
            pmids = data.get("esearchresult", {}).get("idlist", [])
            
            # Fetch details for each publication
            if pmids:
                fetch_url = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi"
                fetch_params = {
                    "db": "pubmed",
                    "id": ",".join(pmids),
                    "retmode": "json"
                }
                fetch_response = requests.get(fetch_url, params=fetch_params, timeout=10)
                if fetch_response.status_code == 200:
                    fetch_data = fetch_response.json()
                    publications = []
                    for pmid in pmids:
                        result = fetch_data.get("result", {}).get(pmid, {})
                        publications.append({
                            "title": result.get("title", "N/A"),
                            "authors": ", ".join(result.get("authors", [])[:3]),
                            "journal": result.get("source", "N/A"),
                            "year": result.get("pubdate", "").split()[0] if result.get("pubdate") else None,
                            "url": f"https://pubmed.ncbi.nlm.nih.gov/{pmid}/",
                            "summary": f"PubMed ID: {pmid}"
                        })
                    return publications
        return []
    except Exception as e:
        print(f"Error fetching external publications: {e}")
        return []

