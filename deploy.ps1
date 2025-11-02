# Quick Deploy Script for Vercel
# Run this script to deploy CuraLink to Vercel

Write-Host "🚀 CuraLink Deployment Script" -ForegroundColor Cyan
Write-Host ""

# Check if Vercel CLI is installed
Write-Host "📦 Checking Vercel CLI..." -ForegroundColor Yellow
if (Get-Command vercel -ErrorAction SilentlyContinue) {
    Write-Host "✅ Vercel CLI found" -ForegroundColor Green
} else {
    Write-Host "❌ Vercel CLI not found. Installing..." -ForegroundColor Red
    npm install -g vercel
    Write-Host "✅ Vercel CLI installed" -ForegroundColor Green
}

Write-Host ""
Write-Host "🔨 Building project..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Build successful!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🚀 Deploying to Vercel..." -ForegroundColor Yellow
    Write-Host "   (Follow prompts in terminal)" -ForegroundColor Gray
    Write-Host ""
    
    vercel --prod
    
    Write-Host ""
    Write-Host "✅ Deployment complete!" -ForegroundColor Green
    Write-Host "📝 Your site is live at the URL shown above" -ForegroundColor Cyan
} else {
    Write-Host "❌ Build failed. Please fix errors before deploying." -ForegroundColor Red
}

