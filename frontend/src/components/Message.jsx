import React from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { User, Bot, ExternalLink } from 'lucide-react';
import MessageActions from './MessageActions';

const Message = ({ message, onCopy, onEdit, onRegenerate, isLast }) => {
  const isUser = message.role === 'user';
  const isError = message.isError;

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const customComponents = {
    code({ node, inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || '');
      const language = match ? match[1] : '';

      if (!inline && language) {
        return (
          <div className="relative">
            <div className="flex items-center justify-between bg-sidebar border border-border rounded-t-lg px-4 py-2">
              <span className="text-xs text-text-muted font-medium">{language}</span>
            </div>
            <SyntaxHighlighter
              style={oneDark}
              language={language}
              PreTag="div"
              className="!mt-0 !rounded-t-none"
              customStyle={{
                margin: 0,
                background: '#14141B',
                border: '1px solid #2A2A32',
                borderTop: 'none',
              }}
              {...props}
            >
              {String(children).replace(/\n$/, '')}
            </SyntaxHighlighter>
          </div>
        );
      }

      return (
        <code className="bg-border text-text-primary px-1.5 py-0.5 rounded text-sm" {...props}>
          {children}
        </code>
      );
    },
    
    a({ href, children }) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:text-accent-hover underline inline-flex items-center gap-1"
        >
          {children}
          <ExternalLink size={12} />
        </a>
      );
    },

    blockquote({ children }) {
      return (
        <blockquote className="border-l-4 border-accent pl-4 py-2 my-4 bg-accent/5 rounded-r">
          {children}
        </blockquote>
      );
    },

    table({ children }) {
      return (
        <div className="overflow-x-auto my-4">
          <table className="min-w-full border-collapse border border-border rounded-lg">
            {children}
          </table>
        </div>
      );
    },

    th({ children }) {
      return (
        <th className="border border-border px-4 py-2 bg-sidebar text-left font-semibold">
          {children}
        </th>
      );
    },

    td({ children }) {
      return (
        <td className="border border-border px-4 py-2">
          {children}
        </td>
      );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`
        flex gap-4 p-6 
        ${isUser ? 'bg-transparent' : isError ? 'bg-error/5' : 'bg-assistant-message'}
        ${isUser ? 'flex-row-reverse' : 'flex-row'}
      `}
    >
      {/* Avatar */}
      <div className={`
        flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
        ${isUser 
          ? 'bg-accent text-white' 
          : isError 
            ? 'bg-error text-white'
            : 'bg-sidebar border border-border'
        }
      `}>
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </div>

      {/* Message Content */}
      <div className={`flex-1 min-w-0 ${isUser ? 'text-right' : 'text-left'}`}>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-medium text-text-primary">
            {isUser ? 'You' : 'Assistant'}
          </span>
          <span className="text-xs text-text-muted">
            {formatTimestamp(message.timestamp)}
          </span>
        </div>

        <div className={`
          message-content max-w-none
          ${isUser ? 'text-right' : 'text-left'}
          ${isError ? 'text-error' : ''}
        `}>
          {isUser ? (
            <p className="whitespace-pre-wrap">{message.content}</p>
          ) : (
            <ReactMarkdown components={customComponents}>
              {message.content}
            </ReactMarkdown>
          )}
        </div>

        {/* Sources */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="mt-4 p-3 bg-sidebar border border-border rounded-lg">
            <h4 className="text-sm font-medium text-text-primary mb-2">Sources:</h4>
            <div className="space-y-2">
              {message.sources.map((source, index) => (
                <div key={index} className="flex items-start gap-2">
                  <span className="text-xs text-accent font-medium mt-0.5">
                    {index + 1}.
                  </span>
                  <div className="flex-1 min-w-0">
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-accent hover:text-accent-hover underline block truncate"
                    >
                      {source.title}
                    </a>
                    {source.snippet && (
                      <p className="text-xs text-text-muted mt-1 line-clamp-2">
                        {source.snippet}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Message Actions */}
        {!isUser && (
          <MessageActions
            message={message}
            onCopy={onCopy}
            onEdit={onEdit}
            onRegenerate={onRegenerate}
            showRegenerate={isLast}
          />
        )}
      </div>
    </motion.div>
  );
};

export default Message;