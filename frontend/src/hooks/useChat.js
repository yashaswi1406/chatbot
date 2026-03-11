import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const API_BASE_URL = '/api';

export const useChat = () => {
  const [chats, setChats] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [aiMode, setAiMode] = useState('normal');
  const [error, setError] = useState(null);

  // Load chats from localStorage on mount
  useEffect(() => {
    const savedChats = localStorage.getItem('chatbot-chats');
    if (savedChats) {
      try {
        const parsedChats = JSON.parse(savedChats);
        setChats(parsedChats);
        
        // Load the most recent chat
        if (parsedChats.length > 0) {
          const mostRecent = parsedChats[0];
          setCurrentChatId(mostRecent.id);
          setMessages(mostRecent.messages || []);
        }
      } catch (error) {
        console.error('Failed to load chats from localStorage:', error);
      }
    }
  }, []);

  // Save chats to localStorage whenever chats change
  useEffect(() => {
    if (chats.length > 0) {
      localStorage.setItem('chatbot-chats', JSON.stringify(chats));
    }
  }, [chats]);

  // Create new chat
  const createNewChat = useCallback(() => {
    const newChatId = `chat-${Date.now()}`;
    const newChat = {
      id: newChatId,
      title: 'New Chat',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: []
    };

    setChats(prev => [newChat, ...prev]);
    setCurrentChatId(newChatId);
    setMessages([]);
    setError(null);

    return newChatId;
  }, []);

  // Switch to existing chat
  const switchToChat = useCallback((chatId) => {
    const chat = chats.find(c => c.id === chatId);
    if (chat) {
      setCurrentChatId(chatId);
      setMessages(chat.messages || []);
      setError(null);
    }
  }, [chats]);

  // Update chat title
  const updateChatTitle = useCallback((chatId, newTitle) => {
    setChats(prev => prev.map(chat => 
      chat.id === chatId 
        ? { ...chat, title: newTitle, updatedAt: new Date().toISOString() }
        : chat
    ));
  }, []);

  // Delete chat
  const deleteChat = useCallback((chatId) => {
    setChats(prev => {
      const filtered = prev.filter(chat => chat.id !== chatId);
      
      // If we deleted the current chat, switch to another or create new
      if (chatId === currentChatId) {
        if (filtered.length > 0) {
          setCurrentChatId(filtered[0].id);
          setMessages(filtered[0].messages || []);
        } else {
          setCurrentChatId(null);
          setMessages([]);
        }
      }
      
      return filtered;
    });
  }, [currentChatId]);

  // Send message and get AI response
  const sendMessage = useCallback(async (messageContent) => {
    if (!messageContent.trim()) return;

    setIsLoading(true);
    setError(null);

    // Ensure we have a current chat
    let chatId = currentChatId;
    if (!chatId) {
      chatId = createNewChat();
    }

    // Add user message immediately
    const userMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: messageContent.trim(),
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);

    try {
      // Call backend API
      const response = await axios.post(`${API_BASE_URL}/chat`, {
        message: messageContent.trim(),
        chatId,
        mode: aiMode
      });

      const { message: aiResponse, sources = [] } = response.data;

      // Add AI response
      const aiMessage = {
        id: `msg-${Date.now()}-ai`,
        role: 'assistant',
        content: aiResponse,
        sources,
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, aiMessage]);

      // Update chat in state
      const updatedMessages = [...messages, userMessage, aiMessage];
      setChats(prev => prev.map(chat => 
        chat.id === chatId 
          ? { 
              ...chat, 
              messages: updatedMessages,
              updatedAt: new Date().toISOString()
            }
          : chat
      ));

      // Auto-generate title for first message
      if (messages.length === 0) {
        try {
          const titleResponse = await axios.post(`${API_BASE_URL}/chat/title`, {
            message: messageContent.trim()
          });
          
          if (titleResponse.data.title) {
            updateChatTitle(chatId, titleResponse.data.title);
          }
        } catch (titleError) {
          console.warn('Failed to generate title:', titleError);
        }
      }

    } catch (error) {
      console.error('Failed to send message:', error);
      
      // Add error message
      const errorMessage = {
        id: `msg-${Date.now()}-error`,
        role: 'assistant',
        content: 'Sorry, I encountered an error while processing your message. Please try again.',
        isError: true,
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, errorMessage]);
      setError(error.response?.data?.message || error.message || 'Failed to send message');
    } finally {
      setIsLoading(false);
    }
  }, [currentChatId, messages, aiMode, createNewChat, updateChatTitle]);

  // Regenerate last AI response
  const regenerateResponse = useCallback(async () => {
    if (messages.length < 2) return;

    // Find the last user message
    const lastUserMessage = [...messages].reverse().find(msg => msg.role === 'user');
    if (!lastUserMessage) return;

    // Remove the last AI response
    setMessages(prev => {
      const lastAiIndex = prev.map(msg => msg.role).lastIndexOf('assistant');
      if (lastAiIndex !== -1) {
        return prev.slice(0, lastAiIndex);
      }
      return prev;
    });

    // Resend the last user message
    await sendMessage(lastUserMessage.content);
  }, [messages, sendMessage]);

  // Clear current chat
  const clearCurrentChat = useCallback(() => {
    if (currentChatId) {
      setMessages([]);
      setChats(prev => prev.map(chat => 
        chat.id === currentChatId 
          ? { ...chat, messages: [], updatedAt: new Date().toISOString() }
          : chat
      ));
    }
  }, [currentChatId]);

  return {
    // State
    chats,
    currentChatId,
    messages,
    isLoading,
    aiMode,
    error,

    // Actions
    createNewChat,
    switchToChat,
    updateChatTitle,
    deleteChat,
    sendMessage,
    regenerateResponse,
    clearCurrentChat,
    setAiMode,

    // Computed
    currentChat: chats.find(chat => chat.id === currentChatId) || null,
    hasChats: chats.length > 0
  };
};