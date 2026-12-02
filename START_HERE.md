# 🎃 START HERE - Necro95 OS

## 🚀 Quick Launch (60 seconds!)

### Option 1: Automatic Script (Recommended)

#### Windows Users
```powershell
.\start-dev.ps1
```

#### Mac/Linux Users
```bash
chmod +x start-dev.sh
./start-dev.sh
```

The script automatically:
1. Installs any missing dependencies
2. Starts the backend server
3. Starts the frontend dev server
4. Opens in separate windows

---

### Option 2: Manual Start

**Terminal 1 - Backend:**
```bash
cd backend
pip install -r requirements.txt
python main.py
```
✅ Backend running at: **http://localhost:8000**

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm run dev
```
✅ Frontend running at: **http://localhost:3000**

---

## 🎮 Open the App

**Browser:** Open [http://localhost:3000](http://localhost:3000)

---

## 👻 What You'll See

```
┌─────────────────────────────────────────────────────────┐
│  🖥️  NECRO95 OS DESKTOP                                 │
│                                                          │
│  📝 Possessed Notepad   (desktop icon)                  │
│  🎨 NecroPaint          (desktop icon)                  │
│  💀 Ghost Terminal      (desktop icon)                  │
│                                                          │
│  ┌────────────────────────────────────┐                │
│  │  📎👻 Haunted Clippy              │                │
│  │  ───────────────────────────────   │                │
│  │  Hello! I'm Haunted Clippy...      │                │
│  │                                     │                │
│  │  🎃 Try:                           │                │
│  │  • Write a spooky story            │                │
│  │  • Draw a ghost                    │                │
│  │  • Check system status             │                │
│  └────────────────────────────────────┘                │
│                                                          │
│                                                          │
└─────────────────────────────────────────────────────────┘
  🪟 [Start] [Haunted Clippy]           ⏰ 11:59 PM
```

---

## ✨ First Commands to Try

Type these in the Haunted Clippy window:

### 1. **"Write a spooky story"**
→ Opens Notepad with ghost typewriter effect

### 2. **"Draw a ghost"**
→ Opens NecroPaint pixel art canvas

### 3. **"Check system status"**
→ Opens Ghost Terminal with diagnostics

### 4. **"Show me everything"**
→ Opens ALL apps at once! 🎃

---

## 🖱️ How to Use the Desktop

### Opening Apps
- **Double-click** desktop icons
- **Click Start** → select app from menu
- **Ask Clippy** in natural language

### Window Controls
- **Drag** windows by title bar
- **Click minimize** (_) to send to taskbar
- **Click close** (✕) to close window
- **Click taskbar button** to restore window

### Desktop Icons
- **📝 Possessed Notepad** - Ghost typewriter
- **🎨 NecroPaint** - 16x16 pixel art
- **💀 Ghost Terminal** - C:\> command prompt

---

## 🎨 NecroPaint Quick Guide

Once NecroPaint opens:

1. **Select a color** from the palette (bottom right)
2. **Click pixels** on the grid to paint
3. **Hold and drag** to draw continuously
4. **Click Eraser** to erase (or select white)
5. **Click Clear** to reset canvas
6. **Preview** shows actual size at the bottom

---

## 💀 Ghost Terminal Commands

Type these in the Terminal:

```
help      - Show available commands
dir       - List spooky directory contents
ping      - Test network with ghost packets
status    - Show haunted system status
ghost     - Summon a ghost (easter egg)
clear     - Clear the terminal
```

**Navigation:**
- Press **↑** to go back in command history
- Press **↓** to go forward

---

## 🤖 API Key (Optional)

The app works **perfectly without an API key** in demo mode!

To enable real AI with Google Gemini:

1. Get a free key: https://makersuite.google.com/app/apikey
2. Edit `backend/.env`:
   ```
   GEMINI_API_KEY=your_actual_key_here
   ```
3. Restart the backend

---

## 🐛 Troubleshooting

### "Port 8000 already in use"
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:8000 | xargs kill -9
```

### "Port 3000 already in use"
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### "Command not found: npm"
Install Node.js: https://nodejs.org/

### "Command not found: python"
Install Python 3.9+: https://www.python.org/downloads/

---

## 📚 More Documentation

- **README.md** - Full project overview
- **QUICKSTART.md** - Detailed setup guide
- **IMPLEMENTATION.md** - Technical architecture
- **TASKS_COMPLETE.md** - What was built

---

## 🎃 That's It!

You're ready to explore the haunted desktop of Necro95 OS!

**Happy Haunting! 👻💀🕷️**

---

## 💡 Pro Tips

1. **Multiple Windows:** Open multiple apps and arrange them on the desktop
2. **Clippy Presets:** Click the emoji buttons for instant demos
3. **Drag Around:** Windows are fully draggable - create your layout
4. **Terminal History:** Use ↑↓ arrows to repeat commands
5. **Pixel Art:** Hold mouse and drag to draw faster in NecroPaint
