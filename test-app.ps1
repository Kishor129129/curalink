# CuraLink Quick Test Script
# Run this script to quickly verify your setup

Write-Host "======================================" -ForegroundColor Cyan
Write-Host "CuraLink MVP - Quick Test Script" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "1. Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "   ✓ Node.js $nodeVersion installed" -ForegroundColor Green
} catch {
    Write-Host "   ✗ Node.js not found. Please install Node.js 18+" -ForegroundColor Red
    exit 1
}

# Check Python
Write-Host "2. Checking Python..." -ForegroundColor Yellow
try {
    $pythonVersion = python --version
    Write-Host "   ✓ Python $pythonVersion installed" -ForegroundColor Green
} catch {
    Write-Host "   ✗ Python not found. Please install Python 3.9+" -ForegroundColor Red
    exit 1
}

# Check PostgreSQL
Write-Host "3. Checking PostgreSQL..." -ForegroundColor Yellow
try {
    $pgVersion = psql --version
    Write-Host "   ✓ PostgreSQL installed" -ForegroundColor Green
} catch {
    Write-Host "   ⚠ PostgreSQL command not in PATH (may still be installed)" -ForegroundColor Yellow
}

# Check if backend .env exists
Write-Host "4. Checking backend configuration..." -ForegroundColor Yellow
if (Test-Path "backend\.env") {
    Write-Host "   ✓ backend/.env file exists" -ForegroundColor Green
} else {
    Write-Host "   ⚠ backend/.env file not found" -ForegroundColor Yellow
    Write-Host "   Create backend/.env with DATABASE_URL" -ForegroundColor Yellow
}

# Check if node_modules exists
Write-Host "5. Checking frontend dependencies..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Write-Host "   ✓ Frontend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "   ⚠ Run 'npm install' first" -ForegroundColor Yellow
}

# Check if backend venv exists
Write-Host "6. Checking backend dependencies..." -ForegroundColor Yellow
if (Test-Path "backend\venv") {
    Write-Host "   ✓ Backend virtual environment exists" -ForegroundColor Green
} else {
    Write-Host "   ⚠ Run 'python -m venv venv' in backend folder" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Start Backend:" -ForegroundColor Yellow
Write-Host "   cd backend" -ForegroundColor White
Write-Host "   venv\Scripts\Activate.ps1" -ForegroundColor White
Write-Host "   python init_db.py" -ForegroundColor White
Write-Host "   uvicorn main:app --reload" -ForegroundColor White
Write-Host ""
Write-Host "2. Start Frontend (in new terminal):" -ForegroundColor Yellow
Write-Host "   npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "3. Open browser:" -ForegroundColor Yellow
Write-Host "   http://localhost:3000" -ForegroundColor Green
Write-Host ""
Write-Host "4. Test API docs:" -ForegroundColor Yellow
Write-Host "   http://localhost:8000/docs" -ForegroundColor Green
Write-Host ""
Write-Host "For detailed instructions, see TESTING_GUIDE.md" -ForegroundColor Cyan


