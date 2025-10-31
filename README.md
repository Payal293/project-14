# Ask Gemini — Express backend (demo)

This small project demonstrates a Node.js + Express backend that forwards a question from a frontend to a Gemini-style API and returns the AI response.

Features
- Express server on port 3000 (default)
- Middleware: express.json() and express.static("public")
- POST /ask accepts JSON { question: string } and forwards to Gemini API using axios
- Keeps credentials out of source control using .env and dotenv

Quick start
1. Copy `.env.example` to `.env` and set `GEMINI_API_URL` and `GEMINI_API_KEY`.
2. Install dependencies:

```powershell
cd c:\Users\navgurukul\Desktop\thisto
npm install
```

3. Start the server:

```powershell
npm start
```

4. Open http://localhost:3000 in your browser and try the demo UI.

Notes
- The server sends whatever JSON you set in `GEMINI_API_URL`. Adjust `server.js` payload to match the API shape your Gemini endpoint expects (Vertex AI / PaLM / other provider may require a different request format).
- Do NOT commit your real `.env` to source control.
