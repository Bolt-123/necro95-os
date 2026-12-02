#!/bin/bash

# Necro95 OS Development Startup Script

echo "🎃👻💀 Starting Necro95 OS 💀👻🎃"
echo ""

# Check if frontend dependencies are installed
if [ ! -d "frontend/node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    cd frontend
    npm install
    cd ..
fi

# Check if Python dependencies are installed
echo "🐍 Checking Python dependencies..."
python3 -c "import fastapi" 2>/dev/null
if [ $? -ne 0 ]; then
    echo "📦 Installing backend dependencies..."
    pip install -r backend/requirements.txt
fi

echo ""
echo "✅ Dependencies ready!"
echo ""
echo "Starting servers..."
echo ""

# Start backend in background
cd backend
python3 main.py &
BACKEND_PID=$!
cd ..

# Wait for backend to start
sleep 2

# Start frontend
cd frontend
npm run dev

# Cleanup on exit
trap "kill $BACKEND_PID" EXIT
