import React, { useState } from 'react';
import { Copy, Edit3, RotateCcw, Check } from 'lucide-react';

const MessageActions = ({ message, onCopy, onEdit, onRegenerate, showRegenerate }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      onCopy?.(message);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy message:', error);
    }
  };

  const handleEdit = () => {
    onEdit?.(message);
  };

  const handleRegenerate = () => {
    onRegenerate?.(message);
  };

  return (
    <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
      {/* Copy Button */}
      <button
        onClick={handleCopy}
        className="flex items-center gap-1 px-2 py-1 text-xs text-text-muted hover:text-text-primary hover:bg-sidebar rounded transition-colors"
        title="Copy message"
      >
        {copied ? (
          <>
            <Check size={12} className="text-success" />
            <span className="text-success">Copied</span>
          </>
        ) : (
          <>
            <Copy size={12} />
            <span>Copy</span>
          </>
        )}
      </button>

      {/* Edit Button */}
      <button
        onClick={handleEdit}
        className="flex items-center gap-1 px-2 py-1 text-xs text-text-muted hover:text-text-primary hover:bg-sidebar rounded transition-colors"
        title="Edit prompt"
      >
        <Edit3 size={12} />
        <span>Edit</span>
      </button>

      {/* Regenerate Button */}
      {showRegenerate && (
        <button
          onClick={handleRegenerate}
          className="flex items-center gap-1 px-2 py-1 text-xs text-text-muted hover:text-text-primary hover:bg-sidebar rounded transition-colors"
          title="Regenerate response"
        >
          <RotateCcw size={12} />
          <span>Regenerate</span>
        </button>
      )}
    </div>
  );
};

export default MessageActions;