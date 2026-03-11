import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  MessageSquare, 
  Trash2, 
  Edit3, 
  Check, 
  X,
  Settings,
  Brain,
  Search,
  Code
} from 'lucide-react';

const Sidebar = ({ 
  chats, 
  currentChatId, 
  onNewChat, 
  onSwitchChat, 
  onDeleteChat, 
  onUpdateTitle,
  aiMode,
  onModeChange 
}) => {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  const handleStartEdit = (chat) => {
    setEditingId(chat.id);
    setEditTitle(chat.title);
  };

  const handleSaveEdit = () => {
    if (editTitle.trim() && editingId) {
      onUpdateTitle(editingId, editTitle.trim());
    }
    setEditingId(null);
    setEditTitle('');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    return date.toLocaleDateString();
  };

  const modeIcons = {
    normal: Brain,
    research: Search,
    code: Code
  };

  const modeLabels = {
    normal: 'Normal',
    research: 'Research',
    code: 'Code'
  };

  return (
    <div className="w-80 bg-sidebar border-r border-border flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <button
          onClick={onNewChat}
          className="w-full btn-primary flex items-center gap-2 mb-4"
        >
          <Plus size={16} />
          New Chat
        </button>

        {/* AI Mode Selector */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-secondary">AI Mode</label>
          <div className="grid grid-cols-3 gap-1 p-1 bg-background rounded-lg">
            {Object.entries(modeLabels).map(([mode, label]) => {
              const Icon = modeIcons[mode];
              return (
                <button
                  key={mode}
                  onClick={() => onModeChange(mode)}
                  className={`
                    flex items-center justify-center gap-1 px-2 py-1.5 rounded text-xs font-medium transition-colors
                    ${aiMode === mode 
                      ? 'bg-accent text-white' 
                      : 'text-text-secondary hover:text-text-primary hover:bg-sidebar'
                    }
                  `}
                >
                  <Icon size={12} />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {chats.length === 0 ? (
          <div className="p-4 text-center text-text-muted">
            <MessageSquare size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">No chats yet</p>
            <p className="text-xs mt-1">Start a conversation to see your chat history</p>
          </div>
        ) : (
          <div className="p-2">
            <AnimatePresence>
              {chats.map((chat) => (
                <motion.div
                  key={chat.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`
                    group relative mb-2 rounded-lg transition-colors cursor-pointer
                    ${currentChatId === chat.id 
                      ? 'bg-accent/10 border border-accent/20' 
                      : 'hover:bg-background border border-transparent'
                    }
                  `}
                  onClick={() => onSwitchChat(chat.id)}
                >
                  <div className="p-3">
                    {editingId === chat.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          onKeyDown={handleKeyPress}
                          className="flex-1 bg-background border border-border rounded px-2 py-1 text-sm"
                          autoFocus
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSaveEdit();
                          }}
                          className="p-1 hover:bg-success/20 rounded text-success"
                        >
                          <Check size={14} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCancelEdit();
                          }}
                          className="p-1 hover:bg-error/20 rounded text-error"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-start justify-between">
                          <h3 className="font-medium text-sm text-text-primary truncate pr-2">
                            {chat.title}
                          </h3>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleStartEdit(chat);
                              }}
                              className="p-1 hover:bg-border rounded text-text-muted hover:text-text-primary"
                            >
                              <Edit3 size={12} />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onDeleteChat(chat.id);
                              }}
                              className="p-1 hover:bg-error/20 rounded text-text-muted hover:text-error"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-xs text-text-muted">
                            {chat.messages?.length || 0} messages
                          </p>
                          <p className="text-xs text-text-muted">
                            {formatDate(chat.updatedAt || chat.createdAt)}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-2 text-xs text-text-muted">
          <Settings size={12} />
          <span>AI Search Chatbot v1.0</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;