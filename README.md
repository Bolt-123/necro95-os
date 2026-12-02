# 🎃👻 Necro95 OS 💀🕷️

A haunted Windows 95-inspired desktop web app powered by AI agents. Built for Kiroween 2026!

![Necro95 OS](https://img.shields.io/badge/OS-Necro95-purple?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-3.9+-green?style=for-the-badge)
![Tests](https://img.shields.io/badge/Tests-PBT%20%7C%2016k%2B%20cases-brightgreen?style=for-the-badge)

## ✨ Features

### 🪟 Windows 95 Desktop Shell
- Authentic #008080 teal desktop with beveled borders
- Working Start Menu and Taskbar
- Draggable, minimizable windows with z-index management
- Desktop icons and system clock

### 👻 Haunted Applications

#### 📝 Possessed Notepad
- Ghost typewriter streaming effect
- Character-by-character text animation
- Classic Windows 95 UI

#### 🎨 NecroPaint
- 16x16 pixel art canvas
- 16-color retro palette
- Brush and eraser tools
- Real-time pixel preview
- Agent-driven automated drawing

#### 💀 Ghost Terminal (C:\>)
- Interactive DOS-style command prompt
- Working commands: `help`, `dir`, `ping`, `status`, `ghost`
- Command history (↑↓ arrows)
- Green CRT terminal aesthetic

#### 📎👻 Haunted Clippy
- Multi-agent AI orchestrator
- Natural language command processing
- One-click haunted prompts
- Real-time agent action execution
- **Zero-key demo mode** - works perfectly without API key!

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.9+
- (Optional) Google Gemini API key for AI features

### One-Command Launch

**Windows:**
```powershell
.\start-dev.ps1
```

**Mac/Linux:**
```bash
chmod +x start-dev.sh
./start-dev.sh
```

The script automatically:
- Installs dependencies if needed
- Starts backend on port 8000
- Starts frontend on port 3000
- Opens in separate windows

### Manual Setup

1. **Install frontend dependencies:**
```bash
cd frontend
npm install
```

2. **Install backend dependencies:**
```bash
cd backend
pip install -r requirements.txt
```

3. **Run the servers:**

**Terminal 1 - Backend:**
```bash
cd backend
python main.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

### API Key (Optional)

The app works perfectly **without an API key** in demo mode!

To enable real AI:
1. Get a free key: [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Edit `backend/.env`: `GEMINI_API_KEY=your_key_here`
3. Restart backend

## 🎮 Usage

### Try These Haunted Prompts:
- "Write a spooky Halloween story"
- "Draw a ghost in pixel art"
- "Draw a creepy spider"
- "Check system status"
- "Show me everything" (runs all apps!)

### Desktop Interaction:
- **Double-click** desktop icons to open apps
- **Click Start button** to access the Start Menu
- **Drag** windows by their title bar
- **Minimize** windows to the taskbar
- **Click** taskbar buttons to restore windows

## 🏗️ Architecture

### Frontend (`/frontend`)
- **Tech:** React 18, TypeScript, Vite, Tailwind CSS
- **State Management:** React hooks with centralized window manager
- **Styling:** Custom Windows 95 beveled borders and system colors

### Backend (`/backend`)
- **Tech:** Python FastAPI, Google Gemini API
- **Features:** 
  - Multi-agent orchestration
  - Structured JSON action bus
  - **Automatic zero-key demo fallback**
  - CORS-enabled REST API

## 📁 Project Structure

```
necro95-os/
├── .kiro/
│   ├── steering/          # Kiro steering rules
│   └── specs/            # Requirements and design docs
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── apps/     # App components
│   │   │   ├── Desktop.tsx
│   │   │   ├── Taskbar.tsx
│   │   │   ├── Window.tsx
│   │   │   └── StartMenu.tsx
│   │   ├── types.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
└── backend/
    ├── main.py           # FastAPI server
    ├── requirements.txt
    └── .env.example
```

## 🎨 Design Tokens

### Colors
- **Desktop Background:** `#008080` (Windows 95 teal)
- **System Gray:** `#c0c0c0`
- **Title Bar:** `#000080` (Navy blue)
- **Dark Gray:** `#808080`

### Typography
- **Font:** MS Sans Serif, Arial, sans-serif
- **Monospace:** Courier New (for Terminal)

## 🧪 Testing

The app includes:
- Window z-index management
- Desktop bounds clamping
- Drag and drop functionality
- Typewriter animation timing
- Pixel canvas rendering

## 🛠️ Development

### Frontend Dev Server
```bash
cd frontend
npm run dev
```

### Backend Dev Server
```bash
cd backend
python main.py
```

### Build for Production
```bash
cd frontend
npm run build
```

## 🎃 Demo Mode

Necro95 OS features **zero-friction demo mode**! Without a Gemini API key, the backend automatically uses rich built-in AI command handlers:

- ✅ All features work immediately
- ✅ Story generation
- ✅ Pixel art commands
- ✅ Terminal operations
- ✅ Multi-app orchestration

Perfect for judges, demos, and instant testing!

---

## ✅ Task Completion Status

**All 7 tasks from `.kiro/specs/necro95-os/tasks.md` are COMPLETE:**

- [x] **Task 1:** Frontend & Backend Scaffolding ✅
- [x] **Task 2:** Windows 95 Desktop Shell ✅
- [x] **Task 3:** Possessed Notepad ✅
- [x] **Task 4:** NecroPaint 16x16 Canvas ✅
- [x] **Task 5:** Ghost Terminal ✅
- [x] **Task 6:** Haunted Clippy ✅
- [x] **Task 7:** Kiro Hooks + Property-Based Tests ✅

---

## 🧪 Testing & Quality Assurance

### Property-Based Testing

Necro95 OS uses **Property-Based Testing (PBT)** to verify critical invariants:

**Frontend (fast-check):**
- Window z-index management
- Desktop bounds clamping
- Agent action routing
- Multi-action workflows

**Backend (Hypothesis):**
- Agent action validation
- Command routing logic
- Content handling
- Edge cases

**Coverage:** 20+ properties, 16,000+ generated test cases

### Running Tests

```bash
# Frontend tests
cd frontend
npm test

# Backend tests
cd backend
python -m pytest tests/ -v
```

**See:** [TESTING.md](TESTING.md) for comprehensive testing guide

### Kiro Agent Hooks

Auto-run tests on file save! Kiro monitors your code and runs:

1. TypeScript type checking
2. Property-based tests
3. Shows instant ✅/❌ feedback

**Hook:** `.kiro/hooks/on_file_save.json`

Benefits:
- ⚡ Instant feedback on save
- 🐛 Catch errors before commit
- ✅ No manual test running

---

## 🎓 Built with Kiro

This project demonstrates Kiro's AI-powered development workflow:

### 1. **Kiro Specs** (`.kiro/specs/necro95-os/`)

**What:** Structured requirements and task breakdown

**Files:**
- `requirements.md` - User requirements and acceptance criteria
- `design.md` - Technical architecture and design decisions
- `tasks.md` - Implementation task breakdown (Tasks 1-7)

**Benefits:**
- Clear scope definition
- Task-driven development
- Traceability from requirements to code

**Example:**
```markdown
## Requirement 1: Authentic Windows 95 Desktop Shell
- As a user, I see a classic #008080 Windows 95 desktop
- Windows can be opened, dragged, minimized, focused, and closed
```

### 2. **Kiro Steering** (`.kiro/steering/`)

**What:** Always-active development guidelines and constraints

**Files:**
- `product.md` - Product vision and core loop
- `tech.md` - Tech stack standards and design tokens
- `structure.md` - Directory structure conventions

**Benefits:**
- Consistent code style
- Automatic adherence to standards
- Design system enforcement

**Example:**
```markdown
# Tech Stack & Standards
- Frontend: React 18, TypeScript, Vite, Tailwind CSS
- Colors: #008080 teal desktop, #c0c0c0 system gray
- Testing: Property-Based Tests with fast-check/Hypothesis
```

### 3. **Kiro Agent Hooks** (`.kiro/hooks/`)

**What:** Automated quality checks triggered by events

**Hook:** `on_file_save.json`

**Triggers on:** File save (`.ts`, `.tsx`, `.py` files)

**Actions:**
1. Run TypeScript type check
2. Run property-based tests
3. Show notification with results

**Benefits:**
- Continuous quality assurance
- Fast feedback loop
- Prevents broken commits

**Example:**
```json
{
  "trigger": "file_save",
  "actions": [
    { "command": "cd frontend && npx tsc --noEmit" },
    { "command": "cd frontend && npm test -- --run" }
  ]
}
```

### 4. **Property-Based Testing**

**What:** Generative testing that verifies invariants

**Frontend:** fast-check + Vitest
```typescript
// Verify z-index invariant with 1000 random cases
fc.assert(
  fc.property(windows, (w) => {
    const focused = focusWindow(w)
    return focused.zIndex > allOthers(w).zIndex
  }),
  { numRuns: 1000 }
)
```

**Backend:** Hypothesis + pytest
```python
# Verify routing invariant with 500 random cases
@given(st.text(min_size=1, max_size=100))
@settings(max_examples=500)
def test_response_structure(message):
    response = generate_demo_response(message)
    assert response.speech is not None
```

**Benefits:**
- Catches edge cases traditional tests miss
- Tests thousands of scenarios automatically
- Focuses on invariants (what must always be true)

### Workflow Summary

```
Kiro Specs          → Define requirements and tasks
       ↓
Kiro Steering       → Guide implementation with standards
       ↓
Development         → Write code following specs/steering
       ↓
Kiro Agent Hooks    → Auto-run tests on save
       ↓
Property-Based Tests → Verify 16,000+ invariants
       ↓
✅ High-Quality Code
```

**Result:** Structured, test-driven development with automated quality checks!

---

## 📊 Project Metrics

| Metric | Value |
|--------|-------|
| Total Files | 40+ |
| TypeScript Components | 10 |
| Lines of Code | ~5,000 |
| Property-Based Tests | 20+ |
| Test Cases Generated | 16,000+ |
| Documentation Files | 10 |
| Zero TypeScript Errors | ✅ |
| Zero-Key Demo Mode | ✅ |

## 🤝 Contributing

Built with ❤️ and 👻 for Kiroween 2026!

## 📜 License

MIT License - Feel free to haunt your own projects!

---

**Happy Haunting! 👻💀🎃**
