# 🚀 Necro95 OS Quick Start Guide

## ⚡ 60-Second Setup

### Windows Users

1. **Open PowerShell in this directory**
2. **Run the startup script:**
```powershell
.\start-dev.ps1
```

That's it! The script will:
- Install any missing dependencies
- Start the backend server (Python FastAPI)
- Start the frontend dev server (Vite)
- Open in separate windows

**Access:** Open [http://localhost:3000](http://localhost:3000)

---

### macOS/Linux Users

1. **Make the script executable:**
```bash
chmod +x start-dev.sh
```

2. **Run it:**
```bash
./start-dev.sh
```

**Access:** Open [http://localhost:3000](http://localhost:3000)

---

## 🎮 Manual Setup (Alternative)

### Backend Setup

```bash
# Terminal 1
cd backend
pip install -r requirements.txt
python main.py
```

Backend will run on **http://localhost:8000**

### Frontend Setup

```bash
# Terminal 2
cd frontend
npm install
npm run dev
```

Frontend will run on **http://localhost:3000**

---

## 🎃 First Steps

Once the app loads, you'll see:
- 🪟 A Windows 95 teal desktop
- 📎👻 Haunted Clippy window open
- 🖼️ Desktop icons for apps

### Try These Commands in Clippy:

1. **"Write a spooky story"** - Opens Notepad with ghost typing effect
2. **"Draw a ghost"** - Opens NecroPaint and creates pixel art
3. **"Check system status"** - Opens Ghost Terminal with diagnostics
4. **"Show me everything"** - Runs all apps at once!

### Desktop Interactions:

- **Double-click icons** to open apps
- **Drag windows** by their title bars
- **Click Start** for the Start Menu
- **Minimize** windows to taskbar
- **Click taskbar buttons** to restore windows

---

## 🔧 Configuration

### API Key (Optional)

The app works perfectly **without an API key** in demo mode!

To enable real AI (Google Gemini):

1. **Get a free API key:** [Google AI Studio](https://makersuite.google.com/app/apikey)

2. **Edit `backend/.env`:**
```bash
GEMINI_API_KEY=your_actual_key_here
```

3. **Restart the backend**

---

## 🐛 Troubleshooting

### "Port already in use"

**Backend (8000):**
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:8000 | xargs kill -9
```

**Frontend (3000):**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### "npm not found"

Install Node.js from: https://nodejs.org/

### "python not found"

Install Python 3.9+ from: https://www.python.org/downloads/

---

## 📝 Project Structure

```
necro95-os/
├── frontend/          # React + TypeScript + Tailwind
│   ├── src/
│   │   ├── components/
│   │   │   ├── apps/     # Notepad, Paint, Terminal, Clippy
│   │   │   ├── Desktop.tsx
│   │   │   ├── Taskbar.tsx
│   │   │   └── Window.tsx
│   │   └── App.tsx
│   └── package.json
│
├── backend/           # FastAPI + Python
│   ├── main.py
│   └── requirements.txt
│
├── start-dev.ps1      # Windows launcher
└── start-dev.sh       # Mac/Linux launcher
```

---

## 🎨 Features Checklist

✅ **Windows 95 Desktop UI**
- Teal desktop background
- Beveled borders
- Working Start Menu
- System clock

✅ **Draggable Windows**
- Drag by title bar
- Z-index management
- Minimize/restore
- Close buttons

✅ **Possessed Notepad**
- Ghost typewriter effect
- Character-by-character streaming
- Read-only during typing

✅ **NecroPaint**
- 16x16 pixel canvas
- 16-color palette
- Brush & eraser tools
- Real-time preview

✅ **Ghost Terminal**
- DOS-style C:\> prompt
- Working commands
- Command history
- CRT aesthetic

✅ **Haunted Clippy**
- Natural language processing
- Multi-agent orchestration
- One-click preset prompts
- Zero-key demo mode

---

## 🎃 Demo Mode Features

Without an API key, you still get:
- ✅ Full story generation
- ✅ Pixel art drawing commands
- ✅ Terminal operations
- ✅ Multi-app workflows
- ✅ All UI interactions

---

## 🚀 Production Build

```bash
cd frontend
npm run build
```

Outputs to `frontend/dist/` - ready to deploy!

---

**Happy Haunting! 👻💀🕷️**
