# Tech Stack & Standards
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS (custom Windows 95 beveled borders, #008080 teal desktop, #c0c0c0 system gray, #000080 title bars).
- **Backend / AI Layer:** Python FastAPI (or Node/Express fallback) + Google Gemini API / local deterministic demo fallback so all features work reliably even offline or under rate limits.
- **Testing:** Include Property-Based Tests (using fast-check in TypeScript or Hypothesis in Python) verifying window z-index management, desktop bounds clamping, and agent command routing invariants.
