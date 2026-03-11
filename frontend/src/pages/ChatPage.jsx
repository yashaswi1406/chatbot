import React, { useEffect, useCallback } from 'react';
import { useChat } from '../hooks/useChat';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/ChatWindow';
import ChatInput from '../components/ChatInput';

const ChatPage = () => {
  const {
    chats,
    currentChatId,
    messages,
    isLoading,
    aiMode,
    error,
    createNewChat,
    switchToChat,
    updateChatTitle,
    deleteChat,
    sendMessage,
    regenerateResponse,
    setAiMode
  } = useChat();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl+K or Cmd+K for new chat
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        createNewChat();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [createNewChat]);

  // Message handlers
  const handleSendMessage = useCallback(async (message) => {
    await sendMessage(message);
  }, [sendMessage]);

  const handleCopyMessage = useCallback((message) => {
    console.log('Message copied:', message.id);
  }, []);

  const handleEditMessage = useCallback((message) => {
    // In a full implementation, this would open an edit dialog
    // For now, we'll just log it
    console.log('Edit message:', message.id);
  }, []);

  const handleRegenerateResponse = useCallback(async () => {
    await regenerateResponse();
  }, [regenerateResponse]);

  // Error display
  useEffect(() => {
    if (error) {
      console.error('Chat error:', error);
      // In a full implementation, you might show a toast notification
    }
  }, [error]);

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar
        chats={chats}
        currentChatId={currentChatId}
        onNewChat={createNewChat}
        onSwitchChat={switchToChat}
        onDeleteChat={deleteChat}
        onUpdateTitle={updateChatTitle}
        aiMode={aiMode}
        onModeChange={setAiMode}
      />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Window */}
        <ChatWindow
          messages={messages}
          isLoading={isLoading}
          onCopyMessage={handleCopyMessage}
          onEditMessage={handleEditMessage}
          onRegenerateResponse={handleRegenerateResponse}
          aiMode={aiMode}
        />

        {/* Chat Input */}
        <ChatInput
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          disabled={false}
        />
      </div>

      {/* Error Toast (if needed) */}
      {error && (
        <div className="fixed bottom-4 right-4 bg-error text-white px-4 py-2 rounded-lg shadow-lg z-50">
          <p className="text-sm">{error}</p>
        </div>
      )}
    </div>
  );
};

export default ChatPage;