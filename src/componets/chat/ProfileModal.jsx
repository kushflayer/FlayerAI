import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera, User, Loader2, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';

export default function ProfileModal({ open, onClose, pfp, setPfp, userName, setUserName }) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [nameInput, setNameInput] = useState(userName || '');
  const [saved, setSaved] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    setPfp(file_url);
    setUploading(false);
  };

  const handleSave = () => {
    if (nameInput.trim()) setUserName(nameInput.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSaveImage = () => {
    if (!pfp) return;
    const link = document.createElement('a');
    link.href = pfp;
    link.download = 'profile-picture.png';
    link.target = '_blank';
    link.click();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-card border border-border rounded-2xl w-full max-w-sm p-6 pointer-events-auto shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold">Your Profile</h2>
                <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Avatar picker */}
              <div className="flex flex-col items-center gap-3 mb-6">
                <div className="relative group">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary/40 bg-secondary flex items-center justify-center">
                    {pfp ? (
                      <img src={pfp} alt="pfp" className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-10 h-10 text-muted-foreground" />
                    )}
                  </div>
                  <button
                    onClick={() => fileRef.current?.click()}
                    className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                  >
                    {uploading ? (
                      <Loader2 className="w-6 h-6 text-white animate-spin" />
                    ) : (
                      <Camera className="w-6 h-6 text-white" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-muted-foreground">Hover photo to change</p>
                {pfp && (
                  <button
                    onClick={handleSaveImage}
                    className="text-xs text-accent hover:text-accent/80 underline transition-colors"
                  >
                    Save profile image
                  </button>
                )}
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
              </div>

              {/* Editable name */}
              <div className="mb-4">
                <label className="text-xs text-muted-foreground mb-1.5 block">Display name</label>
                <Input
                  value={nameInput}
                  onChange={e => setNameInput(e.target.value)}
                  placeholder="Your name"
                  className="bg-secondary/50 border-border text-sm"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleSave}
                  className="flex-1 bg-primary hover:bg-primary/90 rounded-xl gap-2"
                >
                  <Save className="w-4 h-4" />
                  {saved ? 'Saved!' : 'Save'}
                </Button>
                <Button onClick={onClose} variant="outline" className="flex-1 rounded-xl border-border">
                  Close
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}