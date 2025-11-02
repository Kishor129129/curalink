# CuraLink - AI-Powered Clinical Trials & Research Platform

CuraLink connects patients and researchers by simplifying the discovery of clinical trials, medical publications, and health experts.

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript, Tailwind CSS
- **Backend**: FastAPI (Python)
- **Database**: PostgreSQL
- **APIs**: ClinicalTrials.gov, PubMed, ORCID, ResearchGate

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Python 3.9+
- PostgreSQL 12+

### Frontend Setup

```bash
cd C:\Users\admin\curai
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate  # On Windows
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# Run migrations (if using Alembic)
alembic upgrade head

# Start server
uvicorn main:app --reload
```

Backend runs on [http://localhost:8000](http://localhost:8000)

### Database Setup

```bash
# Create PostgreSQL database
createdb curalink

# Or using psql
psql -U postgres
CREATE DATABASE curalink;
```

## Project Structure

```
curalink/
├── app/                 # Next.js app directory
│   ├── dashboard/      # Patient and researcher dashboards
│   ├── onboarding/     # Onboarding flows
│   └── page.tsx        # Landing page
├── components/          # React components (if needed)
├── lib/                 # Utilities and API clients
├── backend/             # FastAPI backend
│   ├── app/
│   │   ├── routers/    # API route handlers
│   │   ├── models.py   # Database models
│   │   └── schemas.py  # Pydantic schemas
│   └── main.py         # FastAPI app
└── public/              # Static assets
```

## Features

- 🏠 Minimal landing page with patient/researcher onboarding
- 👤 Patient dashboard with personalized content
- 🔬 Researcher dashboard with collaboration tools
- 🔍 Clinical trials search with filters
- 📚 Publications with AI summaries
- 👥 Health experts and collaborators
- 💬 Forums for patient-researcher interaction
- ⭐ Favorites system

## API Endpoints

### Users
- `POST /api/users/patient` - Create patient profile
- `POST /api/users/researcher` - Create researcher profile
- `GET /api/users/{user_id}` - Get user details

### Clinical Trials
- `GET /api/trials/` - List trials (with filters)
- `POST /api/trials/` - Create new trial
- `GET /api/trials/external/search` - Search ClinicalTrials.gov

### Experts
- `GET /api/experts/` - List experts
- `POST /api/experts/` - Add expert

### Publications
- `GET /api/publications/` - List publications
- `GET /api/publications/external/search` - Search PubMed

### Forums
- `GET /api/forums/posts` - List forum posts
- `POST /api/forums/posts` - Create post
- `POST /api/forums/replies` - Reply to post

### Favorites
- `POST /api/favorites/` - Add favorite
- `GET /api/favorites/{user_id}` - Get user favorites
- `DELETE /api/favorites/{favorite_id}` - Remove favorite

## Environment Variables

Create a `.env` file in the backend directory:

```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/curalink
SECRET_KEY=your-secret-key-here
```

## Development Notes

- The frontend uses localStorage for user session management (MVP)
- External API integrations (PubMed, ClinicalTrials.gov) are implemented but may require API keys for production
- AI summaries are placeholder - integrate with OpenAI/Claude API for production

## Deployment

### Frontend (Vercel)
```bash
npm run build
vercel deploy
```

### Backend (Railway/Render)
- Set environment variables
- Deploy from GitHub repository
- Ensure PostgreSQL database is configured

## License

MIT

