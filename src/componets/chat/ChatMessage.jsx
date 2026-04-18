import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, User, Loader2, Download } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function ChatMessage({ message, pfp }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 py-4 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {/* AI avatar */}
      {!isUser && (
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 mt-1 shadow-md shadow-primary/20">
          <Sparkles className="w-3.5 h-3.5 text-white" />
        </div>
      )}

      <div className={`max-w-[80%] flex flex-col gap-2 ${isUser ? 'items-end' : 'items-start'}`}>
        {/* Attached image shown above text bubble */}
        {isUser && message.imageUrl && (
          <img
            src={message.imageUrl}
            alt="Attached"
            className="h-32 w-32 object-cover rounded-xl border border-border/60"
          />
        )}

        {/* Message content */}
        {message.type === 'image' ? (
          <div className="rounded-2xl overflow-hidden border border-border/60">
            {message.generating ? (
              <div className="w-72 h-72 bg-card flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-8 h-8 text-accent animate-spin" />
                <p className="text-sm text-muted-foreground">Generating image…</p>
              </div>
            ) : (
              <div className="relative group">
                <img src={message.content} alt="Generated" className="w-full max-w-sm rounded-2xl" />
                <a
                  href={message.content}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur rounded-lg p-2"
                >
                  <Download className="w-4 h-4 text-white" />
                </a>
              </div>
            )}
          </div>
        ) : message.type === 'error' ? (
          <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-2.5 rounded-2xl text-sm">
            {message.content}
          </div>
        ) : isUser ? (
          message.content ? (
            <div className="bg-primary text-primary-foreground px-4 py-2.5 rounded-2xl rounded-tr-sm text-sm leading-relaxed">
              {message.content}
            </div>
          ) : null
        ) : (
          <div className="text-sm leading-relaxed prose prose-invert prose-sm max-w-none">
            {message.streaming && !message.content ? (
              <div className="flex gap-1 items-center h-6">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            ) : (
              <ReactMarkdown>{message.content}</ReactMarkdown>
            )}
          </div>
        )}
      </div>

      {/* User avatar with pfp support */}
      {isUser && (
        <div className="w-7 h-7 rounded-full overflow-hidden border border-border bg-secondary flex items-center justify-center flex-shrink-0 mt-1">
          {pfp ? (
            <img src={pfp} alt="You" className="w-full h-full object-cover" />
          ) : (
            <User className="w-3.5 h-3.5 text-muted-foreground" />
          )}
        </div>
      )}
    </motion.div>
  );
}