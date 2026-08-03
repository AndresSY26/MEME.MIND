import React from 'react';
import { StickerItem } from '../types';
import { Smile, Sparkles } from 'lucide-react';

interface StickerPickerProps {
  onAddEmoji: (emoji: string) => void;
}

export const EMOJI_STICKERS = [
  '😎', '🕶️', '🔥', '🤡', '💯', '😂', '🧠', '💀', '☕', '🚀',
  '👑', '💥', '👀', '💩', '🍕', '🎉', '🤡', '💸', '🍷', '🤖',
  '🤦‍♂️', '🤷‍♀️', '🤏', '💅', '🥑', '⚡', '💣', '✨', '🏆', '🎯'
];

export const StickerPicker: React.FC<StickerPickerProps> = ({ onAddEmoji }) => {
  // Deduplicate stickers
  const uniqueStickers = Array.from(new Set(EMOJI_STICKERS));

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
        <Smile className="w-4 h-4 text-amber-400" />
        <span>Add Emoji Stickers & Overlays</span>
      </div>

      <div className="grid grid-cols-6 gap-2 bg-slate-950 p-3 rounded-2xl border border-slate-800">
        {uniqueStickers.map((emoji, idx) => (
          <button
            key={`${emoji}-${idx}`}
            onClick={() => onAddEmoji(emoji)}
            className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer"
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
};
