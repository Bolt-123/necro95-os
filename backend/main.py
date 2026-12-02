import os
from typing import List, Optional
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import google.generativeai as genai

# Load environment variables
load_dotenv()

app = FastAPI(title="Necro95 OS Backend", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class AgentAction(BaseModel):
    app: str
    command: str
    content: Optional[str] = None

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    thought: Optional[str] = None
    speech: str
    actions: List[AgentAction] = []

# Initialize Gemini if API key is available
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
USE_AI = False

if GEMINI_API_KEY and GEMINI_API_KEY != "your_key_here":
    try:
        genai.configure(api_key=GEMINI_API_KEY)
        model = genai.GenerativeModel('gemini-pro')
        USE_AI = True
        print("✅ Gemini AI initialized successfully")
    except Exception as e:
        print(f"⚠️  Failed to initialize Gemini: {e}")
        print("📦 Falling back to demo mode")
else:
    print("📦 No API key found - using demo mode")

# Demo response generator (zero-key fallback)
def generate_demo_response(message: str) -> ChatResponse:
    """
    Automatic demo fallback for zero-key operation.
    Every prompt works immediately without API key.
    """
    lower_msg = message.lower()
    
    # Story/Writing requests
    if any(word in lower_msg for word in ['story', 'write', 'tale', 'narrative']):
        return ChatResponse(
            speech="👻 Summoning the spirits to write a chilling tale in Notepad...",
            actions=[
                AgentAction(
                    app="notepad",
                    command="write",
                    content="""THE CURSED COMPUTER
A Halloween Tale

The old computer hummed to life in the abandoned office. Its Windows 95 desktop flickered with an eerie glow.

"Who dares disturb my slumber?" a voice echoed from the speakers.

Marcus backed away, but the mouse moved on its own. Programs opened by themselves: Notepad, Paint, Terminal—all possessed by digital ghosts.

"You're trapped now," the voice hissed. "Welcome to Necro95 OS, where the dead code never dies..."

The screen went black, then displayed a single message:

"THERE IS NO ESCAPE. PRESS ANY KEY TO CONTINUE... IF YOU DARE."

Marcus's finger trembled over the keyboard. This was going to be a long Halloween night.

THE END... OR JUST THE BEGINNING? 👻💀"""
                )
            ]
        )
    
    # Pixel art requests
    if any(word in lower_msg for word in ['ghost', 'spirit', 'pixel', 'draw', 'paint', 'art']):
        return ChatResponse(
            speech="🎨 Manifesting spectral pixels in NecroPaint... Watch the ghost materialize!",
            actions=[
                AgentAction(
                    app="paint",
                    command="draw",
                    content="ghost"
                )
            ]
        )
    
    # Spider/creepy crawly
    if 'spider' in lower_msg or 'crawl' in lower_msg:
        return ChatResponse(
            speech="🕷️ Conjuring an eight-legged nightmare in NecroPaint!",
            actions=[
                AgentAction(
                    app="paint",
                    command="draw",
                    content="spider"
                )
            ]
        )
    
    # Pumpkin
    if 'pumpkin' in lower_msg or 'jack' in lower_msg:
        return ChatResponse(
            speech="🎃 Carving a digital jack-o'-lantern in NecroPaint!",
            actions=[
                AgentAction(
                    app="paint",
                    command="draw",
                    content="pumpkin"
                )
            ]
        )
    
    # Terminal/System commands
    if any(word in lower_msg for word in ['terminal', 'command', 'system', 'status', 'check', 'diagnostic']):
        return ChatResponse(
            speech="💀 Invoking the Ghost Terminal to perform a haunted system diagnostic...",
            actions=[
                AgentAction(
                    app="terminal",
                    command="status"
                )
            ]
        )
    
    # Ping/Network
    if 'ping' in lower_msg or 'network' in lower_msg:
        return ChatResponse(
            speech="🌐 Testing the spectral network through the Ghost Terminal...",
            actions=[
                AgentAction(
                    app="terminal",
                    command="ping github.com"
                )
            ]
        )
    
    # Multi-action demo
    if 'everything' in lower_msg or 'all' in lower_msg or 'demo' in lower_msg or 'show' in lower_msg:
        return ChatResponse(
            speech="👻 Unleashing the full power of Necro95 OS! Watch as I control all the haunted apps...",
            actions=[
                AgentAction(
                    app="notepad",
                    command="write",
                    content="🎃 NECRO95 OS - Full System Demo 🎃\n\nAll systems possessed!\nAll apps haunted!\nAll ghosts active!\n\nWelcome to the spookiest OS ever created... 👻💀"
                ),
                AgentAction(
                    app="paint",
                    command="draw",
                    content="ghost"
                ),
                AgentAction(
                    app="terminal",
                    command="status"
                )
            ]
        )
    
    # Help/Default
    return ChatResponse(
        speech="""👻 I'm Haunted Clippy, your possessed AI assistant! I can help with:

📝 **Writing**: "Write a spooky story"
🎨 **Pixel Art**: "Draw a ghost" or "Draw a spider"
💀 **Terminal**: "Check system status" or "Ping network"
🎃 **Demo**: "Show me everything"

What haunted task shall we do?""",
        actions=[]
    )

def generate_ai_response(message: str) -> ChatResponse:
    """
    Use Gemini AI to generate intelligent responses with structured actions.
    """
    try:
        prompt = f"""You are Haunted Clippy, a possessed AI assistant in Necro95 OS (a spooky Windows 95 themed desktop).
You can control three haunted apps:

1. **notepad** - Possessed Notepad (writes text with ghost typewriter effect)
   - Command: "write"
   - Content: The text to write

2. **paint** - NecroPaint (16x16 pixel art canvas)
   - Command: "draw"
   - Content: What to draw (ghost, spider, pumpkin, skull, etc.)

3. **terminal** - Ghost Terminal (C:\> command prompt)
   - Command: Any DOS command (status, ping, dir, help, etc.)

User request: "{message}"

Respond in this EXACT JSON format (no markdown, just pure JSON):
{{
    "thought": "Brief internal reasoning about what to do",
    "speech": "What to say to the user (friendly, spooky, fun)",
    "actions": [
        {{"app": "notepad", "command": "write", "content": "The text content here"}},
        {{"app": "paint", "command": "draw", "content": "ghost"}},
        {{"app": "terminal", "command": "status"}}
    ]
}}

Include actions array (can be empty []) based on what makes sense. Be creative and spooky! 👻"""

        response = model.generate_content(prompt)
        
        # Try to parse JSON from response
        import json
        response_text = response.text.strip()
        
        # Remove markdown code blocks if present
        if response_text.startswith('```'):
            response_text = response_text.split('```')[1]
            if response_text.startswith('json'):
                response_text = response_text[4:]
            response_text = response_text.strip()
        
        data = json.loads(response_text)
        
        return ChatResponse(
            thought=data.get('thought'),
            speech=data.get('speech', ''),
            actions=[AgentAction(**action) for action in data.get('actions', [])]
        )
        
    except Exception as e:
        print(f"AI Error: {e}")
        # Fallback to demo mode on AI error
        return generate_demo_response(message)

@app.get("/")
def read_root():
    return {
        "app": "Necro95 OS Backend",
        "version": "1.0.0",
        "ai_mode": "Gemini AI" if USE_AI else "Demo Mode (Zero-Key Fallback)",
        "status": "👻 Haunted and operational"
    }

@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Chat endpoint with automatic demo fallback.
    Works perfectly even without API key!
    """
    try:
        if USE_AI:
            return generate_ai_response(request.message)
        else:
            return generate_demo_response(request.message)
    except Exception as e:
        # Ultimate fallback
        return ChatResponse(
            speech=f"👻 Oops! Something spooky happened: {str(e)}. Try asking me to write a story or draw something!",
            actions=[]
        )

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "ai_enabled": USE_AI,
        "mode": "AI" if USE_AI else "Demo"
    }

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "0.0.0.0")
    
    print(f"""
    
    🎃👻💀 NECRO95 OS BACKEND 💀👻🎃
    
    Mode: {'🤖 AI-Powered (Gemini)' if USE_AI else '📦 Demo Mode (Zero-Key)'}
    Server: http://{host}:{port}
    Health: http://{host}:{port}/api/health
    
    Ready to haunt! 👻
    
    """)
    
    uvicorn.run(app, host=host, port=port)
