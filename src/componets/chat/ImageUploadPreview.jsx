import React from 'react';
import { X } from 'lucide-react';

export default function ImageUploadPreview({ imageUrl, onRemove }) {
  if (!imageUrl) return null;
  return (
    <div className="relative inline-block mb-2">
      <img
        src={imageUrl}
        alt="Attached"
        className="h-20 w-20 object-cover rounded-xl border border-border/80"
      />
      <button
        onClick={onRemove}
        className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-destructive flex items-center justify-center shadow"
      >
        <X className="w-3 h-3 text-white" />
      </button>
    </div>
  );
}