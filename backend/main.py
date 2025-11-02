from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import users, trials, experts, publications, forums, favorites
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="CuraLink API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(users.router, prefix="/api/users", tags=["users"])
app.include_router(trials.router, prefix="/api/trials", tags=["trials"])
app.include_router(experts.router, prefix="/api/experts", tags=["experts"])
app.include_router(publications.router, prefix="/api/publications", tags=["publications"])
app.include_router(forums.router, prefix="/api/forums", tags=["forums"])
app.include_router(favorites.router, prefix="/api/favorites", tags=["favorites"])

@app.get("/")
async def root():
    return {"message": "CuraLink API", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

