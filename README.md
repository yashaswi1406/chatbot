# Real-Time AI Search Chatbot (LLaMA Powered)

A modern, production-ready AI chatbot application with ChatGPT-style interface, powered by LLaMA API and real-time web search capabilities.

![AI Chatbot Demo](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Node.js](https://img.shields.io/badge/Node.js-v16+-blue)
![React](https://img.shields.io/badge/React-18.2-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🚀 Features

- 🤖 **LLaMA AI Integration** - Supports both OpenRouter and Groq APIs
- 🔍 **Real-time Web Search** - Enhanced responses with current web information via SerpAPI
- 💬 **ChatGPT-style Interface** - Modern, responsive UI with dark theme
- 📚 **Chat History Management** - Create, rename, delete, and switch between chat sessions
- 🎨 **Rich Message Display** - Markdown rendering with syntax highlighting
- ⚡ **Advanced Features** - Sources display, AI modes, keyboard shortcuts, auto-titles
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile

## 🛠️ Tech Stack

### Frontend
- React.js (Vite)
- TailwindCSS + Typography Plugin
- Framer Motion (animations)
- React Markdown + Syntax Highlighter
- Axios for API calls

### Backend
- Node.js + Express.js
- OpenRouter/Groq API integration
- SerpAPI for web search
- CORS enabled
- Environment-based configuration

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- API Keys:
  - **LLaMA API**: OpenRouter (`sk-or-v1-...`) or Groq (`gsk_...`)
  - **Search API**: SerpAPI key

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/fearagencycontact-eng/llama-ai-chatbot.git
cd llama-ai-chatbot
```

### 2. Install Dependencies

**Option A: Use Installation Scripts**
```bash
# Windows
install.bat

# Unix/Linux/Mac
chmod +x install.sh
./install.sh
```

**Option B: Manual Installation**
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 3. Configure Environment Variables
```bash
cd backend
cp .env.example .env
# Edit .env with your API keys
```

**Required Environment Variables:**
```env
LLAMA_API_KEY=your_openrouter_or_groq_api_key_here
SEARCH_API_KEY=your_serpapi_key_here
PORT=5000
```

### 4. Start the Application

**Option A: Use Start Scripts**
```bash
# Windows
start.bat

# Unix/Linux/Mac
chmod +x start.sh
./start.sh
```

**Option B: Manual Start**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 5. Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## 🔑 API Keys Setup

### OpenRouter API (Recommended)
1. Visit https://openrouter.ai/
2. Create account and generate API key
3. Key format: `sk-or-v1-...`

### Groq API (Alternative)
1. Visit https://console.groq.com/
2. Create account and generate API key  
3. Key format: `gsk_...`

### SerpAPI (Required for Web Search)
1. Visit https://serpapi.com/
2. Sign up and get your API key
3. Free tier: 100 searches/month

## 🎯 Usage

### Chat Features
- **AI Modes**: Switch between Normal, Research, and Code modes
- **Web Search**: Ask current questions to get real-time information
- **Chat Management**: Create, rename, delete chat sessions
- **Message Actions**: Copy, edit, regenerate responses

### Keyboard Shortcuts
- `Ctrl + K` - New chat
- `Ctrl + Enter` - Send message
- `Enter` - Send message
- `Shift + Enter` - New line

### AI Modes
- **Normal Mode**: Balanced responses with web search
- **Research Mode**: Deep analysis with comprehensive search
- **Code Mode**: Optimized for programming questions

## 📁 Project Structure

```
llama-ai-chatbot/
├── backend/                 # Node.js Express API
│   ├── controllers/         # Business logic
│   ├── routes/             # API endpoints
│   ├── services/           # External integrations
│   └── utils/              # Helper functions
├── frontend/               # React application
│   └── src/
│       ├── components/     # UI components
│       ├── hooks/          # Custom React hooks
│       ├── pages/          # Page components
│       └── styles/         # CSS styles
├── install.sh/.bat         # Installation scripts
├── start.sh/.bat          # Startup scripts
└── verify-setup.js        # Setup verification
```

## 🔧 Development

### Available Scripts

**Backend:**
```bash
npm run dev     # Start development server
npm start       # Start production server
```

**Frontend:**
```bash
npm run dev     # Start development server
npm run build   # Build for production
npm run preview # Preview production build
```

### API Endpoints

- `POST /api/chat` - Send message and get AI response
- `POST /api/chat/title` - Generate chat title
- `GET /api/chat/health` - Health check
- `GET /api/history` - Get chat history
- `POST /api/history` - Create new chat
- `PUT /api/history/:id` - Update chat
- `DELETE /api/history/:id` - Delete chat

## 🚀 Deployment

### Environment Setup
1. Set environment variables in production
2. Use process manager (PM2) for Node.js
3. Configure reverse proxy (Nginx)
4. Enable HTTPS

### Docker Deployment (Optional)
```dockerfile
# Example Dockerfile structure
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Troubleshooting

### Common Issues

**API Key Errors:**
- Ensure correct API key format (OpenRouter: `sk-or-v1-...`, Groq: `gsk_...`)
- Check API key validity and credits

**Port Conflicts:**
- Backend default: 5000
- Frontend default: 5173
- Change ports in `.env` and `vite.config.js`

**Installation Issues:**
- Use Node.js v16 or higher
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and reinstall

### Verification
Run the setup verification script:
```bash
node verify-setup.js
```

## 📞 Support

For issues and questions:
- Create an issue on GitHub
- Check existing documentation
- Review troubleshooting section

---

**Built with ❤️ using React, Node.js, and LLaMA AI**