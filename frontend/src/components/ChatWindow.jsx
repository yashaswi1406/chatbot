import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Sparkles, Search, Code, Brain } from 'lucide-react';
import Message from './Message';

const ChatWindow = ({ 
  messages, 
  isLoading, 
  onCopyMessage, 
  onEditMessage, 
  onRegenerateResponse,
  aiMode 
}) => {
  const messagesEndRef = useRef(null);
  const containerRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Prompt suggestions for empty chat
  const promptSuggestions = [
    {
      icon: Sparkles,
      text: "What are the latest AI developments?",
      category: "AI News"
    },
    {
      icon: Search,
      text: "Explain quantum computing in simple terms",
      category: "Science"
    },
    {
      icon: Code,
      text: "Best React libraries for 2024",
      category: "Programming"
    },
    {
      icon: Brain,
      text: "How does machine learning work?",
      category: "Technology"
    }
  ];

  const handleSuggestionClick = (suggestion) => {
    // This would trigger sending the suggestion as a message
    // For now, we'll just copy it to clipboard or show it somehow
    navigator.clipboard.writeText(suggestion.text);
  };

  const getModeInfo = () => {
    switch (aiMode) {
      case 'research':
        return {
          icon: Search,
          label: 'Research Mode',
          description: 'Deep analysis with comprehensive web search'
        };
      case 'code':
        return {
          icon: Code,
          label: 'Code Mode',
          description: 'Optimized for programming questions and examples'
        };
      default:
        return {
          icon: Brain,
          label: 'Normal Mode',
          description: 'Balanced responses with web search enhancement'
        };
    }
  };

  const modeInfo = getModeInfo();
  const ModeIcon = modeInfo.icon;

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Mode Indicator */}
      <div className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-3">
          <div className="flex items-center gap-2">
            <ModeIcon size={16} className="text-accent" />
            <span className="text-sm font-medium text-text-primary">{modeInfo.label}</span>
            <span className="text-xs text-text-muted">• {modeInfo.description}</span>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto"
      >
        {messages.length === 0 ? (
          /* Empty State */
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="max-w-2xl mx-auto text-center">
              <div className="mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Sparkles size={32} className="text-white" />
                </div>
                <h1 className="text-2xl font-bold text-text-primary mb-2">
                  AI Search Chatbot
                </h1>
                <p className="text-text-secondary">
                  Powered by LLaMA AI with real-time web search capabilities
                </p>
              </div>

              {/* Prompt Suggestions */}
              <div className="space-y-3">
                <h2 className="text-lg font-semibold text-text-primary mb-4">
                  Try asking about:
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {promptSuggestions.map((suggestion, index) => {
                    const Icon = suggestion.icon;
                    return (
                      <motion.button
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="p-4 bg-sidebar hover:bg-border border border-border rounded-lg text-left transition-colors group"
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                            <Icon size={16} className="text-accent" />
                          </div>
                          <div className="flex-1">
                            <div className="text-xs text-accent font-medium mb-1">
                              {suggestion.category}
                            </div>
                            <div className="text-sm text-text-primary">
                              {suggestion.text}
                            </div>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Features */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="p-3 bg-sidebar/50 rounded-lg">
                  <Search size={16} className="text-accent mx-auto mb-2" />
                  <div className="font-medium text-text-primary">Real-time Search</div>
                  <div className="text-text-muted text-xs">Current web information</div>
                </div>
                <div className="p-3 bg-sidebar/50 rounded-lg">
                  <Brain size={16} className="text-accent mx-auto mb-2" />
                  <div className="font-medium text-text-primary">LLaMA AI</div>
                  <div className="text-text-muted text-xs">Advanced language model</div>
                </div>
                <div className="p-3 bg-sidebar/50 rounded-lg">
                  <Code size={16} className="text-accent mx-auto mb-2" />
                  <div className="font-medium text-text-primary">Code Support</div>
                  <div className="text-text-muted text-xs">Programming assistance</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Messages */
          <div className="max-w-4xl mx-auto w-full">
            <AnimatePresence>
              {messages.map((message, index) => (
                <div key={message.id} className="group">
                  <Message
                    message={message}
                    onCopy={onCopyMessage}
                    onEdit={onEditMessage}
                    onRegenerate={onRegenerateResponse}
                    isLast={index === messages.length - 1}
                  />
                </div>
              ))}
            </AnimatePresence>

            {/* Loading Indicator */}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-4 p-6 bg-assistant-message"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sidebar border border-border flex items-center justify-center">
                  <Brain size={16} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-text-primary">Assistant</span>
                    <Loader2 size={12} className="animate-spin text-accent" />
                  </div>
                  <div className="flex items-center gap-2 text-text-muted">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                    <span className="text-sm">Thinking...</span>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatWindow;