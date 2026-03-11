const { v4: uuidv4 } = require('uuid');

class HistoryController {
  constructor() {
    // In-memory storage for demo purposes
    // In production, use a proper database
    this.chats = new Map();
  }

  /**
   * Get all chat history
   */
  async getHistory(req, res) {
    try {
      const chats = Array.from(this.chats.values())
        .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

      res.json({ chats });
    } catch (error) {
      console.error('Get history error:', error);
      res.status(500).json({ 
        error: 'Failed to retrieve chat history',
        message: error.message 
      });
    }
  }

  /**
   * Get specific chat by ID
   */
  async getChat(req, res) {
    try {
      const { id } = req.params;
      const chat = this.chats.get(id);

      if (!chat) {
        return res.status(404).json({ 
          error: 'Chat not found' 
        });
      }

      res.json({ chat });
    } catch (error) {
      console.error('Get chat error:', error);
      res.status(500).json({ 
        error: 'Failed to retrieve chat',
        message: error.message 
      });
    }
  }

  /**
   * Create new chat
   */
  async createChat(req, res) {
    try {
      const { title, message } = req.body;
      
      const chatId = uuidv4();
      const now = new Date().toISOString();

      const newChat = {
        id: chatId,
        title: title || 'New Chat',
        createdAt: now,
        updatedAt: now,
        messages: message ? [{
          id: uuidv4(),
          role: 'user',
          content: message,
          timestamp: now
        }] : []
      };

      this.chats.set(chatId, newChat);

      res.status(201).json({ 
        chat: newChat,
        message: 'Chat created successfully' 
      });
    } catch (error) {
      console.error('Create chat error:', error);
      res.status(500).json({ 
        error: 'Failed to create chat',
        message: error.message 
      });
    }
  }

  /**
   * Update chat (rename or add message)
   */
  async updateChat(req, res) {
    try {
      const { id } = req.params;
      const { title, message, role = 'user' } = req.body;

      const chat = this.chats.get(id);
      if (!chat) {
        return res.status(404).json({ 
          error: 'Chat not found' 
        });
      }

      // Update title if provided
      if (title) {
        chat.title = title;
      }

      // Add message if provided
      if (message) {
        const newMessage = {
          id: uuidv4(),
          role,
          content: message,
          timestamp: new Date().toISOString()
        };
        chat.messages.push(newMessage);
      }

      chat.updatedAt = new Date().toISOString();
      this.chats.set(id, chat);

      res.json({ 
        chat,
        message: 'Chat updated successfully' 
      });
    } catch (error) {
      console.error('Update chat error:', error);
      res.status(500).json({ 
        error: 'Failed to update chat',
        message: error.message 
      });
    }
  }

  /**
   * Delete chat
   */
  async deleteChat(req, res) {
    try {
      const { id } = req.params;

      if (!this.chats.has(id)) {
        return res.status(404).json({ 
          error: 'Chat not found' 
        });
      }

      this.chats.delete(id);

      res.json({ 
        message: 'Chat deleted successfully' 
      });
    } catch (error) {
      console.error('Delete chat error:', error);
      res.status(500).json({ 
        error: 'Failed to delete chat',
        message: error.message 
      });
    }
  }

  /**
   * Add message to existing chat
   */
  async addMessage(req, res) {
    try {
      const { id } = req.params;
      const { content, role = 'user', sources = [] } = req.body;

      if (!content) {
        return res.status(400).json({ 
          error: 'Message content is required' 
        });
      }

      const chat = this.chats.get(id);
      if (!chat) {
        return res.status(404).json({ 
          error: 'Chat not found' 
        });
      }

      const newMessage = {
        id: uuidv4(),
        role,
        content,
        sources,
        timestamp: new Date().toISOString()
      };

      chat.messages.push(newMessage);
      chat.updatedAt = new Date().toISOString();
      
      this.chats.set(id, chat);

      res.json({ 
        message: newMessage,
        chat 
      });
    } catch (error) {
      console.error('Add message error:', error);
      res.status(500).json({ 
        error: 'Failed to add message',
        message: error.message 
      });
    }
  }

  /**
   * Clear all chat history
   */
  async clearHistory(req, res) {
    try {
      this.chats.clear();
      
      res.json({ 
        message: 'All chat history cleared successfully' 
      });
    } catch (error) {
      console.error('Clear history error:', error);
      res.status(500).json({ 
        error: 'Failed to clear history',
        message: error.message 
      });
    }
  }

  /**
   * Get chat statistics
   */
  async getStats(req, res) {
    try {
      const totalChats = this.chats.size;
      const totalMessages = Array.from(this.chats.values())
        .reduce((sum, chat) => sum + chat.messages.length, 0);

      const stats = {
        totalChats,
        totalMessages,
        averageMessagesPerChat: totalChats > 0 ? Math.round(totalMessages / totalChats) : 0,
        timestamp: new Date().toISOString()
      };

      res.json({ stats });
    } catch (error) {
      console.error('Get stats error:', error);
      res.status(500).json({ 
        error: 'Failed to retrieve statistics',
        message: error.message 
      });
    }
  }
}

module.exports = new HistoryController();