# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
No authentication required for this demo version.

---

## Chat Endpoints

### Send Message
Send a message and get AI response with web search enhancement.

**Endpoint:** `POST /chat`

**Request Body:**
```json
{
  "message": "What are the latest developments in AI?",
  "chatId": "chat-123456789",
  "mode": "normal"
}
```

**Parameters:**
- `message` (string, required): User message content
- `chatId` (string, optional): Chat session ID
- `mode` (string, optional): AI mode - "normal", "research", or "code"

**Response:**
```json
{
  "message": "Based on recent developments...",
  "sources": [
    {
      "title": "Latest AI Breakthrough",
      "url": "https://example.com/article",
      "snippet": "Recent research shows..."
    }
  ],
  "mode": "normal",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

**Status Codes:**
- `200`: Success
- `400`: Invalid request (missing message)
- `500`: Server error (AI service failure)

---

### Generate Chat Title
Generate a title for a chat based on the first message.

**Endpoint:** `POST /chat/title`

**Request Body:**
```json
{
  "message": "How do I build a React app?"
}
```

**Response:**
```json
{
  "title": "Building React Applications"
}
```

---

### Health Check
Check the status of chat services.

**Endpoint:** `GET /chat/health`

**Response:**
```json
{
  "status": "healthy",
  "checks": {
    "llama": true,
    "search": true,
    "timestamp": "2024-01-15T10:30:00.000Z"
  }
}
```

---

## History Endpoints

### Get All Chats
Retrieve all chat sessions.

**Endpoint:** `GET /history`

**Response:**
```json
{
  "chats": [
    {
      "id": "chat-123456789",
      "title": "AI Development Discussion",
      "createdAt": "2024-01-15T10:00:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z",
      "messages": [
        {
          "id": "msg-123",
          "role": "user",
          "content": "Tell me about AI",
          "timestamp": "2024-01-15T10:00:00.000Z"
        }
      ]
    }
  ]
}
```

---

### Get Specific Chat
Retrieve a specific chat by ID.

**Endpoint:** `GET /history/:id`

**Response:**
```json
{
  "chat": {
    "id": "chat-123456789",
    "title": "AI Development Discussion",
    "createdAt": "2024-01-15T10:00:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z",
    "messages": []
  }
}
```

**Status Codes:**
- `200`: Success
- `404`: Chat not found

---

### Create New Chat
Create a new chat session.

**Endpoint:** `POST /history`

**Request Body:**
```json
{
  "title": "New Discussion",
  "message": "Hello, AI!"
}
```

**Parameters:**
- `title` (string, optional): Chat title
- `message` (string, optional): Initial message

**Response:**
```json
{
  "chat": {
    "id": "chat-987654321",
    "title": "New Discussion",
    "createdAt": "2024-01-15T11:00:00.000Z",
    "updatedAt": "2024-01-15T11:00:00.000Z",
    "messages": []
  },
  "message": "Chat created successfully"
}
```

---

### Update Chat
Update chat title or add a message.

**Endpoint:** `PUT /history/:id`

**Request Body:**
```json
{
  "title": "Updated Chat Title",
  "message": "New message content",
  "role": "user"
}
```

**Parameters:**
- `title` (string, optional): New chat title
- `message` (string, optional): Message to add
- `role` (string, optional): Message role - "user" or "assistant"

---

### Delete Chat
Delete a chat session.

**Endpoint:** `DELETE /history/:id`

**Response:**
```json
{
  "message": "Chat deleted successfully"
}
```

---

### Add Message to Chat
Add a message to an existing chat.

**Endpoint:** `POST /history/:id/messages`

**Request Body:**
```json
{
  "content": "This is a new message",
  "role": "user",
  "sources": []
}
```

**Parameters:**
- `content` (string, required): Message content
- `role` (string, optional): "user" or "assistant"
- `sources` (array, optional): Source links for assistant messages

---

### Get Chat Statistics
Get statistics about all chats.

**Endpoint:** `GET /history/stats`

**Response:**
```json
{
  "stats": {
    "totalChats": 5,
    "totalMessages": 23,
    "averageMessagesPerChat": 5,
    "timestamp": "2024-01-15T11:00:00.000Z"
  }
}
```

---

### Clear All History
Delete all chat sessions.

**Endpoint:** `DELETE /history`

**Response:**
```json
{
  "message": "All chat history cleared successfully"
}
```

---

## AI Modes

### Normal Mode
- Balanced responses with web search enhancement
- Good for general questions and conversations
- Moderate search depth (5 results)

### Research Mode
- Comprehensive analysis with deep web search
- Multiple search queries for thorough coverage
- Enhanced search results (up to 8 sources)
- Detailed explanations and multiple perspectives

### Code Mode
- Optimized for programming questions
- Code-focused search queries
- Syntax highlighting and code examples
- Best practices and documentation links

---

## Error Responses

All endpoints may return these error formats:

**400 Bad Request:**
```json
{
  "error": "Message is required and must be a string"
}
```

**404 Not Found:**
```json
{
  "error": "Chat not found"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Failed to generate response",
  "message": "AI service error: Rate limit exceeded"
}
```

---

## Rate Limits

- No rate limits in demo version
- Production deployment should implement:
  - 60 requests per minute per IP
  - 1000 requests per hour per IP
  - Message length limit: 4000 characters

---

## WebSocket Support

WebSocket support for real-time streaming is planned for future versions:

```javascript
// Future WebSocket endpoint
ws://localhost:5000/ws/chat

// Message format
{
  "type": "message",
  "chatId": "chat-123",
  "content": "Hello"
}

// Response format
{
  "type": "response",
  "chatId": "chat-123",
  "content": "Hello! How can I help?",
  "partial": false
}
```

---

## External APIs Used

### Groq API (LLaMA)
- **Endpoint:** `https://api.groq.com/openai/v1/chat/completions`
- **Model:** `llama-3.1-70b-versatile`
- **Rate Limits:** Varies by plan
- **Documentation:** https://console.groq.com/docs

### SerpAPI (Google Search)
- **Endpoint:** `https://serpapi.com/search`
- **Engine:** Google
- **Rate Limits:** 100 searches/month (free tier)
- **Documentation:** https://serpapi.com/search-api

---

## Development Notes

### Local Storage Schema
Frontend uses localStorage with this structure:

```javascript
// Key: 'chatbot-chats'
[
  {
    "id": "chat-123456789",
    "title": "Chat Title",
    "createdAt": "2024-01-15T10:00:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z",
    "messages": [
      {
        "id": "msg-123",
        "role": "user|assistant",
        "content": "Message content",
        "sources": [], // Only for assistant messages
        "timestamp": "2024-01-15T10:00:00.000Z"
      }
    ]
  }
]
```

### Environment Variables
Required environment variables in `backend/.env`:

```bash
LLAMA_API_KEY=your_groq_api_key_here
SEARCH_API_KEY=your_serpapi_key_here
PORT=5000
```