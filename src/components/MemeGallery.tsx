import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SavedMeme } from '../types';
import { Download, Trash2, Edit3, FolderHeart, ShieldCheck, Lock } from 'lucide-react';
import { Translations } from '../i18n';

interface MemeGalleryProps {
  savedMemes: SavedMeme[];
  onReEditMeme: (meme: SavedMeme) => void;
  onDeleteMeme: (id: string) => void;
  t: Translations;
}

export const MemeGallery: React.FC<MemeGalleryProps> = ({
  savedMemes,
  onReEditMeme,
  onDeleteMeme,
  t,
}) => {
  const handleDownload = (meme: SavedMeme) => {
    const link = document.createElement('a');
    link.download = `${meme.name || 'meme'}.png`;
    link.href = meme.dataUrl;
    link.click();
  };

  if (savedMemes.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4"
      >
        <div className="w-16 h-16 rounded-2xl bg-[#1F2833] border border-slate-800 flex items-center justify-center text-slate-500 mx-auto shadow-xl">
          <FolderHeart className="w-8 h-8 text-indigo-400" />
        </div>
        <h2 className="text-xl font-bold text-white">{t.galleryEmptyTitle}</h2>
        <p className="text-slate-400 text-sm max-w-md mx-auto">
          {t.galleryEmptyDesc}
        </p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            {t.savedMemesTitle}
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              {savedMemes.length} {t.savedMemesBadge}
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {t.savedMemesSub}
          </p>
        </div>

        {/* Local Storage Privacy Badge */}
        <div className="flex items-center gap-2.5 bg-indigo-950/40 border border-indigo-500/30 px-3.5 py-2 rounded-2xl text-xs text-indigo-200 shrink-0">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <div className="flex flex-col">
            <span className="font-bold text-white text-[11px] flex items-center gap-1">
              <Lock className="w-3 h-3 text-indigo-400" />
              100% Local & Privado
            </span>
            <span className="text-[10px] text-slate-400">Sin base de datos ni servidores</span>
          </div>
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <AnimatePresence>
          {savedMemes.map((meme, idx) => (
            <motion.div
              key={meme.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="group bg-[#1F2833] rounded-2xl border border-slate-800 overflow-hidden shadow-xl hover:border-indigo-500/50 transition-all flex flex-col"
            >
              <div className="aspect-square bg-[#0B0C10] overflow-hidden relative">
                <img
                  src={meme.dataUrl}
                  alt={meme.name}
                  className="w-full h-full object-contain bg-[#0B0C10]"
                />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-semibold text-sm text-white line-clamp-1">{meme.name}</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {new Date(meme.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 pt-2 border-t border-slate-800/80">
                  <button
                    onClick={() => handleDownload(meme)}
                    className="flex-1 py-1.5 px-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 transition-colors cursor-pointer shadow-md shadow-indigo-900/30"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.downloadBtn}</span>
                  </button>

                  <button
                    onClick={() => onReEditMeme(meme)}
                    className="p-1.5 bg-[#0B0C10] hover:bg-slate-800 text-slate-300 rounded-xl transition-colors cursor-pointer"
                    title="Edit Meme"
                  >
                    <Edit3 className="w-4 h-4 text-indigo-300" />
                  </button>

                  <button
                    onClick={() => onDeleteMeme(meme.id)}
                    className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-colors cursor-pointer"
                    title="Delete Meme"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
