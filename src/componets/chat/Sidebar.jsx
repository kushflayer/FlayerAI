import React, { useState } from 'react';
import { Sparkles, Plus, MessageSquare, X, Menu, User, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import ProfileModal from '@/components/chat/ProfileModal';

export default function Sidebar({ conversations, onNew, pfp, setPfp, userName, setUserName }) {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-card border border-border"
        onClick={() => setOpen(o => !o)}
      >
        {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </button>

      {/* Overlay */}
      {open && (
        <div className="md:hidden fixed inset-0 bg-black/60 z-40" onClick={() => setOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:relative inset-y-0 left-0 z-40 w-64 bg-card border-r border-border/60 flex flex-col
        transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="px-4 py-5 border-b border-border/60">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-medium text-sm">Flayer<span className="text-primary">AI</span></span>
          </Link>
        </div>

        {/* New chat */}
        <div className="p-3">
          <Button
            onClick={onNew}
            variant="outline"
            className="w-full gap-2 border-border bg-transparent hover:bg-secondary text-sm justify-start"
          >
            <Plus className="w-4 h-4" /> New chat
          </Button>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto px-2 pb-4">
          <p className="px-2 py-2 text-[10px] uppercase tracking-widest text-muted-foreground/60">Recent</p>
          {conversations.map(c => (
            <button
              key={c.id}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left transition-colors ${c.active ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'}`}
            >
              <MessageSquare className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{c.title}</span>
            </button>
          ))}
        </div>

        {/* Profile section */}
        <div className="p-3 border-t border-border/60">
          <button
            onClick={() => setProfileOpen(true)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-secondary transition-colors group"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border border-border bg-secondary flex items-center justify-center flex-shrink-0">
              {pfp ? (
                <img src={pfp} alt="pfp" className="w-full h-full object-cover" />
              ) : (
                <User className="w-4 h-4 text-muted-foreground" />
              )}
            </div>
            <div className="flex-1 text-left min-w-0">
              <p className="text-sm font-medium truncate">{userName || 'My Profile'}</p>
              <p className="text-[10px] text-muted-foreground font-mono">FlayerAI.com</p>
            </div>
            <Settings className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>
      </aside>

      <ProfileModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        pfp={pfp}
        setPfp={setPfp}
        userName={userName}
        setUserName={setUserName}
      />
    </>
  );
}