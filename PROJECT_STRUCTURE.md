# Project Structure

```
real-time-ai-search-chatbot/
├── README.md                    # Main documentation
├── PROJECT_STRUCTURE.md         # This file
├── install.sh                   # Unix installation script
├── install.bat                  # Windows installation script
├── start.sh                     # Unix startup script
├── start.bat                    # Windows startup script
│
├── backend/                     # Node.js Express Backend
│   ├── package.json            # Backend dependencies
│   ├── server.js               # Main server file
│   ├── .env.example            # Environment variables template
│   │
│   ├── routes/                 # API route definitions
│   │   ├── chatRoutes.js       # Chat-related endpoints
│   │   └── historyRoutes.js    # Chat history endpoints
│   │
│   ├── controllers/            # Business logic controllers
│   │   ├── chatController.js   # Chat message handling
│   │   └── historyController.js # Chat history management
│   │
│   ├── services/               # External service integrations
│   │   ├── llamaService.js     # LLaMA API integration
│   │   └── searchService.js    # SerpAPI integration
│   │
│   └── utils/                  # Utility functions
│       └── promptBuilder.js    # Prompt construction utilities
│
└── frontend/                   # React Frontend
    ├── package.json           # Frontend dependencies
    ├── vite.config.js         # Vite configuration
    ├── tailwind.config.js     # Tailwind CSS configuration
    ├── postcss.config.js      # PostCSS configuration
    ├── .eslintrc.cjs          # ESLint configuration
    ├── index.html             # Main HTML template
    │
    ├── public/                # Static assets
    │   └── vite.svg           # Vite logo
    │
    └── src/                   # Source code
        ├── main.jsx           # Application entry point
        ├── App.jsx            # Root component
        │
        ├── styles/            # CSS styles
        │   └── index.css      # Global styles with Tailwind
        │
        ├── pages/             # Page components
        │   └── ChatPage.jsx   # Main chat interface
        │
        ├── components/        # Reusable UI components
        │   ├── Sidebar.jsx    # Chat history sidebar
        │   ├── ChatWindow.jsx # Main chat display area
        │   ├── Message.jsx    # Individual message component
        │   ├── MessageActions.jsx # Message action buttons
        │   └── ChatInput.jsx  # Message input component
        │
        └── hooks/             # Custom React hooks
            └── useChat.js     # Chat state management hook
```

## Key Features by File

### Backend Files

- **server.js**: Express server setup with middleware and route mounting
- **chatController.js**: Handles chat messages, AI responses, and title generation
- **historyController.js**: Manages chat history CRUD operations
- **llamaService.js**: LLaMA API integration with different modes (normal, research, code)
- **searchService.js**: SerpAPI integration for real-time web search
- **promptBuilder.js**: Constructs enhanced prompts with search context

### Frontend Files

- **useChat.js**: Central state management for all chat functionality
- **ChatPage.jsx**: Main page layout and keyboard shortcuts
- **Sidebar.jsx**: Chat history, AI mode selection, and chat management
- **ChatWindow.jsx**: Message display with empty state and loading indicators
- **Message.jsx**: Individual message rendering with markdown and syntax highlighting
- **MessageActions.jsx**: Copy, edit, and regenerate functionality
- **ChatInput.jsx**: Message input with auto-resize and keyboard shortcuts

## Technology Integration

### AI & Search
- **LLaMA Integration**: Groq API with llama-3.1-70b-versatile model
- **Web Search**: SerpAPI for real-time Google search results
- **Prompt Enhancement**: Combines user queries with search context

### UI/UX
- **Design System**: ChatGPT-inspired dark theme
- **Animations**: Framer Motion for smooth transitions
- **Markdown**: React Markdown with syntax highlighting
- **Responsive**: Mobile-friendly responsive design

### Data Management
- **Local Storage**: Client-side chat history persistence
- **Memory Storage**: Server-side session management (demo)
- **Real-time**: Immediate UI updates with optimistic rendering

## API Endpoints

### Chat Endpoints (`/api/chat`)
- `POST /` - Send message and get AI response
- `POST /title` - Generate chat title
- `GET /health` - Service health check

### History Endpoints (`/api/history`)
- `GET /` - Get all chats
- `GET /:id` - Get specific chat
- `POST /` - Create new chat
- `PUT /:id` - Update chat
- `DELETE /:id` - Delete chat
- `POST /:id/messages` - Add message to chat
- `GET /stats` - Get chat statistics