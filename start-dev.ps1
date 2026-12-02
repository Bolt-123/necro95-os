# Necro95 OS Development Startup Script

Write-Host "🎃👻💀 Starting Necro95 OS 💀👻🎃" -ForegroundColor Magenta
Write-Host ""

# Check if frontend dependencies are installed
if (-not (Test-Path "frontend/node_modules")) {
    Write-Host "📦 Installing frontend dependencies..." -ForegroundColor Yellow
    Set-Location frontend
    npm install
    Set-Location ..
}

# Check if Python dependencies are installed
Write-Host "🐍 Checking Python dependencies..." -ForegroundColor Yellow
python -c "import fastapi" 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "📦 Installing backend dependencies..." -ForegroundColor Yellow
    pip install -r backend/requirements.txt
}

Write-Host ""
Write-Host "✅ Dependencies ready!" -ForegroundColor Green
Write-Host ""
Write-Host "Starting servers..." -ForegroundColor Cyan
Write-Host ""

# Start backend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD/backend'; Write-Host '🎃 Backend Server Starting...' -ForegroundColor Magenta; python main.py"

# Wait a moment for backend to start
Start-Sleep -Seconds 2

# Start frontend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD/frontend'; Write-Host '🎃 Frontend Server Starting...' -ForegroundColor Cyan; npm run dev"

Write-Host ""
Write-Host "✨ Necro95 OS is starting up!" -ForegroundColor Green
Write-Host ""
Write-Host "Backend:  http://localhost:8000" -ForegroundColor Yellow
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press any key to close this window..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
