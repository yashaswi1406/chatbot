# Real-Time AI Search Chatbot (LLaMA Powered)

A modern, production-ready AI chatbot application with ChatGPT-style interface, powered by LLaMA API and real-time web search capabilities.

## Features

- 🤖 **LLaMA AI Integration** - Powered by Groq API with llama-3.1-70b-versatile model
- 🔍 **Real-time Web Search** - Enhanced responses with current web information via SerpAPI
- 💬 **ChatGPT-style Interface** - Modern, responsive UI with dark theme
- 📚 **Chat History Management** - Create, rename, delete, and switch between chat sessions
- 🎨 **Rich Message Display** - Markdown rendering with syntax highlighting
- ⚡ **Advanced Features** - Sources display, AI modes, keyboard shortcuts, auto-titles
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile

## Tech Stack

### Frontend
- React.js (Vite)
- TailwindCSS
- Shadcn UI
- Axios
- React Markdown
- React Syntax Highlighter
- Framer Motion

### Backend
- Node.js
- Express.js
- Axios
- dotenv
- cors
- uuid

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- LLaMA API key (Groq API)
- SerpAPI key

### Installation

1. **Clone and setup backend:**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your API keys
npm run dev
```

2. **Setup frontend:**
```bash
cd frontend
npm install
npm run dev
```

3. **Configure environment variables:**
Edit `backend/.env`:
```
LLAMA_API_KEY=your_groq_api_key
SEARCH_API_KEY=your_serpapi_key
PORT=5000
```

### API Keys Setup

1. **Groq API Key:**
   - Visit https://console.groq.com/
   - Create account and generate API key

2. **SerpAPI Key:**
   - Visit https://serpapi.com/
   - Sign up and get your API key

## Usage

1. Start the backend server (runs on port 5000)
2. Start the frontend development server (runs on port 5173)
3. Open http://localhost:5173 in your browser
4. Start chatting with AI-powered web search!

## Keyboard Shortcuts

- `Ctrl + K` - New chat
- `Ctrl + Enter` - Send message
- `Enter` - Send message
- `Shift + Enter` - New line

## AI Modes

- **Normal Mode** - Standard AI responses
- **Research Mode** - Deep search and summarization
- **Code Mode** - Optimized for programming questions

## Project Structure

```
root/
├── backend/
│   ├── server.js
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── utils/
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   └── styles/
│   └── package.json
└── README.md
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - see LICENSE file for details