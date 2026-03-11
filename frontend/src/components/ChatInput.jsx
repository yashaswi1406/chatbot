import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Loader2 } from 'lucide-react';

const ChatInput = ({ onSendMessage, isLoading, disabled }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
    }
  }, [message]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isLoading && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handlePaste = (e) => {
    // Handle file paste in the future
    const items = e.clipboardData?.items;
    if (items) {
      for (let item of items) {
        if (item.type.indexOf('image') !== -1) {
          // Handle image paste in future versions
          console.log('Image pasted - feature coming soon');
        }
      }
    }
  };

  return (
    <div className="border-t border-border bg-background p-4">
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
        <div className="relative flex items-end gap-3">
          {/* Attachment Button (placeholder) */}
          <button
            type="button"
            className="flex-shrink-0 p-2 text-text-muted hover:text-text-primary hover:bg-sidebar rounded-lg transition-colors"
            title="Attach file (coming soon)"
            disabled
          >
            <Paperclip size={20} />
          </button>

          {/* Message Input */}
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              onPaste={handlePaste}
              placeholder="Type your message... (Enter to send, Shift+Enter for new line)"
              className="w-full resize-none bg-sidebar border border-border rounded-lg px-4 py-3 pr-12 text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-colors"
              rows={1}
              disabled={disabled || isLoading}
              style={{ minHeight: '48px', maxHeight: '200px' }}
            />

            {/* Character count */}
            {message.length > 0 && (
              <div className="absolute bottom-1 right-14 text-xs text-text-muted">
                {message.length}
              </div>
            )}
          </div>

          {/* Send Button */}
          <button
            type="submit"
            disabled={!message.trim() || isLoading || disabled}
            className="flex-shrink-0 p-3 bg-accent hover:bg-accent-hover disabled:bg-border disabled:cursor-not-allowed text-white rounded-lg transition-colors"
            title="Send message (Ctrl+Enter)"
          >
            {isLoading ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <Send size={20} />
            )}
          </button>
        </div>

        {/* Keyboard shortcuts hint */}
        <div className="flex items-center justify-between mt-2 text-xs text-text-muted">
          <div className="flex items-center gap-4">
            <span>Press Enter to send, Shift+Enter for new line</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Ctrl+K for new chat</span>
            <span>Ctrl+Enter to send</span>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ChatInput;