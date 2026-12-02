# Technical Design: Necro95 OS
- **Window Manager State:** Centralized React state tracking windows[] (id, 	itle, ppType, isOpen, isMinimized, zIndex, position, payload).
- **Agent Action Bus:** Clippy returns structured JSON actions ({ thought, speech, actions: [{ app, command, content }] }) that the frontend executes sequentially with realistic typing/drawing animations.
- **Fallback Resilience:** If GEMINI_API_KEY is not set in .env, the backend/client seamlessly uses rich built-in AI command handlers so judges never hit an API error.
