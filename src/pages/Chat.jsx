import React, { useState, useRef, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Send, ImageIcon, MessageSquare, Paperclip, Loader2, Download, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ChatMessage from '@/components/chat/ChatMessage';
import ModelSwitcher from '@/components/chat/ModelSwitcher';
import Sidebar from '@/components/chat/Sidebar';
import ImageUploadPreview from '@/components/chat/ImageUploadPreview';

// Detect if running inside Base44 editor (iframe preview)
const isEditorPreview = window.self !== window.top;

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('chat'); // 'chat' | 'image'
  const [webSearch, setWebSearch] = useState(false);
  const [attachedImage, setAttachedImage] = useState(null);
  const [pfp, setPfp] = useState(null);
  const [userName, setUserName] = useState('');
  const [user, setUser] = useState(null);
  const [conversations] = useState([{ id: 1, title: 'New conversation', active: true }]);
  const bottomRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleAttach = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const localUrl = URL.createObjectURL(file);
    setAttachedImage({ url: localUrl, file });
    setMode('image');
    e.target.value = '';
  };

  const handleSend = async () => {
    if ((!input.trim() && !attachedImage) || loading) return;
    const userText = input.trim();
    const img = attachedImage;
    setInput('');
    setAttachedImage(null);

    setMessages(prev => [...prev, {
      role: 'user',
      content: userText,
      type: 'text',
      imageUrl: img?.url || null,
    }]);
    setLoading(true);

    if (mode === 'image') {
      setMessages(prev => [...prev, { role: 'assistant', content: '', type: 'image', generating: true }]);
      try {
        let uploadedUrl = null;
        if (img?.file) {
          const { file_url } = await base44.integrations.Core.UploadFile({ file: img.file });
          uploadedUrl = file_url;
        }
        const result = await base44.integrations.Core.GenerateImage({
          prompt: userText || 'Edit or enhance this image',
          existing_image_urls: uploadedUrl ? [uploadedUrl] : undefined,
        });
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: 'assistant', content: result.url, type: 'image', generating: false };
          return updated;
        });
      } catch (e) {
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: 'assistant', content: 'Failed to generate image. Please try again.', type: 'error' };
          return updated;
        });
      }
    } else {
      setMessages(prev => [...prev, { role: 'assistant', content: '', type: 'text', streaming: true }]);
      try {
        const history = messages
          .filter(m => m.type === 'text' && m.role !== undefined)
          .map(m => `${m.role === 'user' ? 'User' : 'FlayerAI'}: ${m.content}`)
          .join('\n');

        const prompt = history
          ? `${history}\nUser: ${userText}\nFlayerAI:`
          : `You are FlayerAI, a brilliant, helpful, and eloquent AI assistant. Be concise yet insightful.\n\nUser: ${userText}\nFlayerAI:`;

        const response = await base44.integrations.Core.InvokeLLM({
          prompt,
          add_context_from_internet: webSearch,
        });
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: 'assistant', content: response, type: 'text', streaming: false };
          return updated;
        });
      } catch (e) {
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: 'assistant', content: 'Something went wrong. Try again.', type: 'error' };
          return updated;
        });
      }
    }
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const newChat = () => {
    setMessages([]);
    setInput('');
    setAttachedImage(null);
  };

  const canSend = (input.trim() || attachedImage) && !loading;
  const isOwner = user?.email === 'wow971307@gmail.com';

  return (
    <div className="dark flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar
        conversations={conversations}
        onNew={newChat}
        pfp={pfp}
        setPfp={setPfp}
        userName={userName}
        setUserName={setUserName}
      />

      <div className="flex flex-col flex-1 min-w-0">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/60 backdrop-blur bg-background/80">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-medium">Flayer<span className="text-primary">AI</span></span>
          </div>
          <div className="flex items-center gap-3">
            <ModelSwitcher />
            {/* Download Source — only in editor iframe preview for owner */}
            {isOwner && isEditorPreview && (
              <a
                href={`https://base44.com/apps/${window.location.hostname.split('.')[0]}/code`}
                target="_top"
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
              >
                <Download className="w-3 h-3" /> Download Source
              </a>
            )}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 md:px-0">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-6 text-center px-6">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl shadow-primary/30"
              >
                <Sparkles className="w-8 h-8 text-white" />
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <h2 className="font-serif text-3xl mb-2">How can I help you?</h2>
                <p className="text-muted-foreground">Chat, generate, or edit images with FlayerAI.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg w-full"
              >
                {[
                  { text: 'Explain quantum computing simply', m: 'chat' },
                  { text: 'Write a poem about the ocean', m: 'chat' },
                  { text: 'Generate a futuristic city at night', m: 'image' },
                  { text: 'Upload an image to edit it', m: 'image' },
                ].map(s => (
                  <button
                    key={s.text}
                    onClick={() => { setInput(s.text); setMode(s.m); }}
                    className="text-left px-4 py-3 rounded-xl border border-border/80 bg-card/50 hover:bg-card transition-colors text-sm text-muted-foreground hover:text-foreground"
                  >
                    {s.text}
                  </button>
                ))}
              </motion.div>

              {/* Download button on start screen — only editor preview + owner */}
              {isOwner && isEditorPreview && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                  <a
                    href={`https://base44.com/apps/${window.location.hostname.split('.')[0]}/code`}
                    target="_top"
                    className="flex items-center gap-2 text-sm px-5 py-2.5 rounded-full border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                  >
                    <Download className="w-4 h-4" /> Download Source Code
                  </a>
                </motion.div>
              )}
            </div>
          ) : (
            <div className="max-w-3xl mx-auto py-8 space-y-2">
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => (
                  <ChatMessage key={i} message={msg} pfp={pfp} />
                ))}
              </AnimatePresence>
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="px-4 pb-6 pt-3 bg-gradient-to-t from-background via-background to-transparent">
          <div className="max-w-3xl mx-auto">
            {/* Mode toggle + web search */}
            <div className="flex gap-2 mb-3 flex-wrap">
              <button
                onClick={() => setMode('chat')}
                className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-colors ${mode === 'chat' ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground'}`}
              >
                <MessageSquare className="w-3 h-3" /> Chat
              </button>
              <button
                onClick={() => setMode('image')}
                className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-colors ${mode === 'image' ? 'border-accent bg-accent/10 text-accent' : 'border-border text-muted-foreground hover:text-foreground'}`}
              >
                <ImageIcon className="w-3 h-3" /> Image
              </button>
              {mode === 'chat' && (
                <button
                  onClick={() => setWebSearch(w => !w)}
                  className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-colors ${webSearch ? 'border-green-500 bg-green-500/10 text-green-400' : 'border-border text-muted-foreground hover:text-foreground'}`}
                >
                  <Globe className="w-3 h-3" /> Web Search
                </button>
              )}
            </div>

            <div className="bg-card border border-border/80 rounded-2xl px-4 py-3 shadow-xl shadow-black/20">
              {attachedImage && (
                <ImageUploadPreview
                  imageUrl={attachedImage.url}
                  onRemove={() => setAttachedImage(null)}
                />
              )}

              <div className="flex items-end gap-3">
                <button
                  onClick={() => fileRef.current?.click()}
                  className="flex-shrink-0 mb-0.5 text-muted-foreground hover:text-accent transition-colors"
                  title="Attach image to edit"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAttach} />

                <Textarea
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    attachedImage
                      ? 'Describe how to edit this image…'
                      : mode === 'image'
                      ? 'Describe the image you want to generate…'
                      : webSearch
                      ? 'Ask anything — searching the web…'
                      : 'Message FlayerAI…'
                  }
                  className="flex-1 resize-none border-0 bg-transparent p-0 text-sm leading-relaxed focus-visible:ring-0 min-h-[24px] max-h-[200px] text-foreground placeholder:text-muted-foreground"
                  rows={1}
                />

                <Button
                  onClick={handleSend}
                  disabled={!canSend}
                  size="icon"
                  className={`h-8 w-8 rounded-xl flex-shrink-0 transition-all ${mode === 'image' ? 'bg-accent hover:bg-accent/90 text-accent-foreground' : 'bg-primary hover:bg-primary/90 text-primary-foreground'} disabled:opacity-30`}
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            <p className="text-center text-xs text-muted-foreground/50 mt-2">FlayerAI · FlayerAI.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}