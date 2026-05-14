# ⚡ Spark — AI Marketing Chatbot

A sleek, real-time AI chatbot built for marketers and frontend developers. Powered by Claude (Anthropic), it helps with marketing copy, campaign strategy, brand storytelling, and frontend innovation.

![Tech Stack](https://img.shields.io/badge/Stack-React_+_Node.js-blueviolet)
![AI](https://img.shields.io/badge/AI-Claude_by_Anthropic-ff4d6d)

---

## ✨ Features

- 💬 Real-time streaming responses (feels instant)
- 🎯 Focused on marketing & frontend dev use cases
- 🎨 Bold editorial dark UI design
- 📱 Responsive (mobile-friendly)
- ⚡ Suggestion chips to get started fast
- 🔒 API key stays on your server (never exposed to client)

---

## 🗂 Project Structure

```
ai-marketing-chatbot/
├── client/               # React frontend (Vite)
│   ├── src/
│   │   ├── App.jsx       # Main chat UI
│   │   ├── App.css       # Styles
│   │   └── main.jsx      # Entry point
│   ├── index.html
│   └── vite.config.js
├── server/               # Node.js + Express backend
│   ├── index.js          # API server with Claude integration
│   ├── .env.example      # Environment variable template
│   └── package.json
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/)

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/ai-marketing-chatbot.git
cd ai-marketing-chatbot
```

### 2. Set up the server
```bash
cd server
npm install
cp .env.example .env
# Open .env and add your ANTHROPIC_API_KEY
```

### 3. Set up the client
```bash
cd ../client
npm install
```

### 4. Run both (in two terminals)

**Terminal 1 — Server:**
```bash
cd server
npm run dev
# Runs on http://localhost:3001
```

**Terminal 2 — Client:**
```bash
cd client
npm run dev
# Runs on http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) and start chatting!

---

## 🌐 Deployment

### Deploy to Vercel (frontend) + Railway (backend)

**Backend (Railway):**
1. Push to GitHub
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Select the `server/` folder
4. Add `ANTHROPIC_API_KEY` as an environment variable

**Frontend (Vercel):**
1. Go to [vercel.com](https://vercel.com) → New Project → Import GitHub repo
2. Set root directory to `client/`
3. Add environment variable: `VITE_API_URL=https://your-railway-url.railway.app`
4. Update `vite.config.js` proxy or use the env var in fetch calls

---

## 🎨 Customization

**Change the AI persona** — Edit `SYSTEM_PROMPT` in `server/index.js`

**Add more suggestion chips** — Edit the `SUGGESTIONS` array in `client/src/App.jsx`

**Restyle the UI** — Edit CSS variables in `client/src/index.css`

---

## 📄 License

MIT — free to use, modify, and ship.

---

Built with ❤️ using [Claude API](https://anthropic.com) by Anthropic.
